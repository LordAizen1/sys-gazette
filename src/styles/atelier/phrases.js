import { THRESHOLDS as T } from '../../archetype/rules.js';

export function cpuBucket(loadPercent) {
  if (loadPercent > T.cpuHeavy)  return 'critical';
  if (loadPercent > T.cpuMedium) return 'heavy';
  if (loadPercent > T.cpuLight)  return 'medium';
  return 'light';
}

export function uptimeBucket(seconds) {
  if (seconds < T.uptimeFresh)       return 'fresh';
  if (seconds < T.uptimeYoung)       return 'young';
  if (seconds < T.uptimeTired)       return 'seasoned';
  if (seconds < T.uptimeAnniversary) return 'weary';
  return 'heritage';
}

export const cpu = {
  light:    [v => `Nominal load. ${v}% of capacity engaged.`,
             v => `Processor operating at ${v}% — well within parameters.`],
  medium:   [v => `Sustained workload at ${v}%. Performance envelope observed.`],
  heavy:    [v => `Load at ${v}%. Extended performance window open.`],
  critical: [v => `${v}% load. All cores committed. Monitoring advised.`],
};

export const memory = {
  comfortable: [v => `Memory utilisation at ${v}%. Adequate headroom confirmed.`],
  moderate:    [v => `${v}% of memory pool engaged. Operating within design envelope.`],
  pressured:   [v => `Memory at ${v}%. Paging risk elevated.`],
  critical:    [v => `${v}% memory consumed. Immediate attention warranted.`],
};

export function memoryBucket(usedPercent) {
  if (usedPercent > 90) return 'critical';
  if (usedPercent > 70) return 'pressured';
  if (usedPercent > 45) return 'moderate';
  return 'comfortable';
}

export const uptime = {
  fresh:    [() => `System newly commissioned. Initial operational cycle under way.`],
  young:    [d => `${d} hours elapsed since last boot. Early operational phase.`],
  seasoned: [d => `${d} days of continuous operation. Nominal service record.`],
  weary:    [d => `${d} days active. Sustained tenure noted.`],
  heritage: [d => `${d} days uninterrupted. A commendable operational history.`],
};

export const editorNote = {
  standard:      () => `All primary systems report nominal status. No anomalies recorded during this inspection.`,
  'fresh-boot':  () => `System freshly commissioned. Baseline readings are being established. A clean slate.`,
  'anniversary': d => `Thirty days of unbroken operation. A milestone worth recording in the log.`,
  'incident':    (names) => `Anomaly detected in the service layer. ${names.length} unit${names.length > 1 ? 's' : ''} reported failed: ${names.join(', ')}. Investigation recommended.`,
  'overheat':    t => `Thermal envelope exceeded. Core temperature at ${t}°C. Thermal management systems under review.`,
  'red-alert':   v => `Processor operating at ${v}% load across all cores. Sustained performance ceiling engaged.`,
  'emergency':   p => `Power reserve at ${p}%. Discharge in progress. Orderly shutdown recommended.`,
  'blackout':    () => `Network layer unresponsive. No active interface detected. Isolation confirmed.`,
  'cargo-warning': p => `Primary storage at ${p}% capacity. Capacity management required before next operational cycle.`,
  'busy-day':    n => `${n} active processes logged — above the established baseline. Elevated operational tempo noted.`,
};
