import si from 'systeminformation';
import { cleanHardwareName } from './clean.js';

export async function collectGpu() {
  try {
    const data = await si.graphics();
    const controllers = data.controllers ?? [];
    // Prefer discrete GPU (fixed VRAM) over integrated (dynamic shared VRAM)
    const gpu = controllers.find(c => c.vramDynamic === false) ?? controllers[0];
    const disp = data.displays?.[0];

    const allModels = controllers.map(c => cleanHardwareName(c.model)).filter(Boolean);

    return {
      model:       cleanHardwareName(gpu?.model) || null,
      allModels,
      vramMb:      gpu?.vram || null,
      vendor:      gpu?.vendor || null,
      resolutionX: disp?.resolutionX || disp?.currentResX || null,
      resolutionY: disp?.resolutionY || disp?.currentResY || null,
      refreshRate: disp?.currentRefreshRate || disp?.refreshRate || null,
    };
  } catch {
    return { model: null, allModels: [], vramMb: null, vendor: null, resolutionX: null, resolutionY: null, refreshRate: null };
  }
}
