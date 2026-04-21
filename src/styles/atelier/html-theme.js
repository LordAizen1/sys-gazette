import { atelierFonts } from '../../render/html/fonts.js';

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=JetBrains+Mono:wght@400;500&display=swap');`;

export function getAtelierTheme() {
  return {
    title: 'sys-gazette — atelier',
    css: `
${atelierFonts || FONT_IMPORT}

/* ─── Reset ─────────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Tokens — LFA Pearl White palette ──────────────────────────────────── */
:root {
  --bg:          #F5F5F0;
  --bg-section:  #EBEBE6;
  --fg:          #1A1A18;
  --fg-muted:    #8A8A84;
  --fg-mid:      #5A5A54;
  --accent:      #1A1A18;
  --accent-dim:  #8A8A84;
  --accent-alt:  #B0AEA8;
  --danger:      #c84a4a;
  --success:     #3a9e48;
  --border:      rgba(26,26,24,0.15);
  --border-mid:  rgba(26,26,24,0.25);

  --f-display: 'Space Grotesk',     system-ui, sans-serif;
  --f-serif:   'Cormorant Garamond', Georgia, serif;
  --f-mono:    'JetBrains Mono',    'Cascadia Code', 'Fira Code', Consolas, monospace;

  --w: 980px;
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
html, body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--f-display);
  font-size: 15px;
  line-height: 1.65;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.gazette {
  max-width: var(--w);
  margin: 0 auto;
  padding: 2.5rem 3rem 3.5rem;
  position: relative;
}

/* ─── Masthead — LFA instrument cluster readout ──────────────────────────── */
.masthead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0 0.9rem;
  border-top: 2px solid var(--accent);
  background: none;
  margin-bottom: 0.2rem;
}

.masthead-center { text-align: center; flex: 1; }

.masthead-pub {
  font-family: var(--f-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.65em;
  color: var(--accent);
  text-transform: uppercase;
  line-height: 1;
}

.masthead-sub {
  font-family: var(--f-mono);
  font-size: 0.68rem;
  letter-spacing: 0.22em;
  color: var(--fg-muted);
  text-transform: uppercase;
  margin-top: 0.45rem;
}

.masthead-mark {
  font-family: var(--f-mono);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  color: var(--fg-muted);
  text-transform: uppercase;
  white-space: nowrap;
  line-height: 1;
}

/* ─── Rules — hairline dark separators ──────────────────────────────────── */
.rule {
  border: none;
  border-top: 1px solid var(--border);
  margin: 2rem 0;
}
.rule-double {
  border: none;
  border-top: 1px solid var(--border-mid);
  box-shadow: 0 3px 0 0 var(--border-mid);
  margin: 2rem 0;
}

/* ─── Kicker — instrument label ──────────────────────────────────────────── */
.kicker {
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.38em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 0.9rem;
  break-after: avoid;
  -webkit-column-break-after: avoid;
}

/* ─── Headline — "LFA" spread scale ─────────────────────────────────────── */
.headline {
  font-family: var(--f-display);
  color: var(--fg);
  font-weight: 700;
  line-height: 1.05;
  margin-bottom: 0.35rem;
}
.headline-large {
  font-size: 5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 0.95;
  color: var(--accent);
}
.headline-normal { font-size: 1.6rem; }

/* ─── Dek — spec subtitle ────────────────────────────────────────────────── */
.dek {
  font-family: var(--f-display);
  font-size: 0.85rem;
  letter-spacing: 0.06em;
  color: var(--fg-muted);
  margin-bottom: 0.4rem;
  line-height: 1.7;
}

/* ─── Body text ──────────────────────────────────────────────────────────── */
.paragraph, .lede {
  font-family: var(--f-serif);
  font-size: 1.05rem;
  line-height: 1.85;
  color: var(--fg-mid);
  max-width: 68ch;
  margin-bottom: 0.5rem;
  font-weight: 300;
}
.paragraph-right, .lede-right {
  text-align: right;
  margin-left: auto;
  max-width: 68ch;
}

/* ─── Spec rows — telemetry readout ─────────────────────────────────────── */
.spec-block {
  border-left: 1px solid var(--border-mid);
  padding-left: 1rem;
  margin-bottom: 0.15rem;
}

.spec-block-title {
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.22em;
  color: var(--accent-dim);
  text-transform: uppercase;
  margin-bottom: 0.7rem;
}

.spec-row {
  display: flex;
  align-items: baseline;
  padding: 0.5rem 0;
}

.spec-label {
  font-family: var(--f-mono);
  font-size: 0.75rem;
  letter-spacing: 0.22em;
  color: var(--accent-dim);
  text-transform: uppercase;
  flex: 0 0 10rem;
  padding-right: 1rem;
  line-height: 1.4;
}

.spec-value {
  font-family: var(--f-mono);
  font-size: 0.9rem;
  color: var(--fg);
  flex: 1;
  line-height: 1.4;
}

/* ─── Progress bar — fuel gauge strip ───────────────────────────────────── */
.spec-entry { break-inside: avoid; }
.bar {
  height: 3px;
  background: var(--border-mid);
  border-radius: 0;
  margin-top: 0.4rem;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: var(--accent-dim);
  border-radius: 0;
}
.bar-danger .bar-fill { background: var(--danger); }

/* ─── Two-column spec block ──────────────────────────────────────────────── */
.spec-block-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3.5rem;
  align-items: start;
}

.spec-block-right {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 1.02rem;
  font-weight: 300;
  line-height: 1.9;
  color: var(--fg-mid);
  border-left: 1px solid var(--border-mid);
  padding-left: 2.5rem;
}

.spec-block-right p + p { margin-top: 0.7rem; }

/* ─── Pull-quote — Akio Toyoda's voice, centered ────────────────────────── */
.pull-quote {
  text-align: center;
  padding: 1.4rem 2rem;
  margin: 1.6rem 0;
}
.pull-quote::before {
  content: '—';
  display: block;
  font-family: var(--f-mono);
  font-size: 0.6rem;
  color: var(--accent);
  letter-spacing: 0.2em;
  margin-bottom: 0.8rem;
}
.pull-quote p {
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 1.3rem;
  font-weight: 300;
  color: var(--fg-mid);
  line-height: 1.75;
  max-width: 56ch;
  margin: 0 auto;
}
.pull-quote cite {
  display: block;
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  color: var(--fg-muted);
  font-style: normal;
  margin-top: 0.8rem;
  text-transform: uppercase;
  color: var(--accent-dim);
}

/* ─── Callout ────────────────────────────────────────────────────────────── */
.callout {
  border: 1px solid var(--danger);
  padding: 1.4rem 2rem;
  text-align: center;
  margin: 1.8rem 0;
  background: rgba(200, 74, 74, 0.03);
}
.callout-anchor {
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.28em;
  color: var(--danger);
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  opacity: 0.65;
}
.callout-label {
  font-family: var(--f-display);
  font-weight: 600;
  font-size: 1.2rem;
  color: var(--danger);
  letter-spacing: 0.04em;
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
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.22em;
  color: var(--fg-muted);
  text-transform: uppercase;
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
.swatch-n     { color: var(--fg-muted); min-width: 1.4rem; font-size: 0.7rem; }
.swatch-dot   { color: var(--accent);   font-size: 0.42rem; }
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

/* ─── Footer — system footer, almost invisible ───────────────────────────── */
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--f-mono);
  font-size: 0.68rem;
  letter-spacing: 0.18em;
  color: var(--fg-muted);
  text-transform: uppercase;
  padding: 0.6rem 0;
  opacity: 0.6;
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
  font-family: var(--f-mono);
  font-size: 0.78rem;
  color: var(--fg-muted);
  line-height: 1.9;
  letter-spacing: 0.04em;
}
.colophon-fn sup { color: var(--accent-dim); }

/* ─── Designer spec ──────────────────────────────────────────────────────── */
.designer-spec {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  border: 1px solid var(--border-mid);
  padding: 1.8rem 2rem;
}
.designer-spec-theme {
  font-family: var(--f-mono);
  font-size: 0.85rem;
  letter-spacing: 0.28em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 0.7rem;
}
.designer-spec-item {
  font-family: var(--f-serif);
  font-size: 0.9rem;
  color: var(--fg-mid);
  line-height: 1.9;
  font-weight: 300;
}

/* ─── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 700px) {
  .spec-block-two-col,
  .designer-spec         { grid-template-columns: 1fr; gap: 1.5rem; }
  .spec-block-right      { border-left: none; padding-left: 0; border-top: 1px solid var(--border); padding-top: 1.2rem; }
  .headline-large        { font-size: 3rem; }
  .gazette               { padding: 2rem 1.2rem 3rem; }
}

/* ─── Magazine layout ────────────────────────────────────────────────────── */
html, body { background: #E8E7E2; }
.gazette {
  background: #F5F5F0;
  box-shadow: 0 6px 60px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.10);
  margin: 1.5rem auto;
}
.gazette-body--cols-2 {
  column-count: 2;
  column-gap: 2.5rem;
  column-rule: 1px solid var(--border);
  padding-top: 0.5rem;
}
.spec-block, .callout, .swatch-grid, .pull-quote {
  break-inside: avoid;
}
    `,
  };
}
