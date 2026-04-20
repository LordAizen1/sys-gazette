import { B } from '../../blocks/types.js';
import { pick } from '../../util/pick.js';
import { formatBytes, formatUptime, formatUptimeDays, formatPercent } from '../../util/format.js';
import { THRESHOLDS as T } from '../../archetype/rules.js';
import * as P from './phrases.js';
import { logoSvg } from './logo.js';

function editionBadge(edition) {
  return `[ ${edition.toUpperCase()} ]`;
}

export function buildBlocks(snapshot, edition, rng) {
  const { system, cpu, memory, disks, network, battery, processes, services, gpu, packages } = snapshot;
  const blocks = [];

  const today        = new Date().toISOString().slice(0, 10);
  const uptimeDays   = formatUptimeDays(system.uptimeSeconds);
  const uptimeStr    = formatUptime(system.uptimeSeconds);
  const dayLabel     = system.uptimeSeconds < T.uptimeFresh ? 'HOUR 1' : `DAY ${uptimeDays}`;
  const failedServices = services.filter(s => s.state === 'failed');

  // ── 1. Masthead ──────────────────────────────────────────────────────────────
  blocks.push(B.masthead({
    publication: 'MONACO',
    leftMark:    editionBadge(edition),
    rightMark:   `${today}  ·  ${dayLabel}`,
  }));

  // ── 2. Space ─────────────────────────────────────────────────────────────────
  blocks.push(B.space({ lines: 1 }));

  // ── 3. Headline — oversized hostname ─────────────────────────────────────────
  blocks.push(B.headline({
    text:   system.hostname.toUpperCase(),
    size:   'large',
    weight: 'bold',
  }));

  // ── 4. Lede — noir opening paragraph, right-aligned ──────────────────────────
  const ledePool = P.lede[edition] ?? P.lede.standard;
  const ledeText = pick(rng, ledePool)();

  blocks.push(B.lede({
    text:  ledeText,
    align: 'right',
  }));

  // ── 5. Rule hairline ─────────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'hairline' }));

  // ── 6. Spec-block — dotted leaders ───────────────────────────────────────────
  const specRows = [
    { label: 'PROCESSOR', value: `${cpu.model}  —  ${cpu.cores} cores`, leader: true },
    { label: 'LOAD',      value: formatPercent(cpu.loadPercent),         leader: true },
    ...(cpu.tempCelsius !== null
      ? [{ label: 'THERMAL', value: `${cpu.tempCelsius}°C`, leader: true }]
      : []),
    { label: 'MEMORY',   value: `${formatBytes(memory.usedBytes)} / ${formatBytes(memory.totalBytes)}`, leader: true },
    { label: 'UPTIME',   value: uptimeStr,      leader: true },
    { label: 'SHELL',    value: system.shell,   leader: true },
    ...(system.machineModel !== null ? [{ label: 'MACHINE',    value: system.machineModel,                                              leader: true }] : []),
    ...(system.terminal    !== null ? [{ label: 'TERMINAL',   value: system.terminal,                                                  leader: true }] : []),
    ...(system.desktopEnv  !== null ? [{ label: 'DESKTOP',    value: system.desktopEnv,                                                leader: true }] : []),
    ...(packages.total > 0          ? [{ label: 'PACKAGES',   value: String(packages.total),                                           leader: true }] : []),
    ...(gpu.allModels.length > 0     ? gpu.allModels.map((m, i) => ({ label: i === 0 ? 'GPU' : '', value: m, leader: i === 0 })) : []),
    ...(gpu.resolutionX     !== null ? [{ label: 'RESOLUTION', value: gpu.resolutionX ? `${gpu.resolutionX}×${gpu.resolutionY}` : null, leader: true }] : []),
  ];

  blocks.push(B.specBlock({
    title: null,
    rows:  specRows,
    leader: true,
  }));

  // ── 7. Rule hairline ─────────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'hairline' }));

  // ── 8. Pull-quote — confessional line about machine state ────────────────────
  const cpuBucket    = P.cpuBucket(cpu.loadPercent);
  const cpuPhrase    = pick(rng, P.cpu[cpuBucket])(cpu.loadPercent);
  const memBucket    = P.memoryBucket(memory.usedPercent);
  const memPhrase    = pick(rng, P.memory[memBucket])(memory.usedPercent);
  const uptimeBucket = P.uptimeBucket(system.uptimeSeconds);
  const uptimePhrase = pick(rng, P.uptime[uptimeBucket])(
    uptimeBucket === 'fresh' ? uptimeStr : uptimeDays
  );

  const pullQuoteText = `${cpuPhrase}  ${memPhrase}  ${uptimePhrase}`;

  blocks.push(B.pullQuote({
    text: pullQuoteText,
    style: 'script',
  }));

  // ── 9. Rule hairline ─────────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'hairline' }));

  blocks.push(B.sectionStart({ columns: 2 }));

  // ── 10. Storage ──────────────────────────────────────────────────────────────
  if (disks.length > 0) {
    blocks.push(B.kicker({ text: 'STORAGE' }));
    blocks.push(B.specBlock({
      title: null,
      leader: true,
      rows: disks.map(d => ({
        label:      d.mount,
        value:      `${formatBytes(d.usedBytes)} / ${formatBytes(d.totalBytes)}  (${formatPercent(d.usedPercent)})`,
        barPercent: d.usedPercent,
        leader:     true,
      })),
    }));
  }

  // ── 11. Network ──────────────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'NETWORK' }));
  blocks.push(B.specBlock({
    title: null,
    leader: true,
    rows: [
      { label: 'INTERFACE', value: network.hasActiveInterface ? network.primaryIface : 'NONE', leader: true },
      { label: 'RX',        value: `${formatBytes(network.rxBytesPerSec)}/s`,                  leader: true },
      { label: 'TX',        value: `${formatBytes(network.txBytesPerSec)}/s`,                  leader: true },
      ...(network.localIp !== null ? [{ label: 'LOCAL IP', value: network.localIp, leader: true }] : []),
    ],
  }));

  // ── 12. Battery (conditional) ─────────────────────────────────────────────────
  if (battery.hasBattery) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.kicker({ text: 'POWER' }));
    blocks.push(B.specBlock({
      title: null,
      leader: true,
      rows: [
        { label: 'CHARGE',  value: formatPercent(battery.percent), barPercent: battery.percent, leader: true },
        { label: 'STATUS',  value: battery.isCharging ? 'CHARGING' : battery.acConnected ? 'PLUGGED IN' : 'DISCHARGING', leader: true },
        ...(battery.timeRemainingMinutes
          ? [{ label: 'REMAINING', value: `${battery.timeRemainingMinutes}m`, leader: true }]
          : []),
      ],
    }));
  }

  // ── 13. Incident callout if failed services ───────────────────────────────────
  if (failedServices.length > 0) {
    blocks.push(B.rule({ weight: 'double' }));
    blocks.push(B.callout({
      anchor:   'INCIDENT REPORT',
      label:    `${failedServices.length} FAILED SERVICE${failedServices.length > 1 ? 'S' : ''}`,
      sublabel: failedServices.map(s => s.name).join('  ·  '),
      side:     'left',
    }));
  }

  // ── 14. Swatch-grid FINISHES if tools present ────────────────────────────────
  const allTools = system.installedTools || [];
  if (allTools.length > 0) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.kicker({ text: 'FINISHES' }));
    blocks.push(B.swatchGrid({
      title: 'INSTALLED TOOLCHAIN',
      items: allTools.map((name, i) => ({ label: name, sample: '●', n: i + 1 })),
    }));
  }

  // ── Brand mark ────────────────────────────────────────────────────────────────
  blocks.push(B.heroSvg({ svg: logoSvg }));

  // ── 15. Footer ────────────────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'hairline' }));
  blocks.push(B.footer({
    leftMark:   'MONACO',
    pageNumber: today,
    rightMark:  system.hostname.toUpperCase(),
  }));

  return blocks;
}
