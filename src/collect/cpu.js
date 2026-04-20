import si from 'systeminformation';
import { cleanCpuBrand } from './clean.js';

export async function prewarmCpu() {
  try { await si.currentLoad(); } catch { /* ignore */ }
}

export async function collectCpu() {
  try {
    const [cpuData, loadData, tempData] = await Promise.all([
      si.cpu(),
      si.currentLoad(),
      si.cpuTemperature(),
    ]);

    const tempCelsius = tempData.main > 0 ? tempData.main : null;
    const throttling = tempCelsius !== null && tempCelsius > 95;

    const brand = cpuData.brand || '';
    const mfr   = cpuData.manufacturer || '';
    const raw   = brand.toLowerCase().includes(mfr.toLowerCase()) ? brand : `${mfr} ${brand}`.trim();
    return {
      model: cleanCpuBrand(raw),
      cores: cpuData.physicalCores || cpuData.cores,
      threads: cpuData.cores,
      speedGHz: cpuData.speed,
      loadPercent: Math.round(loadData.currentLoad),
      tempCelsius,
      throttling,
    };
  } catch {
    return {
      model: 'unknown',
      cores: 1,
      threads: 1,
      speedGHz: 0,
      loadPercent: 0,
      tempCelsius: null,
      throttling: false,
    };
  }
}
