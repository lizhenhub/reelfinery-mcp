/**
 * Reelfinery Zapier integration — v1 skeleton (2026-12-04)
 *
 * 目标：把 Reelfinery 工具带进 Zapier 目录 → Zapier 用户的 Zap 可直接生成媒体；
 * 同时 Zapier MCP 会自动暴露这些 action 给 Claude/ChatGPT 用户（借已过审管道进生态）。
 *
 * 上线手册见 README.md。视频类为异步 job（分钟级），v1 先上秒级 action：
 * image / voiceover / estimate / balance。视频 job + REST Hook 后续版本加。
 */
const BASE = 'https://reelfinery.com';

const authHeaders = (bundle) => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${bundle.authData.apiKey}`,
});

const callTool = async (z, bundle, tool, args) => {
  const res = await z.request({
    url: `${BASE}/api/v1/call`,
    method: 'POST',
    headers: authHeaders(bundle),
    body: { tool, args },
  });
  if (res.status >= 400) {
    throw new z.errors.Error(`Reelfinery API error (${res.status}): ${res.json?.error || res.content}`, 'ApiError', res.status);
  }
  const out = res.json || {};
  const result = {
    id: bundle.meta?.zap?.id || undefined,
    artifactUrl: out.artifactUrl,
    text: out.text,
  };
  // artifactUrl 放进 output 顶层字段，方便下游 Zap 直接引用
  return [result];
};

const authentication = {
  type: 'custom',
  fields: [
    {
      key: 'apiKey',
      label: 'API Key',
      required: true,
      type: 'password',
      helpText: 'Log in at reelfinery.com, open your Account page and copy the API key (starts with rfk_). New accounts get 100 free credits.',
    },
  ],
  test: { url: `${BASE}/api/v1/me` },
  connectionLabel: 'Reelfinery',
};

const generateImage = {
  key: 'generate_image',
  noun: 'Image',
  display: { label: 'Generate Image', description: 'Generate an image from a text prompt (defaults to 1024x1024). Only successful generations are charged.' },
  operation: {
    inputFields: [
      { key: 'prompt', label: 'Prompt', required: true, helpText: 'Describe the image you want.' },
      { key: 'aspect', label: 'Aspect Ratio', required: false, choices: { '1024x1024': 'Square 1:1', '1280x720': 'Landscape 16:9', '720x1280': 'Portrait 9:16' }, default: '1024x1024' },
    ],
    perform: async (z, bundle) => {
      const [w, h] = (bundle.inputData.aspect || '1024x1024').split('x').map(Number);
      return callTool(z, bundle, 'generate_image', { prompt: bundle.inputData.prompt, width: w, height: h });
    },
    sample: { artifactUrl: 'https://reelfinery.com/uploads/demo.png', text: 'Generated 1024x1024 image.' },
  },
};

const generateVoiceover = {
  key: 'generate_voiceover',
  noun: 'Audio',
  display: { label: 'Generate Voiceover', description: 'Turn text into natural speech audio (fast turbo voice). Only successful generations are charged.' },
  operation: {
    inputFields: [
      { key: 'text', label: 'Text', required: true, helpText: 'The script to speak. Long text costs more credits.', text: 5000 },
      { key: 'voice', label: 'Voice (optional)', required: false, helpText: 'A voice id from the Reelfinery voice catalog. Leave empty for the default voice.' },
    ],
    perform: async (z, bundle) => {
      const args = { text: bundle.inputData.text };
      if (bundle.inputData.voice) args.voice = bundle.inputData.voice;
      return callTool(z, bundle, 'generate_speech_turbo', args);
    },
    sample: { artifactUrl: 'https://reelfinery.com/uploads/demo.mp3', text: 'Rendered 12.4s of speech.' },
  },
};

const estimateCost = {
  key: 'estimate_cost',
  noun: 'Estimate',
  display: { label: 'Estimate Cost', description: 'Quote the exact credits and USD cost for a generation before spending anything. Always free.' },
  operation: {
    inputFields: [
      { key: 'action', label: 'Action', required: true, choices: { generate_image: 'Image', generate_speech_turbo: 'Voiceover (turbo)', generate_music: 'Music' } },
      { key: 'argsJson', label: 'Args (JSON)', required: false, helpText: 'Optional JSON args, e.g. {"text":"hello"} for voiceover.' },
    ],
    perform: async (z, bundle) => {
      let args = {};
      if (bundle.inputData.argsJson) args = JSON.parse(bundle.inputData.argsJson);
      return callTool(z, bundle, 'estimate_generation', { action: bundle.inputData.action, args });
    },
    sample: { text: 'generate_image: 1.2 credits ≈ $0.12' },
  },
};

const getBalance = {
  key: 'get_balance',
  noun: 'Balance',
  display: { label: 'Get Credit Balance', description: 'Read your Reelfinery credit balance. Free.' },
  operation: { perform: async (z, bundle) => callTool(z, bundle, 'get_credits_balance', {}), sample: { text: '100 credits remaining' } },
};

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,
  authentication,
  beforeRequest: [/* auth headers are set per-request above */],
  resources: {},
  triggers: {},
  searches: {},
  creates: { [generateImage.key]: generateImage, [generateVoiceover.key]: generateVoiceover, [estimateCost.key]: estimateCost, [getBalance.key]: getBalance },
};
