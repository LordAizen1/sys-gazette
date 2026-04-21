import { e } from './escape.js';
import { getAtelierTheme }   from '../../styles/atelier/html-theme.js';
import { getMonacoTheme }    from '../../styles/monaco/html-theme.js';
import { getFjordTheme }     from '../../styles/fjord/html-theme.js';
import { getPalazzoTheme }   from '../../styles/palazzo/html-theme.js';
import { getBelgraviaTheme } from '../../styles/belgravia/html-theme.js';

const THEMES = {
  atelier:   getAtelierTheme,
  monaco:    getMonacoTheme,
  fjord:     getFjordTheme,
  palazzo:   getPalazzoTheme,
  belgravia: getBelgraviaTheme,
};

function bar(percent, danger = false) {
  const cls = danger ? 'bar bar-danger' : 'bar';
  return `<div class="${cls}"><div class="bar-fill" style="width:${Math.min(100, percent)}%"></div></div>`;
}

function renderBlock(block) {
  switch (block.kind) {

    case 'masthead':
      return `
        <header class="masthead">
          <span class="masthead-mark">${e(block.leftMark || '')}</span>
          <div class="masthead-center">
            <div class="masthead-pub">${e(block.publication)}</div>
            <div class="masthead-sub">${e(block.issue)} &middot; ${e(block.date)}</div>
          </div>
          <span class="masthead-mark">${e(block.rightMark || '')}</span>
        </header>`;

    case 'rule':
      return `<hr class="rule rule-${block.weight || 'hairline'}">`;

    case 'space':
      return `<div style="height:${(block.size || 1) * 1.2}rem"></div>`;

    case 'kicker':
      return `<div class="kicker">${e(block.text)}</div>`;

    case 'headline':
      return `<h1 class="headline headline-${block.size || 'normal'} headline-${block.weight || 'normal'}">${e(block.text)}</h1>`;

    case 'dek':
      return `<div class="dek">${e(block.text)}</div>`;

    case 'lede':
      return `<p class="lede lede-${block.align || 'left'}">${e(block.text)}</p>`;

    case 'paragraph':
      return `<p class="paragraph paragraph-${block.align || 'left'}">${e(block.text)}</p>`;

    case 'spec': {
      const barHtml = block.barPercent !== undefined
        ? bar(block.barPercent, block.barPercent > 90)
        : '';
      const rowHtml = `
        <div class="spec-row ${block.leader ? 'spec-row-leader' : ''}">
          <span class="spec-label">${e(block.label)}</span>
          <span class="spec-value">${e(String(block.value))}</span>
        </div>`;
      return barHtml
        ? `<div class="spec-entry">${rowHtml}${barHtml}</div>`
        : rowHtml;
    }

    case 'spec-block': {
      const titleHtml = block.title
        ? `<div class="spec-block-title">${e(block.title)}</div>`
        : '';

      const rowsHtml = block.rows.map(r => {
        const barHtml = r.barPercent !== undefined
          ? bar(r.barPercent, r.barPercent > 90)
          : '';
        const rowHtml = `
          <div class="spec-row">
            <span class="spec-label">${e(r.label)}</span>
            <span class="spec-value">${e(r.value)}</span>
          </div>`;
        return barHtml
          ? `<div class="spec-entry">${rowHtml}${barHtml}</div>`
          : rowHtml;
      }).join('');

      if (block.layout === 'two-column' && block.prose) {
        const proseHtml = block.prose
          .split('\n\n')
          .filter(p => p.trim())
          .map(p => `<p>${e(p.trim())}</p>`)
          .join('');
        return `
          <div class="spec-block-two-col">
            <div class="spec-block-left">${titleHtml}${rowsHtml}</div>
            <div class="spec-block-right">${proseHtml}</div>
          </div>`;
      }

      return `<div class="spec-block">${titleHtml}${rowsHtml}</div>`;
    }

    case 'pull-quote':
      return `
        <blockquote class="pull-quote pull-quote-${block.style || 'editor'}">
          <p>${e(block.text)}</p>
          ${block.attribution ? `<cite>&mdash; ${e(block.attribution)}</cite>` : ''}
        </blockquote>`;

    case 'callout':
      return `
        <div class="callout">
          <div class="callout-anchor">${e(block.anchor)}</div>
          <div class="callout-label">${e(block.label)}</div>
          ${block.sublabel ? `<div class="callout-sublabel">${e(block.sublabel)}</div>` : ''}
        </div>`;

    case 'swatch-grid':
      return `
        <div class="swatch-grid">
          ${block.title ? `<div class="swatch-grid-title">${e(block.title)}</div>` : ''}
          <div class="swatch-items">
            ${block.items.map(item => `
              <div class="swatch-item">
                <span class="swatch-n">${String(item.n).padStart(2, '0')}</span>
                <span class="swatch-dot">&#9679;</span>
                <span class="swatch-label">${e(item.label)}</span>
              </div>`).join('')}
          </div>
        </div>`;

    case 'badge': {
      const safeText = e(block.text);
      const safeChar = e(block.accentChar);
      const highlighted = safeText.replace(safeChar, `<span class="badge-accent">${safeChar}</span>`);
      return `<div class="badge">${highlighted}</div>`;
    }

    case 'footer':
      return `
        <footer class="footer">
          <span>${e(block.leftMark)}</span>
          <span>p.&thinsp;${e(String(block.pageNumber))}</span>
          <span>${e(block.rightMark)}</span>
        </footer>`;

    case 'colophon':
      return `
        <div class="colophon">
          <div class="colophon-attr">${e(block.attribution)}</div>
          ${(block.footnotes || []).map((fn, i) => `
            <div class="colophon-fn"><sup>${i + 1}</sup>&ensp;${e(fn)}</div>`).join('')}
        </div>`;

    case 'hero-svg':
      return `<div class="brand-logo">${block.svg}</div>`;

    case 'designer-spec':
      return `
        <div class="designer-spec">
          <div class="designer-spec-col">
            <div class="designer-spec-theme">${e(block.themeLeft || '')}</div>
            ${(block.itemsLeft || []).map(item => `<div class="designer-spec-item">&bull; ${e(item)}</div>`).join('')}
          </div>
          <div class="designer-spec-col">
            <div class="designer-spec-theme">${e(block.themeRight || '')}</div>
            ${(block.itemsRight || []).map(item => `<div class="designer-spec-item">&bull; ${e(item)}</div>`).join('')}
          </div>
        </div>`;

    default:
      return '';
  }
}

export function renderHtml(blocks, style = 'atelier') {
  const themeGetter = THEMES[style];
  if (!themeGetter) throw new Error(`No HTML theme for style: "${style}"`);
  const { css, title = 'sys-gazette' } = themeGetter();

  const sectionIdx = blocks.findIndex(b => b.kind === 'section-start');
  let body;
  if (sectionIdx === -1) {
    body = blocks.map(b => renderBlock(b)).join('\n');
  } else {
    const cols = blocks[sectionIdx].columns ?? 2;
    const headerHtml = blocks.slice(0, sectionIdx).map(b => renderBlock(b)).join('\n');
    const bodyHtml   = blocks.slice(sectionIdx + 1).map(b => renderBlock(b)).join('\n');
    body = `<div class="gazette-header">${headerHtml}</div><div class="gazette-body gazette-body--cols-${cols}">${bodyHtml}</div>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${e(title)}</title>
  <style>
${css}
  </style>
</head>
<body>
  <div class="gazette">
    ${body}
  </div>
</body>
</html>`;
}
