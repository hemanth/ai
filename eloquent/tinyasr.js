/**
 * Direct in-worker TinyASR runtime for Eloquent Web (Apache-2.0, dkaraush/tinyasr / TelegramMessenger/TinyASR).
 * Fetches shared ~900 KB WASM binaries from /ai/_shared/tinyasr/ (falling back to GitHub raw for local dev)
 * and ~30-38 MiB INT4 Zipformer `.tzf.gz` models from Hugging Face with Cache API persistence.
 */

export const DEFAULT_WASM_BASE = "/ai/_shared/tinyasr/";
export const FALLBACK_WASM_BASE = "https://raw.githubusercontent.com/dkaraush/tinyasr/HEAD/web/";
export const DEFAULT_MODEL_BASE = "https://huggingface.co/TelegramMessenger/TinyASR/resolve/main/models/";
export const DEFAULT_CACHE_NAME = "tinyasr-models-v1";

export const TINYASR_MODELS = [
  { file: "en-ru-uk.tzf", name: "English / Russian / Ukrainian", langs: ["en", "ru", "uk"], mb: 33.4 },
  { file: "en-es-it-pt.tzf", name: "Spanish / Italian / Portuguese", langs: ["es", "it", "pt"], mb: 32.2 },
  { file: "fr-de.tzf", name: "French / German", langs: ["fr", "de"], mb: 32.3 },
  { file: "hi-mr-ur.tzf", name: "Hindi / Marathi / Urdu", langs: ["hi", "hi-Deva", "mr", "mr-Deva", "ur"], mb: 31.8 },
  { file: "ta-te-kn-ml.tzf", name: "Tamil / Telugu / Kannada / Malayalam", langs: ["ta", "te", "kn", "ml"], mb: 37.0 },
  { file: "gu-bn-pa-si-or-as.tzf", name: "Gujarati / Bengali / Punjabi / Odia / Assamese / Sinhala", langs: ["gu", "bn", "pa", "si", "or", "as"], mb: 36.5 },
  { file: "zh.tzf", name: "Chinese (Simplified / Traditional)", langs: ["zh-Hans", "zh-Hant"], mb: 37.2 },
  { file: "ja.tzf", name: "Japanese", langs: ["ja", "ja-Hira", "ja-Kana"], mb: 37.0 },
  { file: "ko.tzf", name: "Korean", langs: ["ko"], mb: 36.0 },
  { file: "ar.tzf", name: "Arabic", langs: ["ar"], mb: 31.3 },
];

export const LANG_TO_MODEL_FILE = {
  en: "en-ru-uk.tzf",
  ru: "en-ru-uk.tzf",
  uk: "en-ru-uk.tzf",
  es: "en-es-it-pt.tzf",
  it: "en-es-it-pt.tzf",
  pt: "en-es-it-pt.tzf",
  fr: "fr-de.tzf",
  de: "fr-de.tzf",
  hi: "hi-mr-ur.tzf",
  mr: "hi-mr-ur.tzf",
  ur: "hi-mr-ur.tzf",
  ta: "ta-te-kn-ml.tzf",
  te: "ta-te-kn-ml.tzf",
  kn: "ta-te-kn-ml.tzf",
  ml: "ta-te-kn-ml.tzf",
  gu: "gu-bn-pa-si-or-as.tzf",
  bn: "bn.tzf",
  pa: "gu-bn-pa-si-or-as.tzf",
  zh: "zh.tzf",
  "zh-Hans": "zh.tzf",
  "zh-Hant": "zh.tzf",
  ja: "ja.tzf",
  ko: "ko.tzf",
  ar: "ar.tzf",
};

export function resolveModelForLang(lang) {
  const raw = (lang || "en").trim();
  const base = raw.split("-")[0].toLowerCase();
  const code =
    raw === "zh" || base === "zh"
      ? raw === "zh-Hant"
        ? "zh-Hant"
        : "zh-Hans"
      : LANG_TO_MODEL_FILE[raw]
        ? raw
        : LANG_TO_MODEL_FILE[base]
          ? base
          : "en";
  const file = LANG_TO_MODEL_FILE[code] || "en-ru-uk.tzf";
  const info = TINYASR_MODELS.find((m) => m.file === file) || TINYASR_MODELS[0];
  return { file, langCode: code, info };
}

export function wordsToText(words) {
  if (!Array.isArray(words) || words.length === 0) return "";
  let out = "";
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (!w || !w.text) continue;
    if (w.text === "\n" || w.text === "\n\n") {
      out += w.text;
      continue;
    }
    const needsSpace = out.length > 0 && !out.endsWith("\n") && !w.join;
    out += (needsSpace ? " " : "") + w.text;
  }
  return out.trim();
}

