// QA-owned independent Playwright configuration for WI-MDP-001 r10 verification.
// Isolation: instrumented build into evidence/qa-r10/build-dist-test (never the
// shared dist/ or dist-test/), test output under evidence/qa-r10, preview server
// on loopback 5232 only (distinct from QA r9's 5231 and any concurrent server).
import { defineConfig } from '@playwright/test'

const ROOT = '/home/pazfernando/projects/markdown-preview'
const QA = `${ROOT}/docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r10`
const BUILD_DIR = process.env.QA_BUILD_DIR ?? `${QA}/build-dist-test`
const PORT = process.env.QA_PORT ?? '5232'

export default defineConfig({
  testDir: `${QA}/specs`,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: Number(process.env.QA_TIMEOUT ?? 600_000),
  expect: { timeout: 10_000 },
  outputDir: `${QA}/test-results`,
  preserveOutput: 'failures-only',
  reporter: [['list'], ['json', { outputFile: `${QA}/logs/qa-e2e.json` }]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'off',
    video: 'off',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: `VITE_TEST_HOOKS=true npx vite build --outDir ${BUILD_DIR} --emptyOutDir && npx vite preview --outDir ${BUILD_DIR} --port ${PORT} --strictPort --host 127.0.0.1`,
    cwd: ROOT,
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
})
