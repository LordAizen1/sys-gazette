import { belgraviaFonts } from '../../render/html/fonts.js';

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=JetBrains+Mono:wght@400;500&display=swap');`;

export function getBelgraviaTheme() {
  return {
    title: 'sys-gazette — belgravia',
    css: `
${belgraviaFonts || FONT_IMPORT}

/* ─── Reset ──────────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
:root {
  --bg:           #005030;
  --fg:           #F5F0E8;
  --fg-muted:     rgba(245,240,232,0.45);
  --fg-mid:       rgba(245,240,232,0.72);
  --accent:       #F5F0E8;
  --accent-warm:  #006840;
  --accent-light: #7AAF9A;
  --border:       rgba(245,240,232,0.16);
  --border-mid:   rgba(245,240,232,0.28);

  --f-display: 'Lora', Georgia, serif;
  --f-body:    'Lora', Georgia, serif;
  --f-mono:    'JetBrains Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace;
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
html, body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--f-body);
  font-size: 15px;
  line-height: 1.7;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.gazette {
  max-width: 960px;
  margin: 0 auto;
  padding: 2.5rem 2.5rem 3.5rem;
  position: relative;
}

/* ─── Masthead ───────────────────────────────────────────────────────────── */
.masthead {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0 1.2rem;
}

.masthead-center { text-align: center; flex: 1; }

.masthead-pub {
  font-family: var(--f-display);
  font-style: italic;
  font-size: 2.2rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--accent-light);
  line-height: 1;
}

.masthead-sub {
  font-family: var(--f-mono);
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  color: var(--fg-muted);
  margin-top: 0.5rem;
}

.masthead-mark {
  font-family: var(--f-mono);
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  color: var(--fg-muted);
  white-space: nowrap;
  padding-top: 0.4rem;
  line-height: 1;
}

/* ─── Rules ──────────────────────────────────────────────────────────────── */
.rule {
  border: none;
  border-top: 1px solid var(--border);
  margin: 1.8rem 0;
}

/* Plate divider — substitutes for full-bleed photography in the DB11 brochure */
.rule-double {
  border: none;
  margin: 3rem 0;
  position: relative;
  height: 3rem;
  display: flex;
  align-items: center;
}
.rule-double::before {
  content: '';
  position: absolute;
  left: 0; right: 0; top: 50%;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, #1e4a28 20%, #1e4a28 80%, transparent 100%);
}
.rule-double::after {
  content: '';
  position: absolute;
  left: 0; right: 0; top: calc(50% + 4px);
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(30, 74, 40, 0.3) 20%, rgba(30, 74, 40, 0.3) 80%, transparent 100%);
}

/* ─── Kicker ─────────────────────────────────────────────────────────────── */
.kicker {
  font-family: var(--f-display);
  font-variant: small-caps;
  font-size: 0.8rem;
  letter-spacing: 0.18em;
  color: var(--accent);
  text-transform: none;
  margin-bottom: 0.9rem;
  break-after: avoid;
  -webkit-column-break-after: avoid;
  line-height: 1;
}

/* ─── Headline ───────────────────────────────────────────────────────────── */
.headline {
  font-family: var(--f-display);
  color: var(--fg);
  font-weight: 700;
  line-height: 1.05;
  margin-bottom: 0.5rem;
}

.headline-large {
  font-size: 3.4rem;
  letter-spacing: 0.04em;
  font-weight: 700;
}

.headline-normal { font-size: 1.8rem; letter-spacing: 0.02em; }

/* ─── Dek ────────────────────────────────────────────────────────────────── */
.dek {
  font-family: var(--f-mono);
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  color: var(--fg-muted);
  margin-bottom: 0.5rem;
  line-height: 1.7;
}

/* ─── Body text ──────────────────────────────────────────────────────────── */
.lede {
  font-family: var(--f-body);
  font-style: italic;
  font-size: 1.05rem;
  line-height: 1.95;
  color: var(--fg-mid);
  max-width: 70ch;
  margin-bottom: 0.6rem;
}

.paragraph {
  font-family: var(--f-body);
  font-size: 0.95rem;
  line-height: 1.9;
  color: var(--fg-mid);
  max-width: 70ch;
  margin-bottom: 0.6rem;
}

.paragraph-right, .lede-right {
  text-align: right;
  margin-left: auto;
  max-width: 70ch;
}

/* ─── Spec rows ──────────────────────────────────────────────────────────── */
.spec-block { margin-bottom: 1.4rem; }

.spec-block-title {
  font-family: var(--f-display);
  font-variant: small-caps;
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  color: var(--fg-muted);
  margin-bottom: 0.7rem;
}

.spec-row {
  display: flex;
  align-items: baseline;
  padding: 0.42rem 0;
  border-bottom: 1px solid rgba(30, 74, 40, 0.12);
}

.spec-label {
  font-family: var(--f-mono);
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  color: var(--fg-muted);
  text-transform: uppercase;
  flex: 0 0 11rem;
  padding-right: 1rem;
  line-height: 1.5;
}

.spec-value {
  font-family: var(--f-mono);
  font-size: 0.9rem;
  color: var(--fg);
  flex: 1;
  line-height: 1.4;
}

/* ─── Progress bar ───────────────────────────────────────────────────────── */
.spec-entry { break-inside: avoid; }
.bar {
  height: 2px;
  background: rgba(245,240,232,0.22);
  border-radius: 2px;
  margin-top: 0.45rem;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--fg);
  border-radius: 2px;
}

.bar-danger .bar-fill { background: #c84a4a; }

/* ─── Two-column spec block ──────────────────────────────────────────────── */
.spec-block-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5rem;
  align-items: start;
}

.spec-block-right {
  font-family: var(--f-body);
  font-style: italic;
  font-size: 1rem;
  line-height: 1.9;
  color: var(--fg-mid);
  border-left: 1px solid var(--border);
  padding-left: 2.5rem;
}

.spec-block-right p + p { margin-top: 0.7rem; }

/* ─── Pull-quote ─────────────────────────────────────────────────────────── */
.pull-quote {
  border-left: 2px solid #1e4a28;
  padding: 0.7rem 1.5rem;
  margin: 1.4rem 0;
}

.pull-quote p {
  font-family: var(--f-body);
  font-style: italic;
  font-size: 1.05rem;
  color: var(--fg-mid);
  line-height: 1.85;
}

.pull-quote cite {
  display: block;
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  color: var(--fg-muted);
  font-style: normal;
  margin-top: 0.5rem;
  text-transform: uppercase;
}

/* ─── Callout ────────────────────────────────────────────────────────────── */
.callout {
  border: 1px solid #c84a4a;
  padding: 1.4rem 2rem;
  text-align: center;
  margin: 1.8rem 0;
  background: rgba(200, 74, 74, 0.04);
}

.callout-anchor {
  font-family: var(--f-display);
  font-variant: small-caps;
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: #c84a4a;
  margin-bottom: 0.5rem;
  opacity: 0.75;
}

.callout-label {
  font-family: var(--f-display);
  font-weight: 700;
  font-size: 1.2rem;
  color: #c84a4a;
  letter-spacing: 0.03em;
}

.callout-sublabel {
  font-family: var(--f-mono);
  font-size: 0.78rem;
  color: var(--fg-muted);
  margin-top: 0.6rem;
  letter-spacing: 0.06em;
}

/* ─── Swatch grid ────────────────────────────────────────────────────────── */
.swatch-grid-title {
  font-family: var(--f-display);
  font-variant: small-caps;
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  color: var(--fg-muted);
  margin-bottom: 0.9rem;
}

.swatch-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 0.5rem 1.5rem;
}

.swatch-item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--f-mono);
  font-size: 0.8rem;
}

.swatch-n    { color: var(--fg-muted); min-width: 1.4rem; font-size: 0.7rem; }
.swatch-dot  { color: var(--accent-warm); font-size: 0.42rem; }
.swatch-label { color: var(--fg); }

/* ─── Badge ──────────────────────────────────────────────────────────────── */
.badge {
  font-family: var(--f-mono);
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: var(--fg-muted);
  text-align: center;
  padding: 0.6rem 0;
  text-transform: uppercase;
}

.badge-accent { color: var(--accent); font-weight: 600; }

/* ─── Footer ─────────────────────────────────────────────────────────────── */
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--f-mono);
  font-size: 0.68rem;
  letter-spacing: 0.16em;
  color: var(--fg-muted);
  padding: 0.6rem 0;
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
  font-family: var(--f-body);
  font-style: italic;
  font-size: 0.8rem;
  color: var(--fg-muted);
  line-height: 1.9;
}

.colophon-attr {
  font-family: var(--f-display);
  font-variant: small-caps;
  font-style: normal;
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.colophon-fn sup { color: var(--accent-warm); }

/* ─── Designer spec ──────────────────────────────────────────────────────── */
.designer-spec {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border: 1px solid rgba(245,240,232,0.22);
  background: rgba(245,240,232,0.05);
}

.designer-spec-col {
  padding: 1.5rem 2rem;
}

.designer-spec-col:first-child {
  border-right: 1px solid rgba(245,240,232,0.22);
}

.designer-spec-theme {
  font-family: var(--f-display);
  font-style: italic;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--fg);
  letter-spacing: 0.04em;
  margin-bottom: 0.8rem;
  text-transform: none;
}

.designer-spec-item {
  font-family: var(--f-body);
  font-size: 0.78rem;
  line-height: 1.9;
  color: var(--fg-mid);
}

/* ─── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 700px) {
  .spec-block-two-col,
  .designer-spec         { grid-template-columns: 1fr; }
  .designer-spec-col:first-child { border-right: none; border-bottom: 1px solid rgba(245,240,232,0.22); }
  .spec-block-right      { border-left: none; padding-left: 0; border-top: 1px solid var(--border); padding-top: 1.2rem; }
  .headline-large        { font-size: 2.2rem; }
  .gazette               { padding: 2rem 1.2rem 4rem; }
}

/* ─── Magazine layout ────────────────────────────────────────────────────── */
html, body { background: #00281A; }
.gazette {
  background: #005030;
  box-shadow: 0 6px 60px rgba(0,0,0,0.60), 0 2px 8px rgba(0,0,0,0.40);
  margin: 1.5rem auto;
}
.gazette-body--cols-2 {
  column-count: 2;
  column-gap: 3rem;
  column-rule: 1px solid var(--border);
  padding-top: 0.5rem;
}
.callout, .swatch-grid, .pull-quote, .designer-spec, .colophon {
  break-inside: avoid;
}
    `,
  };
}