async function gunzipBuffer(buf) {
  const b = new Uint8Array(buf, 0, Math.min(2, buf.byteLength));
  if (b[0] !== 0x1f || b[1] !== 0x8b) return buf;
  return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}

async function fetchCachedBuffer(url, { label = url, cacheName = DEFAULT_CACHE_NAME, onProgress } = {}) {
  let cache = null;
  if (typeof caches !== "undefined") {
    try {
      cache = await caches.open(cacheName);
      const hit = await cache.match(url);
      if (hit && hit.ok) {
        const buf = await hit.arrayBuffer();
        onProgress?.({ file: label, loaded: buf.byteLength, total: buf.byteLength, progress: 100, cached: true });
        return buf;
      }
    } catch {}
  }

  const res = await fetch(url, { mode: "cors" });
  if (!res.ok) throw new Error(`Failed to fetch ${label} (HTTP ${res.status})`);

  const total = Number(res.headers.get("content-length")) || 0;
  if (!res.body || !total) {
    const buf = await res.arrayBuffer();
    onProgress?.({ file: label, loaded: buf.byteLength, total: buf.byteLength, progress: 100, cached: false });
    if (cache) {
      try {
        await cache.put(url, new Response(buf.slice(0), { headers: { "Content-Type": "application/octet-stream" } }));
      } catch {}
    }
    return buf;
  }

  const reader = res.body.getReader();
  const parts = [];
  let loaded = 0;
  let lastPct = -1;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    loaded += value.byteLength;
    const pct = Math.min(99, Math.round((loaded / total) * 100));
    if (pct !== lastPct) {
      lastPct = pct;
      onProgress?.({ file: label, loaded, total, progress: pct, cached: false });
    }
  }
  const combined = new Uint8Array(loaded);
  let off = 0;
  for (const p of parts) {
    combined.set(p, off);
    off += p.byteLength;
  }
  onProgress?.({ file: label, loaded, total, progress: 100, cached: false });
  if (cache) {
    try {
      await cache.put(url, new Response(combined.buffer.slice(0), { headers: { "Content-Type": "application/octet-stream" } }));
    } catch {}
  }
  return combined.buffer;
}

export async function isTinyAsrCached(lang = "en", cacheName = DEFAULT_CACHE_NAME) {
  if (typeof caches === "undefined") return false;
  try {
    const { file } = resolveModelForLang(lang);
    const cache = await caches.open(cacheName);
    const hit = await cache.match(`${DEFAULT_MODEL_BASE}${file}.gz`);
    return Boolean(hit && hit.ok);
  } catch {
    return false;
  }
}

