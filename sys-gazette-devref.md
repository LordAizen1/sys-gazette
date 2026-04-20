# sys-gazette — developer reference

A neofetch replacement that renders system information as a designed magazine artefact rather than a stat block.

**Current status: HTML and terminal renderers fully working across all 5 styles. Data cleaning layer in place. All known Windows quirks resolved.**

---

## 1. The premise

Most system-info tools (neofetch, fastfetch, screenfetch) display the same stat-block grid every time. sys-gazette reframes the same data as a designed editorial document — something worth screenshotting, embedding in a dotfiles README, or running daily for the small pleasure of seeing the day's "issue."

Five base presets ship at v1, each riffing on a distinct print-design tradition. Each preset is a *style* — names invented to avoid trademark issues while preserving the aesthetic.

**Constraints:** Node.js, ESM, no LLM, works offline, seeded RNG plus template libraries for content variety.

**How to run:**
```
node bin/sys-gazette.js --style palazzo
node bin/sys-gazette.js --style monaco
node bin/sys-gazette.js --style fjord
node bin/sys-gazette.js --style atelier
node bin/sys-gazette.js --style belgravia

# flags
--format terminal     # render to stdout instead of browser
--no-rates            # skip 1s network measurement (faster startup)
--no-open             # write HTML to tmpdir but don't open browser
--output <path>       # write HTML to specific path
--seed <n>            # override RNG seed (effective seed always logged to stderr)
--edition <tag>       # override edition detection (validated against 10 known tags)
--redact              # mask hostname and local IP — safe for screenshots/dotfiles
```

---

## 2. The five presets

Names chosen to evoke the aesthetic without naming the source. Each preset includes an internal **creative brief** — the brochure(s) it's modelled on — so anyone building or extending it knows exactly what to study.

> **Important:** The creative brief is for development reference only. It must **not** appear in shipped code, README, marketing copy, CLI help text, or any user-facing surface. The CLI says `--style monaco`. The README says "monaco — Italian dramatic tradition." Only this internal plan says "study the Pagani Roadster F brochure." That separation is what keeps the project legally clean.

### `monaco` — Italian dramatic tradition

> **Creative brief:** Study the **Pagani Roadster F (2013)** brochure. Specifically:
> - Dark cream-on-black spreads (most pages)
> - Right-aligned body copy on pages 5, 8, 10
> - Dotted-leader spec table on page 14
> - Side capsule with "PAGANI" running vertically down the page margin
> - Personal-confessional editorial voice ("a dream that has been transformed into a glittering reality")

**Visual identity:** Pure black background (`#000000`), clean white body text (`#E8E8E8`), Pagani corporate blue (`#187CBF`) as the primary accent, warm grey (`#B1B0B0`) as mid-tone. Carbon-fibre weave desk texture with a blue tint. Dotted leaders on the spec table. Oversized `Playfair Display` for the hostname; `EB Garamond` italic for pull-quotes. Brand watermark: abstract double-lozenge mark (64px, opacity 0.18).

**Official brand palette:** Grey `#B1B0B0`, Blue `#187CBF`, Black `#000000`.

**Editorial voice:** Personal-confessional. ("she walked into my office at 0322 hours, fourteen days awake.")

---

### `fjord` — Swedish minimal tradition

> **Creative brief:** Study the **Koenigsegg Agera (2013)** brochure. Specifically:
> - Small quiet section headers set in restrained small caps
> - Italic press quotes attributed to publications
> - Dense undecorated spec sheets
> - The "THE R PACKAGE" treatment with single coloured letter signalling the variant

**Visual identity:** Near-black `#171A21` background, warm off-white `#F0EDE5` text, gold `#E3B80F` accent, crimson `#C83E29` danger, navy `#1A377A` secondary. Desk `#0A0C10`. `DM Sans` throughout. The "[L] PACKAGE" badge signals the edition. Brand watermark: abstract Nordic runestone mark (64px, opacity 0.18).

