import os from 'os';
import { exec } from 'child_process';
import { promisify } from 'util';
import si from 'systeminformation';
import { cleanMachineName, cleanTerminalName, cleanDesktopEnv } from './clean.js';

const execAsync = promisify(exec);

// Developer tools that signal whose machine this is — not ambient defaults like bash/cmd.
const KNOWN_TOOLS = [
  // editors
  'nvim', 'vim', 'emacs', 'helix', 'code', 'subl',
  // version control
  'git', 'gh',
  // runtimes
  'node', 'python', 'python3', 'ruby', 'go', 'java', 'php',
  // package / build
  'cargo', 'yarn', 'pnpm', 'bun',
  // containers / infra
  'docker', 'kubectl', 'terraform',
  // search / filter
  'rg', 'fzf',
  // media / net
  'ffmpeg', 'ssh',
];

async function which(bin) {
  try {
    await execAsync(`which ${bin} 2>/dev/null || where ${bin} 2>nul`, { timeout: 2000 });
    return true;
  } catch {
    return false;
  }
}

function detectDesktopEnv() {
  if (process.platform === 'win32') return 'Windows';
  if (process.platform === 'darwin') return 'Aqua';
  return process.env.XDG_CURRENT_DESKTOP
    || process.env.DESKTOP_SESSION
    || process.env.GDMSESSION
    || null;
}

function detectTerminal() {
  const raw = process.env.TERM_PROGRAM
    || process.env.TERMINAL_EMULATOR
    || (process.env.WT_SESSION && 'WindowsTerminal')
    || process.env.TERM
    || null;
  return cleanTerminalName(raw);
}

export async function collectSystem() {
  try {
    const [osData, shell, systemData] = await Promise.all([
      si.osInfo(),
      si.shell(),
      si.system(),
    ]);

    const installedTools = [];
    for (const tool of KNOWN_TOOLS) {
      if (await which(tool)) installedTools.push(tool);
    }

    const machineModel = cleanMachineName(
      systemData.manufacturer || '',
      systemData.model        || '',
    );

    return {
      hostname:      os.hostname(),
      platform:      osData.platform,
      distro:        osData.distro || osData.platform,
      kernel:        osData.kernel,
      arch:          osData.arch,
      uptimeSeconds: os.uptime(),
      shell:         shell || process.env.SHELL || process.env.COMSPEC || 'unknown',
      machineModel,
      desktopEnv:    cleanDesktopEnv(detectDesktopEnv(), process.platform),
      terminal:      detectTerminal(),
      installedTools,
    };
  } catch {
    return {
      hostname:      os.hostname(),
      platform:      os.platform(),
      distro:        os.platform(),
      kernel:        os.release(),
      arch:          os.arch(),
      uptimeSeconds: os.uptime(),
      shell:         process.env.SHELL || process.env.COMSPEC || 'unknown',
      machineModel:  null,
      desktopEnv:    cleanDesktopEnv(detectDesktopEnv(), process.platform),
      terminal:      detectTerminal(),
      installedTools: [],
    };
  }
}
