export function formatBytes(bytes) {
  if (bytes >= 1e12) return `${(bytes / 1e12).toFixed(1)} TB`;
  if (bytes >= 1e9)  return `${(bytes / 1e9).toFixed(1)} GB`;
  if (bytes >= 1e6)  return `${(bytes / 1e6).toFixed(1)} MB`;
  return `${(bytes / 1e3).toFixed(0)} KB`;
}

export function formatUptime(seconds) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function formatUptimeDays(seconds) {
  return Math.floor(seconds / 86400);
}

export function formatPercent(n) {
  return `${Math.round(n)}%`;
}

// Distributes remainder spaces from the left to avoid visual rivers.
export function justifyLine(text, width) {
  const words = text.split(' ');
  if (words.length === 1) return text.padEnd(width);
  const totalSpaces = width - words.reduce((s, w) => s + w.length, 0);
  const gaps = words.length - 1;
  const base = Math.floor(totalSpaces / gaps);
  let rem = totalSpaces % gaps;
  return words.reduce((line, word, i) => {
    if (i === 0) return word;
    const spaces = base + (rem-- > 0 ? 1 : 0);
    return line + ' '.repeat(spaces) + word;
  });
}
