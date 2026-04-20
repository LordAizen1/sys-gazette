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
  if (seconds < T.uptimeTired)       return 'tired';
  if (seconds < T.uptimeAnniversary) return 'weary';
  return 'broken';
}

// ── CPU phrase pools ──────────────────────────────────────────────────────────

export const cpu = {
  light: [
    v => `comfortable. ${v} percent. nothing to hide.`,
    v => `the processor was at ease. ${v} percent — a Sunday morning in a city that hadn't woken up yet.`,
    v => `quiet. ${v} percent load. the kind of quiet that makes you nervous.`,
  ],
  medium: [
    v => `the processor was working. ${v} percent and steady. not sweating yet, but aware.`,
    v => `${v} percent. sustained. a man with somewhere to be and no particular hurry getting there.`,
    v => `mid-range load. ${v} percent. the machine had a pulse and wasn't hiding it.`,
  ],
  heavy: [
    v => `the processor was sweating bullets. ${v} percent and climbing.`,
    v => `${v} percent load. all cores leaning into it. the machine was burning daylight fast.`,
    v => `heavy. ${v} percent. i lit a cigarette and watched the cores grind.`,
  ],
  critical: [
    v => `${v} percent. everything committed. the machine had nothing left in reserve.`,
    v => `critical load. ${v} percent across every core. somewhere a fan was screaming.`,
    v => `the numbers didn't lie. ${v} percent. she was running on fumes and sheer stubbornness.`,
  ],
};

// ── Memory phrase pools ───────────────────────────────────────────────────────

export const memory = {
  comfortable: [
    v => `comfortable. ${v} percent. nothing to hide.`,
    v => `memory at ${v} percent. headroom to spare. the machine breathed easy.`,
    v => `${v} percent in. plenty of runway left. i ordered another coffee.`,
  ],
  moderate: [
    v => `${v} percent of memory engaged. holding steady. the way a good liar holds a story.`,
    v => `moderate. ${v} percent. the machine was full but hadn't started lying about it yet.`,
    v => `memory at ${v} percent. not worried. not comfortable either.`,
  ],
  pressured: [
    v => `${v} percent memory. the seams were starting to show.`,
    v => `pressure. ${v} percent. the machine was deciding what it could afford to forget.`,
    v => `${v} percent in memory. things were getting crowded in there. you could feel it.`,
  ],
  critical: [
    v => `${v} percent memory consumed. she was running out of room and she knew it.`,
    v => `critical. ${v} percent. paging risk. the machine was eating itself alive.`,
    v => `${v} percent. memory maxed. i'd seen that look before. it never ended well.`,
  ],
};

// ── Uptime phrase pools ───────────────────────────────────────────────────────

export const uptime = {
  fresh: [
    t => `fresh boot. ${t} elapsed. still warm from the restart. no history yet.`,
    t => `${t} since last boot. clean slate. the machine didn't remember anything yet.`,
    t => `just started. ${t} in. the kind of fresh that doesn't last.`,
  ],
  young: [
    d => `${d} days in. still finding its feet.`,
    d => `young. ${d} days of operation. the machine hadn't earned its scars yet.`,
    d => `${d} days uptime. early cycle. everything still crisp around the edges.`,
  ],
  tired: [
    d => `${d} days. the machine was getting tired. you could see it in the numbers.`,
    d => `${d} days without rest. tired but functional. like most things that last.`,
    d => `${d} days running. mid-tenure. not young, not old. just working.`,
  ],
  weary: [
    d => `she'd been awake ${d} days. it showed in her eyes.`,
    d => `${d} days awake. weary. the machine carried the weight of every session.`,
    d => `${d} days. she'd seen things she couldn't unload. the logs held the evidence.`,
  ],
  broken: [
    d => `${d} days. still here. still running. some machines refuse to go quietly.`,
    d => `${d} days uptime. i stopped counting. so had she.`,
    d => `${d} days without a restart. at some point endurance becomes its own kind of problem.`,
  ],
};

// ── Network phrase pools ──────────────────────────────────────────────────────

