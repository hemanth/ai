import { createModelCache, isModelCached } from "./model-cache.js?v=38";
import { createTinyAsrDirect, isTinyAsrCached } from "./tinyasr.js?v=39";

/**
 * Web Worker — Pure On-Device Pipeline
 *
 * Models:
 *   - ASR: TelegramMessenger/TinyASR (865 KB Rust WASM + 33.4 MB INT4 Zipformer, Silero VAD, no 30s cap)
 *   - Normalizer & Transforms: onnx-community/s1-mini-ONNX (~355–403 MB GPU weights, Superwhisper S1-mini)
 *
 * Message protocol:
 *   loading → progress → warmup → ready
 *   stream-audio(audio) → live-transcript
 *   transcribe(audio) → start → raw → token → complete
 *   generate({ mode, text }) → start → token → complete
 */

const TJS = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.2.0";

const ASR_MODEL = "TelegramMessenger/TinyASR";
const NORMALIZER_MODEL = "onnx-community/s1-mini-ONNX";
const MODEL_REVISIONS = {
  [NORMALIZER_MODEL]: "545466fa40a4c79f4063cf5359df037dee8f2c8d",
};

const STREAM_WINDOW_SAMPLES = 30 * 16000;

const S1_SYSTEM_PROMPT =
  "You are a text normalizer for speech-to-text transcripts. The input begins " +
  "with a control line specifying the styling, structure, and context settings; " +
  "clean the transcript to match those settings and output only the cleaned text.";

const S1_CONTROL_LINES = {
  polish: "[Styling: Standard] [Structure: Prose] [Context: General]",
  formal: "[Styling: Formal] [Structure: Prose] [Context: General]",
  keypoints: "[Styling: Standard] [Structure: Lists] [Context: General]",
  short: "[Styling: Concise] [Structure: Prose] [Context: General]",
};

let transcriber = null;
let normalizer = null;

let loadingASR = null;
let loadingNormalizer = null;
let backend = null;
const modelCache = createModelCache();

async function runtime() {
  const transformers = await import(TJS);
  transformers.env.allowLocalModels = false;
  transformers.env.useBrowserCache = true;
  transformers.env.useCustomCache = true;
  transformers.env.customCache = modelCache;
  // Static mobile hosting is usually not cross-origin isolated.
  if (!self.crossOriginIsolated) transformers.env.backends.onnx.wasm.numThreads = 1;
  return transformers;
}

async function detectBackend() {
  if (backend) return backend;
  try {
    const adapter = await navigator.gpu?.requestAdapter();
    if (adapter) {
      backend = { device: "webgpu", dtype: adapter.features.has("shader-f16") ? "q4f16" : "q4" };
      return backend;
    }
  } catch {}
  backend = { device: "wasm", dtype: "q8" };
  return backend;
}

function progressCallback(model) {
  return info => {
    if (info.status === "progress" && info.file) {
      self.postMessage({ type: "progress", data: {
        model, file: info.file, loaded: info.loaded || 0, total: info.total || 0,
      } });
    }
  };
}

async function createTinyAsrTranscriber() {
  const cached = await isTinyAsrCached("en");
  self.postMessage({
    type: "model-status",
    data: {
      model: ASR_MODEL,
      message: cached
        ? "Restoring TinyASR from device storage…"
        : "Loading TinyASR (33.4 MB INT4 WASM)…",
    },
  });

  const engine = createTinyAsrDirect();
  const onProgress = (p) => {
    self.postMessage({
      type: "progress",
      data: {
        model: ASR_MODEL,
        file: p.file,
        loaded: p.loaded || 0,
        total: p.total || 0,
      },
    });
  };

  await engine.init(onProgress);
  await engine.loadModel("en", onProgress);

  const instance = async (audio, options = {}) => {
    const samples = audio instanceof Float32Array ? audio : new Float32Array(audio || 0);
    if (!samples.length) return { text: "" };
    return engine.transcribe(samples, {
      language: options.language || "en",
      beam: options.beam || 1,
    });
  };
  instance.dispose = async () => {};

  self.postMessage({ type: "warmup", data: { model: ASR_MODEL } });
  await instance(new Float32Array(16000));
  return instance;
}

