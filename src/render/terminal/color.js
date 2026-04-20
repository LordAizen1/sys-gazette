const NO_COLOR    = process.env.NO_COLOR !== undefined || !process.stdout.isTTY;
const colorterm   = process.env.COLORTERM?.toLowerCase();
const TRUECOLOR   = !NO_COLOR && (colorterm === 'truecolor' || colorterm === '24bit');

export function ansi(code) {
  return NO_COLOR ? '' : `\x1b[${code}m`;
}

export const reset  = () => ansi(0);
export const bold   = (s) => `${ansi(1)}${s}${ansi(22)}`;
export const italic = (s) => `${ansi(3)}${s}${ansi(23)}`;
export const dim    = (s) => `${ansi(2)}${s}${ansi(22)}`;

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function toAnsi256(r, g, b) {
  return 16 + 36 * Math.round(r / 51) + 6 * Math.round(g / 51) + Math.round(b / 51);
}

export function fg(hex) {
  if (NO_COLOR) return { open: '', close: '' };
  const [r, g, b] = hexToRgb(hex);
  if (TRUECOLOR) return { open: `\x1b[38;2;${r};${g};${b}m`, close: '\x1b[39m' };
  return { open: `\x1b[38;5;${toAnsi256(r, g, b)}m`, close: '\x1b[39m' };
}

export function bg(hex) {
  if (NO_COLOR) return { open: '', close: '' };
  const [r, g, b] = hexToRgb(hex);
  if (TRUECOLOR) return { open: `\x1b[48;2;${r};${g};${b}m`, close: '\x1b[49m' };
  return { open: `\x1b[48;5;${toAnsi256(r, g, b)}m`, close: '\x1b[49m' };
}

export function paint(hex, text) {
  const c = fg(hex);
  return `${c.open}${text}${c.close}`;
}
