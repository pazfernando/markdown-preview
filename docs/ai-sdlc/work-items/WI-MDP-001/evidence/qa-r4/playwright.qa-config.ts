import { defineConfig } from '@playwright/test'

/**
 * Independent QA config (ai-sdlc-qa, WI-MDP-001 r4).
 * Reuses the repository's documented local loopback server and test build:
 * the test build (with the acceptance seam) is rebuilt from the reviewed
 * sources and served on 127.0.0.1:4173, identical to the developer suite's
 * own webServer. No application source is modified by this config.
 */
export default defineConfig({
  testDir: '.',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 300_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'off',
    video: 'off',
    screenshot: 'off',
  },
  webServer: {
    command: 'npm run build:test && npm run preview:test',
    // cwd is optional; default is this config's directory, so set repo root.
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: 'pipe',
    stderr: 'pipe',
    ignoreHTTPSErrors: false,
  },
})
