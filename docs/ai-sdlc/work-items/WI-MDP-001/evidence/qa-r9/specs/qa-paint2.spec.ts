// Deeper independent paint assessment for the editor-display criterion.
// Compares the browser's native textarea paint for a 256 KiB value (no input
// event, so no application render work) with the same value delivered as an
// input event (application render active). This separates "the textarea itself
// is slow" from "the application's render blocks the first paint".
import { expect, test, type Page } from '@playwright/test'
import {
  CEILING,
  DISPLAY_BUDGET,
  gotoApp,
  log,
  repeatedFixture,
  throttle,
  uniqueFixture,
} from './qa-lib'

interface Attempt {
  attempt: number
  at: number
  captureMs: number
  changed: boolean
}

async function blockWait(page: Page, ms: number): Promise<void> {
  await page.waitForTimeout(ms)
}

async function pollChange(
  page: Page,
  clip: { x: number; y: number; width: number; height: number },
  baseline: Buffer,
  maxAttempts = 150,
): Promise<{ elapsed: number; attempts: Attempt[] }> {
  const attempts: Attempt[] = []
  let elapsed = -1
  for (let index = 0; index < maxAttempts; index += 1) {
    const before = await page.evaluate(
      () => performance.now() - ((window as unknown as { __qaPaintT0?: number }).__qaPaintT0 ?? 0),
    )
    const shot = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
    const at = await page.evaluate(
      () => performance.now() - ((window as unknown as { __qaPaintT0?: number }).__qaPaintT0 ?? 0),
    )
    const changed = !shot.equals(baseline)
    attempts.push({ attempt: index, at, captureMs: at - before, changed })
    if (changed) {
      elapsed = at
      break
    }
  }
  return { elapsed, attempts }
}

async function prepareBaseline(page: Page): Promise<{ x: number; y: number; width: number; height: number }> {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)
  await page.locator('#editor').fill('baseline text that looks different')
  await page.waitForFunction(() =>
    window.__mdpTest.events.some((event) => event.type === 'validated'),
  )
  await page.evaluate(() => {
    ;(document.getElementById('editor') as HTMLTextAreaElement).scrollTop = 0
  })
  const box = await page.locator('#editor').boundingBox()
  expect(box).not.toBeNull()
  return { x: box!.x, y: box!.y, width: Math.min(box!.width, 320), height: 80 }
}

test('paint: native 256 KiB textarea layout without application render', async ({ page }) => {
  test.setTimeout(600_000)
  const clip = await prepareBaseline(page)
  const fixture = repeatedFixture(CEILING)
  const baseline = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
  await page.evaluate((value) => {
    ;(window as unknown as { __qaPaintT0?: number }).__qaPaintT0 = performance.now()
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
  }, fixture)
  const result = await pollChange(page, clip, baseline)
  log(
    `native repeated 256KiB paint: ${result.elapsed.toFixed(1)} ms; attempts ${result.attempts.length}; capture min/med ${Math.min(...result.attempts.map((item) => item.captureMs)).toFixed(1)}/${result.attempts[Math.floor(result.attempts.length / 2)].captureMs.toFixed(1)} ms`,
  )
  expect(result.elapsed).toBeGreaterThanOrEqual(0)
  expect(result.elapsed).toBeLessThan(DISPLAY_BUDGET)
})

test('paint: 256 KiB paste with application render (repeated fixture)', async ({ page }) => {
  test.setTimeout(600_000)
  const clip = await prepareBaseline(page)
  const fixture = repeatedFixture(CEILING)
  const baseline = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
  await page.evaluate((value) => {
    const bridge = window.__mdpTest
    bridge.events.length = 0
    ;(window as unknown as { __qaPaintT0?: number }).__qaPaintT0 = performance.now()
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, fixture)
  const result = await pollChange(page, clip, baseline)
  const terminal = await page.evaluate(() => {
    const input = window.__mdpTest.events.find((event) => event.type === 'input')
    const done = window.__mdpTest.events.find(
      (event) => event.type === 'validated' || event.type === 'render-error',
    )
    return input !== undefined && done !== undefined ? { preview: done.at - input.at, type: done.type } : null
  })
  log(
    `app repeated 256KiB paste paint: ${result.elapsed.toFixed(1)} ms (attempts ${result.attempts.length}); preview ${terminal?.preview.toFixed(1)} ms (${terminal?.type})`,
  )
  expect(terminal?.type).toBe('validated')
  expect(terminal!.preview).toBeLessThan(2_000)
  expect(result.elapsed).toBeGreaterThanOrEqual(0)
  expect(result.elapsed).toBeLessThan(DISPLAY_BUDGET)
})

test('paint: native 256 KiB mostly-unique textarea layout without application render', async ({
  page,
}) => {
  test.setTimeout(600_000)
  const clip = await prepareBaseline(page)
  const fixture = uniqueFixture(CEILING)
  const baseline = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
  await page.evaluate((value) => {
    ;(window as unknown as { __qaPaintT0?: number }).__qaPaintT0 = performance.now()
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
  }, fixture)
  const result = await pollChange(page, clip, baseline)
  log(
    `native unique 256KiB paint: ${result.elapsed.toFixed(1)} ms; attempts ${result.attempts.length}`,
  )
  expect(result.elapsed).toBeGreaterThanOrEqual(0)
  expect(result.elapsed).toBeLessThan(DISPLAY_BUDGET)
})

test('paint: 256 KiB paste with application render (mostly-unique fixture)', async ({ page }) => {
  test.setTimeout(600_000)
  const clip = await prepareBaseline(page)
  const fixture = uniqueFixture(CEILING)
  const baseline = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
  await page.evaluate((value) => {
    const bridge = window.__mdpTest
    bridge.events.length = 0
    ;(window as unknown as { __qaPaintT0?: number }).__qaPaintT0 = performance.now()
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, fixture)
  const result = await pollChange(page, clip, baseline)
  const terminal = await page.evaluate(() => {
    const input = window.__mdpTest.events.find((event) => event.type === 'input')
    const done = window.__mdpTest.events.find(
      (event) => event.type === 'validated' || event.type === 'render-error',
    )
    return input !== undefined && done !== undefined ? { preview: done.at - input.at, type: done.type } : null
  })
  log(
    `app unique 256KiB paste paint: ${result.elapsed.toFixed(1)} ms (attempts ${result.attempts.length}); preview ${terminal?.preview.toFixed(1)} ms (${terminal?.type})`,
  )
  expect(terminal?.type).toBe('validated')
  expect(terminal!.preview).toBeLessThan(2_000)
  expect(result.elapsed).toBeGreaterThanOrEqual(0)
  expect(result.elapsed).toBeLessThan(DISPLAY_BUDGET)
})