**Official brand palette:** Blue `#1A377A`, Red `#C83E29`, Gold `#E3B80F`, Dark Grey `#171A21`.

**Editorial voice:** Third-party validation — italic press quotes attributed to invented publications. All publication names are fictional.

---

### `atelier` — Japanese disciplined-template tradition

> **Creative brief:** Study the **Lexus LFA (2012)** brochure. Specifically:
> - Strict masthead/footer system repeating identically on every spread
> - Bullet-list-left and explanatory-prose-right pattern on every content spread
> - Dense numbered swatch catalogues for exterior and interior colours
> - Chief engineer's letter as model for the long-form editorial voice

**Visual identity:** Near-black `#090909` background, off-white `#e0ddd5` text, Lexus silver `#DFE1E0` accent. Most restrained palette of all five. `Space Grotesk` display, `Cormorant Garamond` serif for editorial prose. Brand watermark: abstract Zen enso circle mark (64px, opacity 0.18).

**Official brand palette:** White `#FFFFFF`, Black `#000000`, Silver `#DFE1E0`.

**Editorial voice:** Long-form "editor's note" framing the system state.

---

### `palazzo` — classical engineering art-catalogue tradition

> **Creative brief:** Study the **Mercedes-Benz SLR McLaren (2006)** brochure. Specifically:
> - Delicate book-weight serif body type with justified two-column layout
> - Tiny italic headlines sitting in the margin
> - Engineering line drawings paired with hairline-ruled spec table
> - Footnoted certification language with superscript references
> - Tonal register: auction-house / museum catalogue, not advertising

**Visual identity:** Off-white `#F8F7F3` page, deep slate `#1A2732` text, Mercedes grey `#A4AAAE` mid-tone, cool grey `#DFE5E6` borders. Desk `#C0C5C8`. `EB Garamond` throughout. Footnoted superscript spec table (¹ ² ³) is a signature feature. Brand watermark: abstract 16-point compass rose mark (64px, opacity 0.18).

**Official brand palette:** Light Grey `#F8F7F3`, Grey `#DFE5E6`, Dark Grey `#1A2732`, Silver `#A4AAAE`.

**Editorial voice:** Quiet confidence. ("the processor settles into its work.")

---

### `belgravia` — British heritage tradition

> **Creative brief:** Study the **Aston Martin DB11 (2016)** brochure. Specifically:
> - Tracked-out caps section heads as departmental markers
> - The "Designer Specifications" section — named themes with parallel EXTERIOR | INTERIOR lists
> - Named colour and material palettes treated as proper nouns
> - Dense two-page specification sheet grouped by subsystem with numbered Keynotes
> - Lineage-aware editorial voice claiming continuity with something older

**Visual identity:** The only theme built around an official brand color as primary background — Aston Martin Racing Green `#01655C` fills the entire page. Cream `#F5F0E8` text, Tiffany Green `#037A68` subtle accent. Desk `#001A17`. `Lora` serif throughout. The "Designer Specifications" spread sits full-width in the header (before the two-column body). Brand watermark: abstract royal crown mark (64px, opacity 0.18, cream on green).

**Official brand palette:** Racing Green `#01655C`, Tiffany Green `#037A68`, Grey `#666769`.

**Editorial voice:** Heritage confidence, lineage-aware. ("in continuous tenure these fourteen days. the powertrain's reserves, as ever, deep.")

---

## 3. Architecture

