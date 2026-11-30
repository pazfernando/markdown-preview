// QA-owned Playwright configuration for WI-MDP-001 r9 independent verification.
// Isolation: the instrumented build goes to evidence/qa-r9/build-dist-test (never
// the shared dist/ or dist-test/), test output to evidence/qa-r9/test-results, and
// the preview server binds loopback 5231 (never 4173/5221).
import { defineConfig } from '@playwright/test'

const ROOT = '/home/pazfernando/projects/markdown-preview'
const QA = `${ROOT}/docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9`
const BUILD_DIR = process.env.QA_BUILD_DIR ?? `${QA}/build-dist-test`
const PORT = process.env.QA_PORT ?? '5231'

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
