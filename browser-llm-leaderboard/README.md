# Browser LLM leaderboard

Ranks small language models by quality and speed, measured in visitors' browsers with [WebLLM](https://github.com/mlc-ai/web-llm).

```bash
npm install
npm run dev   # http://localhost:8791/ai/browser-llm-leaderboard/
npm test
```

- `src/shared` holds the models, questions, grading and ranking. The page and the server both use it.
- `src/worker` is the API. It grades raw answers itself and never accepts a score from a client. It cannot prove that a run happened.
- Bump `SUITE` in `src/shared/questions.js` when you change a question, its grading or the run settings.
- Candidate models come from [gnumanth/browser-llm-models](https://huggingface.co/datasets/gnumanth/browser-llm-models).
- `scripts/og.html` is the source of the social image.