```
sys-gazette/
├── package.json                    # type: "module", deps: systeminformation, mri, open
├── NOTICES.md                      # font + SVG Repo license attributions
├── bin/
│   └── sys-gazette.js              # shebang CLI entry
├── src/
│   ├── cli.js                      # argv parsing (mri); --redact, --no-rates, etc.
│   ├── index.js                    # pipeline: prewarm → collect → detect → build → render → open
│   ├── collect/
│   │   ├── index.js                # collectAll() — Promise.all with per-collector timeouts
│   │   ├── clean.js                # data normalisation: CPU brand, machine name, terminal name,
│   │   │                           #   hardware trademark glyphs (® ™), desktop env label
│   │   ├── system.js               # hostname, OS, uptime, shell, installedTools (async which())
│   │   ├── cpu.js                  # model, cores, load%; prewarmCpu() exported for early call
│   │   ├── memory.js               # used/total bytes
│   │   ├── disk.js                 # per-mount: used/total/percent
│   │   ├── network.js              # networkStats('*') + busiest-iface picker; 1s measurement window
│   │   ├── battery.js              # hasBattery, percent, isCharging, acConnected
│   │   ├── processes.js            # total + running count
│   │   ├── services.js             # systemctl on Linux, graceful skip on Windows
│   │   ├── gpu.js                  # allModels[] (all controllers), vramMb, native resolution
│   │   ├── packages.js             # installed package count (8s cap)
│   │   └── snapshot.js             # normalized type definitions (JSDoc only)
│   ├── archetype/
│   │   ├── detect.js               # snapshot → edition tag
│   │   └── rules.js                # threshold constants
│   ├── blocks/
│   │   └── types.js                # block IR factory functions
│   ├── styles/
│   │   ├── monaco/
│   │   │   ├── index.js            # snapshot + edition → Block[]
│   │   │   ├── phrases.js          # phrase pools keyed by data bucket
│   │   │   ├── html-theme.js       # CSS: tokens, typography, layout
│   │   │   └── logo.js             # abstract SVG mark (fill="currentColor")
│   │   ├── fjord/                  # same shape
│   │   ├── atelier/                # same shape
│   │   ├── palazzo/                # same shape
│   │   └── belgravia/
│   │       ├── index.js
│   │       ├── phrases.js
│   │       ├── specifications.js   # resolveDesignerSpec() — named theme from snapshot
│   │       ├── html-theme.js
│   │       └── logo.js
│   ├── render/
│   │   ├── html/
│   │   │   ├── index.js            # splits at section-start, renders full HTML document
│   │   │   ├── escape.js           # HTML entity escaping (e() used everywhere in renderer)
│   │   │   └── fonts.js            # base64-embedded web fonts per style (no CDN)
│   │   └── terminal/
│   │       ├── index.js            # block IR → ANSI-colored stdout
│   │       ├── box.js              # box-drawing helpers
│   │       ├── color.js            # ANSI color; NO_COLOR + isTTY + COLORTERM detection
│   │       └── layout.js           # column wrapping + label padding
│   ├── rng/
│   │   └── seeded.js               # mulberry32; seed exposed on rng.seed for stderr logging
│   └── util/
│       ├── format.js               # formatBytes, formatUptime, formatPercent
│       ├── pick.js                 # seeded weighted choice from phrase pool
│       └── cache.js                # ~/.cache/sys-gazette/last.json
```

**Pipeline:** `prewarmCpu()` → `collectAll()` → `detectEdition()` → `buildBlocks()` → `renderHtml()` / `renderTerminal()` → write to `os.tmpdir()` → `open()` in browser (HTML only).

---

## 4. Data collection — working state

All collectors fail soft: return nulls/sentinels, never throw. All are wrapped in `withTimeout()` in `collectAll()`.

### `src/collect/clean.js` — normalisation layer

Raw WMI and `systeminformation` strings require cleaning before display. Functions:

| Function | Input → Output |
|---|---|
| `cleanCpuBrand` | `"Gen Intel® Core™ i5-11260H"` → `"Intel® Core™ i5-11260H"` (strips stranded `Gen` WMI artefact) |
| `cleanMachineName` | `("Dell Inc.", "Dell G15 5511")` → `"Dell G15 5511"` (de-duplicates manufacturer) |
| `cleanTerminalName` | `"vscode"` → `"VS Code"`, `"WindowsTerminal"` → `"Windows Terminal"`, etc. |
| `cleanHardwareName` | `"Intel(R) UHD Graphics"` → `"Intel® UHD Graphics"` (normalises trademark ASCII) |
| `cleanDesktopEnv` | `"Windows Explorer"` → `"Windows"` on win32 (file-manager name avoided) |

