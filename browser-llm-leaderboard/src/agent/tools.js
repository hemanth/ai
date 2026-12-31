import { MODELS } from '../shared/models.js';
import { DEVICES } from '../shared/device.js';
import { sortModels } from '../shared/rank.js';

const device = { type: 'string', enum: Object.keys(DEVICES), description: 'Whose speeds to show. Defaults to this device.' };
const number = { type: ['number', 'null'] };

// app: { results(), device(), showModel(id) }. Nothing here starts a run: that downloads hundreds of megabytes.
export const TOOLS = [
  {
    name: 'get_leaderboard', title: 'Get the leaderboard', changesPage: false,
    description: 'List browser language models with rank, quality (0 to 1), tokens per second, download size and number of runs. Rank is null until 3 browsers have submitted runs. Null scores mean nobody has measured it.',
    inputSchema: { type: 'object', properties: { device, maxDownloadMB: { type: 'number', description: 'Leave out larger models' } } },
    outputSchema: { type: 'object', properties: { device: { type: 'string' }, models: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, name: { type: 'string' }, rank: number, quality: number, tokensPerSecond: number, downloadMB: { type: 'number' }, runs: { type: 'number' } } } } } },
    run: (app, input) => {
      const results = app.results();
      if (!results) return { error: 'Scores have not loaded yet.' };
      const d = Object.hasOwn(DEVICES, input.device ?? '') ? input.device : app.device();
      const rows = sortModels(MODELS, results, { device: d, key: 'rank', dir: 1, maxMB: input.maxDownloadMB ?? Infinity });
      return { device: d, models: rows.map((m) => ({ id: m.id, name: m.name, rank: m.rank, quality: m.quality, tokensPerSecond: m.speed, downloadMB: m.downloadMB, runs: m.runs })) };
    },
  },
  {
    name: 'show_model', title: 'Show a model', changesPage: true,
    description: 'Open a model on the page so the person can see its scores and choose to run it. Does not download anything.',
    inputSchema: { type: 'object', properties: { model: { type: 'string', description: 'Model name or id, for example Qwen3 0.6B' } }, required: ['model'] },
    outputSchema: { type: 'object', properties: { shown: { type: 'boolean' }, error: { type: 'string' } }, required: ['shown'] },
    run: (app, input) => {
      const want = String(input.model ?? '').trim().toLowerCase();
      const m = MODELS.find((x) => x.id.toLowerCase() === want || x.name.toLowerCase() === want);
      if (!m) return { shown: false, error: `No such model. Try one of: ${MODELS.map((x) => x.name).join(', ')}` };
      app.showModel(m.id);
      return { shown: true };
    },
  },
];

// WebMCP has lived in three places. The tool object carries both the flat and the nested description.
export function registerTools(app) {
  const at = window.toolManager ?? document.modelContext ?? navigator.modelContext;
  if (!at) return;
  for (const { name, title, description, inputSchema, outputSchema, changesPage, run } of TOOLS) {
    const words = { title, description, inputSchema, outputSchema };
    const failed = (e) => console.warn(`WebMCP: ${name} was not registered`, e);
    try {
      Promise.resolve(at.registerTool({
        name, ...words, annotations: { readOnlyHint: !changesPage },
        naturalLanguageProperties: { ...words, annotations: { effectHint: changesPage ? 'modifies' : 'none' } },
        execute: async (input) => run(app, input ?? {}),
      })).catch(failed);
    } catch (e) { failed(e); }
  }
}
