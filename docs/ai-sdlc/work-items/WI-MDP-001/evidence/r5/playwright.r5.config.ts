import { defineConfig } from '@playwright/test'
import { resolve } from 'node:path'

/**
 * Correction r5 verification profile.
 *
 * Runs the repository's own end-to-end suite against the exact working tree,
 * but builds to a private output directory and serves on a private port so a
 * concurrent QA run (port 4173, dist/dist-test) is not disturbed.
 *
 * NF-05 profile: Chromium, 375 x 812, 4x CPU throttling (applied per test).
 */
const root = resolve(import.meta.dirname, '../../../../../../')

export default defineConfig({
  testDir: resolve(root, 'tests/e2e'),
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 120_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:5200',
    trace: 'off',
    video: 'off',
    screenshot: 'off',
  },
  webServer: {
    cwd: root,
    command:
      'npm run typecheck && VITE_TEST_HOOKS=true npx vite build --outDir /tmp/opencode/dist-test-r5 --emptyOutDir && npx vite preview --outDir /tmp/opencode/dist-test-r5 --port 5200 --strictPort',
    url: 'http://127.0.0.1:5200',
    reuseExistingServer: false,
    timeout: 240_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
})