async function fetchBestWasm(wasmBase, name, cacheName) {
  const bases = wasmBase === DEFAULT_WASM_BASE ? [DEFAULT_WASM_BASE, FALLBACK_WASM_BASE] : [wasmBase];
  let lastErr = null;
  for (const base of bases) {
    try {
      const relaxedBuf = await fetchCachedBuffer(`${base}${name}-relaxed.wasm`, {
        label: `${name}-relaxed.wasm`,
        cacheName,
      });
      if (WebAssembly.validate(relaxedBuf)) return relaxedBuf;
    } catch (err) {
      lastErr = err;
    }
    try {
      return await fetchCachedBuffer(`${base}${name}.wasm`, {
        label: `${name}.wasm`,
        cacheName,
      });
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error(`Could not load ${name}.wasm`);
}

export function createTinyAsrDirect({
  wasmBase = DEFAULT_WASM_BASE,
  modelBase = DEFAULT_MODEL_BASE,
  cacheName = DEFAULT_CACHE_NAME,
} = {}) {
  let exportsObj = null;
  let memory = null;
  let vadBytes = null;
  const loadedModels = new Map();
  let bootPromise = null;

  const mem = () => new Uint8Array(memory.buffer);
  const readCstr = (ptr) => {
    if (!ptr) return null;
    const m = mem();
    let end = ptr;
    while (m[end]) end++;
    return new TextDecoder().decode(m.slice(ptr, end));
  };
  const putBytes = (u8) => {
    const p = exportsObj.tinyasr_alloc(u8.length);
    mem().set(u8, p);
    return [p, u8.length];
  };
  const putCstr = (s) => putBytes(new TextEncoder().encode(s + "\0"));
  const freePtr = ([p, n]) => exportsObj.tinyasr_dealloc(p, n);
  const withPcm = (arr, fn) => {
    const p = exportsObj.tinyasr_alloc(arr.length * 4);
    new Float32Array(memory.buffer, p, arr.length).set(arr);
    try {
      return fn(p);
    } finally {
      exportsObj.tinyasr_dealloc(p, arr.length * 4);
    }
  };

  async function init(onProgress) {
    if (exportsObj) return;
    if (bootPromise) return bootPromise;
    bootPromise = (async () => {
      const [wasmBuf, vadGz] = await Promise.all([
        fetchBestWasm(wasmBase, "tinyasr", cacheName),
        fetchCachedBuffer(`${modelBase}silero_vad.onnx.gz`, {
          label: "silero_vad.onnx (1.9 MB)",
          cacheName,
          onProgress,
        }),
      ]);
      vadBytes = new Uint8Array(await gunzipBuffer(vadGz));
      const mod = new WebAssembly.Module(wasmBuf);
      const inst = new WebAssembly.Instance(mod, {
        env: { now: () => performance.now() / 1000 },
      });
      exportsObj = inst.exports;
      memory = exportsObj.memory;
    })();
    try {
      await bootPromise;
    } catch (err) {
      bootPromise = null;
      throw err;
    }
  }

  async function loadModel(langOrFile, onProgress) {
    await init(onProgress);
    const isFile = typeof langOrFile === "string" && langOrFile.endsWith(".tzf");
    const resolved = isFile ? { file: langOrFile, langCode: "en" } : resolveModelForLang(langOrFile);
    if (loadedModels.has(resolved.file)) return resolved;

    const info = TINYASR_MODELS.find((m) => m.file === resolved.file);
    const label = `${resolved.file} (${info ? info.mb + " MB" : "TinyASR"})`;
    const gzBuf = await fetchCachedBuffer(`${modelBase}${resolved.file}.gz`, {
      label,
      cacheName,
      onProgress,
    });
    const rawBytes = new Uint8Array(await gunzipBuffer(gzBuf));
    const a = putBytes(rawBytes);
    const v = putBytes(vadBytes);
    const errPtr = exportsObj.tinyasr_alloc(256);
    mem()[errPtr] = 0;
    const mPtr = exportsObj.tinyasr_load(a[0], a[1], v[0], v[1], errPtr, 256);
    freePtr(a);
    freePtr(v);
    const errMsg = readCstr(errPtr);
    exportsObj.tinyasr_dealloc(errPtr, 256);
    if (!mPtr) throw new Error(errMsg || `Failed to load ${resolved.file}`);
    loadedModels.set(resolved.file, mPtr);
    return resolved;
  }

  async function transcribe(pcm16k, { language = "en", beam = 1, onProgress, onDownloadProgress } = {}) {
    await init(onDownloadProgress);
    const { file, langCode } = await loadModel(language, onDownloadProgress);
    const modelPtr = loadedModels.get(file);

    const t0 = performance.now();
    const totalSec = pcm16k.length / 16000;
    const lPtr = putCstr(langCode);
    const errPtr = exportsObj.tinyasr_alloc(512);
    mem()[errPtr] = 0;
    const fPtr = exportsObj.tinyasr_file_new(modelPtr, lPtr[0], beam, errPtr, 512);
    const errMsg = readCstr(errPtr);
    freePtr(lPtr);
    exportsObj.tinyasr_dealloc(errPtr, 512);
    if (!fPtr) throw new Error(errMsg || `Failed to create TinyASR file session for ${langCode}`);

    const words = [];
    const drain = () => {
      for (let rPtr; (rPtr = exportsObj.tinyasr_file_next(fPtr)); ) {
        const parsed = JSON.parse(readCstr(rPtr));
        if (Array.isArray(parsed)) {
          for (const w of parsed) {
            if (w && w.text && w.text !== "\n" && w.text !== "\n\n") {
              words.push(w);
            }
          }
        }
        if (onProgress && totalSec > 0) {
          onProgress(Math.min(0.99, exportsObj.tinyasr_file_position(fPtr) / totalSec));
        }
      }
    };

    try {
      for (let off = 0; off < pcm16k.length; off += 80000) {
        const chunk = pcm16k.subarray(off, Math.min(off + 80000, pcm16k.length));
        withPcm(chunk, (p) => exportsObj.tinyasr_file_push(fPtr, p, chunk.length));
        drain();
      }
      exportsObj.tinyasr_file_finish(fPtr);
      drain();
      const detectedLang = readCstr(exportsObj.tinyasr_file_lang(fPtr)) || langCode;
      const elapsedMs = Math.round(performance.now() - t0);
      onProgress?.(1);
      return {
        text: wordsToText(words),
        words,
        language: detectedLang,
        elapsedMs,
        rtf: totalSec > 0 ? elapsedMs / 1000 / totalSec : 0,
      };
    } finally {
      exportsObj.tinyasr_file_free(fPtr);
    }
  }

  return { init, loadModel, transcribe };
}
