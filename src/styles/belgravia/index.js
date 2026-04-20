import { B } from '../../blocks/types.js';
import { pick } from '../../util/pick.js';
import { formatBytes, formatUptime, formatUptimeDays, formatPercent } from '../../util/format.js';
import { THRESHOLDS as T } from '../../archetype/rules.js';
import * as P from './phrases.js';
import { resolveDesignerSpec } from './specifications.js';
import { logoSvg } from './logo.js';

// ── Deterministic issue number (same algorithm as atelier) ──────────────────

function issueNumber(hostname, date) {
  let h = 2166136261;
  for (const c of `${hostname}${date}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return String((h >>> 0) % 9000 + 1000);
}

// ── Tracked caps: space between each character ──────────────────────────────

function trackedCaps(str) {
  return str.toUpperCase().split('').join(' ');
}

// ── Hold label for disk ordinals ────────────────────────────────────────────

const HOLDS = [
  'PRIMARY HOLD', 'SECONDARY HOLD', 'TERTIARY HOLD',
  'QUARTER HOLD', 'FIFTH HOLD', 'SIXTH HOLD',
];

function holdLabel(i) {
  return HOLDS[i] || `HOLD ${i + 1}`;
}

// ── Block builder ───────────────────────────────────────────────────────────

export function buildBlocks(snapshot, edition, rng) {
  const { system, cpu, memory, disks, network, battery, processes, services, gpu, packages } = snapshot;
  const blocks = [];

  const today       = new Date().toISOString().slice(0, 10);
  const year        = new Date().getFullYear();
  const issue       = issueNumber(system.hostname, today);
  const uptimeDays  = formatUptimeDays(system.uptimeSeconds);
  const uptimeStr   = formatUptime(system.uptimeSeconds);

  // ── 1. Masthead ───────────────────────────────────────────────────────────
  blocks.push(B.masthead({
    publication: 'BELGRAVIA',
    issue:       `NO. ${issue}`,
    date:        today,
    leftMark:    `EST. ${year}`,
    rightMark:   `VOL. ${issue}`,
  }));

  // ── 2. Rule double (plate divider) ────────────────────────────────────────
  blocks.push(B.rule({ weight: 'double' }));

  // ── 3. Kicker: lineage ────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'AN ICONIC LINEAGE' }));

  // ── 4. Headline: hostname in tracked caps ─────────────────────────────────
  blocks.push(B.headline({
    text:   trackedCaps(system.hostname),
    size:   'large',
    weight: 'bold',
  }));

  // ── 5. Lede: uptime + cpu combined heritage paragraph ────────────────────
  const cpuBucket    = P.cpuBucket(cpu.loadPercent);
  const cpuPhrase    = pick(rng, P.cpu[cpuBucket])(cpu.loadPercent);
  const uptimeBucket = P.uptimeBucket(system.uptimeSeconds);
  const uptimePhrase = pick(rng, P.uptime[uptimeBucket])(
    uptimeBucket === 'fresh' ? uptimeStr : uptimeDays
  );

  blocks.push(B.lede({
    text:  `${uptimePhrase} ${cpuPhrase}`,
    align: 'left',
  }));

  // ── 6. Rule double ────────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'double' }));

  // ── 7. Designer-spec block (full-width) ───────────────────────────────────
  const spec = resolveDesignerSpec(snapshot, edition);
  blocks.push(B.designerSpec({
    themeLeft:  spec.name,
    themeRight: 'CURRENT SPECIFICATION',
    itemsLeft:  spec.exterior,
    itemsRight: spec.interior,
  }));

  blocks.push(B.rule({ weight: 'double' }));

  blocks.push(B.sectionStart({ columns: 2 }));

  // ── 7–8. THE POWERTRAIN ───────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'THE POWERTRAIN' }));
  blocks.push(B.specBlock({
    title: null,
    rows: [
      { label: 'ENGINE',    value: cpu.model },
      { label: 'CYLINDERS', value: `${cpu.cores}` },
      { label: 'OUTPUT',    value: formatPercent(cpu.loadPercent), barPercent: cpu.loadPercent },
      ...(cpu.tempCelsius !== null
        ? [{ label: 'THERMAL', value: `${cpu.tempCelsius}°C` }]
        : []),
    ],
  }));

  // ── 8b. COACHWORK (GPU) ───────────────────────────────────────────────────
  if (gpu.allModels.length > 0) {
    blocks.push(B.kicker({ text: 'COACHWORK' }));
    blocks.push(B.specBlock({
      title: null,
      rows: [
        ...gpu.allModels.map((m, i) => ({ label: i === 0 ? 'DISPLAY SYSTEM' : '', value: m })),
        ...(gpu.vramMb ? [{ label: 'VRAM', value: `${Math.round(gpu.vramMb)} MB` }] : []),
        ...(gpu.resolutionX ? [{ label: 'CANVAS', value: `${gpu.resolutionX} × ${gpu.resolutionY}` }] : []),
      ],
    }));
  }

  // ── 9–10. APPOINTMENTS ───────────────────────────────────────────────────
  const memBucket  = P.memoryBucket(memory.usedPercent);
  const memPhrase  = pick(rng, P.memory[memBucket])(memory.usedPercent);

  blocks.push(B.kicker({ text: 'APPOINTMENTS' }));
  blocks.push(B.specBlock({
    title: null,
    rows: [
      {
        label:      'MEMORY SUITE',
        value:      `${formatBytes(memory.usedBytes)} / ${formatBytes(memory.totalBytes)}`,
        barPercent: memory.usedPercent,
      },
      { label: 'COMMAND SUITE', value: system.shell },
      ...(system.machineModel ? [{ label: 'MACHINE', value: system.machineModel }] : []),
      ...(system.terminal ? [{ label: 'TERMINAL', value: system.terminal }] : []),
      ...(system.desktopEnv ? [{ label: 'ENVIRONMENT', value: system.desktopEnv }] : []),
    ],
    prose:  memPhrase,
    layout: 'two-column',
  }));

  // ── 11. Rule hairline ─────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'hairline' }));

  // ── 12–13. STOWAGE ────────────────────────────────────────────────────────
  if (disks.length > 0) {
    blocks.push(B.kicker({ text: 'STOWAGE' }));
    blocks.push(B.specBlock({
      title: null,
      rows: disks.map((d, i) => ({
        label:      holdLabel(i),
        value:      `${formatBytes(d.usedBytes)} / ${formatBytes(d.totalBytes)}  (${formatPercent(d.usedPercent)})`,
        barPercent: d.usedPercent,
      })),
    }));
  }

  // ── 14–15. COMMS ──────────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'COMMS' }));

  const netPhrase = network.hasActiveInterface
    ? `the comms array active on ${network.primaryIface}.`
    : `connectivity maintained.`;

  blocks.push(B.specBlock({
    title: null,
    rows: [
      { label: 'INTERFACE', value: network.hasActiveInterface ? network.primaryIface : 'NONE' },
      { label: 'RECEIVED',  value: `${formatBytes(network.rxBytesPerSec)}/s` },
      { label: 'SENT',      value: `${formatBytes(network.txBytesPerSec)}/s` },
      { label: 'DISPATCH',  value: netPhrase },
      ...(network.localIp ? [{ label: 'ADDRESS', value: network.localIp }] : []),
    ],
  }));

  // ── 16. POWER RESERVE (conditional) ──────────────────────────────────────
  if (battery.hasBattery) {
    blocks.push(B.kicker({ text: 'POWER RESERVE' }));
    blocks.push(B.specBlock({
      title: null,
      rows: [
        {
          label:      'CHARGE',
          value:      formatPercent(battery.percent),
          barPercent: battery.percent,
        },
        {
          label: 'STATUS',
          value: battery.isCharging ? 'ON CHARGE' : battery.acConnected ? 'AT CAPACITY' : 'DISCHARGING',
        },
        ...(battery.timeRemainingMinutes
          ? [{ label: 'REMAINING', value: `${battery.timeRemainingMinutes}m` }]
          : []),
      ],
    }));
  }

  // ── 17. Rule double ───────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'double' }));

  // ── 20. Failed services callout ───────────────────────────────────────────
  const failedServices = services.filter(s => s.state === 'failed');
  if (failedServices.length > 0) {
    blocks.push(B.callout({
      anchor:   'THE COUNTERFOIL',
      label:    `${failedServices.length} FAILED SERVICE${failedServices.length > 1 ? 'S' : ''}`,
      sublabel: failedServices.map(s => s.name).join('  ·  '),
      side:     'left',
    }));
  }

  // ── 21. THE PACKS (installed toolchain) ───────────────────────────────────
  const allTools = system.installedTools || [];
  if (allTools.length > 0) {
    blocks.push(B.kicker({ text: 'THE PACKS' }));
    blocks.push(B.swatchGrid({
      title: 'INSTALLED TOOLCHAIN',
      items: allTools.map((name, i) => ({ label: name, sample: '●', n: i + 1 })),
    }));
  }

  // ── 22. Colophon ─────────────────────────────────────────────────────────
  blocks.push(B.colophon({
    attribution: 'BELGRAVIA · sys-gazette',
    footnotes: [
      'All figures per system API at time of print.',
      `${processes.total} processes active at inspection.`,
      `${system.kernel} kernel.`,
      ...(packages.total > 0 ? [`${packages.total} packages installed.`] : []),
    ],
  }));

  // ── 23. Brand mark ───────────────────────────────────────────────────────
  blocks.push(B.heroSvg({ svg: logoSvg }));

  // ── 24. Footer ────────────────────────────────────────────────────────────
  blocks.push(B.footer({
    leftMark:   'BELGRAVIA',
    pageNumber: issue,
    rightMark:  today,
  }));

  return blocks;
}