export const network = {
  active: [
    () => `she was connected. traffic moving in both directions. somebody was listening.`,
    () => `active interface. packets flowing. the machine was talking to someone i hadn't met.`,
    () => `network live. data in, data out. the usual exchange.`,
  ],
  quiet: [
    () => `network present but quiet. the kind of quiet that follows a long conversation.`,
    () => `low traffic. she was listening more than she was saying.`,
    () => `minimal throughput. the machine was conserving. or waiting.`,
  ],
  silent: [
    () => `no active interface. blackout. she was alone in the dark.`,
    () => `network absent. no signal. the machine existed only to itself.`,
    () => `disconnected. i noted it in the log and left it at that.`,
  ],
};

// ── Lede pools — edition-keyed opening paragraphs ─────────────────────────────
// Each entry is a function(snapshot) -> string. The caller picks one.

export const lede = {
  standard: [
    () => `she walked into my office at 0322 hours, fourteen days awake. said she needed a full system report. i pulled up the numbers and poured myself a drink.`,
    () => `it was the kind of machine that didn't ask for help. it just ran. i started the report from the top and worked my way down.`,
    () => `the terminal blinked at me. i blinked back. we'd been doing this dance long enough to know who was going to flinch first.`,
  ],
  'fresh-boot': [
    () => `she came back online like nothing had happened. clean memory, no history, a machine that had forgotten everything it ever knew. i wrote it all down again from scratch.`,
    () => `fresh boot. the machine was innocent again. i gave it five minutes before that changed.`,
    () => `the restart had wiped the slate. she was new. i wasn't. somebody had to remember.`,
  ],
  anniversary: [
    () => `thirty days without going dark. i marked it in the log with a single line and a glass of something cold. she'd earned it.`,
    () => `the machine had been running a month straight. that kind of endurance deserves a mention, even in a field report.`,
    () => `thirty days. no restarts. no crashes. just the long, quiet hum of something that refused to quit.`,
  ],
  incident: [
    () => `something had gone wrong in the service layer. i found the body at 0200, which is when these things always happen. i started the report and didn't stop until i had answers.`,
    () => `services down. i pulled the logs and read them like a confession. the machine had been trying to tell me something for hours.`,
    () => `the alert came in quiet. no fanfare. just a status field that said what it said. i opened the report and started at the beginning.`,
  ],
  overheat: [
    () => `she was running hot. too hot. the kind of heat that leaves marks. i pulled the thermal readings and kept my voice level.`,
    () => `the temperature was a problem. i noted it without emotion and moved through the rest of the numbers the same way.`,
    () => `thermal envelope exceeded. the machine was burning. i wrote it down and kept writing.`,
  ],
  'red-alert': [
    () => `every core was committed. i'd seen machines work hard before, but this was something else. this was all of it, at once, with nothing left over.`,
    () => `she was maxed out. every resource deployed. the machine had made its choices and there was no walking them back now.`,
    () => `critical load across the board. i pulled the report and let the numbers speak. they had a lot to say.`,
  ],
  emergency: [
    () => `the battery was dying. i noted the percentage and the timestamp and kept the prose tight. there wasn't time for anything else.`,
    () => `power reserve critical. she was running out of time in the most literal way possible. i wrote faster.`,
    () => `discharge in progress. the machine was counting down and pretending not to. i wasn't fooled.`,
  ],
  blackout: [
    () => `no network. no signal. the machine existed only to itself, in a room with no exits. i wrote the report anyway. somebody would find it eventually.`,
    () => `disconnected. the interface was gone. i noted it without alarm, which is the only professional response to things you can't fix right now.`,
    () => `she was dark. no active connection. i ran the full report regardless. the numbers didn't care about the network.`,
  ],
  'cargo-warning': [
    () => `the storage was nearly full. she was carrying too much and had been for a while. i wrote it up the way you write up something everyone already knew but nobody wanted to say.`,
    () => `disk capacity critical. the machine was out of room and still taking on weight. i made a note and kept the report moving.`,
    () => `primary storage at the edge. i've seen this before. it starts with a warning and ends with a decision nobody wants to make.`,
  ],
  'busy-day': [
    () => `processes everywhere. more than usual. the machine was working three jobs and not complaining about any of them. i respected that.`,
    () => `elevated process count. the machine was busy in the way that means someone is relying on it for something serious.`,
    () => `high operational tempo. she was running everything at once and making it look easy. i noted it and moved on.`,
  ],
};