async function createModel(task, model, warmup) {
  const { pipeline } = await runtime();
  const preferred = await detectBackend();
  // This S1 export uses GatherBlockQuantized, unsupported by the WASM runtime.
  // Do not download its much larger q8 weights only to fail session creation.
  if (model === NORMALIZER_MODEL && preferred.device !== "webgpu") {
    throw new Error("Polishing requires working WebGPU in this browser. Transcription is still available.");
  }
  let candidate;
  try {
    const cached = await isModelCached(model);
    self.postMessage({
      type: "model-status",
      data: {
        model,
        message: cached
          ? "Restoring polishing model from device storage…"
          : "Loading polishing model for the first time…",
      },
    });
    candidate = await pipeline(task, model, {
      device: preferred.device,
      revision: MODEL_REVISIONS[model],
      dtype: preferred.dtype,
      progress_callback: progressCallback(model),
    });
    self.postMessage({ type: "warmup", data: { model } });
    await warmup(candidate);
    return candidate;
  } catch (error) {
    try { await candidate?.dispose(); } catch {}
    throw error;
  }
}

function ensureTranscriber() {
  if (transcriber) return Promise.resolve(transcriber);
  if (!loadingASR) {
    loadingASR = createTinyAsrTranscriber()
      .then(model => (transcriber = model))
      .finally(() => { loadingASR = null; });
  }
  return loadingASR;
}

function ensureNormalizer() {
  if (normalizer) return Promise.resolve(normalizer);
  if (!loadingNormalizer) {
    loadingNormalizer = createModel("text-generation", NORMALIZER_MODEL, model => model([
      { role: "system", content: S1_SYSTEM_PROMPT },
      { role: "user", content: `${S1_CONTROL_LINES.polish}\nhello world` },
    ], { max_new_tokens: 2, do_sample: false,
      tokenizer_encode_kwargs: { enable_thinking: false } }))
      .then(model => (normalizer = model))
      .finally(() => { loadingNormalizer = null; });
  }
  return loadingNormalizer;
}

async function loadModels() {
  const cached = await isTinyAsrCached("en");
  self.postMessage({ type: "loading", data: { cached } });
  try {
    await ensureTranscriber();
    self.postMessage({ type: "ready", data: { transcriptionOnly: true } });
  } catch (err) {
    self.postMessage({ type: "error", data: { message: err.message || String(err) } });
  }
}

const IS_MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test(self.navigator?.userAgent || "");

function hasVoiceEnergy(samples, threshold = 0.004) {
  if (!samples || !samples.length) return false;
  const step = Math.max(1, Math.floor(samples.length / 512));
  let sumSq = 0;
  let count = 0;
  for (let i = 0; i < samples.length; i += step) {
    const s = samples[i];
    sumSq += s * s;
    count++;
  }
  return count > 0 && Math.sqrt(sumSq / count) >= threshold;
}

function findSilenceSplit(samples, targetIndex, searchRadius = 8000) {
  const minIdx = Math.max(16000, targetIndex - searchRadius);
  const maxIdx = Math.min(samples.length - 4000, targetIndex + searchRadius);
  if (minIdx >= maxIdx) return Math.min(targetIndex, samples.length);

  const windowSize = 800; // 50ms at 16kHz
  let bestIdx = targetIndex;
  let minEnergy = Infinity;

  for (let start = minIdx; start + windowSize <= maxIdx; start += 400) {
    let sumSq = 0;
    for (let i = start; i < start + windowSize; i += 4) {
      const s = samples[i];
      sumSq += s * s;
    }
    if (sumSq < minEnergy) {
      minEnergy = sumSq;
      bestIdx = start + (windowSize >> 1);
    }
  }
  return bestIdx;
}

