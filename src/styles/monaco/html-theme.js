import * as _fonts from '../../render/html/fonts.js';
const monacoFonts = _fonts.monacoFonts ?? null;

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400;1,700&family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=JetBrains+Mono:wght@400;500&display=swap');`;

export function getMonacoTheme() {
  return {
    title: 'sys-gazette — monaco',
    css: `
${monacoFonts || FONT_IMPORT}

/* ─── Reset ─────────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
:root {
  --bg:            #1C4F8A;
  --fg:            #F0EBD8;
  --fg-mid:        #C8D0E0;
  --fg-muted:      rgba(240,235,216,0.35);
  --gold:          #F0EBD8;
  --gold-bright:   #FFFFFF;
  --gold-dim:      #0E2A58;
  --danger:        #FF6B6B;
  --border:        rgba(240,235,216,0.15);
  --border-mid:    rgba(240,235,216,0.28);
  --f-display:     'Playfair Display', Georgia, serif;
  --f-body:        'EB Garamond', Georgia, serif;
  --f-mono:        'JetBrains Mono', Consolas, monospace;
  --w:             960px;
}

/* ─── Page — carbon fibre weave ──────────────────────────────────────────── */
html, body {
  background-color: #1C4F8A;
  background-image:
    repeating-linear-gradient(45deg,  rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 4px),
    repeating-linear-gradient(-45deg, rgba(0,0,0,0.15)       0px, rgba(0,0,0,0.15)      1px, transparent 1px, transparent 4px);
  background-size: 4px 4px;
  color: #e8d498;
  font-family: var(--f-body);
  font-size: 15px;
  line-height: 1.7;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

/* ─── Gazette wrapper + side capsule ────────────────────────────────────── */
.gazette {
  max-width: var(--w);
  margin: 0 auto;
  padding: 2.5rem 3rem 3.5rem;
  position: relative;
}

/* The "MONACO" vertical strip on the right edge — visible at 40% */
.gazette::after {
  content: 'MONACO';
  position: fixed;
  right: 1.8rem;
  top: 50%;
  transform: translateY(-50%) rotate(90deg);
  font-family: var(--f-display);
  font-style: italic;
  font-size: 0.52rem;
  letter-spacing: 0.7em;
  color: rgba(212,160,32,0.4);
  pointer-events: none;
  user-select: none;
  text-transform: uppercase;
}

/* ─── Masthead — with a gold gradient bar underneath ─────────────────────── */
.masthead {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.8rem 0 1.2rem;
  position: relative;
}

/* Gold fade line below masthead */
.masthead::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, var(--gold) 30%, var(--gold) 70%, transparent 100%);
}

.masthead-center { text-align: center; flex: 1; }

.masthead-pub {
  font-family: var(--f-display);
  font-style: italic;
  font-size: 2.2rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--gold-bright);
  line-height: 1;
}

.masthead-sub {
  font-family: var(--f-mono);
  font-size: 0.68rem;
  letter-spacing: 0.18em;
  color: var(--fg-muted);
  text-transform: uppercase;
  margin-top: 0.5rem;
}

.masthead-mark {
  font-family: var(--f-mono);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  color: var(--fg-muted);
  text-transform: uppercase;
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

.rule-double {
  border: none;
  margin: 2.2rem 0;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, var(--gold-dim) 25%, var(--gold-dim) 75%, transparent 100%);
  box-shadow: 0 3px 0 0 rgba(200,150,30,0.07);
}

/* ─── Kicker ─────────────────────────────────────────────────────────────── */
.kicker {
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.34em;
  color: var(--gold-dim);
  text-transform: uppercase;
  margin-bottom: 0.9rem;
  break-after: avoid;
  -webkit-column-break-after: avoid;
}

/* ─── Headline — the hostname is massive, like the car name on a Pagani spread */
.headline {
  font-family: var(--f-display);
  color: var(--fg);
  font-weight: 800;
  line-height: 1.0;
  margin-bottom: 0.4rem;
}

.headline-large {
  font-size: 5.5rem;
  letter-spacing: 0.01em;
  color: var(--fg);
}

.headline-normal { font-size: 1.8rem; font-weight: 700; }

/* ─── Dek ────────────────────────────────────────────────────────────────── */
.dek {
  font-family: var(--f-mono);
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  color: var(--fg-muted);
  margin-bottom: 0.4rem;
  line-height: 1.7;
}

/* ─── Lede — right-aligned italic, the opening scene ────────────────────── */
.lede {
  font-family: var(--f-body);
  font-style: italic;
  font-size: 1.2rem;
  line-height: 1.95;
  color: var(--fg-mid);
  text-align: right;
  margin-left: auto;
  max-width: 62ch;
  margin-bottom: 0.6rem;
}

.paragraph {
  font-family: var(--f-body);
  font-size: 1.05rem;
  line-height: 1.85;
  color: var(--fg-mid);
  max-width: 66ch;
  margin-bottom: 0.5rem;
}

.paragraph-right {
  text-align: right;
  margin-left: auto;
}

/* ─── Spec rows ──────────────────────────────────────────────────────────── */
.spec-block { margin-bottom: 0.2rem; }

.spec-row {
  display: flex;
  align-items: baseline;
  padding: 0.42rem 0;
  border-bottom: 1px solid rgba(200,150,30,0.07);
}

/* Dotted leader variant — renderer emits .spec-row-leader when leader: true */
.spec-row-leader {
  display: flex;
  align-items: baseline;
  padding: 0.42rem 0;
  border-bottom: 1px solid rgba(200,150,30,0.07);
  overflow: hidden;
}

/* Dots between label and value */
.spec-row-leader::after {
  content: '';
  flex: 1;
  border-bottom: 1px dotted rgba(200,150,30,0.25);
  margin: 0 0.6rem;
  transform: translateY(-5px);
  min-width: 0;
}

.spec-row-leader .spec-label { order: 1; }
.spec-row-leader::after      { order: 2; }
.spec-row-leader .spec-value { order: 3; white-space: nowrap; }

.spec-label {
  font-family: var(--f-mono);
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  color: var(--fg-muted);
  text-transform: uppercase;
  flex: 0 0 9rem;
  padding-right: 0.5rem;
  line-height: 1.4;
}

.spec-value {
  font-family: var(--f-mono);
  font-size: 0.9rem;
  color: var(--fg);
  text-align: right;
  flex: 0 0 auto;
  line-height: 1.4;
}

/* ─── Progress bar ───────────────────────────────────────────────────────── */
.spec-entry { break-inside: avoid; }
.bar { height: 1px; background: rgba(200,150,30,0.15); margin-top: 0.4rem; overflow: hidden; }
.bar-fill { height: 100%; background: var(--gold-dim); }
.bar-danger .bar-fill { background: var(--danger); }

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
  font-size: 1.05rem;
  line-height: 1.9;
  color: var(--fg-mid);
  border-left: 1px solid var(--border-mid);
  padding-left: 2.5rem;
}

.spec-block-right p + p { margin-top: 0.7rem; }

/* ─── Pull quote — the founder's voice, centered and dramatic ────────────── */
.pull-quote {
  text-align: center;
  padding: 2rem 3rem;
  margin: 2rem 0;
  position: relative;
}

/* Large decorative opening quote in gold */
.pull-quote::before {
  content: '\u201C';
  position: absolute;
  top: -0.5rem;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--f-display);
  font-size: 6rem;
  color: rgba(212,160,32,0.12);
  line-height: 1;
  pointer-events: none;
}

.pull-quote p {
  font-family: var(--f-body);
  font-style: italic;
  font-size: 1.4rem;
  color: var(--fg-mid);
  line-height: 1.8;
  position: relative;
  z-index: 1;
  max-width: 56ch;
  margin: 0 auto;
}

.pull-quote cite {
  display: block;
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  color: var(--fg-muted);
  font-style: normal;
  margin-top: 0.8rem;
  text-transform: uppercase;
}

/* ─── Callout — the one place red appears: incident/crisis ───────────────── */
.callout {
  border: 1px solid var(--danger);
  padding: 1.4rem 2rem;
  text-align: center;
  margin: 1.8rem 0;
  background: rgba(200,64,64,0.04);
}

.callout-anchor {
  font-family: var(--f-mono);
  font-size: 0.72rem;
  letter-spacing: 0.28em;
  color: var(--danger);
  text-transform: uppercase;
  margin-bottom: 0.5rem;
  opacity: 0.7;
}

.callout-label {
  font-family: var(--f-display);
  font-weight: 700;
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
  letter-spacing: 0.24em;
  color: var(--fg-muted);
  text-transform: uppercase;
  margin-bottom: 0.9rem;
}

.swatch-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px,1fr));
  gap: 0.5rem 1.5rem;
}

.swatch-item { display: flex; align-items: center; gap: 0.5rem; font-family: var(--f-mono); font-size: 0.8rem; }
.swatch-n    { color: var(--fg-muted); min-width: 1.4rem; font-size: 0.7rem; }
.swatch-dot  { color: var(--gold); font-size: 0.4rem; }
.swatch-label { color: var(--fg); }

/* ─── Badge ──────────────────────────────────────────────────────────────── */
.badge {
  font-family: var(--f-mono);
  font-size: 0.75rem;
  letter-spacing: 0.22em;
  color: var(--fg-muted);
  text-align: center;
  padding: 0.6rem 0;
  text-transform: uppercase;
}

.badge-accent { color: var(--gold); font-weight: 600; }

/* ─── Footer ─────────────────────────────────────────────────────────────── */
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
.colophon { font-family: var(--f-mono); font-size: 0.78rem; color: var(--fg-muted); line-height: 1.9; }
.colophon-fn sup { color: var(--gold-dim); }

/* ─── Responsive ─────────────────────────────────────────────────────────── */
@media (max-width: 700px) {
  .spec-block-two-col { grid-template-columns: 1fr; gap: 1.5rem; }
  .spec-block-right { border-left: none; padding-left: 0; border-top: 1px solid var(--border); padding-top: 1.2rem; }
  .headline-large { font-size: 3.2rem; }
  .pull-quote p { font-size: 1.1rem; }
  .pull-quote::before { font-size: 4rem; }
  .gazette { padding: 2rem 1.2rem 3rem; }
  .gazette::after { display: none; }
}

/* ─── Magazine layout ────────────────────────────────────────────────────── */
.gazette {
  background: var(--bg);
  box-shadow: 0 0 80px rgba(24,124,191,0.08), 0 4px 40px rgba(0,0,0,0.90);
  border: 1px solid rgba(24,124,191,0.10);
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
