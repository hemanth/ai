import { classifyDevice } from '../shared/device.js';

export async function checkGpu() {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' }).catch(() => null);
  const device = classifyDevice({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints, vendor: adapter?.info?.vendor });
  let problem = null;
  if (!adapter) problem = 'This browser has no WebGPU, so models can’t run here.';
  else if (!adapter.features.has('shader-f16')) problem = 'This GPU can’t run these models. It lacks 16-bit shaders.';
  return { device, problem };
}

// Resolves with the finished run. cancel() stops at once, even in the middle of a download.
export function startRun(modelId, onProgress) {
  const worker = new Worker(new URL('./llm-worker.js', import.meta.url), { type: 'module' });
  const finished = new Promise((resolve, reject) => {
    worker.onmessage = ({ data }) => {
      if (data.type === 'done') { worker.terminate(); resolve(data); }
      else if (data.type === 'error') { worker.terminate(); reject(new Error(data.message)); }
      else onProgress(data);
    };
    worker.onerror = (e) => { worker.terminate(); reject(new Error(e.message || 'The model stopped.')); };
  });
  worker.postMessage({ modelId });
  return { finished, cancel: () => worker.terminate() };
}
