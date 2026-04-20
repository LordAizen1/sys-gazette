export function wrap(text, width) {
  // Split on newlines first, then wrap each paragraph
  const paragraphs = text.split(/\n/);
  const lines = [];
  for (let pi = 0; pi < paragraphs.length; pi++) {
    const para = paragraphs[pi];
    if (para.trim() === '') {
      lines.push('');
      continue;
    }
    const words = para.split(' ');
    let line = '';
    for (const word of words) {
      if (line.length + (line ? 1 : 0) + word.length > width) {
        if (line) lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

export function padRight(text, width) {
  const visible = stripAnsi(text);
  const pad = Math.max(0, width - visible.length);
  return text + ' '.repeat(pad);
}

export function padLeft(text, width) {
  const visible = stripAnsi(text);
  const pad = Math.max(0, width - visible.length);
  return ' '.repeat(pad) + text;
}

export function center(text, width) {
  const visible = stripAnsi(text);
  const pad = Math.max(0, width - visible.length);
  const left = Math.floor(pad / 2);
  const right = pad - left;
  return ' '.repeat(left) + text + ' '.repeat(right);
}

// Strip ANSI escape codes for length calculations
export function stripAnsi(str) {
  return str.replace(/\x1b\[[0-9;]*m/g, '');
}

export function columns(left, right, totalWidth, leftWidth) {
  const rightWidth = totalWidth - leftWidth - 2;
  const leftLines  = left.length  > leftWidth  ? wrap(left, leftWidth)   : [left];
  const rightLines = right.length > rightWidth ? wrap(right, rightWidth)  : [right];
  const height = Math.max(leftLines.length, rightLines.length);
  const result = [];
  for (let i = 0; i < height; i++) {
    const l = leftLines[i]  || '';
    const r = rightLines[i] || '';
    result.push(padRight(l, leftWidth) + '  ' + r);
  }
  return result;
}
