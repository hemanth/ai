import { MODELS } from '../shared/models.js';
import { DEVICES } from '../shared/device.js';
import { SUITE } from '../shared/questions.js';
import { gradeRun } from '../shared/grade.js';
import { aggregate, median, sortModels } from '../shared/rank.js';
import { problemWith } from './validate.js';

const PREFIX = '/ai/browser-llm-leaderboard';
const MAX_BODY = 200_000;

async function loadResults(env) {
  const { results } = await env.DB.prepare(
    'SELECT model_id, device, quality, reasoning, facts, instructions, json, tps FROM runs WHERE suite = ?',
  ).bind(SUITE).all();
  return aggregate(results);
}

async function submit(request, env) {
  const ip = request.headers.get('cf-connecting-ip') ?? 'local';
  if (!(await env.SUBMIT_LIMIT.limit({ key: ip })).success) return Response.json({ error: 'Too many runs. Try again in a minute.' }, { status: 429 });
  const body = await request.text();
  if (body.length > MAX_BODY) return Response.json({ error: 'Too large.' }, { status: 413 });
  let run;
  try { run = JSON.parse(body); } catch { return Response.json({ error: 'Expected JSON.' }, { status: 400 }); }
  const problem = problemWith(run);
  if (problem) return Response.json({ error: problem }, { status: 400 });

  const { quality, categories: c } = gradeRun(run.answers);
  await env.DB.prepare(
    `INSERT OR REPLACE INTO runs (client_id, model_id, suite, device, quality, reasoning, facts, instructions, json, tps, answers)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(run.clientId, run.modelId, SUITE, run.device, quality, c.reasoning, c.facts, c.instructions, c.json, median(run.speeds), JSON.stringify(run.answers)).run();
  return Response.json({ quality }, { status: 201 });
}

async function markdown(env) {
  const results = await loadResults(env);
  const rows = sortModels(MODELS, results, { device: 'mac', key: 'rank', dir: 1, maxMB: Infinity });
  const speeds = (id) => Object.entries(results[id]?.speed ?? {}).map(([d, s]) => `${Math.round(s.tps)} (${DEVICES[d]})`).join(', ') || '-';
  return `---
title: "Browser LLM leaderboard"
description: "Small language models ranked by quality and speed, measured in real browser tabs."
url: "https://h3manth.com${PREFIX}/"
---

# Browser LLM leaderboard

Small language models ranked by runs in real browser tabs. Models without a rank have runs from fewer than 3 browsers.

| Rank | Model | Quality | Tokens per second | Download | Runs |
| --- | --- | --- | --- | --- | --- |
${rows.map((r) => `| ${r.rank ?? '-'} | ${r.name} | ${r.quality === null ? '-' : `${Math.round(r.quality * 100)}%`} | ${speeds(r.id)} | ${r.downloadMB} MB | ${r.runs} |`).join('\n')}

Scores as JSON: https://h3manth.com${PREFIX}/api/results
More for agents: https://h3manth.com${PREFIX}/llms.txt
`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === PREFIX) return new Response(null, { status: 308, headers: { location: `${url.origin}${PREFIX}/${url.search}` } });
    if (url.pathname.startsWith(`${PREFIX}/`)) url.pathname = url.pathname.slice(PREFIX.length);

    if (url.pathname === '/api/results') {
      if (request.method === 'POST') return submit(request, env);
      if (request.method === 'GET') return Response.json({ suite: SUITE, results: await loadResults(env) }, { headers: { 'cache-control': 'public, max-age=30' } });
      return new Response(null, { status: 405, headers: { allow: 'GET, POST' } });
    }
    const wantsMarkdown = url.pathname === '/' && request.headers.get('accept')?.includes('text/markdown');
    if (url.pathname === '/index.md' || wantsMarkdown) return new Response(await markdown(env), { headers: { 'content-type': 'text/markdown; charset=utf-8', vary: 'Accept' } });

    const asset = await env.ASSETS.fetch(new Request(url, request));
    const res = new Response(asset.body, asset);
    if (url.pathname === '/') res.headers.append('vary', 'Accept');
    if (url.pathname === '/.well-known/api-catalog' && res.ok) res.headers.set('content-type', 'application/linkset+json');
    return res;
  },
};
