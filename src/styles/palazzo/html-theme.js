import { palazzoFonts } from '../../render/html/fonts.js';

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=JetBrains+Mono:wght@400;500&display=swap');`;

export function getPalazzoTheme() {
  return {
    title: 'sys-gazette — palazzo',
    css: `
${palazzoFonts || FONT_IMPORT}

/* ─── Reset ─────────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
:root {
  --bg:        #C0C0C0;
  --fg:        #1A2732;
  --fg-muted:  #6A7278;
  --silver:    #1A2732;
  --border:    #9A9E9E;
  --bg-subtle: rgba(26,39,50,0.05);

  --f-serif:   'EB Garamond', Georgia, 'Times New Roman', serif;
  --f-display: 'EB Garamond', Georgia, 'Times New Roman', serif;
  --f-mono:    'JetBrains Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace;
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
html, body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--f-serif);
  font-size: 16px;
  line-height: 1.75;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Wide left padding reserves space for the margin kickers */
.gazette {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2.5rem 8rem 3.5rem 10rem;
  position: relative;
}

/* ─── Masthead ───────────────────────────────────────────────────────────── */
.masthead {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0 1rem;
}

.masthead-center { text-align: center; flex: 1; }

.masthead-pub {
  font-family: var(--f-serif);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.45em;
  text-transform: uppercase;
  color: var(--fg);
  line-height: 1;
}

.masthead-sub {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 0.72rem;
  color: var(--fg-muted);
  margin-top: 0.35rem;
  letter-spacing: 0.01em;
}

.masthead-mark {
  font-family: var(--f-serif);
  font-size: 0.65rem;
  color: var(--fg-muted);
  text-transform: none;
  white-space: nowrap;
  padding-top: 0.2rem;
  line-height: 1;
  letter-spacing: 0.02em;
}

/* ─── Rules ──────────────────────────────────────────────────────────────── */
.rule {
  border: none;
  border-top: 1px solid var(--border);
  margin: 2rem 0;
  clear: both;
}

/* Double rule: a thin line, 4px gap, then a second thin line */
.rule-double {
  border: none;
  border-top: 1px solid var(--border);
  box-shadow: 0 4px 0 0 var(--border);
  margin: 2.2rem 0;
  clear: both;
}

/* ─── Kicker — floats into the wide left margin (SLR McLaren brochure) ────── */
/* This is the defining layout feature. Do not soften it. */
.kicker {
  float: left;
  clear: left;
  width: 8rem;
  margin-left: -9.5rem;
  text-align: right;
  padding-right: 1.4rem;
  border-right: 1px solid rgba(122, 118, 112, 0.45);
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 0.72rem;
  color: var(--silver);
  font-weight: 400;
  text-transform: none;
  letter-spacing: 0.01em;
  line-height: 1.55;
  margin-top: 0.4rem;
  margin-bottom: 0;
}

/* ─── Headline ───────────────────────────────────────────────────────────── */
.headline {
  font-family: var(--f-display);
  color: var(--fg);
  font-weight: 600;
  line-height: 1.08;
  margin-bottom: 0.3rem;
  letter-spacing: -0.01em;
}
.headline-normal { font-size: 2.2rem; font-weight: 500; line-height: 1.12; }
.headline-large  { font-size: 4rem;   font-weight: 600; line-height: 1.02; letter-spacing: -0.02em; }
.headline-bold   { font-weight: 600; }

/* ─── Dek ────────────────────────────────────────────────────────────────── */
/* Brochure subtitle — italic Garamond, not mono */
.dek {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 1rem;
  letter-spacing: 0.01em;
  color: var(--fg-muted);
  margin-bottom: 0.4rem;
  line-height: 1.65;
  font-weight: 400;
}

/* ─── Body paragraph ─────────────────────────────────────────────────────── */
.paragraph, .lede {
  font-family: var(--f-serif);
  font-size: 1rem;
  line-height: 1.95;
  color: var(--fg);
  max-width: 70ch;
  margin-bottom: 0.6rem;
}

/* Two-column justified prose — the palazzo body treatment */
.paragraph-left {
  column-count: 2;
  column-gap: 2.8rem;
  text-align: justify;
  hyphens: none;
  max-width: 100%;
}

/* ─── Spec rows ──────────────────────────────────────────────────────────── */
.spec-block { margin-bottom: 1.2rem; }

.spec-block-title {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 0.72rem;
  color: var(--silver);
  margin-bottom: 0.6rem;
  letter-spacing: 0.02em;
}

.spec-row {
  display: flex;
  align-items: baseline;
  padding: 0.42rem 0;
  border-bottom: 1px solid var(--border);
}

/* small-caps labels — like a technical register in an engineering dossier */
.spec-label {
  font-family: var(--f-serif);
  font-variant: small-caps;
  font-size: 0.9rem;
  letter-spacing: 0.06em;
  color: var(--fg-muted);
  flex: 0 0 9rem;
  padding-right: 1rem;
  line-height: 1.4;
}

.spec-value {
  font-family: var(--f-serif);
  font-size: 0.92rem;
  color: var(--fg);
  flex: 1;
  line-height: 1.4;
}

/* ─── Progress bar ───────────────────────────────────────────────────────── */
/* 1px ruled underline — not a pill, not a bar, a line */
.spec-entry {
  break-inside: avoid;
  -webkit-column-break-inside: avoid;
  page-break-inside: avoid;
}
.spec-entry > .spec-row {
  border-bottom: none;
}
.bar {
  height: 1px;
  background: var(--border);
  border-radius: 0;
  margin-top: 0;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: var(--fg-muted);
  border-radius: 0;
}
.bar-danger .bar-fill { background: var(--silver); }

/* ─── Two-column spec block ──────────────────────────────────────────────── */
.spec-block-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5rem;
  align-items: start;
}

/* Right column: italic Garamond prose, thin cream-sepia border */
.spec-block-right {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 0.97rem;
  line-height: 1.95;
  color: var(--fg-muted);
  border-left: 1px solid var(--border);
  padding-left: 2.2rem;
}

.spec-block-right p + p { margin-top: 0.7rem; }

/* ─── Callout (incident) ─────────────────────────────────────────────────── */
.callout {
  border: 1px solid var(--border);
  border-top: 2px solid var(--fg);
  padding: 1.4rem 2rem;
  text-align: center;
  margin: 1.8rem 0;
  background: transparent;
}
.callout-anchor {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 0.72rem;
  color: var(--silver);
  margin-bottom: 0.5rem;
  letter-spacing: 0.03em;
}
.callout-label {
  font-family: var(--f-display);
  font-weight: 600;
  font-size: 1.15rem;
  color: var(--fg);
  letter-spacing: 0.01em;
  line-height: 1.2;
}
.callout-sublabel {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 0.78rem;
  color: var(--fg-muted);
  margin-top: 0.55rem;
  letter-spacing: 0.02em;
}

/* ─── Swatch grid ────────────────────────────────────────────────────────── */
.swatch-grid-title {
  font-family: var(--f-serif);
  font-variant: small-caps;
  font-size: 0.88rem;
  color: var(--fg-muted);
  margin-bottom: 0.9rem;
  letter-spacing: 0.05em;
}
.swatch-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 0.45rem 1.5rem;
}
.swatch-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--f-serif);
  font-size: 0.8rem;
}
.swatch-n    { color: var(--fg-muted); min-width: 1.4rem; font-size: 0.7rem; font-variant: small-caps; }
.swatch-dot  { color: var(--border); font-size: 0.5rem; }
.swatch-label { color: var(--fg); }

/* ─── Badge ──────────────────────────────────────────────────────────────── */
.badge {
  font-family: var(--f-serif);
  font-size: 0.78rem;
  color: var(--fg-muted);
  text-align: center;
  padding: 0.5rem 0;
  font-style: italic;
}
.badge-accent { color: var(--silver); font-style: italic; }

/* ─── Footer — center-justified with · separators, Garamond, muted sepia ── */
.footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.2rem;
  font-family: var(--f-serif);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  color: rgba(106, 100, 88, 0.55);
  padding: 0.6rem 0;
  margin-top: 0.6rem;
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
  font-family: var(--f-serif);
  font-size: 0.78rem;
  color: var(--fg-muted);
  line-height: 1.95;
}
.colophon-attr {
  font-style: italic;
  margin-bottom: 0.4rem;
}
.colophon-fn {
  margin-bottom: 0.1rem;
}
.colophon-fn sup {
  color: var(--silver);
  font-size: 0.6em;
  vertical-align: super;
}

/* ─── Pull-quote — wide indent, italic Garamond, no border ──────────────── */
.pull-quote {
  padding: 0.6rem 0 0.6rem 3rem;
  margin: 1.4rem 0;
}
.pull-quote p {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 1.1rem;
  font-weight: 400;
  color: var(--fg);
  line-height: 1.85;
}
.pull-quote cite {
  display: block;
  font-family: var(--f-serif);
  font-variant: small-caps;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--fg-muted);
  font-style: normal;
  margin-top: 0.5rem;
}

/* ─── Designer spec — serif type, italic headers, engineering dossier feel ── */
.designer-spec {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  border: 1px solid var(--border);
  border-top: 1px solid var(--fg);
  padding: 1.8rem 2rem;
}
.designer-spec-theme {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 0.85rem;
  color: var(--silver);
  margin-bottom: 0.7rem;
  letter-spacing: 0.03em;
}
.designer-spec-item {
  font-family: var(--f-serif);
  font-size: 0.92rem;
  color: var(--fg);
  line-height: 1.9;
}

/* ─── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 800px) {
  .gazette {
    padding: 3rem 2rem 4rem;
  }
  .kicker {
    float: none;
    margin-left: 0;
    width: auto;
    text-align: left;
    padding-right: 0;
    border-right: none;
    color: var(--fg-muted);
    margin-bottom: 0.5rem;
  }
  .spec-block-two-col,
  .designer-spec         { grid-template-columns: 1fr; gap: 1.2rem; }
  .spec-block-right      { border-left: none; padding-left: 0; border-top: 1px solid var(--border); padding-top: 1rem; }
  .headline-large        { font-size: 2.4rem; }
  .headline-normal       { font-size: 1.6rem; }
  .paragraph-left        { column-count: 1; text-align: left; }
}

/* ─── Magazine layout ────────────────────────────────────────────────────── */
html, body { background: #A8A8A8; }
.gazette {
  background: #C0C0C0;
  box-shadow: 0 6px 60px rgba(0,0,0,0.32), 0 2px 8px rgba(0,0,0,0.18);
  margin: 1.5rem auto;
}
.gazette-body--cols-2 {
  column-count: 2;
  column-gap: 2.8rem;
  column-rule: 1px solid var(--border);
  padding-top: 0.5rem;
}
.callout, .swatch-grid, .pull-quote {
  break-inside: avoid;
}
.gazette-body .kicker {
  float: none;
  clear: none;
  margin-left: 0;
  width: auto;
  text-align: left;
  padding-right: 0;
  border-right: none;
  margin-top: 0.9rem;
  margin-bottom: 0.4rem;
  break-after: avoid;
  -webkit-column-break-after: avoid;
}
    `,
  };
}