### Installed toolchain

`system.installedTools` replaces the old `installedShells` + `installedEditors` split. The new list targets tools that differentiate a developer's machine: `nvim`, `vim`, `emacs`, `helix`, `code`, `subl`, `git`, `gh`, `node`, `python`, `python3`, `ruby`, `go`, `cargo`, `yarn`, `pnpm`, `bun`, `docker`, `kubectl`, `terraform`, `rg`, `fzf`, `ffmpeg`, `ssh`.

Shells (`bash`, `powershell`, `cmd`) are excluded — they're ambient on every Windows/Linux machine and carry no signal.

`which()` checks run **sequentially** (one `await` per tool) rather than in parallel. Parallel spawning of 21 shell processes blocks the event loop enough to starve the WMI collectors, causing them to hit their timeouts. Sequential checks take ~1s total and leave the event loop free between each `await`.

### Windows quirks fixed

| Collector | Issue | Fix |
|---|---|---|
| `cpu.js` | WMI brand string: `"Gen Intel® Core™ i5-11260H"` (stranded `Gen` from `"11th Gen"`) | `cleanCpuBrand()` strips leading `Gen ` when no ordinal precedes it |
| `cpu.js` | First `si.currentLoad()` returns boot-time average, not live interval | `prewarmCpu()` called from `index.js` before `collectAll` — window spans pre-storm to post-storm |
| `system.js` | `"Dell Inc." + "Dell G15 5511"` → duplicated manufacturer in display | `cleanMachineName()` skips manufacturer prefix when model already starts with it |
| `system.js` | `TERM_PROGRAM=vscode` shown as-is | `cleanTerminalName()` maps known raw values to display names |
| `system.js` | `"Windows Explorer"` as desktop env reads like a file manager | `cleanDesktopEnv()` returns `"Windows"` on win32 |
| `network.js` | `si.networkStats()` without args returns only one interface, ignores Wi-Fi | Call `si.networkStats('*')`; pick busiest interface by `rx_sec + tx_sec` |
| `network.js` | `rx_sec`/`tx_sec` are `null` on first call | 1000ms gap between two calls; rates computed from byte delta on second call |
| `network.js` | `si.networkInterfaces()` uses WMI and queues behind other collectors | Network timeout set to 15s to accommodate WMI queue depth on congested runs |
| `gpu.js` | `vramMb` raw float (e.g. `4096.1234567`) showed 7 decimal places | Raw value kept in snapshot; `Math.round()` only at display template sites |
| `gpu.js` | Discrete GPU (RTX 3050) hidden behind integrated (Intel UHD) | `allModels[]` exposes all controllers; discrete preferred via `vramDynamic === false` |
| `gpu.js` | Resolution showed DPI-scaled value (1536×864) not native panel (1920×1080) | Flipped priority: `resolutionX`/`Y` (native) before `currentResX`/`Y` (scaled) |
| `gpu.js` | `"Intel(R) UHD Graphics"` — ASCII trademark scrape artefacts | `cleanHardwareName()` normalises `(R)` → `®`, `(TM)` → `™` |
| `battery.js` | STATUS showed DISCHARGING at 100% when plugged in | `isCharging` is false when full; `acConnected` field added — 3 states: CHARGING / PLUGGED IN / DISCHARGING |

### Timeout strategy

WMI calls on Windows are slow and serialise internally. All collectors use `withTimeout()`:

| Collectors | Timeout | Reason |
|---|---|---|
| `collectSystem`, `collectCpu`, `collectMemory`, `collectDisks`, `collectBattery`, `collectProcesses`, `collectGpu` | 20s | WMI queue depth; fast collectors still complete in <1s but need headroom when WMI is busy |
| `collectNetwork` | 15s | `si.networkInterfaces()` uses WMI + 1s measurement window |
| `collectServices` | 8s | systemctl/launchctl; fast on Linux, skipped on Windows |
| `collectPackages` | 8s | Shells out to winget/dpkg/etc.; winget in particular can be slow |

