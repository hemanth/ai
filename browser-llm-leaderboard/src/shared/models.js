// Candidates come from https://huggingface.co/datasets/gnumanth/browser-llm-models and WebLLM's own list.
// downloadMB: sum of the model repo's weight and tokenizer files on Hugging Face, checked 2026-12-30.
// memoryMB: WebLLM's own vram_required_MB.
// thinks: the model has a thinking mode, which we turn off. WebLLM's switch writes an empty <think>
// block into the reply of any model, and models without the mode then answer nothing.
const m = (id, name, maker, params, downloadMB, memoryMB, thinks = false) => ({
  id: `${id}-q4f16_1-MLC`, name, maker, params, downloadMB, memoryMB, thinks,
  url: `https://huggingface.co/mlc-ai/${id}-q4f16_1-MLC`,
});

export const MODELS = [
  m('LFM2.5-350M', 'LFM2.5 350M', 'Liquid AI', '350M', 204, 532),
  m('SmolLM2-360M-Instruct', 'SmolLM2 360M', 'Hugging Face', '360M', 207, 376),
  m('Qwen2.5-0.5B-Instruct', 'Qwen2.5 0.5B', 'Alibaba', '0.5B', 288, 944),
  m('Qwen3-0.6B', 'Qwen3 0.6B', 'Alibaba', '0.6B', 350, 1403, true),
  m('Qwen3.5-0.8B', 'Qwen3.5 0.8B', 'Alibaba', '0.8B', 444, 1629, true),
  m('gemma3-1b-it', 'Gemma 3 1B', 'Google', '1B', 602, 711),
  m('LFM2.5-1.2B-Instruct', 'LFM2.5 1.2B', 'Liquid AI', '1.2B', 663, 1001),
  m('Llama-3.2-1B-Instruct', 'Llama 3.2 1B', 'Meta', '1B', 705, 879),
  m('Qwen2.5-1.5B-Instruct', 'Qwen2.5 1.5B', 'Alibaba', '1.5B', 879, 1629),
  m('SmolLM2-1.7B-Instruct', 'SmolLM2 1.7B', 'Hugging Face', '1.7B', 966, 1774),
  m('Qwen3-1.7B', 'Qwen3 1.7B', 'Alibaba', '1.7B', 982, 2036, true),
  m('Qwen3.5-2B', 'Qwen3.5 2B', 'Alibaba', '2B', 1079, 2245, true),
  m('gemma-2-2b-it', 'Gemma 2 2B', 'Google', '2.6B', 1493, 1895),
  m('Qwen2.5-3B-Instruct', 'Qwen2.5 3B', 'Alibaba', '3B', 1746, 2504),
  m('Llama-3.2-3B-Instruct', 'Llama 3.2 3B', 'Meta', '3B', 1817, 2263),
];
