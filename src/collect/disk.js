import si from 'systeminformation';

export async function collectDisks() {
  try {
    const fsSizes = await si.fsSize();
    return fsSizes
      .filter(fs => fs.size > 0)
      .map(fs => ({
        mount: fs.mount,
        fs: fs.type,
        totalBytes: fs.size,
        usedBytes: fs.used,
        usedPercent: Math.round((fs.used / fs.size) * 100),
      }));
  } catch {
    return [];
  }
}
