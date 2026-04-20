import { formatBytes, formatUptime } from '../../util/format.js';
import { cpuBucket } from './phrases.js';

// ── Theme name resolver ─────────────────────────────────────────────────────
//
// Maps snapshot traits and edition to a named Designer Specification theme.
// Theme names follow the Belgravia proper-noun convention.

function resolveThemeName(snapshot, edition) {
  const { system, cpu, memory, disks } = snapshot;
  const toolCount = (system.installedTools || []).length;
  const uptimeDays = system.uptimeSeconds / 86400;

  if (edition === 'incident')                                          return 'THE COUNTERFOIL';
  if (edition === 'overheat' || edition === 'red-alert')              return 'INTREPID SPORT';
  if (edition === 'fresh-boot' && cpuBucket(cpu.loadPercent) === 'heavy') return 'THE COURIER';
  if (edition === 'fresh-boot')                                        return 'THE HEIR';
  if (edition === 'anniversary')                                       return 'NEW HERITAGE';
  if (toolCount > 6)                                                   return 'THE GAZETTEER';
  if (toolCount <= 2)                                                  return 'SOFT TECH';
  if (uptimeDays > 14 && cpuBucket(cpu.loadPercent) === 'light')      return 'THE SOVEREIGN';
  return 'NEW HERITAGE';
}

// ── Public API ──────────────────────────────────────────────────────────────

export function resolveDesignerSpec(snapshot, edition) {
  const { system, cpu, memory, disks } = snapshot;
  const name = resolveThemeName(snapshot, edition);

  const uptimeStr = formatUptime(system.uptimeSeconds);

  const exterior = [
    `POWERTRAIN: ${cpu.model}`,
    `CORES: ${cpu.cores}`,
    `PLATFORM: ${system.distro}`,
    `ARCHITECTURE: ${system.arch}`,
  ];

  const interior = [
    `SHELL: ${system.shell}`,
    `UPTIME: ${uptimeStr}`,
    `MEMORY: ${formatBytes(memory.totalBytes)}`,
    `DISKS: ${disks.length} mounted`,
  ];

  return { name, exterior, interior };
}
