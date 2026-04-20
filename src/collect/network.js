import si from 'systeminformation';

export async function collectNetwork({ noRates = false } = {}) {
  try {
    const ifaces = await si.networkInterfaces();
    const ifaceArr = Array.isArray(ifaces) ? ifaces : [ifaces];

    let stats;
    if (noRates) {
      stats = await si.networkStats('*');
    } else {
      // Prime rx_sec computation, then take the real measurement
      await si.networkStats('*');
      await new Promise(r => setTimeout(r, 1000));
      stats = await si.networkStats('*');
    }

    // Pick busiest non-null interface; fall back to highest cumulative rx_bytes
    const withRates = stats.filter(s => s.rx_sec !== null && s.tx_sec !== null);
    const primary =
      withRates.sort((a, b) => (b.rx_sec + b.tx_sec) - (a.rx_sec + a.tx_sec))[0] ||
      stats.filter(s => s.rx_bytes > 0).sort((a, b) => b.rx_bytes - a.rx_bytes)[0] ||
      stats[0];

    const matchedIface = ifaceArr.find(i => i.iface === primary?.iface);

    return {
      hasActiveInterface: !!primary,
      rxBytesPerSec:      Math.round(Math.max(0, primary?.rx_sec ?? 0)),
      txBytesPerSec:      Math.round(Math.max(0, primary?.tx_sec ?? 0)),
      primaryIface:       primary?.iface || 'none',
      localIp:            matchedIface?.ip4 || null,
    };
  } catch {
    return {
      hasActiveInterface: false,
      rxBytesPerSec:      0,
      txBytesPerSec:      0,
      primaryIface:       'none',
      localIp:            null,
    };
  }
}
