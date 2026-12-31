import { QUESTIONS, CATEGORIES } from './questions.js';

function clean(text) {
  let t = String(text ?? '').replace(/<think>[\s\S]*?<\/think>/g, '');
  if (t.includes('<think>')) return ''; // ran out of tokens while still thinking
  return t.trim();
}

// Places to look for the answer, best first: the last "Answer:" line, everything after it, the whole reply.
function answerSpots(text) {
  const t = text.replace(/[*_`]/g, '');
  const at = t.toLowerCase().lastIndexOf('answer:');
  if (at < 0) return [t];
  const rest = t.slice(at + 7).trim();
  return [rest.split('\n')[0], rest, t];
}

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

function lastNumber(text) {
  const t = text
    .replace(/\\[()[\]]/g, ' ') // LaTeX delimiters, before real brackets are dropped
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\^\{?\d+\}?/g, ' ')
    .replace(/(\d),(?=\d{3}\b)/g, '$1');
  const digits = t.match(/-?\d+(\.\d+)?/g);
  if (digits) return Number(digits.at(-1));
  const word = t.toLowerCase().match(/[a-z]+/g)?.findLast((w) => NUMBER_WORDS.includes(w));
  return word ? NUMBER_WORDS.indexOf(word) : null;
}

function gradeNumber(text, want) {
  for (const spot of answerSpots(text)) {
    const n = lastNumber(spot);
    if (n !== null) return n === want;
  }
  return false;
}

function gradeText(text, accept, reject = []) {
  for (const spot of answerSpots(text)) {
    const words = ` ${spot.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
    // The last candidate named is the answer, so "Monday + 3 days = Thursday" counts as Thursday.
    const last = (list) => Math.max(-1, ...list.map((w) => words.lastIndexOf(` ${w} `)));
    const right = last(accept), wrong = last(reject);
    if (right !== wrong) return right > wrong;
  }
  return false;
}

const same = (a, b) => {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  return ka.length === kb.length && ka.every((k) => Object.hasOwn(b, k) && same(a[k], b[k]));
};

function gradeJson(text, want) {
  const fence = text.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  try { return same(JSON.parse(fence ? fence[1] : text), want); } catch { return false; }
}

const lines = (t) => t.split('\n').map((l) => l.trim()).filter(Boolean).join('\n');

export function gradeAnswer(question, raw) {
  const text = clean(raw);
  if (!text) return false;
  if ('number' in question) return gradeNumber(text, question.number);
  if (question.text) return gradeText(text, question.text, question.not);
  if ('json' in question) return gradeJson(text, question.json);
  if (question.words) return text.split(/\s+/).length === question.words;
  if (question.exact) {
    const t = lines(text).replace(/\.$/, '');
    return question.ignoreCase ? t.toLowerCase() === question.exact.toLowerCase() : t === question.exact;
  }
  return question.pattern.test(text) && (!question.contains || text.includes(question.contains));
}

export function gradeRun(answers) {
  const right = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  const total = { ...right };
  for (const q of QUESTIONS) {
    total[q.category]++;
    if (gradeAnswer(q, answers[q.id])) right[q.category]++;
  }
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  return { quality: sum(right) / sum(total), categories: Object.fromEntries(CATEGORIES.map((c) => [c, right[c] / total[c]])) };
}