### Known limitation — CPU self-measurement

Running sys-gazette itself causes a CPU spike (Node.js startup + concurrent WMI queries). This spike is partially captured by the CPU load measurement, making it appear elevated. Mitigation: `prewarmCpu()` is called before `collectAll()`, so the measurement window spans from the quiet pre-start moment through the storm and back down, averaging the spike rather than measuring only its peak. On Linux this is a non-issue since `/proc/stat` reads are free and don't spike the CPU.

---

## 5. The block IR

```js
{ kind: 'masthead',      publication, issue, date, leftMark, rightMark }
{ kind: 'kicker',        text }
{ kind: 'headline',      text, weight, size }
{ kind: 'dek',           text }
{ kind: 'lede',          text, align }
{ kind: 'paragraph',     text, align }
{ kind: 'spec',          label, value, leader }
{ kind: 'spec-block',    title, rows: [{label, value, barPercent, leader}], prose, layout }
{ kind: 'pull-quote',    text, attribution, style }
{ kind: 'callout',       anchor, label, sublabel, side }
{ kind: 'swatch-grid',   title, items: [{label, sample, n}] }
{ kind: 'badge',         text, accentChar, accentColor }
{ kind: 'designer-spec', themeLeft, themeRight, itemsLeft, itemsRight }  // belgravia only
{ kind: 'rule',          weight }   // 'hairline' | 'double'
{ kind: 'space',         lines }
{ kind: 'hero-svg',      svg }      // abstract brand mark (currentColor, 64px)
{ kind: 'section-start', columns }  // splits HTML into gazette-header / gazette-body--cols-N
{ kind: 'footer',        leftMark, pageNumber, rightMark }
{ kind: 'colophon',      attribution, footnotes }
```

**`section-start` in HTML:** everything before → `.gazette-header` (full-width); everything after → `.gazette-body.gazette-body--cols-2` (`column-count: 2`). The belgravia `designer-spec` block is placed before `section-start` so it renders full-width, not crushed into a 420px column.

---

## 6. Terminal renderer — working state

The editorial premise (justified columns, italic serif, extreme whitespace) doesn't translate 1:1 to 80-column monospace — that's why it was deferred in early planning. What shipped is a deliberately reduced variant: ANSI-colored spec blocks, dotted-leader spec rows, wrapping two-column prose layout, and seeded phrase text. The editorial voice and edition system carry over; the typographic precision doesn't. That trade-off is intentional.

- `NO_COLOR` env var and `!process.stdout.isTTY` both disable ANSI — standard de-facto compliance
- `COLORTERM=truecolor` or `COLORTERM=24bit` → 24-bit RGB colors; anything else → 256-color (xterm palette) for SSH compatibility
- Unicode box-drawing chars used for rules and borders — renders cleanly in Windows Terminal, VS Code, iTerm2; legacy `cmd.exe` may show substitution glyphs
- All 5 styles share the same terminal renderer; style tokens only affect color palette

---

## 7. HTML renderer — working state

Paper-on-desk layout: each style has its own desk background, page background, and `box-shadow` for depth.

- CSS custom property token system per style (`--bg`, `--fg`, `--accent`, etc.)
- `section-start` header/body split with `column-count: 2` and `column-rule`
- `break-after: avoid` on `.kicker` — no orphaned section headers at column bottoms
- `break-inside: avoid` on spec-blocks, callouts, swatch-grids
- Progress bar sliders on spec rows with `barPercent` (CPU, memory, disk, battery)
- Base64-embedded web fonts via `fonts.js` — fully offline, no CDN
- `hero-svg` brand watermarks — centered above footer, `opacity: 0.18`, `currentColor`
- Responsive: single-column below 700px
- `hyphens: none` on all body text (palazzo had mid-word breaks)
- HTML written to `os.tmpdir()` with `mode: 0o600` (owner-only read)

