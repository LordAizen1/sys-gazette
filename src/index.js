import path from 'path';
import os from 'os';
import fs from 'fs';
import { collectAll } from './collect/index.js';
import { prewarmCpu } from './collect/cpu.js';
import { detectEdition } from './archetype/detect.js';
import { readCache, writeCache } from './util/cache.js';
import { makeRng } from './rng/seeded.js';
import { buildBlocks as buildAtelier }   from './styles/atelier/index.js';
import { buildBlocks as buildMonaco }    from './styles/monaco/index.js';
import { buildBlocks as buildFjord }     from './styles/fjord/index.js';
import { buildBlocks as buildPalazzo }   from './styles/palazzo/index.js';
import { buildBlocks as buildBelgravia } from './styles/belgravia/index.js';
import { renderHtml } from './render/html/index.js';
import { renderTerminal } from './render/terminal/index.js';

const STYLES = {
  atelier:   buildAtelier,
  monaco:    buildMonaco,
  fjord:     buildFjord,
  palazzo:   buildPalazzo,
  belgravia: buildBelgravia,
};

const VALID_EDITIONS = new Set([
  'incident', 'emergency', 'blackout', 'overheat', 'red-alert',
  'cargo-warning', 'fresh-boot', 'anniversary', 'busy-day', 'standard',
]);

function redactSnapshot(snapshot) {
  return {
    ...snapshot,
    system:  { ...snapshot.system,  hostname: '[redacted]' },
    network: { ...snapshot.network, localIp: null },
  };
}

export async function run(opts = {}) {
  const {
    style           = 'atelier',
    format          = 'html',
    seed,
    noColor         = false,
    width,
    editionOverride,
    noOpen          = false,
    noRates         = false,
    output,
    redact          = false,
  } = opts;

  if (noColor) process.env.NO_COLOR = '1';

  if (editionOverride && !VALID_EDITIONS.has(editionOverride)) {
    throw new Error(`Unknown edition: "${editionOverride}". Valid: ${[...VALID_EDITIONS].join(', ')}`);
  }

  const builder = STYLES[style];
  if (!builder) {
    throw new Error(`Unknown style: "${style}". Available: ${Object.keys(STYLES).join(', ')}`);
  }

  await prewarmCpu();
  let snapshot = await collectAll({ noRates });
  const cached  = readCache();
  writeCache(snapshot);

  if (redact) snapshot = redactSnapshot(snapshot);

  const edition = editionOverride || detectEdition(snapshot, cached);

  const today = new Date().toISOString().slice(0, 10);
  const rng   = makeRng(today, snapshot.system.hostname, style, seed);
  process.stderr.write(`sys-gazette seed: ${rng.seed}\n`);

  const blocks = builder(snapshot, edition, rng);

  if (format === 'terminal') {
    return { type: 'terminal', content: renderTerminal(blocks, style, width) };
  }

  if (format === 'html') {
    const html    = renderHtml(blocks, style);
    const outPath = output || path.join(os.tmpdir(), `sys-gazette-${style}.html`);
    fs.writeFileSync(outPath, html, { encoding: 'utf8', mode: 0o600 });

    if (!noOpen) {
      const { default: open } = await import('open');
      await open(outPath);
    }

    return { type: 'html', path: outPath };
  }

  throw new Error(`Format "${format}" not yet implemented.`);
}
