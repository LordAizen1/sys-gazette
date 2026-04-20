import { B } from '../../blocks/types.js';
import { pick } from '../../util/pick.js';
import { formatBytes, formatUptime, formatUptimeDays, formatPercent } from '../../util/format.js';
import * as P from './phrases.js';
import { logoSvg } from './logo.js';

function issueNumber(hostname, date) {
  let h = 2166136261;
  for (const c of `${hostname}${date}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return String((h >>> 0) % 9000 + 1000);
}

export function buildBlocks(snapshot, edition, rng) {
  const { system, cpu, memory, disks, network, battery, services, gpu, packages } = snapshot;
  const blocks = [];

  const today = new Date().toISOString().slice(0, 10);
  const year  = new Date().getFullYear();
  const issue = issueNumber(system.hostname, today);
  const uptimeStr  = formatUptime(system.uptimeSeconds);
  const uptimeDays = formatUptimeDays(system.uptimeSeconds);

  // ── Masthead ──────────────────────────────────────────────────────────────
  blocks.push(B.masthead({
    publication: 'FJORD',
    leftMark:    `NO. ${issue}`,
    rightMark:   today,
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── THE [X] PACKAGE badge ─────────────────────────────────────────────────
  const letter = P.packageLetter(edition);
  const badgeColor = P.packageColor(edition);
  blocks.push(B.badge({
    text:        `THE [${letter}] PACKAGE`,
    accentChar:  letter,
    accentColor: badgeColor,
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Hostname ──────────────────────────────────────────────────────────────
  blocks.push(B.headline({
    text:   system.hostname,
    size:   'large',
    weight: 'bold',
  }));

  blocks.push(B.dek({
    text: `${system.distro}  ·  ${system.kernel}  ·  ${system.arch}`,
  }));

  if (system.machineModel) {
    blocks.push(B.dek({ text: system.machineModel }));
  }

  // ── Uptime kicker ─────────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: `TIME ON TEST: ${uptimeStr}` }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Pull-quote (press style) ──────────────────────────────────────────────
  const cpuBucket   = P.cpuBucket(cpu.loadPercent);
  const cpuQuote    = pick(rng, P.quotes.cpu[cpuBucket])(cpu.loadPercent);
  const publication = pick(rng, P.publications.performance);

  blocks.push(B.pullQuote({
    text:        cpuQuote,
    attribution: `— ${publication}, ${year}`,
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  blocks.push(B.sectionStart({ columns: 2 }));

  // ── POWERTRAIN (CPU) ──────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'POWERTRAIN' }));

  const cpuRows = [
    { label: 'MODEL',  value: cpu.model },
    { label: 'CORES',  value: String(cpu.cores) },
    { label: 'LOAD',   value: formatPercent(cpu.loadPercent) },
    ...(cpu.tempCelsius !== null
      ? [{ label: 'TEMP', value: `${cpu.tempCelsius}°C` }]
      : []),
    ...(system.terminal ? [{ label: 'TERMINAL', value: system.terminal }] : []),
    ...(system.desktopEnv ? [{ label: 'DESKTOP', value: system.desktopEnv }] : []),
    ...(packages.total > 0 ? [{ label: 'PACKAGES', value: String(packages.total) }] : []),
  ];

  blocks.push(B.specBlock({
    title: null,
    rows:  cpuRows,
  }));

  // ── MEMORY ────────────────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'MEMORY' }));

  blocks.push(B.specBlock({
    title: null,
    rows: [
      {
        label:      'USED',
        value:      `${formatBytes(memory.usedBytes)} / ${formatBytes(memory.totalBytes)}`,
        barPercent: memory.usedPercent,
      },
    ],
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── DISPLAY (GPU) ─────────────────────────────────────────────────────────
  if (gpu.allModels.length > 0) {
    blocks.push(B.kicker({ text: 'DISPLAY' }));
    blocks.push(B.specBlock({
      title: null,
      rows: [
        ...gpu.allModels.map((m, i) => ({ label: i === 0 ? 'GPU' : '', value: m })),
        ...(gpu.vramMb ? [{ label: 'VRAM', value: `${Math.round(gpu.vramMb)} MB` }] : []),
        ...(gpu.resolutionX ? [{ label: 'RESOLUTION', value: `${gpu.resolutionX} × ${gpu.resolutionY}${gpu.refreshRate ? `  @${gpu.refreshRate}Hz` : ''}` }] : []),
      ],
    }));
    blocks.push(B.rule({ weight: 'hairline' }));
  }

  // ── Storage ───────────────────────────────────────────────────────────────
  if (disks.length > 0) {
    blocks.push(B.kicker({ text: 'STORAGE' }));
    blocks.push(B.specBlock({
      title: null,
      rows: disks.map(d => ({
        label:      d.mount,
        value:      `${formatBytes(d.usedBytes)} / ${formatBytes(d.totalBytes)}  (${formatPercent(d.usedPercent)})`,
        barPercent: d.usedPercent,
      })),
    }));
  }

  // ── COMMS (Network) ───────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'COMMS' }));
  blocks.push(B.specBlock({
    title: null,
    rows: [
      { label: 'INTERFACE', value: network.hasActiveInterface ? network.primaryIface : 'NONE' },
      { label: 'RX',        value: `${formatBytes(network.rxBytesPerSec)}/s` },
      { label: 'TX',        value: `${formatBytes(network.txBytesPerSec)}/s` },
      ...(network.localIp ? [{ label: 'IP', value: network.localIp }] : []),
    ],
  }));

  // ── POWER RESERVE (Battery) ───────────────────────────────────────────────
  if (battery.hasBattery) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.kicker({ text: 'POWER RESERVE' }));
    blocks.push(B.specBlock({
      title: null,
      rows: [
        { label: 'CHARGE',  value: formatPercent(battery.percent), barPercent: battery.percent },
        { label: 'STATUS',  value: battery.isCharging ? 'CHARGING' : battery.acConnected ? 'PLUGGED IN' : 'DISCHARGING' },
        ...(battery.timeRemainingMinutes
          ? [{ label: 'REMAINING', value: `${battery.timeRemainingMinutes}m` }]
          : []),
      ],
    }));
  }

  // ── Incident callout ──────────────────────────────────────────────────────
  const failedServices = services.filter(s => s.state === 'failed');
  if (failedServices.length > 0) {
    blocks.push(B.rule({ weight: 'double' }));
    blocks.push(B.callout({
      anchor:   'ANOMALY DETECTED',
      label:    `${failedServices.length} FAILED SERVICE${failedServices.length > 1 ? 'S' : ''}`,
      sublabel: failedServices.map(s => s.name).join('  ·  '),
      side:     'left',
    }));
  }

  // ── INSTALLED toolchain (swatch grid) ────────────────────────────────────
  const allTools = system.installedTools || [];
  if (allTools.length > 0) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.swatchGrid({
      title: 'INSTALLED',
      items: allTools.map((name, i) => ({ label: name, sample: '●', n: i + 1 })),
    }));
  }

  // ── Brand mark ────────────────────────────────────────────────────────────
  blocks.push(B.heroSvg({ svg: logoSvg }));

  // ── Footer ────────────────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'hairline' }));
  blocks.push(B.footer({
    leftMark:   'FJORD',
    pageNumber: issue,
    rightMark:  today,
  }));

  return blocks;
}
