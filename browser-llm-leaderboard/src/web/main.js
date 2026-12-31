import { MODELS } from '../shared/models.js';
import { DEVICES } from '../shared/device.js';
import { CATEGORIES, QUESTIONS, SUITE } from '../shared/questions.js';
import { gradeRun } from '../shared/grade.js';
import { median, sortModels } from '../shared/rank.js';
import { registerTools } from '../agent/tools.js';
import { checkGpu, startRun } from './runner.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const pct = (v) => (v == null ? '–' : `${Math.round(v * 100)}%`);
const size = (mb) => (mb < 1000 ? `${mb} MB` : `${(mb / 1000).toFixed(1)} GB`);
const COLUMNS = [['rank', '#', 1], ['name', 'Model', 1], ['quality', 'Quality', -1], ['speed', 'Speed', -1], ['downloadMB', 'Download', 1], ['runs', 'Runs', -1]];
const LABELS = { reasoning: 'Reasoning', facts: 'Facts', instructions: 'Instructions', json: 'JSON' };

const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(`bll:${key}`)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`bll:${key}`, JSON.stringify(value)); } catch { /* storage is off: the run still shows until reload */ } },
};
const savedRuns = store.get('runs', {});
const state = {
  view: { device: 'mac', key: 'rank', dir: 1, maxMB: Infinity },
  results: null, loadFailed: false, open: null, gpu: null, running: null, errors: {},
  mine: Object.fromEntries(Object.entries(savedRuns).filter(([, r]) => r.suite === SUITE).map(([id, r]) => [id, { ...r, ...gradeRun(r.answers) }])),
};

function clientId() {
  let id = store.get('client', null);
  if (!id) store.set('client', (id = crypto.randomUUID()));
  return id;
}

function progressView({ type, progress = 0, done = 0 } = { type: 'load' }) {
  if (type === 'load') return [progress * 0.5, `Loading model, ${Math.round(progress * 100)}%`];
  if (type === 'speed') return [0.5, 'Measuring speed'];
  return [0.5 + (done / QUESTIONS.length) * 0.5, `Question ${done + 1} of ${QUESTIONS.length}`];
}

function action(m) {
  const { gpu, running, mine, errors } = state;
  if (running?.id === m.id) {
    const [value, text] = progressView(running.progress);
    return `<progress value="${value}" aria-label="Run progress"></progress><span class="status">${text}</span><button data-act="cancel">Cancel</button>`;
  }
  if (!gpu) return '<span class="status">Checking your GPU</span>';
  if (gpu.problem) return `<span class="status">${gpu.problem}</span>`;
  const run = mine[m.id], error = errors[m.id] ? `<span class="error">${esc(errors[m.id])}</span>` : '';
  const again = `<button data-act="run" ${running ? 'disabled' : ''}>${run ? 'Run again' : 'Run on this device'}</button>`;
  if (!run) return `${again}<span class="status">${running ? 'Another model is running' : `Downloads up to ${size(m.downloadMB)}`}</span>${error}`;
  const mineText = `<span class="status"><strong>Yours:</strong> ${pct(run.quality)}, ${Math.round(run.tps)} tokens/s</span>`;
  if (run.submitted) return `${mineText}<span class="status">On the board</span>${again}${error}`;
  return `${mineText}<button class="primary" data-act="submit" ${run.sending ? 'disabled' : ''}>Submit</button>${again}
    <span class="status">Sends the answers, speed, device type and a random ID</span>${error}`;
}

function details(m) {
  const scores = m.categories ?? state.mine[m.id]?.categories;
  return `<tr class="details"><td colspan="6"><div class="panel">
    ${!m.categories && scores ? '<h2>Your run</h2>' : ''}
    <dl>${CATEGORIES.map((c) => `<div><dt>${LABELS[c]}</dt><dd>${pct(scores?.[c])}</dd></div>`).join('')}
      <div><dt>GPU memory</dt><dd>${size(m.memoryMB)}</dd></div></dl>
    <div class="action" data-id="${m.id}">${action(m)}</div>
    <a href="${m.url}">Model files</a>
  </div></td></tr>`;
}

function renderRows() {
  if (!state.results) {
    $('body').innerHTML = MODELS.map(() => '<tr class="skeleton"><td colspan="6"><span></span></td></tr>').join('');
    return;
  }
  const rows = sortModels(MODELS, state.results, state.view);
  $('body').innerHTML = rows.map((m) => {
    const open = state.open === m.id;
    return `<tr class="row" data-id="${m.id}">
      <td class="num">${m.rank ?? '–'}</td>
      <th scope="row"><button aria-expanded="${open}">${m.name}</button><small>${m.maker}</small></th>
      <td class="quality">${m.quality === null ? '–' : `<span class="bar"><i style="width:${m.quality * 100}%"></i></span>${pct(m.quality)}`}</td>
      <td class="num">${m.speed === null ? '–' : Math.round(m.speed)}</td>
      <td class="num">${size(m.downloadMB)}</td>
      <td class="num">${m.runs}</td>
    </tr>${open ? details(m) : ''}`;
  }).join('');
}

