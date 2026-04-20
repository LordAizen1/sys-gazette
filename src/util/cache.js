import fs from 'fs';
import path from 'path';
import os from 'os';

const CACHE_PATH = path.join(os.homedir(), '.cache', 'sys-gazette', 'last.json');

export function readCache() {
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  } catch {
    return null;
  }
}

export function writeCache(snapshot) {
  try {
    fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
    fs.writeFileSync(CACHE_PATH, JSON.stringify(snapshot, null, 2));
  } catch {
    // cache write failures are non-fatal
  }
}
