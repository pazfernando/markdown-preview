import { defineConfig } from 'vitest/config'

export default defineConfig({
  // No HMR websocket: the product CSP forbids connect-src, and the ordinary
  // application makes no network calls after load.
  server: {
    hmr: false,
  },
  build: {
    // Avoid an inline modulepreload polyfill so the built HTML contains no
    // inline script and needs no CSP exemption.
    modulePreload: { polyfill: false },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.ts'],
    restoreMocks: true,
  },
})
