import si from 'systeminformation';

export async function collectMemory() {
  try {
    const mem = await si.mem();
    return {
      totalBytes: mem.total,
      usedBytes: mem.active,
      freeBytes: mem.available,
      usedPercent: Math.round((mem.active / mem.total) * 100),
    };
  } catch {
    return {
      totalBytes: 0,
      usedBytes: 0,
      freeBytes: 0,
      usedPercent: 0,
    };
  }
}
