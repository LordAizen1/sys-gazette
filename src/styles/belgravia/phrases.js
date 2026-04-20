import { THRESHOLDS as T } from '../../archetype/rules.js';

// ── Bucket classifiers ──────────────────────────────────────────────────────

export function cpuBucket(loadPercent) {
  if (loadPercent > T.cpuHeavy)  return 'critical';
  if (loadPercent > T.cpuMedium) return 'heavy';
  if (loadPercent > T.cpuLight)  return 'medium';
  return 'light';
}

export function memoryBucket(usedPercent) {
  if (usedPercent > 90) return 'critical';
  if (usedPercent > 70) return 'pressured';
  if (usedPercent > 45) return 'moderate';
  return 'comfortable';
}

export function uptimeBucket(seconds) {
  if (seconds < T.uptimeFresh)       return 'fresh';
  if (seconds < T.uptimeYoung)       return 'young';
  if (seconds < T.uptimeTired)       return 'seasoned';
  if (seconds < T.uptimeWeary)       return 'weary';
  return 'heritage';
}

// ── CPU phrases ─────────────────────────────────────────────────────────────

export const cpu = {
  light: [
    v => `the powertrain idles with aristocratic ease at ${v}%.`,
    v => `${v}% — a gentlemen's cruise. The reserves, as ever, held in hand.`,
  ],
  medium: [
    v => `${v}% of capacity brought to bear. The reserves, as ever, held in hand.`,
    v => `the powertrain attends to its duties at ${v}%. Reserves maintained.`,
  ],
  heavy: [
    v => `${v}%. the powertrain's reserves revealed in full.`,
    v => `full engagement: ${v}% of capacity committed. The estate's engine does not refuse.`,
  ],
  critical: [
    v => `${v}%. the powertrain's reserves revealed in full. Thermal counsel advised.`,
    v => `${v}% — all cylinders engaged, without exception. Monitor closely.`,
  ],
};

// ── Memory phrases ──────────────────────────────────────────────────────────

export const memory = {
  comfortable: [
    () => `the memory appointments — ample, as befits the class.`,
    () => `memory at ease. The complement stands largely unencumbered.`,
  ],
  moderate: [
    v => `${v}% of the memory complement engaged.`,
    v => `${v}% — a considered occupation of the memory suite.`,
  ],
  pressured: [
    v => `${v}% of the memory complement engaged. Headroom diminishing.`,
    v => `the memory appointments drawn upon heavily: ${v}%.`,
  ],
  critical: [
    v => `${v}% of the memory complement engaged. The estate strains at capacity.`,
    v => `${v}% — the memory reserves exhausted. Attention warranted at once.`,
  ],
};

// ── Uptime phrases ──────────────────────────────────────────────────────────

export const uptime = {
  fresh: [
    () => `newly commissioned; the machine takes its first turn.`,
    () => `the engine freshly turned over. Gauges still settling.`,
  ],
  young: [
    d => `${d} in service. The running-in period well under way.`,
    d => `early hours: ${d} elapsed since commissioning.`,
  ],
  seasoned: [
    d => `in continuous tenure these ${d} days — the hallmark of a well-kept estate.`,
    d => `${d} days of unbroken operation. The machine acquits itself admirably.`,
  ],
  weary: [
    d => `${d} days in continuous tenure. The engineers note with quiet approval.`,
    d => `${d} uninterrupted days. The kind of service record that earns a plaque.`,
  ],
  heritage: [
    d => `${d} uninterrupted days. The kind of service record that earns a plaque.`,
    d => `${d} days. A tenure of quiet distinction; the logbook grows weighty.`,
  ],
};
