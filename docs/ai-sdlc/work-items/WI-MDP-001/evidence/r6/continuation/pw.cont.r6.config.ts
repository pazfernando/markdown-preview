import { defineConfig } from '/home/pazfernando/projects/markdown-preview/node_modules/@playwright/test/index.mjs'

/**
 * Bounded continuation runner (r6). Serves a private prebuilt test bundle and
 * does not use the repository's webServer or port 4173.
 */
export default defineConfig({
  testDir: '/home/pazfernando/projects/markdown-preview/tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 180_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    ['json', { outputFile: '/tmp/opencode/cont-r6/playwright-results.json' }],
  ],
  use: {
    baseURL: 'http://127.0.0.1:5210',
    trace: 'off',
    video: 'off',
    screenshot: 'off',
  },
})
