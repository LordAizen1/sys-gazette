import { hRule, dottedLeader, asterism } from './box.js';
import { paint, bold, italic, dim, reset } from './color.js';
import { wrap, padRight, padLeft, center, stripAnsi, columns } from './layout.js';
import { tokens as atelierTokens } from '../../styles/atelier/tokens.js';

const W = process.stdout.columns || 80;

function resolveTokens(style) {
  // Each style will export its own tokens; for now only atelier is wired.
  return atelierTokens;
}

function renderBlock(block, tok, width) {
  const lines = [];

  switch (block.kind) {
    case 'masthead': {
      const pub  = bold(paint(tok.palette.accent, block.publication));
      const mid  = dim(block.date);
      const left = block.leftMark  ? dim(block.leftMark)  : '';
      const right= block.rightMark ? dim(block.rightMark) : '';
      // left mark | publication centered | right mark
      const pubVisible = stripAnsi(block.publication);
      const avail = width - stripAnsi(block.leftMark || '').length - stripAnsi(block.rightMark || '').length - 2;
      const pubPadded = center(pub, avail);
      lines.push(`${left} ${pubPadded} ${right}`);
      lines.push(center(dim(block.issue + '  ·  ' + block.date), width));
      break;
    }

    case 'rule':
      lines.push(paint(tok.palette.fgMuted, hRule(width, block.weight)));
      break;

    case 'space':
      for (let i = 0; i < (block.size || 1); i++) lines.push('');
      break;

    case 'kicker':
      lines.push(paint(tok.palette.accent, block.text.toUpperCase()));
      break;

    case 'headline': {
      const text = block.weight === 'bold' ? bold(paint(tok.palette.fg, block.text)) : block.text;
      if (block.size === 'large') {
        lines.push('');
        lines.push(text);
        lines.push('');
      } else {
        lines.push(text);
      }
      break;
    }

    case 'dek':
      lines.push(dim(block.text));
      break;

    case 'lede': {
      const wrapped = wrap(block.text, width);
      if (block.align === 'right') {
        wrapped.forEach(l => lines.push(padLeft(l, width)));
      } else {
        wrapped.forEach(l => lines.push(l));
      }
      break;
    }

    case 'paragraph': {
      const wrapped = wrap(block.text, width);
      if (block.align === 'right') {
        wrapped.forEach(l => lines.push(padLeft(l, width)));
      } else {
        wrapped.forEach(l => lines.push(l));
      }
      break;
    }

    case 'spec': {
      const val = paint(tok.palette.fg, String(block.value));
      if (block.leader) {
        lines.push(dottedLeader(block.label, String(block.value), width));
      } else {
        lines.push(columns(paint(tok.palette.fgMuted, block.label), val, width, 18));
      }
      break;
    }

    case 'spec-block': {
      if (block.title) lines.push(bold(block.title));

      if (block.layout === 'two-column' && block.prose) {
        // left: spec rows | right: prose paragraph
        const leftWidth  = Math.floor(width * 0.46);
        const rightWidth = width - leftWidth - 2;
        // Each row may wrap if the value is long
        const leftLines = block.rows.flatMap(r => {
          const labelPart = padRight(r.label, 12);
          const full = `${labelPart}  ${r.value}`;
          if (full.length <= leftWidth) return [full];
          // wrap value onto continuation lines
          const valLines = wrap(r.value, leftWidth - 14);
          return valLines.map((vl, i) =>
            i === 0
              ? `${labelPart}  ${vl}`
              : `${''.padEnd(14)}${vl}`
          );
        });
        const rightLines = wrap(block.prose, rightWidth);
        const height = Math.max(leftLines.length, rightLines.length);
        for (let i = 0; i < height; i++) {
          const lRaw = leftLines[i] || '';
          // Colorize label portion (first 14 chars) in fgMuted
          const lColored = lRaw.length > 0
            ? paint(tok.palette.fgMuted, lRaw.slice(0, 14)) + paint(tok.palette.fg, lRaw.slice(14))
            : '';
          const l = padRight(lColored, leftWidth + (lColored.length - stripAnsi(lColored).length));
          const r = rightLines[i] || '';
          lines.push(`${l}  ${r}`);
        }
      } else {
        block.rows.forEach(r => {
          const label = padRight(paint(tok.palette.fgMuted, r.label), 20);
          const value = paint(tok.palette.fg, r.value);
          lines.push(`${label}  ${value}`);
        });
      }
      break;
    }

    case 'pull-quote': {
      const bar = paint(tok.palette.accent, '▎');
      const wrapped = wrap(block.text, width - 4);
      wrapped.forEach(l => lines.push(`${bar}  ${italic(l)}`));
      if (block.attribution) {
        lines.push(`   ${dim('— ' + block.attribution)}`);
      }
      break;
    }

    case 'callout': {
      const border = paint(tok.palette.danger, hRule(width, 'double'));
      lines.push(border);
      lines.push(bold(paint(tok.palette.danger, center(block.anchor, width))));
      lines.push(center(paint(tok.palette.fg, block.label), width));
      if (block.sublabel) lines.push(center(dim(block.sublabel), width));
      lines.push(border);
      break;
    }

    case 'swatch-grid': {
      if (block.title) lines.push(dim(block.title));
      const cols = 4;
      const colW = Math.floor(width / cols);
      for (let i = 0; i < block.items.length; i += cols) {
        const row = block.items.slice(i, i + cols);
        lines.push(
          row.map(item =>
            padRight(`${dim(String(item.n).padStart(2, '0'))}  ${paint(tok.palette.accent, item.sample)}  ${item.label}`, colW)
          ).join('')
        );
      }
      break;
    }

    case 'badge': {
      const text = block.text.replace(block.accentChar,
        paint(block.accentColor || tok.palette.accent, block.accentChar));
      lines.push(center(`─── ${text} ───`, width));
      break;
    }

    case 'footer': {
      const left  = dim(block.leftMark);
      const mid   = dim(`p. ${block.pageNumber}`);
      const right = dim(block.rightMark);
      const midPad = center(mid, width - stripAnsi(left).length - stripAnsi(right).length);
      lines.push(`${left}${midPad}${right}`);
      break;
    }

    case 'colophon': {
      lines.push(dim(block.attribution));
      if (block.footnotes) {
        block.footnotes.forEach((fn, i) => {
          lines.push(dim(`${i + 1}  ${fn}`));
        });
      }
      break;
    }

    case 'designer-spec': {
      // Two-column named theme spread (belgravia)
      const half = Math.floor(width / 2) - 1;
      const themeL = bold(paint(tok.palette.accent, padRight(block.themeLeft  || '', half)));
      const themeR = bold(paint(tok.palette.accent, block.themeRight || ''));
      lines.push(`${themeL}  ${themeR}`);
      if (block.itemsLeft || block.itemsRight) {
        const lItems = block.itemsLeft  || [];
        const rItems = block.itemsRight || [];
        const h = Math.max(lItems.length, rItems.length);
        for (let i = 0; i < h; i++) {
          const l = padRight(lItems[i] ? `• ${lItems[i]}` : '', half);
          const r = rItems[i] ? `• ${rItems[i]}` : '';
          lines.push(`${l}  ${r}`);
        }
      }
      break;
    }

    default:
      // Unknown block kind — skip silently
      break;
  }

  return lines;
}

export function renderTerminal(blocks, style = 'atelier', widthOverride) {
  const width = widthOverride || W;
  const tok = resolveTokens(style);
  const output = [];

  for (const block of blocks) {
    const lines = renderBlock(block, tok, width);
    output.push(...lines);
  }

  return output.join('\n');
}
