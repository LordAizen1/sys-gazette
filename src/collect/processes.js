import si from 'systeminformation';

export async function collectProcesses() {
  try {
    const procs = await si.processes();
    return {
      total: procs.all,
      running: procs.running,
    };
  } catch {
    return { total: 0, running: 0 };
  }
}
