/**
 * @typedef {Object} Snapshot
 * @property {SystemInfo}   system
 * @property {CpuInfo}      cpu
 * @property {MemoryInfo}   memory
 * @property {DiskInfo[]}   disks
 * @property {NetworkInfo}  network
 * @property {BatteryInfo|null} battery
 * @property {ProcessInfo}  processes
 * @property {ServiceInfo[]} services
 */

/**
 * @typedef {Object} SystemInfo
 * @property {string}  hostname
 * @property {string}  platform   — 'linux' | 'darwin' | 'win32' | ...
 * @property {string}  distro
 * @property {string}  kernel
 * @property {string}  arch
 * @property {number}  uptimeSeconds
 * @property {string}  shell
 * @property {string[]} installedShells
 * @property {string[]} installedEditors
 */

/**
 * @typedef {Object} CpuInfo
 * @property {string}  model
 * @property {number}  cores        — physical cores
 * @property {number}  threads      — logical processors
 * @property {number}  speedGHz
 * @property {number}  loadPercent  — 0–100
 * @property {number|null} tempCelsius
 * @property {boolean} throttling
 */

/**
 * @typedef {Object} MemoryInfo
 * @property {number} totalBytes
 * @property {number} usedBytes
 * @property {number} freeBytes
 * @property {number} usedPercent
 */

/**
 * @typedef {Object} DiskInfo
 * @property {string} mount
 * @property {string} fs
 * @property {number} totalBytes
 * @property {number} usedBytes
 * @property {number} usedPercent
 */

/**
 * @typedef {Object} NetworkInfo
 * @property {boolean} hasActiveInterface
 * @property {number}  rxBytesPerSec
 * @property {number}  txBytesPerSec
 * @property {string}  primaryIface
 */

/**
 * @typedef {Object} BatteryInfo
 * @property {boolean} hasBattery
 * @property {number}  percent       — 0–100
 * @property {boolean} isCharging
 * @property {number|null} timeRemainingMinutes
 */

/**
 * @typedef {Object} ProcessInfo
 * @property {number} total
 * @property {number} running
 */

/**
 * @typedef {Object} ServiceInfo
 * @property {string}  name
 * @property {'running'|'stopped'|'failed'|'unknown'} state
 */
