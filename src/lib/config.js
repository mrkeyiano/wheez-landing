// Build-time configuration (Vite inlines VITE_* variables when building).
const env = import.meta.env;

export const config = {
  // Base URL of the Wheez API, e.g. https://api.wheez.co. No trailing slash.
  apiBaseUrl: (env.VITE_API_BASE_URL || '').replace(/\/+$/, ''),
  // Simulated latency for calls answered by mocks (endpoints the backend doesn't have yet), in ms.
  mockLatency: Number(env.VITE_MOCK_LATENCY_MS ?? 500),
  // Shows the design's "Demo" panels (jump to screens). Off unless VITE_DEMO_TOOLS=true.
  demoTools: env.VITE_DEMO_TOOLS === 'true',
};

export default config;
