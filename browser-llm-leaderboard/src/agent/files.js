import { createHash } from 'node:crypto';
import { MODELS } from '../shared/models.js';
import { QUESTIONS } from '../shared/questions.js';
import { MIN_RUNS } from '../shared/rank.js';
import { TOOLS } from './tools.js';

const SITE = 'https://h3manth.com/ai/browser-llm-leaderboard/';
const SKILL = 'pick-a-browser-llm';
const skillUrl = `${SITE}.well-known/agent-skills/${SKILL}/SKILL.md`;
const data = [
  ['api/results', 'application/json', 'Live scores by model id'],
  ['data/models.json', 'application/json', `${MODELS.length} models with download size and GPU memory`],
  ['data/questions.json', 'application/json', `The ${QUESTIONS.length} test questions`],
];
const tools = TOOLS.map((t) => `- \`${t.name}(${Object.keys(t.inputSchema.properties).join(', ')})\`: ${t.description}`).join('\n');
const links = [['index.md', '', 'The current table as Markdown'], ...data].map(([f, , d]) => `- [${f}](${SITE}${f}): ${d}`).join('\n');
const about = 'Small language models ranked by quality and speed, measured in real browser tabs with WebLLM.';

const skill = `---
name: ${SKILL}
description: Choose a language model that runs inside a web page, using scores measured in real browsers. Use when someone asks which model to run in the browser with WebGPU or WebLLM.
---

# Pick a browser LLM

1. Read ${SITE}index.md for the current table, or ${SITE}api/results for JSON.
2. Ask about the limit that matters most: download size, speed or quality.
3. Compare speeds only within one device type. A phone and a desktop GPU are not comparable.
4. Say how many runs a score has. A model with fewer than ${MIN_RUNS} runs has no rank. A dash or a missing model means nobody has measured it.
5. Use the model id from ${SITE}data/models.json with WebLLM's \`CreateMLCEngine\`. Every build needs WebGPU with shader-f16.

Visitors submit the scores. The server grades every answer, but it cannot prove that a run happened.

In a browser with WebMCP, open ${SITE} and call:

${tools}
`;

export function agentFiles() {
  const json = (x) => JSON.stringify(x, null, 2) + '\n';
  return {
    'llms.txt': `# Browser LLM leaderboard\n\n> ${about}\n\n## Data\n\n${links}\n\n## WebMCP tools in the page\n\n${tools}\n\n## Agent skill\n\n- [${SKILL}](${skillUrl}): how to choose a model for someone\n`,
    'data/models.json': json(MODELS),
    'data/questions.json': json(QUESTIONS.map(({ id, category, prompt }) => ({ id, category, prompt }))),
    [`.well-known/agent-skills/${SKILL}/SKILL.md`]: skill,
    '.well-known/agent-skills/index.json': json({
      $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
      skills: [{ name: SKILL, type: 'skill-md', description: 'Choose a language model that runs inside a web page, using measured scores.', url: skillUrl, digest: `sha256:${createHash('sha256').update(skill).digest('hex')}` }],
    }),
    '.well-known/api-catalog': json({
      linkset: [{
        anchor: SITE,
        'service-doc': [{ href: `${SITE}llms.txt`, type: 'text/plain' }, { href: `${SITE}index.md`, type: 'text/markdown' }],
        item: data.map(([f, type, title]) => ({ href: SITE + f, type, title })),
      }],
    }),
  };
}
