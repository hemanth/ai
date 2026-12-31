import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { agentFiles } from '../src/agent/files.js';
import { TOOLS } from '../src/agent/tools.js';

const files = agentFiles();
const tool = (name) => TOOLS.find((t) => t.name === name).run;
test('skill digest matches the published skill', () => {
  const [s] = JSON.parse(files['.well-known/agent-skills/index.json']).skills;
  const body = files[s.url.replace('https://h3manth.com/ai/browser-llm-leaderboard/', '')];
  assert.equal(s.digest, `sha256:${createHash('sha256').update(body).digest('hex')}`);
});
test('every catalogue link is a file we build or a route we serve', () => {
  for (const { href } of JSON.parse(files['.well-known/api-catalog']).linkset[0].item) {
    const path = href.replace('https://h3manth.com/ai/browser-llm-leaderboard/', '');
    assert.ok(path in files || path === 'api/results', path);
  }
});
test('tools: read the board, open a model, explain a bad name', () => {
  const id = 'Qwen3-0.6B-q4f16_1-MLC', opened = [];
  const app = { results: () => ({ [id]: { quality: 0.5, runs: 1, categories: {}, speed: { mac: { tps: 90, runs: 1 } } } }), device: () => 'mac', showModel: (x) => opened.push(x) };
  const { models } = tool('get_leaderboard')(app, { maxDownloadMB: 400 });
  assert.equal(models.length, 4);
  assert.deepEqual(models[0], { id, name: 'Qwen3 0.6B', rank: null, quality: 0.5, tokensPerSecond: 90, downloadMB: 350, runs: 1 });
  assert.equal(tool('get_leaderboard')(app, { device: 'mobile' }).models[0].tokensPerSecond, null);
  assert.deepEqual(tool('show_model')(app, { model: 'qwen3 0.6b' }), { shown: true });
  assert.deepEqual(opened, [id]);
  assert.equal(tool('show_model')(app, { model: 'nope' }).shown, false);
});