**Abstract brand marks per style:**

| Style | Mark |
|---|---|
| monaco | Double lozenge (Italian precision) |
| fjord | Nordic runestone (Viking heritage) |
| atelier | Zen enso circle (Japanese discipline) |
| palazzo | 16-point compass rose (engineering precision) |
| belgravia | Royal crown (British heritage) |

---

## 8. Edition system

Priority order matters — higher-priority editions are checked first and short-circuit the rest.

| Priority | Edition | Condition |
|---|---|---|
| 1 | `incident` | failed services or CPU thermal throttling (>95°C) |
| 2 | `emergency` | battery < 15% and not on AC |
| 3 | `overheat` | CPU temp above threshold |
| 4 | `red-alert` | CPU > 85% sustained |
| 5 | `blackout` | no active network interface |
| 6 | `cargo-warning` | root disk > 90% |
| 7 | `fresh-boot` | uptime < 1h |
| 8 | `anniversary` | uptime > 30d |
| 9 | `busy-day` | process count > 130% of cached baseline |
| 10 | `standard` | fallback |

Note: `red-alert` (priority 4) outranks `blackout` (priority 5) — a machine pinned at 100% CPU is a more urgent editorial angle than a dropped network connection.

---

## 9. Phrase pools

Seeded RNG (`mulberry32`, seed = `hash(date + hostname + styleName)`). Same machine + same day + same style = identical output. Each style's `phrases.js` exports pools keyed by data bucket (`cpu.light`, `uptime.fresh`, etc.) containing template functions that take the raw value and return a styled string. Effective seed always logged to stderr so you can reproduce a specific output.

`belgravia/specifications.js` maps snapshot traits to named designer themes for the full-width spec spread:

```
calmLightLoad   → 'THE SOVEREIGN'     long uptime, low load, no incidents
freshBoxBusy    → 'THE COURIER'       fresh boot, heavy load
freshBoxIdle    → 'THE HEIR'          fresh boot, light load
longUptimeCalm  → 'NEW HERITAGE'      long uptime, all green
incidentPresent → 'THE COUNTERFOIL'   any incident edition
thermalPushing  → 'INTREPID SPORT'    elevated temps
minimalToolchain → 'SOFT TECH'        few dev tools detected
denseToolchain  → 'THE GAZETTEER'     many dev tools detected
```

---

## 10. Build status

| Item | Status |
|---|---|
| Snapshot collector + type definitions | ✅ |
| Block IR (`types.js`) | ✅ |
| Archetype / edition detector | ✅ |
| All 5 styles — `index.js` + `phrases.js` | ✅ |
| `belgravia/specifications.js` | ✅ |
| HTML renderer | ✅ |
| Terminal renderer | ✅ |
| All 5 `html-theme.js` — brand palettes + magazine CSS | ✅ |
| `fonts.js` — base64-embedded, offline | ✅ |
| All 5 `logo.js` — abstract SVG marks | ✅ |
| `clean.js` — data normalisation layer | ✅ |
| Windows CPU load fix (prewarm before collectAll) | ✅ |
| Windows network fix (networkStats('*') + busiest iface) | ✅ |
| VRAM decimal fix | ✅ |
| Multi-GPU display (discrete + integrated, discrete first) | ✅ |
| Native resolution (DPI-scaling-aware) | ✅ |
| Battery 3-state (CHARGING / PLUGGED IN / DISCHARGING) | ✅ |
| CPU brand cleaning (stranded Gen, trademark glyphs) | ✅ |
| Machine name deduplication (Dell Inc. Dell → Dell) | ✅ |
| Terminal name normalisation (vscode → VS Code) | ✅ |
| Desktop env label (Windows Explorer → Windows) | ✅ |
| GPU hardware name normalisation ((R) → ®) | ✅ |
| Toolchain: developer tools instead of ambient shells | ✅ |
| Async sequential which() — no event-loop blocking | ✅ |
| Per-collector timeouts (WMI-aware values) | ✅ |
| Edition priority: red-alert above blackout | ✅ |
| Memory percent parenthetical removed (bar + pull-quote carry it) | ✅ |
| COLORTERM degradation (24-bit → 256-color on SSH) | ✅ |
| `--edition` validation against known tags | ✅ |
| `--seed` effective value logged to stderr | ✅ |
| `--redact` flag (hostname + IP masking) | ✅ |
| `NOTICES.md` font + SVG attributions | ✅ |
| Fictional publications disclaimer in `fjord/phrases.js` | ✅ |
| SVG renderer | ⬜ v1.1 |
| Linux WM detection | ⬜ v1.1 |
| Tests (snapshot fixture + golden HTML diff) | ⬜ v1.1 |

