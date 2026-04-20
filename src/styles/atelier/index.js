import { B } from '../../blocks/types.js';
import { pick } from '../../util/pick.js';
import { formatBytes, formatUptime, formatUptimeDays, formatPercent } from '../../util/format.js';
import { THRESHOLDS as T } from '../../archetype/rules.js';
import * as P from './phrases.js';
import { logoSvg } from './logo.js';

function issueNumber(hostname, date) {
  let h = 2166136261;
  for (const c of `${hostname}${date}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return String((h >>> 0) % 9000 + 1000);
}

export function buildBlocks(snapshot, edition, rng) {
  const { system, cpu, memory, disks, network, battery, processes, services, gpu, packages } = snapshot;
  const blocks = [];

  const today = new Date().toISOString().slice(0, 10);
  const issue = issueNumber(system.hostname, today);
  const uptimeDays = formatUptimeDays(system.uptimeSeconds);
  const uptimeStr  = formatUptime(system.uptimeSeconds);
  const dayLabel   = system.uptimeSeconds < T.uptimeFresh ? 'HOUR 1' : `DAY ${uptimeDays}`;

  // ── Masthead ──────────────────────────────────────────────────────────────
  blocks.push(B.masthead({
    publication: 'ATELIER',
    issue:       `NO. ${issue}`,
    date:        today,
    leftMark:    `[ ${edition.toUpperCase()} ]`,
    rightMark:   `[ ${dayLabel} OF OPERATION ]`,
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Hostname as bold logotype ─────────────────────────────────────────────
  blocks.push(B.headline({
    text:   system.hostname.toUpperCase(),
    weight: 'bold',
    size:   'large',
  }));
  blocks.push(B.dek({ text: `${system.distro}  ·  ${system.kernel}  ·  ${system.arch}` }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Editor's note (long-form framing of system state) ─────────────────────
  const failedServices = services.filter(s => s.state === 'failed');
  let editorText;
  switch (edition) {
    case 'incident':     editorText = P.editorNote.incident(failedServices.map(s => s.name)); break;
    case 'overheat':     editorText = P.editorNote.overheat(cpu.tempCelsius); break;
    case 'red-alert':    editorText = P.editorNote['red-alert'](cpu.loadPercent); break;
    case 'emergency':    editorText = P.editorNote.emergency(battery.percent); break;
    case 'blackout':     editorText = P.editorNote.blackout(); break;
    case 'cargo-warning': {
      const root = disks.find(d => d.mount === '/' || d.mount === 'C:') || disks[0];
      editorText = P.editorNote['cargo-warning'](root?.usedPercent ?? 0);
      break;
    }
    case 'anniversary':  editorText = P.editorNote.anniversary(uptimeDays); break;
    case 'fresh-boot':   editorText = P.editorNote['fresh-boot'](); break;
    case 'busy-day':     editorText = P.editorNote['busy-day'](processes.total); break;
    default:             editorText = P.editorNote.standard();
  }

  blocks.push(B.kicker({ text: "EDITOR'S NOTE" }));
  blocks.push(B.paragraph({ text: editorText, align: 'left' }));

  blocks.push(B.rule({ weight: 'hairline' }));

  // ── Two-column spec section: bullets left, prose right ────────────────────
  const cpuBucket   = P.cpuBucket(cpu.loadPercent);
  const cpuPhrase   = pick(rng, P.cpu[cpuBucket])(cpu.loadPercent);
  const memBucket   = P.memoryBucket(memory.usedPercent);
  const memPhrase   = pick(rng, P.memory[memBucket])(memory.usedPercent);
  const uptimeBucket = P.uptimeBucket(system.uptimeSeconds);
  const uptimePhrase = pick(rng, P.uptime[uptimeBucket])(
    uptimeBucket === 'fresh' ? uptimeStr : uptimeDays
  );

  blocks.push(B.kicker({ text: 'SYSTEMS' }));

  // Bullet items (left column)
  const specItems = [
    { label: 'PROCESSOR',  value: `${cpu.model}  —  ${cpu.cores} cores` },
    { label: 'LOAD',       value: formatPercent(cpu.loadPercent) },
    ...(cpu.tempCelsius !== null ? [{ label: 'THERMAL', value: `${cpu.tempCelsius}°C` }] : []),
    { label: 'MEMORY',     value: `${formatBytes(memory.usedBytes)} / ${formatBytes(memory.totalBytes)}` },
    { label: 'UPTIME',     value: uptimeStr },
    { label: 'SHELL',      value: system.shell },
    ...(system.machineModel !== null ? [{ label: 'MACHINE',  value: system.machineModel }] : []),
    ...(system.terminal    !== null ? [{ label: 'TERMINAL', value: system.terminal }]    : []),
    ...(system.desktopEnv  !== null ? [{ label: 'DESKTOP',  value: system.desktopEnv }]  : []),
    ...(packages.total > 0          ? [{ label: 'PACKAGES', value: String(packages.total) }] : []),
  ];

  blocks.push(B.specBlock({
    title: null,
    rows: specItems,
    prose: `${cpuPhrase}\n\n${memPhrase}\n\n${uptimePhrase}`,
    layout: 'two-column',
  }));

  blocks.push(B.rule({ weight: 'hairline' }));

  blocks.push(B.sectionStart({ columns: 2 }));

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
    blocks.push(B.rule({ weight: 'hairline' }));
  }

  // ── Display / GPU ─────────────────────────────────────────────────────────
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

  // ── Network ───────────────────────────────────────────────────────────────
  blocks.push(B.kicker({ text: 'NETWORK' }));
  blocks.push(B.specBlock({
    title: null,
    rows: [
      { label: 'INTERFACE', value: network.hasActiveInterface ? network.primaryIface : 'NONE' },
      { label: 'RX',        value: `${formatBytes(network.rxBytesPerSec)}/s` },
      { label: 'TX',        value: `${formatBytes(network.txBytesPerSec)}/s` },
      ...(network.localIp !== null ? [{ label: 'LOCAL IP', value: network.localIp }] : []),
    ],
  }));

  // ── Battery (conditional) ─────────────────────────────────────────────────
  if (battery.hasBattery) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.kicker({ text: 'POWER' }));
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
  if (failedServices.length > 0) {
    blocks.push(B.rule({ weight: 'double' }));
    blocks.push(B.callout({
      anchor: 'ANOMALY DETECTED',
      label:  `${failedServices.length} FAILED SERVICE${failedServices.length > 1 ? 'S' : ''}`,
      sublabel: failedServices.map(s => s.name).join('  ·  '),
      side: 'left',
    }));
  }

  // ── Finishes: installed toolchain as swatch grid ──────────────────────────
  const allTools = system.installedTools || [];
  if (allTools.length > 0) {
    blocks.push(B.rule({ weight: 'hairline' }));
    blocks.push(B.kicker({ text: 'FINISHES' }));
    blocks.push(B.swatchGrid({
      title: 'INSTALLED TOOLCHAIN',
      items: allTools.map((name, i) => ({ label: name, sample: '●', n: i + 1 })),
    }));
  }

  // ── Brand mark ────────────────────────────────────────────────────────────
  blocks.push(B.heroSvg({ svg: logoSvg }));

  // ── Footer ────────────────────────────────────────────────────────────────
  blocks.push(B.rule({ weight: 'hairline' }));
  blocks.push(B.footer({
    leftMark:   'ATELIER',
    pageNumber: issue,
    rightMark:  today,
  }));

  return blocks;
}
