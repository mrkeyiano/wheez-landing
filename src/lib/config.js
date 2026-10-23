// Build-time configuration (Vite inlines VITE_* variables when building).
const env = import.meta.env;

export const config = {
  // Base URL of the Wheez API, e.g. https://api.wheez.co. No trailing slash.
  apiBaseUrl: (env.VITE_API_BASE_URL || '').replace(/\/+$/, ''),
  // While true, every API call is answered from the JSON fixtures in src/mocks.
  useMocks: env.VITE_USE_MOCKS !== 'false',
  // Simulated network latency for mock responses, in ms.
  mockLatency: Number(env.VITE_MOCK_LATENCY_MS ?? 500),
  // Shows the "Demo" scenario panels from the design (jump to screens, trigger events).
  demoTools: env.VITE_DEMO_TOOLS !== 'false',
};

export default config;
