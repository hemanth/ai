import { MLCEngine } from '@mlc-ai/web-llm';
import { MODELS } from '../shared/models.js';
import { QUESTIONS, MAX_ANSWER_TOKENS, SPEED_PROMPT, SPEED_RUNS, SPEED_TOKENS } from '../shared/questions.js';

self.onmessage = async ({ data: { modelId } }) => {
  try {
    const engine = new MLCEngine({ initProgressCallback: (p) => postMessage({ type: 'load', progress: p.progress }) });
    await engine.reload(modelId);
    const ask = async (content, options) => {
      await engine.resetChat();
      return engine.chat.completions.create({
        messages: [{ role: 'user', content }], temperature: 0, seed: 1, ...options,
      });
    };

    const extra_body = MODELS.find((m) => m.id === modelId).thinks ? { enable_thinking: false } : undefined;

    const started = performance.now();
    const speeds = [], answers = {};
    for (let i = 0; i < SPEED_RUNS; i++) {
      postMessage({ type: 'speed' });
      const r = await ask(SPEED_PROMPT, { max_tokens: SPEED_TOKENS, ignore_eos: true });
      speeds.push(r.usage.extra.decode_tokens_per_s);
    }
    for (const [i, q] of QUESTIONS.entries()) {
      postMessage({ type: 'question', done: i });
      answers[q.id] = (await ask(q.prompt, { max_tokens: MAX_ANSWER_TOKENS, extra_body })).choices[0].message.content ?? '';
    }
    postMessage({ type: 'done', speeds, answers, durationMs: Math.round(performance.now() - started) });
  } catch (e) {
    postMessage({ type: 'error', message: e?.message ?? String(e) });
  }
};
