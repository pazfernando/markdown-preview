// QA-owned Playwright config for WI-MDP-001 r7 independent verification.
// Isolation: builds go into evidence/qa-r7 build dirs (never dist/), test
// output into evidence/qa-r7/test-results, loopback port 5271 (never 4173).
import { defineConfig } from '@playwright/test'

const ROOT = '/home/pazfernando/projects/markdown-preview'
const QA = `${ROOT}/docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7`
const BUILD_DIR = process.env.QA_BUILD_DIR ?? `${QA}/build-dist-test`

export default defineConfig({
  testDir: process.env.QA_TEST_DIR ?? `${ROOT}/tests/e2e`,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: process.env.QA_TIMEOUT ? Number(process.env.QA_TIMEOUT) : 120_000,
  expect: { timeout: 10_000 },
  outputDir: `${QA}/test-results`,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:5271',
    trace: 'off',
    video: 'off',
    screenshot: 'off',
  },
  webServer: {
    command: `VITE_TEST_HOOKS=true npx vite build --outDir ${BUILD_DIR} --emptyOutDir && npx vite preview --outDir ${BUILD_DIR} --port 5271 --strictPort`,
    cwd: ROOT,
    url: 'http://127.0.0.1:5271',
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
})