function render() {
  const { key, dir } = state.view;
  $('head').innerHTML = COLUMNS.map(([k, label]) =>
    `<th scope="col" aria-sort="${k === key ? (dir > 0 ? 'ascending' : 'descending') : 'none'}"><button data-key="${k}">${label}</button></th>`).join('');
  $('notice').innerHTML = state.loadFailed ? 'Scores didn’t load. <button data-act="reload">Try again</button>' : '';
  const active = document.activeElement?.closest?.('.row')?.dataset.id;
  renderRows();
  if (active) document.querySelector(`.row[data-id="${active}"] button`)?.focus();
}

const updateAction = (id) => {
  const el = document.querySelector(`.action[data-id="${id}"]`);
  if (el) el.innerHTML = action(MODELS.find((m) => m.id === id));
};
function updateProgress(id) {
  const el = document.querySelector(`.action[data-id="${id}"]`);
  const bar = el?.querySelector('progress');
  if (!bar) return updateAction(id);
  const [value, text] = progressView(state.running.progress);
  bar.value = value;
  el.querySelector('.status').textContent = text;
}

async function loadResults(fresh) {
  try {
    const r = await fetch('./api/results', fresh ? { cache: 'reload' } : {});
    if (!r.ok) throw new Error();
    state.results = (await r.json()).results;
    state.loadFailed = false;
  } catch {
    state.results ??= {};
    state.loadFailed = true;
  }
  render();
}

// Merge one run at a time so two open tabs don't erase each other's.
function saveMine(id) { store.set('runs', { ...store.get('runs', {}), [id]: state.mine[id] }); }

async function run(id) {
  delete state.errors[id];
  const job = startRun(id, (p) => { if (state.running?.job === job) { state.running.progress = p; updateProgress(id); } });
  state.running = { id, job, progress: { type: 'load' } };
  render();
  try {
    const { speeds, answers, durationMs } = await job.finished;
    state.mine[id] = { suite: SUITE, device: state.gpu.device, speeds, answers, durationMs, tps: median(speeds), ...gradeRun(answers) };
    saveMine(id);
  } catch (e) {
    state.errors[id] = /memory|buffer|device.*lost/i.test(e.message) ? 'This device ran out of GPU memory.' : `The run stopped: ${e.message.slice(0, 160)}`;
  }
  state.running = null;
  render();
}

function cancel() {
  state.running?.job.cancel();
  state.running = null;
  render();
}

async function submit(id) {
  const mine = state.mine[id];
  delete state.errors[id];
  mine.sending = true;
  updateAction(id);
  try {
    const { suite, device, speeds, answers, durationMs } = mine;
    const r = await fetch('./api/results', { method: 'POST', body: JSON.stringify({ clientId: clientId(), modelId: id, suite, device, speeds, answers, durationMs }) });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error);
    mine.submitted = true;
  } catch (e) {
    state.errors[id] = e.message && !/fetch/i.test(e.message) ? e.message : 'Couldn’t submit. Try again.';
  }
  delete mine.sending;
  saveMine(id);
  if (mine.submitted) await loadResults(true); else updateAction(id);
}

document.addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'reload') return loadResults(true);
  if (act === 'cancel') return cancel();
  if (act) {
    const id = e.target.closest('.action').dataset.id;
    return act === 'run' ? run(id) : submit(id);
  }
  const key = e.target.closest('[data-key]')?.dataset.key;
  if (key) {
    const first = COLUMNS.find(([k]) => k === key)[2];
    Object.assign(state.view, { dir: state.view.key === key ? -state.view.dir : first, key });
    render();
    return document.querySelector(`[data-key="${key}"]`).focus();
  }
  const row = e.target.closest('.row');
  if (row) { state.open = state.open === row.dataset.id ? null : row.dataset.id; render(); }
});
$('device').innerHTML = Object.entries(DEVICES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
$('device').onchange = (e) => { state.view.device = e.target.value; render(); };
$('size').onchange = (e) => { state.view.maxMB = Number(e.target.value); render(); };
window.addEventListener('beforeunload', (e) => { if (state.running) e.preventDefault(); });

registerTools({
  results: () => state.results,
  device: () => state.view.device,
  showModel(id) {
    Object.assign(state, { open: id });
    state.view.maxMB = Infinity;
    $('size').value = 'Infinity';
    render();
    document.querySelector(`.row[data-id="${id}"]`)?.scrollIntoView({ block: 'center' });
  },
});

render();
loadResults();
checkGpu().then((gpu) => {
  state.gpu = gpu;
  state.view.device = $('device').value = gpu.device;
  render();
});
