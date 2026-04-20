import { execSync } from 'child_process';
import os from 'os';

function parseSystemctl() {
  try {
    const out = execSync('systemctl --failed --no-legend --plain 2>/dev/null', {
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 3000,
    }).toString();
    return out.trim().split('\n')
      .filter(Boolean)
      .map(line => {
        const name = line.trim().split(/\s+/)[0];
        return { name, state: 'failed' };
      });
  } catch {
    return [];
  }
}

function parseLaunchctl() {
  try {
    const out = execSync('launchctl print-disabled system 2>/dev/null', {
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 3000,
    }).toString();
    return out.trim().split('\n')
      .filter(l => l.includes('true'))
      .map(line => {
        const name = line.trim().split(/\s+/)[0].replace(/[";]/g, '');
        return { name, state: 'stopped' };
      })
      .slice(0, 10);
  } catch {
    return [];
  }
}

export async function collectServices() {
  const platform = os.platform();
  if (platform === 'linux') return parseSystemctl();
  if (platform === 'darwin') return parseLaunchctl();
  return [];
}
