import { CATEGORIES } from './questions.js';

export const MIN_RUNS = 3;

export function median(list) {
  const s = [...list].sort((a, b) => a - b), i = s.length >> 1;
  return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2;
}

const groupBy = (rows, key) => Object.entries(Object.groupBy(rows, (r) => r[key]));

export function aggregate(rows) {
  return Object.fromEntries(groupBy(rows, 'model_id').map(([id, runs]) => [id, {
    quality: median(runs.map((r) => r.quality)),
    categories: Object.fromEntries(CATEGORIES.map((c) => [c, median(runs.map((r) => r[c]))])),
    runs: runs.length,
    speed: Object.fromEntries(groupBy(runs, 'device').map(([d, rs]) => [d, { tps: median(rs.map((r) => r.tps)), runs: rs.length }])),
  }]));
}

export function sortModels(models, results, { device, key, dir, maxMB }) {
  const rows = models.map((m) => {
    const r = results[m.id];
    return { ...m, rank: null, quality: r?.quality ?? null, categories: r?.categories ?? null, runs: r?.runs ?? 0, speed: r?.speed[device]?.tps ?? null };
  });
  const best = (a, b) => (b.quality ?? -1) - (a.quality ?? -1) || (b.speed ?? -1) - (a.speed ?? -1) || a.downloadMB - b.downloadMB;
  rows.sort((a, b) => (b.runs >= MIN_RUNS) - (a.runs >= MIN_RUNS) || best(a, b));
  let n = 0;
  for (const r of rows) if (r.runs >= MIN_RUNS) r.rank = ++n;
  const shown = rows.filter((r) => r.downloadMB <= maxMB);
  if (key === 'rank') return dir < 0 ? [...shown.filter((r) => r.rank).reverse(), ...shown.filter((r) => !r.rank)] : shown;
  return shown.sort((a, b) => {
    const x = a[key], y = b[key];
    if (x === null || y === null) return (x === null) - (y === null);
    return dir * (typeof x === 'string' ? x.localeCompare(y, 'en', { numeric: true }) : x - y);
  });
}
