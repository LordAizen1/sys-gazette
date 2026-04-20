import si from 'systeminformation';

export async function collectBattery() {
  try {
    const b = await si.battery();
    if (!b.hasBattery) return { hasBattery: false, percent: 100, isCharging: true, timeRemainingMinutes: null };
    return {
      hasBattery: true,
      percent: Math.round(b.percent),
      isCharging: b.isCharging,
      acConnected: b.acConnected ?? false,
      timeRemainingMinutes: b.timeRemaining > 0 ? b.timeRemaining : null,
    };
  } catch {
    return { hasBattery: false, percent: 100, isCharging: true, timeRemainingMinutes: null };
  }
}
