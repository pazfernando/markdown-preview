import { defineConfig } from '@playwright/test'
import base from './playwright.qa-config'

/**
 * QA-r4 runner config: identical to the QA base config except that Playwright
 * scratch output is redirected into the QA-owned evidence directory instead of
 * the repository-level test-results/ folder.
 */
export default defineConfig({
  ...base,
  outputDir: 'results',
})
