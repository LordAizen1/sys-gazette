import * as _fonts from '../../render/html/fonts.js';
const fjordFonts = _fonts.fjordFonts ?? null;

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400&family=JetBrains+Mono:wght@400;500&display=swap');`;

export function getFjordTheme() {
  return {
    title: 'sys-gazette — fjord',
    css: `
${fjordFonts || FONT_IMPORT}

/* ─── Reset ─────────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Tokens — Koenigsegg carbon fibre ───────────────────────────────────── */
:root {
  --bg:          #161618;
  --fg:          #E8E4DC;
  --fg-muted:    #5A5A58;
  --fg-mid:      #8A8880;
  --border:      rgba(232,228,220,0.10);
  --accent:      #E8E4DC;
  --accent-gold: #E3B80F;
  --danger:      #C83E29;
  --blue:        #1A377A;

  --f-display: 'DM Sans', system-ui, sans-serif;
  --f-body:    'DM Sans', system-ui, sans-serif;
  --f-mono:    'JetBrains Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace;

  --w: 960px;
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
html, body {
  background-color: #161618;
  color: var(--fg);
  font-family: var(--f-body);
  font-size: 15px;
  line-height: 1.75;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.gazette {
  max-width: var(--w);
  margin: 0 auto;
  padding: 3rem 5rem 4rem;
  position: relative;
}

/* ─── Masthead ───────────────────────────────────────────────────────────── */
.masthead {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0 2rem;
}

.masthead-center { text-align: center; flex: 1; }

.masthead-pub {
  font-family: var(--f-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.55em;
  color: var(--fg);
  text-transform: uppercase;
  line-height: 1;
}

.masthead-sub {
  font-family: var(--f-display);
  font-size: 0.68rem;
  letter-spacing: 0.22em;
  color: var(--fg-muted);
  text-transform: uppercase;
  margin-top: 0.6rem;
}

.masthead-mark {
  font-family: var(--f-display);
  font-size: 0.65rem;
  letter-spacing: 0.14em;
  color: var(--fg-muted);
  text-transform: uppercase;
  white-space: nowrap;
  padding-top: 0.3rem;
  line-height: 1;
}

/* ─── Rules ──────────────────────────────────────────────────────────────── */
.rule {
  border: none;
  border-top: 1px solid var(--border);
  margin: 2.5rem 0;
}

.rule-double {
  border-top: 1px solid var(--border);
  box-shadow: 0 3px 0 0 var(--border);
  margin: 3rem 0;
}

/* ─── Kicker ─────────────────────────────────────────────────────────────── */
.kicker {
  font-family: var(--f-display);
  font-size: 0.72rem;
  letter-spacing: 0.42em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 1.2rem;
  break-after: avoid;
  -webkit-column-break-after: avoid;
}

/* ─── Headline ───────────────────────────────────────────────────────────── */
.headline {
  font-family: var(--f-display);
  color: var(--fg);
  font-weight: 700;
  line-height: 1.0;
  margin-bottom: 0.5rem;
}

.headline-large {
  font-size: 4.5rem;
  letter-spacing: -0.02em;
  font-weight: 700;
  line-height: 1.0;
}

.headline-normal { font-size: 1.55rem; letter-spacing: -0.01em; }

/* ─── Dek ────────────────────────────────────────────────────────────────── */
.dek {
  font-family: var(--f-display);
  font-size: 0.85rem;
  letter-spacing: 0.1em;
  color: var(--fg-muted);
  margin-bottom: 1.6rem;
  line-height: 1.7;
  text-transform: uppercase;
}

/* ─── Body text ──────────────────────────────────────────────────────────── */
.paragraph, .lede {
  font-family: var(--f-body);
  font-size: 1rem;
  line-height: 1.85;
  color: var(--fg);
  max-width: 68ch;
  margin-bottom: 0.85rem;
}

.paragraph-right, .lede-right {
  text-align: right;
  margin-left: auto;
  max-width: 68ch;
}

/* ─── Spec rows ──────────────────────────────────────────────────────────── */
.spec-block { margin-bottom: 0.25rem; }

.spec-block-title {
  font-family: var(--f-display);
  font-size: 0.72rem;
  letter-spacing: 0.3em;
  color: var(--fg-muted);
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.spec-row {
  display: flex;
  align-items: baseline;
  padding: 0.7rem 0;
}

.spec-label {
  font-family: var(--f-display);
  font-weight: 400;
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: var(--fg-muted);
  text-transform: uppercase;
  flex: 0 0 9rem;
  padding-right: 1.5rem;
  line-height: 1.4;
}

.spec-value {
  font-family: var(--f-display);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--fg);
  flex: 1;
  line-height: 1.4;
}

/* ─── Progress bar ───────────────────────────────────────────────────────── */
.spec-entry { break-inside: avoid; }
.bar {
  height: 1px;
  background: var(--border);
  margin-top: 0.6rem;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--fg-mid);
}

.bar-danger .bar-fill { background: var(--accent); }

/* ─── Two-column spec block ──────────────────────────────────────────────── */
.spec-block-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: start;
}

.spec-block-right {
  font-family: var(--f-body);
  font-size: 0.92rem;
  font-weight: 300;
  line-height: 1.9;
  color: var(--fg-muted);
  padding-left: 2rem;
}

.spec-block-right p + p { margin-top: 0.85rem; }

/* ─── Pull-quote ─────────────────────────────────────────────────────────── */
.pull-quote {
  padding: 2rem 0;
  margin: 2rem 0;
  text-align: center;
}

.pull-quote p {
  font-family: var(--f-display);
  font-style: italic;
  font-size: 1.05rem;
  font-weight: 400;
  color: var(--fg);
  line-height: 1.8;
  max-width: 55ch;
  margin: 0 auto;
}

.pull-quote cite {
  display: block;
  font-family: var(--f-display);
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  color: var(--fg-muted);
  font-style: normal;
  margin-top: 1rem;
  text-transform: uppercase;
}

/* ─── Callout ────────────────────────────────────────────────────────────── */
.callout {
  border: 1px solid var(--border);
  padding: 2rem 2.5rem;
  text-align: center;
  margin: 2.5rem 0;
}

.callout-anchor {
  font-family: var(--f-display);
  font-size: 0.72rem;
  letter-spacing: 0.3em;
  color: var(--fg-muted);
  text-transform: uppercase;
  margin-bottom: 0.6rem;
}

.callout-label {
  font-family: var(--f-display);
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--fg);
  letter-spacing: -0.01em;
}

.callout-sublabel {
  font-family: var(--f-display);
  font-size: 0.78rem;
  color: var(--fg-muted);
  margin-top: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* ─── Swatch grid ────────────────────────────────────────────────────────── */
.swatch-grid-title {
  font-family: var(--f-display);
  font-size: 0.72rem;
  letter-spacing: 0.3em;
  color: var(--fg-muted);
  text-transform: uppercase;
  margin-bottom: 1.2rem;
}

.swatch-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 0.7rem 1.5rem;
}

.swatch-item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--f-display);
  font-size: 0.8rem;
}

.swatch-n    { color: var(--fg-muted); min-width: 1.4rem; font-size: 0.7rem; }
.swatch-dot  { color: var(--fg-muted); font-size: 0.38rem; }
.swatch-label { color: var(--fg); font-weight: 500; }

/* ─── Badge ──────────────────────────────────────────────────────────────── */
.badge {
  display: block;
  font-family: var(--f-display);
  font-size: 0.75rem;
  letter-spacing: 0.55em;
  color: var(--fg-muted);
  text-align: center;
  text-transform: uppercase;
  padding: 5rem 0 4.5rem;
  line-height: 1;
}

.badge-accent {
  display: block;
  font-family: var(--f-display);
  font-size: 9rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--accent);
  line-height: 0.85;
  margin: 1.4rem 0;
}

/* ─── Designer spec ──────────────────────────────────────────────────────── */
.designer-spec {
  font-family: var(--f-display);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  color: var(--fg-muted);
  text-transform: uppercase;
  line-height: 2;
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--f-display);
  font-size: 0.68rem;
  letter-spacing: 0.25em;
  color: var(--fg-muted);
  text-transform: uppercase;
  padding: 0.7rem 0;
}

/* ─── Brand mark ────────────────────────────────────────────────────────── */
.brand-logo {
  text-align: center;
  padding: 1.5rem 0 0.5rem;
  color: var(--fg);
  opacity: 0.18;
}
.brand-logo svg { width: 64px; height: 64px; }

/* ─── Colophon ───────────────────────────────────────────────────────────── */
.colophon {
  font-family: var(--f-display);
  font-size: 0.78rem;
  color: var(--fg-muted);
  line-height: 1.9;
  letter-spacing: 0.05em;
}

/* ─── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 700px) {
  .spec-block-two-col { grid-template-columns: 1fr; gap: 2.5rem; }
  .spec-block-right   { padding-left: 0; padding-top: 1.5rem; border-top: 1px solid var(--border); }
  .headline-large     { font-size: 2.6rem; }
  .gazette            { padding: 3rem 1.8rem 5rem; }
  .pull-quote         { padding: 1.5rem 0; }
  .badge-accent       { font-size: 5.5rem; }
}

/* ─── Magazine layout ────────────────────────────────────────────────────── */
html, body { background-color: #171A21; }
.gazette {
  background-color: rgb(32, 32, 32);
  background-image:
    linear-gradient(45deg, black 25%, transparent 25%, transparent 75%, black 75%, black),
    linear-gradient(45deg, black 25%, transparent 25%, transparent 75%, black 75%, black),
    linear-gradient(to bottom, rgb(8, 8, 8), rgb(32, 32, 32));
  background-size:     10px 10px, 10px 10px, 10px 5px;
  background-position: 0px 0px,   5px 5px,   0px 0px;
  box-shadow: 0 6px 60px rgba(0,0,0,0.80), 0 2px 8px rgba(0,0,0,0.50);
  margin: 1.5rem auto;
}
.gazette-body--cols-2 {
  column-count: 2;
  column-gap: 3rem;
  column-rule: 1px solid var(--border);
  padding-top: 0.5rem;
}
.spec-block, .callout, .swatch-grid, .pull-quote {
  break-inside: avoid;
}
    `,
  };
}
