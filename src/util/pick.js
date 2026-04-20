export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}
