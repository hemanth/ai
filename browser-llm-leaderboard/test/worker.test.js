import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../src/worker/index.js';
import { QUESTIONS, SUITE } from '../src/shared/questions.js';
import { SAMPLES } from './samples.js';

const BASE = 'https://h3manth.com/ai/browser-llm-leaderboard';
function makeEnv({ allow = true } = {}) {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0001_runs.sql', import.meta.url), 'utf8'));
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    run: async () => db.prepare(sql).run(...args),
  });
  return { db, DB: { prepare: (s) => stmt(s) }, SUBMIT_LIMIT: { limit: async () => ({ success: allow }) }, ASSETS: { fetch: async (r) => new Response(new URL(r.url).pathname) } };
}
const run = (o = {}) => ({
  clientId: '6f1c2d8e-1111-4222-8333-444455556666', modelId: 'Qwen3-0.6B-q4f16_1-MLC', suite: SUITE, device: 'mac',
  answers: Object.fromEntries(QUESTIONS.map((q) => [q.id, SAMPLES[q.id][0]])), speeds: [50, 52, 48], durationMs: 60000, ...o,
});
const post = (env, body) => worker.fetch(new Request(`${BASE}/api/results`, { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }), env);
const get = async (env) => (await worker.fetch(new Request(`${BASE}/api/results`), env)).json();

test('a run is graded on the server and shows up', async () => {
  const env = makeEnv();
  assert.equal((await post(env, run({ quality: 0.01 }))).status, 201);
  const r = (await get(env)).results['Qwen3-0.6B-q4f16_1-MLC'];
  assert.equal(r.quality, 1);
  assert.deepEqual(r.speed.mac, { tps: 50, runs: 1 });
});
test('a second run from the same browser replaces the first', async () => {
  const env = makeEnv();
  await post(env, run()); await post(env, run({ speeds: [80, 80, 80] }));
  const r = (await get(env)).results['Qwen3-0.6B-q4f16_1-MLC'];
  assert.equal(r.runs, 1); assert.equal(r.speed.mac.tps, 80);
});
test('client ids and answers never leave the server', async () => {
  const env = makeEnv(); await post(env, run());
  const text = JSON.stringify(await get(env));
  assert.ok(!text.includes('6f1c2d8e') && !text.includes('answers'));
});
const few = { ...run().answers }; delete few.r1;
for (const [name, bad] of Object.entries({
  'unknown model': { modelId: 'gpt-9' }, 'old question suite': { suite: 0 }, 'unknown device': { device: 'toaster' },
  'bad client id': { clientId: 'x' }, 'missing answer': { answers: few }, 'extra answer': { answers: { ...run().answers, zz: 'a' } },
  'non-text answer': { answers: { ...run().answers, r1: 42 } }, 'huge answer': { answers: { ...run().answers, r1: 'a'.repeat(5000) } },
  'zero speed': { speeds: [0, 50, 50] }, 'impossible speed': { speeds: [9000, 9000, 9000] }, 'two speeds': { speeds: [50, 50] },
  'text speed': { speeds: ['50', 50, 50] }, 'run too short for its speed': { durationMs: 1000 }, 'no duration': { durationMs: null },
})) test(`rejects ${name}`, async () => {
  const env = makeEnv();
  assert.equal((await post(env, run(bad))).status, 400);
  assert.equal(env.db.prepare('SELECT count(*) n FROM runs').get().n, 0);
});
test('rejects junk, oversized and rate-limited requests', async () => {
  assert.equal((await post(makeEnv(), '{nope')).status, 400);
  assert.equal((await post(makeEnv(), 'null')).status, 400);
  assert.equal((await post(makeEnv(), 'x'.repeat(200001))).status, 413);
  assert.equal((await post(makeEnv({ allow: false }), run())).status, 429);
});
test('serves files under the app path and adds the trailing slash', async () => {
  const env = makeEnv();
  const r = await worker.fetch(new Request(BASE), env);
  assert.equal(r.status, 308); assert.equal(r.headers.get('location'), `${BASE}/`);
  assert.equal(await (await worker.fetch(new Request(`${BASE}/assets/a.js`), env)).text(), '/assets/a.js');
});
test('index.md lists every model with live scores', async () => {
  const env = makeEnv(); await post(env, run());
  const md = await (await worker.fetch(new Request(`${BASE}/index.md`), env)).text();
  assert.match(md, /Qwen3 0\.6B \| 100% \| 50 \(Apple silicon Mac\)/);
  assert.match(md, /Llama 3\.2 3B/);
});
test('agents asking for Markdown get it at the page address, browsers get the page', async () => {
  const ask = async (accept) => (await worker.fetch(new Request(`${BASE}/`, { headers: { accept } }), makeEnv())).text();
  assert.match(await ask('text/markdown'), /^---\ntitle: "Browser LLM leaderboard"/);
  assert.equal(await ask('text/html,*/*'), '/');
});
