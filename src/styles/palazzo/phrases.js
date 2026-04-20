import { THRESHOLDS as T } from '../../archetype/rules.js';

// ── Bucket classifiers ────────────────────────────────────────────────────────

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

// ── CPU phrase pools ──────────────────────────────────────────────────────────

export const cpu = {
  light: [
    v => `The processor settles into its work; ${v}% of available capacity is engaged. Conditions are favourable and thermal margins remain undisturbed.`,
    v => `At ${v}% utilisation the processor operates well within its rated envelope, requiring no intervention from the observer.`,
    v => `Current load stands at ${v}% — a figure that speaks to the composure of the underlying architecture.`,
  ],
  medium: [
    v => `A workload of ${v}% occupies the processor with appropriate seriousness. Performance headroom remains ample.`,
    v => `The processor addresses ${v}% of its rated capacity. This is purposeful work, conducted without distress.`,
    v => `At ${v}% load the machine is engaged but unhurried — a condition the engineer would regard as routine.`,
  ],
  heavy: [
    v => `Under sustained load at ${v}%, thermals remain within the engineer's intended envelope, though the condition warrants observation.`,
    v => `The processor bears ${v}% of its rated burden. Extended operation at this figure merits attention.`,
    v => `${v}% load places the processor in earnest employment. The thermal record should be consulted presently.`,
  ],
  critical: [
    v => `All available cores are committed at ${v}% of rated capacity. This is a state of concentrated exertion; monitoring is advised without delay.`,
    v => `The processor operates at ${v}% — the upper reaches of its performance envelope. The condition is notable.`,
    v => `At ${v}% utilisation the machine presents its full complement of resources to the task. Sustained operation in this register requires careful stewardship.`,
  ],
};

// ── Memory phrase pools ───────────────────────────────────────────────────────

export const memory = {
  comfortable: [
    () => `Memory allocation proceeds without incident. The pool is capacious and requests are accommodated with ease.`,
    v  => `With ${v}% of the memory pool engaged, the system retains generous reserves for any contingency.`,
    () => `The memory pool operates within its designed parameters — a condition that requires no further remark.`,
  ],
  moderate: [
    v => `The memory pool operates at ${v}% of capacity — a considered allocation, well within the design brief.`,
    v => `${v}% memory utilisation represents ordinary and unremarkable occupation of a well-provisioned resource.`,
    v => `Memory allocation stands at ${v}%. The figure is moderate and presents no cause for concern at this time.`,
  ],
  pressured: [
    v => `Memory utilisation at ${v}% approaches the upper boundary of comfortable operation. Reserve capacity is diminishing.`,
    v => `At ${v}%, the memory pool is under some pressure. The prudent administrator will monitor paging activity.`,
    v => `${v}% of the memory pool is committed. Available reserve is limited; allocation patterns merit review.`,
  ],
  critical: [
    v => `Memory consumption at ${v}% constitutes a significant claim upon the available pool. The condition demands immediate attention from the attending engineer.`,
    v => `At ${v}% utilisation the memory pool has little reserve remaining. The prospect of paging activity is elevated.`,
    v => `${v}% memory committed — a figure that leaves scant margin. Remediation is recommended before the next operational cycle.`,
  ],
};

// ── Uptime phrase pools ───────────────────────────────────────────────────────

export const uptime = {
  fresh: [
    () => `Recently commissioned. The operational record has yet to accumulate and baseline readings are being established.`,
    () => `The machine is newly engaged. Initial calibration is under way and the instrument has not yet settled to its characteristic rhythm.`,
  ],
  young: [
    d => `${d} hours elapsed since commissioning — the early operational phase, during which the system acquaints itself with its habitual workload.`,
    d => `${d} hours of continuous service recorded. The machine is in its early tenure and all readings are preliminary.`,
  ],
  seasoned: [
    d => `Operated continuously for ${d} days — a commendable record of unbroken service.`,
    d => `${d} days of continuous operation. The system has demonstrated reliability through the established period.`,
    d => `A tenure of ${d} days speaks to the stability of the underlying configuration. No interruptions noted.`,
  ],
  weary: [
    d => `${d} days of sustained operation. The machine has maintained its post with commendable persistence; a maintenance review may be warranted.`,
    d => `After ${d} days the system continues without interruption — a record that reflects well upon both the engineering and the administrator.`,
  ],
  heritage: [
    d => `${d} days of uninterrupted service. This is an operational record of distinction, deserving formal acknowledgement in the log.`,
    d => `The machine has operated without pause for ${d} days. The instrument has become a fixture; its record is exemplary.`,
  ],
};

// ── Footnote phrase templates ─────────────────────────────────────────────────

export const footnotePhrases = [
  () => `Load measured as percentage of maximum rated TDP.`,
  () => `Temperature recorded at primary sensor; secondary sensors not queried.`,
  () => `Capacity expressed in SI gigabytes (10\u2079 bytes).`,
  () => `Uptime computed from kernel boot timestamp; accuracy is subject to NTP synchronisation.`,
  () => `Disk utilisation calculated against reported filesystem capacity.`,
  () => `Network throughput averaged over the preceding sampling interval.`,
  () => `All readings reflect instantaneous values at time of publication.`,
];
