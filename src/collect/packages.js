import { execSync } from 'child_process';

function tryCount(cmd) {
  try {
    const out = execSync(cmd, { stdio: 'pipe', timeout: 4000 }).toString().trim();
    const n = parseInt(out, 10);
    return n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

export async function collectPackages() {
  const counts = {};

  const dpkg   = tryCount('dpkg -l 2>/dev/null | grep "^ii" | wc -l');
  if (dpkg)   counts.dpkg   = dpkg;

  const pacman = tryCount('pacman -Q 2>/dev/null | wc -l');
  if (pacman) counts.pacman = pacman;

  const rpm    = tryCount('rpm -qa 2>/dev/null | wc -l');
  if (rpm)    counts.rpm    = rpm;

  const apk    = tryCount('apk info 2>/dev/null | wc -l');
  if (apk)    counts.apk    = apk;

  const brew   = tryCount('brew list 2>/dev/null | wc -l');
  if (brew)   counts.brew   = brew;

  const cargo  = tryCount('cargo install --list 2>/dev/null | grep -c "^[a-z]"');
  if (cargo)  counts.cargo  = cargo;

  const npmG   = tryCount('npm list -g --depth=0 2>/dev/null | tail -n +2 | wc -l');
  if (npmG)   counts.npm    = npmG;

  const pip    = tryCount('pip list --format=columns 2>/dev/null | tail -n +3 | wc -l') ||
                 tryCount('pip3 list --format=columns 2>/dev/null | tail -n +3 | wc -l');
  if (pip)    counts.pip    = pip;

  const scoop  = tryCount('scoop list 2>/dev/null | tail -n +5 | wc -l');
  if (scoop)  counts.scoop  = scoop;

  const winget = tryCount('winget list --disable-interactivity 2>/dev/null | tail -n +4 | grep -v "^-" | wc -l');
  if (winget) counts.winget = winget;

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return { total, breakdown: counts };
}
