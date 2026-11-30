// Independent paint-visibility probe (NF-05 editor-display criterion).
// The application's own display metric stops at the next animation frame, which
// is a pre-paint callback. This probe instead samples rendered pixels of the
// editor region and reports when the pasted/typed content becomes visible. Each
// sample includes screenshot capture overhead, so the reported value is an upper
// bound of the actual paint time, not an exact timestamp.
import { expect, test, type Page } from '@playwright/test'
import {
  CEILING,
  DISPLAY_BUDGET,
  gotoApp,
  log,
  placeFixture,
  repeatedFixture,
  throttle,
  uniqueFixture,
} from './qa-lib'

async function profile(page: Page): Promise<void> {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)
}

async function paintBound(
  page: Page,
  trigger: () => Promise<void>,
  region: { x: number; y: number; width: number; height: number },
): Promise<number> {
  const clip = region
  const baseline = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
  await page.evaluate(() => {
    ;(window as unknown as { __qaPaintT0?: number }).__qaPaintT0 = performance.now()
  })
  await trigger()
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const shot = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
    const elapsed = await page.evaluate(
      () => performance.now() - ((window as unknown as { __qaPaintT0?: number }).__qaPaintT0 ?? 0),
    )
    if (!shot.equals(baseline)) return elapsed
  }
  return -1
}

test('paint bound: repeated 256 KiB paste becomes visible within 500 ms', async ({ page }) => {
  test.setTimeout(600_000)
  await profile(page)
  await page.locator('#editor').fill('baseline text that looks different')
  await page.waitForFunction(() =>
    window.__mdpTest.events.some((event) => event.type === 'validated'),
  )
  const box = await page.locator('#editor').boundingBox()
  expect(box).not.toBeNull()
  const fixture = repeatedFixture(CEILING)
  const elapsed = await paintBound(page, async () => {
    await page.evaluate((value) => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      editor.scrollTop = 0
      editor.value = value
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    }, fixture)
  }, { x: box!.x, y: box!.y, width: Math.min(box!.width, 320), height: 80 })
  log(`paint bound repeated 256KiB paste: ${elapsed.toFixed(1)} ms (upper bound)`)
  expect(elapsed).toBeGreaterThanOrEqual(0)
  expect(elapsed).toBeLessThan(DISPLAY_BUDGET)
})

test('paint bound: mostly-unique 256 KiB paste becomes visible before its ~1 s render finishes', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await profile(page)
  await page.locator('#editor').fill('baseline text that looks different')
  await page.waitForFunction(() =>
    window.__mdpTest.events.some((event) => event.type === 'validated'),
  )
  const box = await page.locator('#editor').boundingBox()
  expect(box).not.toBeNull()
  const fixture = uniqueFixture(CEILING)
  const elapsed = await paintBound(page, async () => {
    await page.evaluate((value) => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      editor.scrollTop = 0
      editor.value = value
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    }, fixture)
  }, { x: box!.x, y: box!.y, width: Math.min(box!.width, 320), height: 80 })
  const preview = await page.evaluate(() => {
    const event = window.__mdpTest.events.find((item) => item.type === 'validated')
    const input = window.__mdpTest.events.find((item) => item.type === 'input')
    return event !== undefined && input !== undefined ? event.at - input.at : -1
  })
  log(
    `paint bound unique 256KiB paste: ${elapsed.toFixed(1)} ms (upper bound); preview ${preview.toFixed(1)} ms`,
  )
  expect(elapsed).toBeGreaterThanOrEqual(0)
  expect(elapsed).toBeLessThan(DISPLAY_BUDGET)
})

test('paint bound: a real keystroke at the 256 KiB ceiling becomes visible within 500 ms', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await profile(page)
  await placeFixture(page, repeatedFixture(CEILING))
  const box = await page.locator('#editor').boundingBox()
  expect(box).not.toBeNull()

  await page.locator('#editor').focus()
  await page.evaluate(() => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.setSelectionRange(editor.value.length, editor.value.length)
    editor.scrollTop = editor.scrollHeight
  })
  await page.waitForTimeout(150)
  const elapsed = await paintBound(page, async () => {
    await page.keyboard.type('x')
  }, { x: box!.x, y: box!.y, width: Math.min(box!.width, 320), height: 80 })
  log(`paint bound real keystroke at 256KiB: ${elapsed.toFixed(1)} ms (upper bound)`)
  expect(elapsed).toBeGreaterThanOrEqual(0)
  expect(elapsed).toBeLessThan(DISPLAY_BUDGET)
})
