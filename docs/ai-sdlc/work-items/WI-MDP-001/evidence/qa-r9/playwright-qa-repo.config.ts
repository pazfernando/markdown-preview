// QA-owned repository-suite runner for WI-MDP-001 r9.
// Runs the repository's own browser suite (tests/e2e) against an isolated
// instrumented build in evidence/qa-r9/build-dist-test on port 5232. No shared
// dist/dist-test write and no shared test-results write.
import { defineConfig } from '@playwright/test'

const ROOT = '/home/pazfernando/projects/markdown-preview'
const QA = `${ROOT}/docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9`
const BUILD_DIR = process.env.QA_BUILD_DIR ?? `${QA}/build-dist-test`
const PORT = process.env.QA_PORT ?? '5232'

export default defineConfig({
  testDir: `${ROOT}/tests/e2e`,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 600_000,
  expect: { timeout: 10_000 },
  outputDir: `${QA}/test-results-repo`,
  preserveOutput: 'failures-only',
  reporter: [['list'], ['json', { outputFile: `${QA}/logs/repo-e2e.json` }]],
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