---

## 11. Deferred to v1.1

- **Linux WM detection** — scan processes for i3, sway, bspwm, openbox, kwin, mutter, xfwm4; check `$GDMSESSION`.
- **Per-run memory** — cached snapshot enables continuity phrases ("in continuous operation for forty-seven days").
- **SVG renderer** — inline rendering for GitHub READMEs.
- **Live mode** — re-render on a timer.
- **Custom user themes** — JSON config for user-defined variants.
- **Tests** — snapshot fixture + golden HTML diff per style.
- **`--resolution native|scaled`** — let users opt into the DPI-scaled value if they want window geometry instead of panel spec.

---

## 12. Neofetch parity review

This section tracks how sys-gazette compares to neofetch's output, field by field, for both Linux and Windows. The goal is not feature parity — the editorial format is a deliberate departure — but knowing what neofetch exposes clarifies what data we're intentionally omitting vs. genuinely missing.

### What neofetch shows

**Linux (typical output):**
```
OS          Ubuntu 22.04 LTS x86_64
Host        Dell G15 5511
Kernel      5.15.0-91-generic
Uptime      3 days, 6 hours
Packages    2341 (dpkg), 8 (snap)
Shell       bash 5.1.16
Resolution  1920x1080
DE          GNOME 42.5
WM          Mutter
WM Theme    Adwaita
Theme       Adwaita [GTK2/3]
Icons       Adwaita [GTK2/3]
Terminal    gnome-terminal
CPU         Intel i5-11260H (12) @ 4.400GHz
GPU         Intel TigerLake-H GT1 [UHD Graphics]
            NVIDIA GeForce RTX 3050 Laptop GPU
Memory      4.2GiB / 15.5GiB
```

**Windows (neofetch via winget or WSL):**
```
OS          Windows 10 Home x86_64
Host        Dell Inc. Dell G15 5511
Kernel      10.0.19045
Uptime      3 days, 6 hours
Packages    41 (winget)
Shell       PowerShell 5.1.19041
Resolution  1920x1080
Terminal    Windows Terminal
CPU         Intel(R) Core(TM) i5-11260H @ 2.60GHz
GPU         Intel(R) UHD Graphics
            NVIDIA GeForce RTX 3050 Laptop GPU
Memory      14434MiB / 17305MiB
```

---

### sys-gazette parity table

