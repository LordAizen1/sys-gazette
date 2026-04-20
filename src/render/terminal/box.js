import { stripAnsi } from './layout.js';

export const BOX = {
  h:  '─',
  hd: '═',
  v:  '│',
  vd: '║',
  tl: '┌', tr: '┐', bl: '└', br: '┘',
  ml: '├', mr: '┤', mt: '┬', mb: '┴',
};

export function hRule(width, weight = 'hairline') {
  const char = weight === 'double' ? BOX.hd : BOX.h;
  return char.repeat(width);
}

export function dottedLeader(label, value, width) {
  const gap = width - label.length - value.length - 2;
  const dots = gap > 0 ? ' ' + '·'.repeat(gap) + ' ' : '  ';
  return `${label}${dots}${value}`;
}

export function asterism(width) {
  const star = ' ✦ ';
  const pad = Math.floor((width - star.length) / 2);
  return ' '.repeat(pad) + star;
}
