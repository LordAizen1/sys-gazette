import { THRESHOLDS as T } from './rules.js';

export function detectEdition(snapshot, cached) {
  const { cpu, battery, network, disks, services, system, processes } = snapshot;

  const failedServices = services.filter(s => s.state === 'failed');
  if (failedServices.length > 0 || cpu.throttling) return 'incident';

  if (battery.hasBattery && !battery.acConnected && battery.percent < T.batteryEmergency)
    return 'emergency';

  if (cpu.tempCelsius !== null && cpu.tempCelsius > T.tempOverheat) return 'overheat';

  if (cpu.loadPercent > T.cpuHeavy) return 'red-alert';

  if (!network.hasActiveInterface) return 'blackout';

  const rootDisk = disks.find(d => d.mount === '/' || d.mount === 'C:') || disks[0];
  if (rootDisk && rootDisk.usedPercent > T.diskWarning) return 'cargo-warning';

  if (system.uptimeSeconds < T.uptimeFresh) return 'fresh-boot';

  if (system.uptimeSeconds > T.uptimeAnniversary) return 'anniversary';

  if (cached && processes.total > 0) {
    const baseline = cached.processes?.total;
    if (baseline && processes.total > baseline * 1.3) return 'busy-day';
  }

  return 'standard';
}
