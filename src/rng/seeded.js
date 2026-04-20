// mulberry32 — fast, good distribution, deterministic
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = seed + 0x6d2b79f5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeRng(date, hostname, styleName, seedOverride) {
  const seed = seedOverride !== undefined
    ? Number(seedOverride)
    : hashStr(`${date}|${hostname}|${styleName}`);
  const rng = mulberry32(seed);
  rng.seed = seed;
  return rng;
}
