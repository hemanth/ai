import { agentFiles } from './src/agent/files.js';

export default {
  base: './',
  worker: { format: 'es' },
  build: { target: 'esnext', chunkSizeWarningLimit: 8000 },
  plugins: [{
    name: 'agent-files',
    apply: 'build',
    generateBundle() { for (const [fileName, source] of Object.entries(agentFiles())) this.emitFile({ type: 'asset', fileName, source }); },
  }],
};
