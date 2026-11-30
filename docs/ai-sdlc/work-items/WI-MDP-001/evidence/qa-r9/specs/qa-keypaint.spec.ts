// Keystroke paint probe at the 256 KiB ceiling, clipped to the bottom of the
// editor (where the caret is), with a value-length check so an ignored keypress
// cannot be mistaken for a slow paint.
import { expect, test } from '@playwright/test'
import {
  CEILING,
  DISPLAY_BUDGET,
  gotoApp,
  log,
  placeFixture,
  repeatedFixture,
  throttle,
} from './qa-lib'

test('paint: a real keystroke at the 256 KiB ceiling', async ({ page }) => {
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)
  await placeFixture(page, repeatedFixture(CEILING))

  await page.locator('#editor').focus()
  await page.evaluate(() => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.setSelectionRange(editor.value.length, editor.value.length)
    editor.scrollTop = editor.scrollHeight
  })
  await page.waitForTimeout(300)
  const box = await page.locator('#editor').boundingBox()
  expect(box).not.toBeNull()
  const clip = {
    x: box!.x,
    y: box!.y + box!.height - 90,
    width: Math.min(box!.width, 320),
    height: 90,
  }
  const beforeLength = await page.evaluate(
    () => (document.getElementById('editor') as HTMLTextAreaElement).value.length,
  )
  const beforeValue = await page.evaluate(
    () => (document.getElementById('editor') as HTMLTextAreaElement).value.slice(-20),
  )
  const baseline = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
  await page.evaluate(() => {
    ;(window as unknown as { __qaPaintT0?: number }).__qaPaintT0 = performance.now()
  })
  await page.keyboard.type('X')
  const afterLength = await page.evaluate(
    () => (document.getElementById('editor') as HTMLTextAreaElement).value.length,
  )
  const afterValue = await page.evaluate(
    () => (document.getElementById('editor') as HTMLTextAreaElement).value.slice(-20),
  )
  log(`keystroke length ${beforeLength} -> ${afterLength}; tail "${beforeValue}" -> "${afterValue}"`)

  let elapsed = -1
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const shot = await page.screenshot({ clip, type: 'jpeg', quality: 60 })
    const at = await page.evaluate(
      () => performance.now() - ((window as unknown as { __qaPaintT0?: number }).__qaPaintT0 ?? 0),
    )
    if (!shot.equals(baseline)) {
      elapsed = at
      break
    }
  }
  log(`keystroke paint bound at 256KiB: ${elapsed.toFixed(1)} ms (upper bound)`)
  expect(afterLength).toBe(beforeLength + 1)
  expect(afterValue.endsWith('X')).toBe(true)
  expect(elapsed).toBeGreaterThanOrEqual(0)
  expect(elapsed).toBeLessThan(DISPLAY_BUDGET)
})
