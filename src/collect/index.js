import os from 'os';
import { collectSystem }    from './system.js';
import { collectCpu }       from './cpu.js';
import { collectMemory }    from './memory.js';
import { collectDisks }     from './disk.js';
import { collectNetwork }   from './network.js';
import { collectBattery }   from './battery.js';
import { collectProcesses } from './processes.js';
import { collectServices }  from './services.js';
import { collectGpu }       from './gpu.js';
import { collectPackages }  from './packages.js';

function withTimeout(ms, promise, fallback) {
  const timer = new Promise(resolve => setTimeout(() => resolve(fallback), ms));
  return Promise.race([promise, timer]);
}

export async function collectAll({ noRates = false } = {}) {
  const [system, cpu, memory, disks, network, battery, processes, services, gpu, packages] =
    await Promise.all([
      // WMI collectors + sequential which() checks — can take 10-15s on Windows
      withTimeout(20000, collectSystem(), {
        hostname: os.hostname(), platform: os.platform(), distro: os.platform(),
        kernel: os.release(), arch: os.arch(), uptimeSeconds: os.uptime(),
        shell: process.env.SHELL || process.env.COMSPEC || 'unknown',
        machineModel: null, desktopEnv: null, terminal: null, installedTools: [],
      }),
      withTimeout(20000, collectCpu(), {
        model: null, cores: null, threads: null, speedGHz: null,
        loadPercent: null, tempCelsius: null, throttling: false,
      }),
      // si.mem() / si.fsSize() / si.battery() / si.processes() are fast but can be
      // queued behind WMI calls — give them generous room so they aren't cut short
      withTimeout(20000, collectMemory(),   { usedBytes: 0, totalBytes: 0, usedPercent: 0 }),
      withTimeout(20000, collectDisks(),    []),
      // network needs 1s measurement window + si.networkInterfaces() WMI call
      // which gets queued behind other WMI calls — needs generous headroom
      withTimeout(15000, collectNetwork({ noRates }), {
        hasActiveInterface: false, rxBytesPerSec: 0, txBytesPerSec: 0,
        primaryIface: 'none', localIp: null,
      }),
      withTimeout(20000, collectBattery(), {
        hasBattery: false, percent: 100, isCharging: true, acConnected: true,
        timeRemainingMinutes: null,
      }),
      withTimeout(20000, collectProcesses(), { total: 0, running: 0 }),
      withTimeout(8000,  collectServices(), []),
      withTimeout(20000, collectGpu(), {
        model: null, allModels: [], vramMb: null, vendor: null,
        resolutionX: null, resolutionY: null, refreshRate: null,
      }),
      // packages shells out to many slow package managers (winget in particular)
      withTimeout(8000,  collectPackages(), { total: 0, breakdown: {} }),
    ]);

  return { system, cpu, memory, disks, network, battery, processes, services, gpu, packages };
}
