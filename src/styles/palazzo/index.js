import { B } from '../../blocks/types.js';
import { pick } from '../../util/pick.js';
import { formatBytes, formatUptime, formatUptimeDays, formatPercent } from '../../util/format.js';
import * as P from './phrases.js';
import { logoSvg } from './logo.js';

// ── Unicode superscript digits ────────────────────────────────────────────────
const SUP = ['', '\u00B9', '\u00B2', '\u00B3', '\u2074', '\u2075', '\u2076', '\u2077', '\u2078', '\u2079'];
function sup(n) { return SUP[n] || `[${n}]`; }

// ── Deterministic issue number ────────────────────────────────────────────────
function issueNumber(hostname, date) {
  let h = 2166136261;
  for (const c of `${hostname}${date}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return String((h >>> 0) % 9000 + 1000);
}

export function buildBlocks(snapshot, edition, rng) {
  const { system, cpu, memory, disks, network, battery, services, gpu, packages } = snapshot;
  const blocks = [];

  const today      = new Date().toISOString().slice(0, 10);
  const issue      = issueNumber(system.hostname, today);
  const uptimeDays = formatUptimeDays(system.uptimeSeconds);
  const uptimeStr  = formatUptime(system.uptimeSeconds);

  // ── Footnote registry ─────────────────────────────────────────────────────
  // Each ref is a [index into footnotePhrases, snapshot] pair.
  const footnoteQueue = [];  // { phraseIdx, label }
  let refCount = 0;

  function addRef(phraseIdx) {
    refCount++;
    footnoteQueue.push({ phraseIdx, n: refCount });
    return refCount;
  }

  // ── Masthead ──────────────────────────────────────────────────────────────
  blocks.push(B.masthead({
    publication: 'PALAZZO',
    issue:       `No. ${issue}`,
    date:        today,
    leftMark:    `No. ${issue}`,
    rightMark:   today,
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Headline & dek ────────────────────────────────────────────────────────
  blocks.push(B.headline({
    text:   system.hostname,
    size:   'normal',
    weight: 'bold',
  }));

  blocks.push(B.dek({
    text: `${system.distro}  ·  ${system.kernel}  ·  ${system.arch}  ·  ${uptimeStr}`,
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Condition section ─────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'Condition' }));

  const cpuBucket    = P.cpuBucket(cpu.loadPercent);
  const cpuPhrase    = pick(rng, P.cpu[cpuBucket])(cpu.loadPercent);
  const memBucket    = P.memoryBucket(memory.usedPercent);
  const memPhrase    = pick(rng, P.memory[memBucket])(memory.usedPercent);
  const uptimeBucket = P.uptimeBucket(system.uptimeSeconds);
  const uptimePhrase = pick(rng, P.uptime[uptimeBucket])(
    uptimeBucket === 'fresh' ? uptimeStr : uptimeDays
  );

  const bodyText = `${cpuPhrase} ${memPhrase} ${uptimePhrase}`;

  blocks.push(B.paragraph({ text: bodyText, align: 'left' }));

  blocks.push(B.rule({ weight: 'hairline' }));

  blocks.push(B.sectionStart({ columns: 2 }));

  // ── Specification section ─────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'Specification' }));

  // Register refs in display order so superscript numbers run 1…n top-to-bottom.
  const processorRef = addRef(0);  // ¹ Load as percentage of rated TDP
  const loadRef      = addRef(0);  // ² (same phrase family — load measurement)
  const thermalRef   = cpu.tempCelsius !== null ? addRef(1) : null;  // ³ primary sensor
  const memRef       = addRef(2);  // ³ or ⁴ — SI gigabytes

  const specRows = [
    { label: 'PROCESSOR', value: `${cpu.model}${sup(processorRef)}` },
    { label: 'CORES',     value: `${cpu.cores}` },
    { label: 'LOAD',      value: `${formatPercent(cpu.loadPercent)}${sup(loadRef)}` },
    ...(thermalRef !== null
      ? [{ label: 'THERMAL', value: `${cpu.tempCelsius}\u00B0C${sup(thermalRef)}` }]
      : []),
    { label: 'MEMORY',    value: `${formatBytes(memory.usedBytes)} / ${formatBytes(memory.totalBytes)}${sup(memRef)}` },
    { label: 'UPTIME',    value: uptimeStr },
    ...(system.machineModel ? [{ label: 'MACHINE', value: system.machineModel }] : []),
    ...(system.terminal ? [{ label: 'TERMINAL', value: system.terminal }] : []),
    ...(system.desktopEnv ? [{ label: 'DESKTOP', value: system.desktopEnv }] : []),
    ...(packages.total > 0 ? [{ label: 'PACKAGES', value: String(packages.total) }] : []),
  ];

  blocks.push(B.specBlock({ title: null, rows: specRows }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Stowage (disks) ───────────────────────────────────────────────────────
  if (disks.length > 0) {
    blocks.push(B.kicker({ text: 'Stowage' }));

    const diskRows = disks.map(d => {
      const diskRef = addRef(4);  // phraseIdx 4: disk utilisation
      return {
        label:      d.mount,
        value:      `${formatBytes(d.usedBytes)} / ${formatBytes(d.totalBytes)}  (${formatPercent(d.usedPercent)})${sup(diskRef)}`,
        barPercent: d.usedPercent,
      };
    });

    blocks.push(B.specBlock({ title: null, rows: diskRows }));
  }

  // ── Display (GPU) ─────────────────────────────────────────────────────────
  if (gpu.allModels.length > 0) {
    blocks.push(B.kicker({ text: 'Display' }));
    blocks.push(B.specBlock({
      title: null,
      rows: [
        ...gpu.allModels.map((m, i) => ({ label: i === 0 ? 'GPU' : '', value: m })),
        ...(gpu.vramMb ? [{ label: 'VRAM', value: `${Math.round(gpu.vramMb)} MB` }] : []),
        ...(gpu.resolutionX ? [{ label: 'RESOLUTION', value: `${gpu.resolutionX} × ${gpu.resolutionY}` }] : []),
      ],
    }));
  }

  // ── Comms (network) ───────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'Comms' }));

  const netRows = [
    { label: 'INTERFACE', value: network.hasActiveInterface ? network.primaryIface : 'None' },
    { label: 'RX',        value: `${formatBytes(network.rxBytesPerSec)}/s` },
    { label: 'TX',        value: `${formatBytes(network.txBytesPerSec)}/s` },
    ...(network.localIp ? [{ label: 'IP ADDRESS', value: network.localIp }] : []),
  ];

  blocks.push(B.specBlock({ title: null, rows: netRows }));

  // ── Power Reserve (battery) ───────────────────────────────────────────────
  if (battery.hasBattery) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.kicker({ text: 'Power Reserve' }));

    const batteryRows = [
      { label: 'CHARGE',  value: formatPercent(battery.percent), barPercent: battery.percent },
      { label: 'STATUS',  value: battery.isCharging ? 'Charging' : battery.acConnected ? 'Plugged In' : 'Discharging' },
      ...(battery.timeRemainingMinutes
        ? [{ label: 'REMAINING', value: `${battery.timeRemainingMinutes}m` }]
        : []),
    ];

    blocks.push(B.specBlock({ title: null, rows: batteryRows }));
  }

  // ── Incident callout ──────────────────────────────────────────────────────
  const failedServices = services.filter(s => s.state === 'failed');
  if (failedServices.length > 0) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.callout({
      anchor:   `\u2731 NOTICE`,
      label:    `${failedServices.length} FAILED SERVICE${failedServices.length > 1 ? 'S' : ''}`,
      sublabel: failedServices.map(s => s.name).join('  ·  '),
      side:     'left',
    }));
  }

  // ── Installed toolchain ───────────────────────────────────────────────────
  const allTools = system.installedTools || [];
  if (allTools.length > 0) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.kicker({ text: 'Installed' }));
    blocks.push(B.swatchGrid({
      title: 'INSTALLED TOOLCHAIN',
      items: allTools.map((name, i) => ({ label: name, sample: '\u25CF', n: i + 1 })),
    }));
  }

  // ── Colophon ──────────────────────────────────────────────────────────────
  // Build footnotes from the refs registered above.
  // De-duplicate phrase indices so identical phrases share their slot.
  const footnoteTexts = footnoteQueue.map(({ phraseIdx }) =>
    P.footnotePhrases[phraseIdx]()
  );

  blocks.push(B.rule({ weight: 'hairline' }));
  blocks.push(B.colophon({
    attribution: 'sys-gazette',
    footnotes:   footnoteTexts,
  }));

  // ── Brand mark ────────────────────────────────────────────────────────────
  blocks.push(B.heroSvg({ svg: logoSvg }));

  // ── Footer ────────────────────────────────────────────────────────────────
  blocks.push(B.footer({
    leftMark:   'PALAZZO',
    pageNumber: issue,
    rightMark:  today,
  }));

  return blocks;
}
