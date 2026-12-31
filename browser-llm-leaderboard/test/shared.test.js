import test from 'node:test';
import assert from 'node:assert/strict';
import { prebuiltAppConfig } from '@mlc-ai/web-llm';
import { MODELS } from '../src/shared/models.js';
import { QUESTIONS } from '../src/shared/questions.js';
import { gradeAnswer, gradeRun } from '../src/shared/grade.js';
import { classifyDevice } from '../src/shared/device.js';
import { aggregate, sortModels } from '../src/shared/rank.js';
import { SAMPLES } from './samples.js';

const q = (id) => QUESTIONS.find((x) => x.id === id);

test('question mix is 12/10/10/8 with unique ids', () => {
  const n = {};
  for (const x of QUESTIONS) n[x.category] = (n[x.category] || 0) + 1;
  assert.deepEqual(n, { reasoning: 12, facts: 10, instructions: 10, json: 8 });
  assert.equal(new Set(QUESTIONS.map((x) => x.id)).size, 40);
});
for (const x of QUESTIONS) {
  test(`${x.id}: accepts a right answer, rejects wrong and empty ones`, () => {
    assert.equal(gradeAnswer(x, SAMPLES[x.id][0]), true, 'right');
    assert.equal(gradeAnswer(x, SAMPLES[x.id][1]), false, 'wrong');
    assert.equal(gradeAnswer(x, ''), false, 'empty');
  });
}
test('grades the answer after reasoning tags', () => {
  assert.equal(gradeAnswer(q('r1'), '<think>maybe 7</think>\nAnswer: 42'), true);
  assert.equal(gradeAnswer(q('r1'), '<think>Answer: 42'), false);
});
test('number answers tolerate markdown, commas, units and trailing periods', () => {
  for (const t of ['**Answer:** 42', 'Answer: **42**.', 'Answer: $42.00', 'Answer: x = 42', '6 x 7 = 42'])
    assert.equal(gradeAnswer(q('r1'), t), true, t);
  assert.equal(gradeAnswer(q('r1'), 'Answer: 420'), false);
});
test('JSON in a code fence counts, prose around it does not', () => {
  const good = SAMPLES.j1[0];
  assert.equal(gradeAnswer(q('j1'), '```json\n' + good + '\n```'), true);
  assert.equal(gradeAnswer(q('j1'), 'Sure! ' + good), false);
});
test('gradeRun scores all right as 1 and all wrong as 0', () => {
  const pick = (i) => Object.fromEntries(QUESTIONS.map((x) => [x.id, SAMPLES[x.id][i]]));
  assert.equal(gradeRun(pick(0)).quality, 1);
  assert.equal(gradeRun(pick(0)).categories.json, 1);
  assert.equal(gradeRun(pick(1)).quality, 0);
});
test('device types', () => {
  const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/140', win = 'Mozilla/5.0 (Windows NT 10.0)';
  assert.equal(classifyDevice({ userAgent: mac, maxTouchPoints: 0, vendor: 'apple' }), 'mac');
  assert.equal(classifyDevice({ userAgent: mac, maxTouchPoints: 5, vendor: 'apple' }), 'mobile');
  assert.equal(classifyDevice({ userAgent: 'Linux; Android 16; Mobile', maxTouchPoints: 5, vendor: 'qualcomm' }), 'mobile');
  assert.equal(classifyDevice({ userAgent: win, maxTouchPoints: 10, vendor: 'nvidia' }), 'nvidia');
  assert.equal(classifyDevice({ userAgent: win, maxTouchPoints: 0, vendor: '' }), 'other');
});
const row = (model_id, device, quality, tps) => ({ model_id, device, quality, tps, reasoning: quality, facts: quality, instructions: quality, json: quality });
test('aggregate takes medians and keeps device speeds apart', () => {
  const r = aggregate([row('a', 'mac', 0.5, 50), row('a', 'mac', 0.6, 70), row('a', 'mobile', 0.9, 5)]);
  assert.equal(r.a.quality, 0.6);
  assert.equal(r.a.runs, 3);
  assert.deepEqual(r.a.speed, { mac: { tps: 60, runs: 2 }, mobile: { tps: 5, runs: 1 } });
});
test('ranks need 3 runs, quality wins, speed breaks ties, sort keeps ranks', () => {
  const models = [{ id: 'a', name: 'A', downloadMB: 1 }, { id: 'b', name: 'B', downloadMB: 2 }, { id: 'c', name: 'C', downloadMB: 3 }, { id: 'd', name: 'D', downloadMB: 4 }];
  const mk = (quality, runs, tps) => ({ quality, runs, speed: { mac: { tps, runs } } });
  const res = { a: mk(0.5, 3, 10), b: mk(0.5, 3, 20), c: mk(0.9, 2, 99) };
  const s = (o) => sortModels(models, res, { device: 'mac', key: 'rank', dir: 1, maxMB: Infinity, ...o }).map((x) => [x.id, x.rank]);
  assert.deepEqual(s(), [['b', 1], ['a', 2], ['c', null], ['d', null]]);
  assert.deepEqual(s({ key: 'speed', dir: -1 }), [['c', null], ['b', 1], ['a', 2], ['d', null]]);
  assert.deepEqual(s({ key: 'speed', dir: 1 }).at(-1), ['d', null], 'missing values stay last');
  assert.deepEqual(s({ maxMB: 1 }), [['a', 2]], 'filter does not renumber');
});
test('catalogue is complete', () => {
  assert.equal(MODELS.length, 15);
  const runnable = new Set(prebuiltAppConfig.model_list.map((m) => m.model_id));
  for (const m of MODELS) assert.ok(runnable.has(m.id), `WebLLM can't run ${m.id}`);
  for (const m of MODELS) assert.ok(m.id && m.name && m.maker && m.params && m.downloadMB > 0 && m.memoryMB > 0 && m.url, m.id);
});
test('only models with a thinking mode get it turned off', () => {
  assert.deepEqual(MODELS.filter((m) => m.thinks).map((m) => m.name), ['Qwen3 0.6B', 'Qwen3.5 0.8B', 'Qwen3 1.7B', 'Qwen3.5 2B']);
});
test('real answers that an earlier grader marked wrong', () => {
  assert.equal(gradeAnswer(q('f7'), 'Eight'), true);
  assert.equal(gradeAnswer(q('f7'), 'Six'), false);
  assert.equal(gradeAnswer(q('f10'), 'JPY'), true);
  assert.equal(gradeAnswer(q('r6'), 'Answer: Monday + 3 days = Thursday.  \nAnswer: Thursday.'), true);
  assert.equal(gradeAnswer(q('r6'), 'Answer: Monday + 3 days = Thursday.'), true);
  assert.equal(gradeAnswer(q('r6'), 'Answer: Thursday, no, Wednesday'), false);
  assert.equal(gradeAnswer(q('r11'), 'The area is 6^2 = 36 cm^2.'), true);
  assert.equal(gradeAnswer(q('r3'), 'So only one sheep is left. Answer: One.'), false);
});
test('right answers in awkward formats', () => {
  assert.equal(gradeAnswer(q('r11'), 'Answer: \\(36 \\text{ cm}^2\\)'), true);
  assert.equal(gradeAnswer(q('r9'), 'No.\n\nAnswer:'), true);
  assert.equal(gradeAnswer(q('r9'), 'Yes.\n\nAnswer:'), false);
  assert.equal(gradeAnswer(q('r2'), 'Answer: First find the discount:\n\nSale Price = 80 - 20 = 60 dollars'), true);
  assert.equal(gradeAnswer(q('i6'), 'olleh.'), true);
});
