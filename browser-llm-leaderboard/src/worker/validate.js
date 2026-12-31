import { MODELS } from '../shared/models.js';
import { DEVICES } from '../shared/device.js';
import { QUESTIONS, SUITE, SPEED_RUNS, SPEED_TOKENS } from '../shared/questions.js';

const MAX_TPS = 1000;
const MAX_ANSWER_CHARS = 3000;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

// Returns a reason to reject, or null. This stops broken and careless entries.
// It cannot prove that a run happened: any browser client can be faked.
export function problemWith(run) {
  if (!run || typeof run !== 'object') return 'Expected a run.';
  if (run.suite !== SUITE) return 'The questions have changed. Reload and run again.';
  if (!UUID.test(run.clientId)) return 'Bad client id.';
  if (!MODELS.some((m) => m.id === run.modelId)) return 'Unknown model.';
  if (!Object.hasOwn(DEVICES, run.device)) return 'Unknown device type.';
  const a = run.answers;
  if (!a || typeof a !== 'object' || Object.keys(a).length !== QUESTIONS.length) return 'Expected one answer per question.';
  if (!QUESTIONS.every((q) => typeof a[q.id] === 'string' && a[q.id].length <= MAX_ANSWER_CHARS)) return 'Bad answer.';
  const s = run.speeds;
  if (!Array.isArray(s) || s.length !== SPEED_RUNS || !s.every((v) => Number.isFinite(v) && v > 0 && v <= MAX_TPS)) return 'Impossible speed.';
  const generatingMs = s.reduce((t, v) => t + (SPEED_TOKENS / v) * 1000, 0);
  if (!Number.isFinite(run.durationMs) || run.durationMs < generatingMs * 0.8) return 'The run time does not match the speed.';
  return null;
}
