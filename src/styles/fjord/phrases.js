import { THRESHOLDS as T } from '../../archetype/rules.js';

// All publication names below are entirely fictional. Any resemblance to real
// publications, journals, or media outlets is coincidental and unintentional.

// ── Publication names by domain ──────────────────────────────────────────────

export const publications = {
  performance: [
    'Terminal Quarterly',
    'Process Monthly',
    'The Systems Observer',
    'Latency Report',
    'The Distributed Review',
  ],
  thermal: [
    'Heatsink Gazette',
    'The Thermal Record',
    'Process Monthly',
    'The Systems Observer',
  ],
  storage: [
    'Block Device Bulletin',
    'Filesystems Annual',
    'The Distributed Review',
    'The Systems Observer',
  ],
  network: [
    'Latency Report',
    'The Distributed Review',
    'Process Monthly',
    'The Systems Observer',
  ],
  memory: [
    'Process Monthly',
    'The Systems Observer',
    'Latency Report',
    'The Distributed Review',
  ],
};

// ── Press quotes by subsystem and bucket ─────────────────────────────────────

export const quotes = {
  cpu: {
    light: [
      v => `"Observed at ${v}% — delightfully composed under the prevailing conditions."`,
      v => `"A processor at ${v}% demonstrates characteristic restraint. Commendable."`,
      v => `"At ${v}% utilisation, the unit exhibits a quietude rarely encountered in modern hardware."`,
    ],
    medium: [
      v => `"Sustaining ${v}% with evident composure. The powertrain is fully engaged, yet unruffled."`,
      v => `"${v}% represents the unit operating within its natural register — purposeful, measured."`,
      v => `"Observed at ${v}%: a workload absorbed with the practiced ease of seasoned machinery."`,
    ],
    heavy: [
      v => `"${v}% load presents no visible distress. The unit performs admirably under sustained provocation."`,
      v => `"Unflappable under sustained provocation at ${v}%. A finding that merits notation."`,
      v => `"At ${v}%, one observes not struggle but application — full engagement with the task at hand."`,
    ],
    critical: [
      v => `"${v}% — the processor at its theoretical ceiling. All cores committed. We observe with interest."`,
      v => `"At ${v}%, the unit reaches the upper register. Monitoring is advised by this publication."`,
      v => `"${v}% load: a condition that warrants attention. The unit is performing, though the margin narrows."`,
    ],
  },
  memory: {
    light: [
      v => `"Memory at ${v}% — generous headroom confirmed. The allocation profile is, in a word, spacious."`,
      v => `"${v}% memory engagement: the unit retains considerable reserve. Pleasingly unencumbered."`,
    ],
    medium: [
      v => `"${v}% of the memory pool engaged. Operating within acceptable parameters, this publication notes."`,
      v => `"A utilisation of ${v}% places the system in familiar, well-managed territory."`,
    ],
    pressured: [
      v => `"Memory at ${v}%: the paging risk is elevated. We recommend attentiveness."`,
      v => `"${v}% — a figure that draws scrutiny. The system is managing; the margin, however, is contracting."`,
    ],
    critical: [
      v => `"${v}% memory consumed. Immediate attention is warranted, in the view of this publication."`,
      v => `"At ${v}%, the memory situation demands intervention. We have seldom observed a tighter allocation."`,
    ],
  },
  uptime: {
    fresh: [
      v => `"System newly commissioned at ${v}. Initial operational cycle under way. A clean slate, duly noted."`,
      v => `"${v} into operation: baseline readings are being established. Early form is, as yet, undeclared."`,
    ],
    young: [
      v => `"${v} elapsed since last boot. Early operational phase — the unit is still finding its register."`,
      v => `"At ${v}, the system remains in its formative hours. No anomalies. Quiet confidence."`,
    ],
    seasoned: [
      v => `"${v} days of continuous operation. A commendable service record, this publication observes."`,
      v => `"${v} days uninterrupted — the unit has settled into a rhythm that speaks well of its constitution."`,
    ],
    weary: [
      v => `"${v} days active. Sustained tenure is noted. The uptime figure is, by any measure, respectable."`,
      v => `"After ${v} days, the system continues without incident. We find this admirable."`,
    ],
    heritage: [
      v => `"${v} days unbroken. A commendable operational history — one that merits a line in the record."`,
      v => `"${v} days of uninterrupted service. This publication has rarely encountered such staying power."`,
    ],
  },
  storage: {
    light: [
      v => `"Storage at ${v}% — ample capacity remains. The stowage situation is, by all accounts, comfortable."`,
      v => `"${v}% utilised: the disk presents a spacious disposition. No concerns at this time."`,
    ],
    medium: [
      v => `"At ${v}%, storage is engaged but not encumbered. The allocation profile is orderly."`,
      v => `"${v}% of capacity in use. Within design envelope — this publication notes no cause for alarm."`,
    ],
    heavy: [
      v => `"${v}% utilisation merits attention. The stowage situation is becoming, shall we say, considered."`,
      v => `"At ${v}%, the disk is approaching the upper register. Capacity management is recommended."`,
    ],
    critical: [
      v => `"${v}% — the storage situation is pressing. Immediate capacity review is advised."`,
      v => `"${v}% disk utilisation: a figure this publication regards with some concern."`,
    ],
  },
  network: {
    light: [
      v => `"Network throughput at ${v} — the interface performs with quiet efficiency."`,
      v => `"Comms layer operating nominally. The link is, this publication notes, entirely untroubled."`,
    ],
    medium: [
      v => `"Network activity at ${v} — a workload the interface absorbs without visible effort."`,
      v => `"The comms layer is engaged. Throughput figures are within the established envelope."`,
    ],
    heavy: [
      v => `"Network at ${v}: elevated throughput, yet the interface maintains composure."`,
      v => `"${v} observed on the comms layer. The link is working, and working well."`,
    ],
    critical: [
      v => `"${v} — the network interface is at full stretch. Saturation risk is noted."`,
      v => `"Throughput at ${v}: this publication recommends monitoring the comms layer with care."`,
    ],
  },
};

// ── THE [X] PACKAGE — badge letter and color ─────────────────────────────────

export function packageLetter(edition) {
  switch (edition) {
    case 'incident':      return 'F';
    case 'emergency':     return 'E';
    case 'blackout':      return 'B';
    case 'overheat':      return 'H';
    case 'red-alert':     return 'R';
    case 'cargo-warning': return 'C';
    case 'fresh-boot':    return 'N';
    case 'anniversary':   return 'A';
    case 'busy-day':      return 'D';
    default:              return 'S';
  }
}

export function packageColor(edition) {
  switch (edition) {
    case 'incident':   return '#c84a4a';
    case 'emergency':  return '#c84a4a';
    case 'standard':   return '#3a5f8a';
    default:           return '#6a6a64';
  }
}

// ── Bucket classifiers ───────────────────────────────────────────────────────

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

export function memoryBucket(usedPercent) {
  if (usedPercent > 90) return 'critical';
  if (usedPercent > 70) return 'pressured';
  if (usedPercent > 45) return 'medium';
  return 'light';
}
