// Normalises raw WMI / systeminformation strings into display-ready text.

// si.cpu() on Windows strips the generation ordinal from the brand (WMI artefact),
// leaving a stranded "Gen" token. Strip it and any trailing " CPU @ X.XXGHz".
export function cleanCpuBrand(brand) {
  if (!brand) return brand;
  return brand
    .replace(/^\d+\s*th\s+Gen\s+/i, '')   // "11th Gen Intel..." → "Intel..."
    .replace(/^Gen\s+/i, '')               // stranded "Gen Intel..." → "Intel..."
    .replace(/\s+CPU\s+@\s*[\d.]+\s*GHz\s*$/i, '')
    .trim();
}

// "Dell Inc." + "Dell G15 5511" → "Dell G15 5511"  (de-duplicate manufacturer)
export function cleanMachineName(manufacturer, model) {
  if (!manufacturer || !model) return model || manufacturer || null;
  const short = manufacturer.replace(/\s+Inc\.?$|\s+Ltd\.?$|\s+Corp\.?$/i, '').trim();
  const modelWords = model.toLowerCase().split(/\s+/);
  if (modelWords[0] === short.toLowerCase()) return model;
  return `${short} ${model}`.trim();
}

// Normalise raw TERM_PROGRAM / env values to display names.
export function cleanTerminalName(terminal) {
  if (!terminal) return null;
  const t = terminal.toLowerCase().replace(/[^a-z0-9]/g, '');
  const MAP = {
    vscode:          'VS Code',
    code:            'VS Code',
    windowsterminal: 'Windows Terminal',
    iterm2:          'iTerm2',
    itermapp:        'iTerm2',
    hyper:           'Hyper',
    alacritty:       'Alacritty',
    kitty:           'kitty',
    wezterm:         'WezTerm',
    gnometerminal:   'GNOME Terminal',
    konsole:         'Konsole',
    xterm:           'xterm',
    tmux:            'tmux',
    screen:          'screen',
  };
  return MAP[t] || terminal.charAt(0).toUpperCase() + terminal.slice(1);
}

// Strip WMI trademark artefacts from GPU/peripheral names.
// si.graphics() returns "Intel(R) UHD Graphics" verbatim from WMI.
export function cleanHardwareName(name) {
  if (!name) return name;
  return name
    .replace(/\(R\)/g, '®')
    .replace(/\(TM\)/g, '™')
    .replace(/\(C\)/g, '©')
    .trim();
}

// "Windows Explorer" reads like a file manager, not a DE. Simplify on win32.
export function cleanDesktopEnv(env, platform) {
  if (platform === 'win32' && (!env || env === 'Windows Explorer')) return 'Windows';
  return env;
}