/**
 * Instant (<1ms) on-device text normalizer & transformer for low-latency mobile dictation.
 * Removes spoken fillers, collapses stutters, resolves self-corrections, fixes contractions,
 * capitalization, and formats prose or bullet lists without waiting on a 400MB LLM.
 */
export function fastTransformText(input, mode = "polish") {
  if (!input || !input.trim()) return "";
  let text = input.trim();

  // 1. Collapse immediate repeated 2-3 word phrases and single words (stutters)
  text = text.replace(/\b(\w+\s+\w+\s+\w+)(?:\s+\1\b)+/gi, "$1");
  text = text.replace(/\b(\w+\s+\w+)(?:\s+\1\b)+/gi, "$1");
  text = text.replace(/\b(\w+)(?:\s+\1\b)+/gi, "$1");

  // 2. Remove hesitation sounds (um, uh, erm, ah, hmm)
  text = text.replace(/\b(?:um+|uh+m*|er+m*|ah+|hmm+)\b[,.]?\s*/gi, " ");

  // 3. Resolve spoken self-corrections:
  // 3a. Verb-phrase repetition corrections: e.g. "send the report to Sarah? I mean send the summary to Sarah"
  text = text.replace(
    /\b(\w+)\s+[^.?!,;]+?[.?!,]?\s+(?:no\s+wait[,\s]+i\s+mean|sorry[,\s]+i\s+mean|i\s+mean|or\s+rather)\s+(\1\b[^.?!]+)/gi,
    "$2",
  );
  // 3b. Number + noun or quantifier corrections: e.g. "three designers. Sorry, two designers", "fifty thousand, or rather sixty thousand"
  text = text.replace(
    /\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|\d+)(?:\s+(?:hundred|thousand|million|[a-z]+))?[.?!,]?\s*(?:no\s+wait(?:[,\s]+i\s+mean)?|wait\s+no|sorry(?:[,\s]+i\s+mean)?|or\s+rather|i\s+mean)[,\s]+((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|\d+)(?:\s+(?:hundred|thousand|million|[a-z]+))?)/gi,
    "$1",
  );
  // 3c. Single token / time / day corrections: e.g. "is Friday. No wait, I mean Monday", "at 3pm no wait 4pm"
  text = text.replace(
    /\b(\S+)[.?!,]?\s+(?:no\s+wait(?:[,\s]+i\s+mean)?|wait\s+no|sorry[,\s]+i\s+mean|or\s+rather|i\s+mean)[,\s]+(\S+)/gi,
    "$2",
  );

  // 4. Remove discourse fillers
  text = text.replace(/\b(?:you\s+know|i\s+mean|basically|literally|sort\s+of|kind\s+of)\b[,.]?\s*/gi, " ");
  text = text.replace(
    /\b(need|needs|needed|want|wants|wanted|should|would|could|might|probably|also|just|really|had|have|has|got|get|book|send|make|take|say|said|think|thought)\s+like\b\s*/gi,
    "$1 ",
  );
  text = text.replace(
    /(?:^|[.?!]\s+)(?:hey\s+so|so\s+yeah|yeah\s+so|well\s+so|okay\s+so|ok\s+so|hey|so)\b[,\s]*/gi,
    (m) => {
      const punc = m.match(/[.?!]/);
      return punc ? punc[0] + " " : "";
    },
  );

  // 5. Re-run stutter cleanup after filler removal
  text = text.replace(/\b(\w+)(?:\s+\1\b)+/gi, "$1");

  // 6. Fix contractions and standalone I
  const contractions = [
    [/\bi\b/g, "I"],
    [/\bim\b/gi, "I'm"],
    [/\bive\b/gi, "I've"],
    [/\bid\b/gi, "I'd"],
    [/\bdont\b/gi, "don't"],
    [/\bdoesnt\b/gi, "doesn't"],
    [/\bdidnt\b/gi, "didn't"],
    [/\bcant\b/gi, "can't"],
    [/\bwont\b/gi, "won't"],
    [/\bshouldnt\b/gi, "shouldn't"],
    [/\bcouldnt\b/gi, "couldn't"],
    [/\bwouldnt\b/gi, "wouldn't"],
    [/\bisnt\b/gi, "isn't"],
    [/\barent\b/gi, "aren't"],
    [/\bwasnt\b/gi, "wasn't"],
    [/\bwerent\b/gi, "weren't"],
    [/\bhasnt\b/gi, "hasn't"],
    [/\bhavent\b/gi, "haven't"],
  ];
  for (const [re, rep] of contractions) text = text.replace(re, rep);

  // 7. Clean spacing and sentence-initial conjunctions
  text = text.replace(/\s+/g, " ").replace(/\s+([,.;?!])/g, "$1").replace(/([,.;?!])\1+/g, "$1").trim();
  text = text.replace(/(^|[.?!]\s+)(?:and|but|so)\s+/gi, "$1");

  // 8. Mode-specific transforms
  if (mode === "formal") {
    text = text
      .replace(/\bI'm\b/g, "I am")
      .replace(/\bI've\b/g, "I have")
      .replace(/\bdon't\b/gi, "do not")
      .replace(/\bdoesn't\b/gi, "does not")
      .replace(/\bdidn't\b/gi, "did not")
      .replace(/\bcan't\b/gi, "cannot")
      .replace(/\bwon't\b/gi, "will not")
      .replace(/\bshouldn't\b/gi, "should not")
      .replace(/\bcouldn't\b/gi, "could not")
      .replace(/\bwouldn't\b/gi, "would not")
      .replace(/\btalked to\b/gi, "spoke with")
      .replace(/\bwe need\b/gi, "we require")
      .replace(/\bcan you also\b/gi, "please also")
      .replace(/\bcan you\b/gi, "please")
      .replace(/\bprobably\b\s*/gi, "");
  } else if (mode === "short") {
    text = text
      .replace(/\b(?:I think(?: that)?|I believe(?: that)?|in my opinion)\s+/gi, "")
      .replace(/\b(?:probably|really|very|actually|quite|just)\s+/gi, "")
      .replace(/\bwe should\s+/gi, "")
      .replace(/\bcan you(?: also)?\s+/gi, "");
  }

  // Capitalize sentences and ensure terminal punctuation
  text = text.replace(/(^|[.?!]\s+)([a-z])/g, (_, p1, p2) => p1 + p2.toUpperCase());
  if (text && !/[.?!]$/.test(text)) text += ".";

  if (mode === "keypoints") {
    const sentences = text
      .split(/(?<=[.?!])\s+/)
      .map(s => s.trim())
      .filter(Boolean);
    return sentences.map(s => "• " + s).join("\n");
  }

  return text;
}

/**
 * Transcribe audio using TinyASR (no 30s cap, Silero VAD) and normalize
 * @param {Object} data - { audio: Float32Array, reuseStreamCache?: boolean, fastPolish?: boolean }
 */
async function transcribe({ audio, reuseStreamCache = false, fastPolish = false } = {}) {
  if (!transcriber) {
    self.postMessage({ type: "error", data: { message: "Models not ready." } });
    return;
  }

  const cachedChunks = reuseStreamCache ? [...streamCompletedChunks] : [];
  const cachedChunkEnds = reuseStreamCache ? [...streamChunkEnds] : [];
  const prevStreamLen = reuseStreamCache ? lastStreamAudioLength : 0;
  const prevStreamText = reuseStreamCache ? lastStreamTranscript : "";

  streamCompletedChunks = [];
  streamChunkEnds = [];
  lastStreamAudioLength = 0;
  lastStreamTranscript = "";
  lastTailText = "";

  try {
    self.postMessage({ type: "start" });
    self.postMessage({ type: "phase", data: { phase: "transcribing" } });

    const samples = audio instanceof Float32Array ? audio : new Float32Array(audio || 0);
    let rawTranscript = "";

    // Fast Path 1: Live stream already transcribed up to the end (or only trailing silence remains)
    if (
      reuseStreamCache &&
      prevStreamText &&
      prevStreamLen > 0 &&
      samples.length >= prevStreamLen
    ) {
      const trailingDelta = samples.subarray(prevStreamLen);
      if (trailingDelta.length === 0 || (trailingDelta.length < 24000 && !hasVoiceEnergy(trailingDelta))) {
        rawTranscript = prevStreamText;
      }
    }

    // Fast Path 2: Reuse finalized live chunks and only transcribe the remaining tail
    if (!rawTranscript && reuseStreamCache && cachedChunks.length > 0 && cachedChunkEnds.length === cachedChunks.length) {
      const startOffset = cachedChunkEnds[cachedChunkEnds.length - 1];
      if (startOffset > 0 && startOffset <= samples.length) {
        const segments = [...cachedChunks];
        const remaining = samples.subarray(startOffset);
        if (remaining.length >= 800 && hasVoiceEnergy(remaining, 0.002)) {
          const asrResult = await transcriber(remaining);
          const segText = (typeof asrResult === "string" ? asrResult : asrResult?.text || "").trim();
          if (segText) segments.push(segText);
        }
        rawTranscript = segments.filter(Boolean).join(" ").trim();
      }
    }

    // Standard Path: Transcribe full audio directly with TinyASR (constant ~2-3 MB audio RAM, Silero VAD, no 30s cap)
    if (!rawTranscript && samples.length >= 400) {
      const asrResult = await transcriber(samples);
      rawTranscript = (
        typeof asrResult === "string" ? asrResult : asrResult?.text || ""
      ).trim();
    }

    if (!rawTranscript) {
      self.postMessage({ type: "complete" });
      return;
    }

    // Emit raw ASR transcript to frontend for immediate display
    self.postMessage({ type: "raw", data: { rawText: rawTranscript } });
    self.postMessage({ type: "phase", data: { phase: "polishing" } });

    // Mobile Fast Path: Instant (<1ms) on-device polish without blocking on a 400MB WebGPU LLM
    if (fastPolish || IS_MOBILE) {
      const polished = fastTransformText(rawTranscript, "polish");
      self.postMessage({ type: "token", data: { token: polished || rawTranscript } });
      self.postMessage({ type: "complete" });
      return;
    }

    // Desktop WebGPU Path: Inverse Text Normalization via Superwhisper S1-mini
    let streamedTokens = "";
    try {
      await ensureNormalizer();
      const transformers = await import(TJS);
      const { TextStreamer } = transformers;

      const streamer = new TextStreamer(normalizer.tokenizer, {
        skip_prompt: true,
        skip_special_tokens: true,
        callback_function: (token) => {
          streamedTokens += token;
          self.postMessage({ type: "token", data: { token } });
        },
      });

      const messages = [
        { role: "system", content: S1_SYSTEM_PROMPT },
        { role: "user", content: `${S1_CONTROL_LINES.polish}\n${rawTranscript}` },
      ];

      const tokenizedRaw = await Promise.resolve(normalizer.tokenizer(rawTranscript));
      const wordCount = rawTranscript.split(/\s+/).filter(Boolean).length;
      const inputTokens =
        tokenizedRaw?.input_ids?.size ??
        tokenizedRaw?.input_ids?.dims?.at(-1) ??
        Math.ceil(wordCount * 1.5);
      const maxNewTokens = Math.min(384, Math.max(32, Math.ceil(inputTokens * 1.3) + 24));

      const out = await normalizer(messages, {
        max_new_tokens: maxNewTokens,
        do_sample: false,
        streamer,
        tokenizer_encode_kwargs: { enable_thinking: false },
      });

      // Fallback if streamer did not fire callbacks
      if (!streamedTokens.trim()) {
        const generated = out?.[0]?.generated_text;
        const text = Array.isArray(generated)
          ? generated[generated.length - 1]?.content
          : typeof generated === "string"
          ? generated
          : "";
        if (text) {
          self.postMessage({ type: "token", data: { token: text } });
        }
      }
    } catch (normErr) {
      console.warn("[worker] S1-mini normalization error, falling back to raw transcript:", normErr);
      self.postMessage({ type: "replace", data: { text: rawTranscript } });
      self.postMessage({ type: "model-warning", data: {
        message: "Polishing is unavailable. Your transcript is saved; tap Polish to retry.",
      } });
    }

    self.postMessage({ type: "complete" });
  } catch (err) {
    console.error("[worker] Transcribe error:", err);
    self.postMessage({
      type: "error",
      data: { message: err.message || String(err) },
    });
  }
}

/**
 * Text transformation via instant mobile engine or S1-mini control lines
 */
async function generate({ mode = "polish", text = "", settings = {}, fastPolish = false } = {}) {
  const rawText = text.trim();
  if (!rawText) {
    self.postMessage({ type: "complete" });
    return;
  }

  if (fastPolish || IS_MOBILE) {
    self.postMessage({ type: "start" });
    self.postMessage({ type: "phase", data: { phase: "polishing", mode } });
    const transformed = fastTransformText(rawText, mode);
    self.postMessage({ type: "token", data: { token: transformed || rawText } });
    self.postMessage({ type: "complete" });
    return;
  }

  const controlLine = S1_CONTROL_LINES[mode] || S1_CONTROL_LINES.polish;

  try {
    await ensureNormalizer();
    const transformers = await import(TJS);
    const { TextStreamer } = transformers;

    self.postMessage({ type: "start" });
    self.postMessage({ type: "phase", data: { phase: "polishing", mode } });

    let streamedTokens = "";
    const streamer = new TextStreamer(normalizer.tokenizer, {
      skip_prompt: true,
      skip_special_tokens: true,
      callback_function: (token) => {
        streamedTokens += token;
        self.postMessage({ type: "token", data: { token } });
      },
    });

    const messages = [
      { role: "system", content: S1_SYSTEM_PROMPT },
      { role: "user", content: `${controlLine}\n${rawText}` },
    ];

    const tokenizedRaw = await Promise.resolve(normalizer.tokenizer(rawText));
    const wordCount = rawText.split(/\s+/).filter(Boolean).length;
    const inputTokens =
      tokenizedRaw?.input_ids?.size ??
      tokenizedRaw?.input_ids?.dims?.at(-1) ??
      Math.ceil(wordCount * 1.5);
    const estimatedMax = Math.min(512, Math.max(48, Math.ceil(inputTokens * 1.4) + 32));
    const maxNewTokens = settings.maxTokens ? Math.min(settings.maxTokens, estimatedMax) : estimatedMax;

    const out = await normalizer(messages, {
      max_new_tokens: maxNewTokens,
      do_sample: false,
      streamer,
      tokenizer_encode_kwargs: { enable_thinking: false },
    });

    if (!streamedTokens.trim()) {
      const generated = out?.[0]?.generated_text;
      const textVal = Array.isArray(generated)
        ? generated[generated.length - 1]?.content
        : typeof generated === "string"
        ? generated
        : "";
      if (textVal) {
        self.postMessage({ type: "token", data: { token: textVal } });
      }
    }

    self.postMessage({ type: "complete" });
  } catch (err) {
    self.postMessage({ type: "model-warning", data: { message: err.message || String(err) } });
    self.postMessage({
      type: "error",
      data: { message: err.message || String(err) },
    });
  }
}

let isStreamingASR = false;
let streamCompletedChunks = [];
let streamChunkEnds = [];
let lastStreamAudioLength = 0;
let lastStreamTranscript = "";
let lastTailText = "";

async function streamAudio({ audio, reset, chunkSamples } = {}) {
  if (!transcriber || isStreamingASR) return;
  if (reset) {
    streamCompletedChunks = [];
    streamChunkEnds = [];
    lastStreamAudioLength = 0;
    lastStreamTranscript = "";
    lastTailText = "";
  }
  const samples = audio instanceof Float32Array ? audio : new Float32Array(audio || 0);
  if (!samples.length) return;
  try {
    isStreamingASR = true;
    if (samples.length < lastStreamAudioLength) {
      streamCompletedChunks = [];
      streamChunkEnds = [];
      lastStreamTranscript = "";
      lastTailText = "";
    }

    // If chunkSamples is provided (live mic streaming), use silence-aware ~5s incremental windows
    if (chunkSamples && chunkSamples < STREAM_WINDOW_SAMPLES) {
      const prevLen = lastStreamAudioLength;
      lastStreamAudioLength = samples.length;

      let lastEnd = streamChunkEnds.length ? streamChunkEnds[streamChunkEnds.length - 1] : 0;
      while (samples.length - lastEnd >= chunkSamples + 16000) {
        const splitAt = findSilenceSplit(samples, lastEnd + chunkSamples, 8000);
        const chunk = samples.subarray(lastEnd, splitAt);
        const res = await transcriber(chunk);
        const chunkText = (typeof res === "string" ? res : res?.text || "").trim();
        streamCompletedChunks.push(chunkText);
        streamChunkEnds.push(splitAt);
        lastEnd = splitAt;
        lastTailText = "";
      }

      const tail = samples.subarray(lastEnd);
      const newDelta = samples.subarray(prevLen);
      if (tail.length >= 2400 && ( !lastTailText || hasVoiceEnergy(newDelta) )) {
        const res = await transcriber(tail);
        lastTailText = (typeof res === "string" ? res : res?.text || "").trim();
      }

      const text = [...streamCompletedChunks, lastTailText]
        .filter(Boolean)
        .join(" ")
        .trim();
      if (text) {
        lastStreamTranscript = text;
        self.postMessage({ type: "live-transcript", data: { text } });
      }
      return;
    }

    // Default chunked streaming window
    lastStreamAudioLength = samples.length;
    const fullChunks = Math.floor(samples.length / STREAM_WINDOW_SAMPLES);
    for (let i = streamCompletedChunks.length; i < fullChunks; i++) {
      const start = i * STREAM_WINDOW_SAMPLES;
      const end = start + STREAM_WINDOW_SAMPLES;
      const chunk = samples.subarray(start, end);
      const res = await transcriber(chunk);
      streamCompletedChunks[i] = (
        typeof res === "string" ? res : res?.text || ""
      ).trim();
      streamChunkEnds[i] = end;
    }

    const tail = samples.subarray(fullChunks * STREAM_WINDOW_SAMPLES);
    let tailText = "";
    if (tail.length > 0) {
      const res = await transcriber(tail);
      tailText = (typeof res === "string" ? res : res?.text || "").trim();
    }

    const text = [...streamCompletedChunks.slice(0, fullChunks), tailText]
      .filter(Boolean)
      .join(" ")
      .trim();
    if (text) {
      lastStreamTranscript = text;
      self.postMessage({ type: "live-transcript", data: { text } });
    }
  } catch (err) {
    // Non-fatal interim chunk error
  } finally {
    isStreamingASR = false;
  }
}

// ONNX sessions must not run overlapping live and final inference.
let inferenceQueue = Promise.resolve();
let queuedInference = 0;
self.addEventListener("message", (event) => {
  const { type, data } = event.data;
  if (type === "load") {
    void loadModels();
    return;
  }
  if (type === "prewarm") {
    if (!IS_MOBILE && !normalizer && !loadingNormalizer) {
      detectBackend().then((b) => {
        if (b.device === "webgpu") {
          void ensureNormalizer().catch(() => {});
        }
      });
    }
    return;
  }
  const operation = { "stream-audio": streamAudio, transcribe, generate }[type];
  if (!operation || (type === "stream-audio" && queuedInference)) return;
  queuedInference++;
  inferenceQueue = inferenceQueue.then(() => operation(data))
    .catch(error => self.postMessage({ type: "error", data: { message: error.message } }))
    .finally(() => { queuedInference--; });
});