| Field | neofetch | sys-gazette Linux | sys-gazette Windows | Notes |
|---|---|---|---|---|
| OS / Distro | ✅ | ✅ | ✅ | |
| Host / Machine | ✅ | ✅ | ✅ | manufacturer deduplication applied |
| Kernel | ✅ | ✅ | ✅ | shown as part of OS line |
| Uptime | ✅ | ✅ | ✅ | |
| Packages | ✅ | ✅ | ✅ | total count + per-manager breakdown |
| Shell | ✅ | ✅ | ✅ | |
| Resolution | ✅ | ✅ | ✅ | native panel resolution (DPI-scaling-aware on Windows) |
| Refresh rate | ❌ | ✅ | ✅ | sys-gazette adds this; neofetch omits it |
| DE | ✅ | ✅ | ✅ | shows `Windows` not `Windows Explorer` |
| WM | ✅ | ❌ | ❌ | planned v1.1 |
| WM Theme | ✅ | ❌ | ❌ | not planned |
| GTK Theme | ✅ (Linux) | ❌ | N/A | not planned |
| Icons | ✅ (Linux) | ❌ | N/A | not planned |
| Terminal | ✅ | ✅ | ✅ | normalised (vscode → VS Code, etc.) |
| Terminal Font | ✅ | ❌ | ❌ | not planned |
| CPU model | ✅ | ✅ | ✅ | cleaned (stranded Gen stripped, trademark glyphs normalised) |
| CPU cores | ❌ | ✅ | ✅ | sys-gazette adds this |
| CPU load % | ❌ | ✅ | ✅ | partially inflated by own WMI queries on Windows; see known limitation |
| CPU temp | ❌ | ✅ | ⚠️ | WMI may not expose temp on all Windows configs |
| GPU (primary) | ✅ | ✅ | ✅ | trademark glyphs normalised |
| GPU (all) | ✅ | ✅ | ✅ | discrete listed first, integrated second |
| VRAM | ❌ | ✅ | ✅ | sys-gazette adds this |
| Memory | ✅ | ✅ | ✅ | fraction only; bar + pull-quote carry the percentage |
| Disk usage | ❌ | ✅ | ✅ | per-mount breakdown |
| Network speed | ❌ | ✅ | ✅ | live rx/tx rates |
| Local IP | ❌ | ✅ | ✅ | redactable with `--redact` |
| Battery | ❌ | ✅ | ✅ | 3-state: CHARGING / PLUGGED IN / DISCHARGING |
| Processes | ❌ | ✅ | ✅ | total + running count |
| Services | ❌ | ✅ (Linux) | ❌ | systemctl only |
| Developer toolchain | ❌ | ✅ | ✅ | git, node, docker, etc. — not ambient shells |
| Color blocks | ✅ | ❌ | ❌ | not applicable to editorial format |
| ASCII art logo | ✅ | ❌ | ❌ | replaced by magazine layout + abstract brand mark |

---

### Summary

**Windows:** ~90% parity with what neofetch shows. Gaps: WM (DWM is always the compositor on Windows — not a meaningful distinction), terminal font, color blocks. **Windows parity is effectively complete for all data that matters.**

**Linux:** ~80% covered. Meaningful gaps: WM (distinct from DE on tiling setups — i3/sway/bspwm users will notice), GTK theme, icons. WM is planned for v1.1.

**sys-gazette adds fields neofetch never shows:** refresh rate, CPU load %, VRAM, per-mount disk, live network speeds, local IP, battery 3-state, process count, services, developer toolchain. The editorial format makes these feel like editorial content rather than a tacked-on stat block.

---

## 13. Legal guardrail

- **Fictional names ship.** `monaco`, `fjord`, `atelier`, `palazzo`, `belgravia` everywhere user-facing.
- **Real brand names stay in this document only.** Pagani, Koenigsegg, Lexus, Mercedes-Benz, Aston Martin are developer references only.
- **Aesthetics are not copyrightable.** Design conventions (justified columns, dotted leaders, italic serif, dark backgrounds) are free to use.
- **Brand SVG logos replaced with abstract marks.** Original brand SVGs removed — trademark dilution risk under Lanham Act §43(c). Each style ships its own abstract premium mark from SVG Repo (free for commercial use): double lozenge, runestone, enso circle, compass rose, royal crown.
- **Fictional publications disclaimer** in `fjord/phrases.js` header — the only surface where invented text is attributed to named publications, which is the one pattern that approaches defamation risk.
- **`NOTICES.md`** lists all OFL font attributions and SVG Repo per-mark licenses.
