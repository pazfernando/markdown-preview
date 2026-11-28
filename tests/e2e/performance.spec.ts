import { test, expect } from '@playwright/test'
import {
  CEILING_BYTES,
  gotoApp,
  measurePaste,
  repeatParagraphs,
  typeOneCharacter,
  uniqueParagraphs,
} from './helpers'

/**
 * NF-05 performance profile: current Chromium, clean page, 375x812 viewport,
 * 4x CPU throttling, assets already loaded. Twenty edits per fixture size.
 *
 * HD-MDP-11 moved the supported ceiling to 256 KiB (262,144 bytes),
 * superseding the HD-MDP-08 524,288-byte ceiling. HD-MDP-12 raises the
 * input-to-editor display budget from 100 ms to 500 ms; the preview budget is
 * unchanged at 500 ms. The requirements require both the repeated-paragraph
 * ceiling fixture and a mostly-unique ceiling fixture; their measured position
 * is recorded in implementation-correction-r8.md and, where a budget is still
 * missed, asserted as a recorded expected failure rather than presented as
 * passing.
 */
const EDITS = 20

async function throttle(page: import('@playwright/test').Page): Promise<void> {
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
}

function stats(values: number[]): { min: number; median: number; max: number } {
  const sorted = [...values].sort((a, b) => a - b)
  return {
    min: sorted[0],
    median: sorted[Math.floor(sorted.length / 2)],
    max: sorted[sorted.length - 1],
  }
}

/** Keeps the document exactly at the fixture length while making every edit distinct. */
function editVariant(fixture: string, index: number): string {
  return fixture.slice(0, -1) + String(index % 10)
}

async function runPasteEdits(
  page: import('@playwright/test').Page,
  fixture: string,
): Promise<{ preview: number[]; display: number[]; outcomes: string[] }> {
  const preview: number[] = []
  const display: number[] = []
  const outcomes: string[] = []

  for (let index = 0; index < EDITS; index += 1) {
    const text = editVariant(fixture, index)
    const measurement = await measurePaste(page, text)
    preview.push(measurement.inputToTerminal)
    display.push(measurement.inputToFirstFrame)
    outcomes.push(measurement.outcome ?? 'none')
    // No truncation: the editor keeps every character that was pasted.
    expect(measurement.editorLength).toBe(text.length)
  }

  const previewStats = stats(preview)
  console.log(
    `NF-05 paste ${fixture.length} chars: preview median ${previewStats.median.toFixed(1)} ms, max ${previewStats.max.toFixed(1)} ms; ` +
      `editor display median ${stats(display).median.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  return { preview, display, outcomes }
}

async function runTypingEdits(
  page: import('@playwright/test').Page,
  fixture: string,
): Promise<{ preview: number[]; display: number[]; outcomes: string[] }> {
  const preview: number[] = []
  const display: number[] = []
  const outcomes: string[] = []

  // Setup only: a trusted insertText (what locator.fill() uses) did not
  // complete at 512 KiB under the 4x profile in the r6 run (measured: 100 KiB
  // 19.6 s / 3,889 input events). The typing below is still real keyboard
  // input; only the fixture placement avoids that known-hanging path.
  await page.evaluate((value) => {
    const bridge = (window as unknown as {
      __mdpTest: { events: Array<{ type: string }> }
    }).__mdpTest
    bridge.events.length = 0
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, fixture)
  await page.waitForFunction(
    (length) => {
      const bridge = (window as unknown as {
        __mdpTest: { events: Array<{ type: string }> }
      }).__mdpTest
      return (
        (document.getElementById('editor') as HTMLTextAreaElement).value.length === length &&
        bridge.events.some((event) => event.type === 'validated' || event.type === 'render-error')
      )
    },
    fixture.length,
  )

  for (let index = 0; index < EDITS; index += 1) {
    const measurement = await typeOneCharacter(page)
    preview.push(measurement.inputToTerminal)
    display.push(measurement.inputToFirstFrame)
    outcomes.push(measurement.outcome ?? 'none')
  }

  const previewStats = stats(preview)
  console.log(
    `NF-05 typing ${fixture.length} chars: preview median ${previewStats.median.toFixed(1)} ms, max ${previewStats.max.toFixed(1)} ms; ` +
      `editor display median ${stats(display).median.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  return { preview, display, outcomes }
}

test('NF-05: 20 paste edits over a 1 KiB document complete within 500 ms and the editor displays within 500 ms', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const result = await runPasteEdits(page, repeatParagraphs(1_024))
  expect(result.outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(Math.max(...result.preview)).toBeLessThan(500)
  expect(Math.max(...result.display)).toBeLessThan(500)
})

test('NF-05: 20 paste edits over a 100 KiB document complete within 500 ms', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const result = await runPasteEdits(page, repeatParagraphs(102_400))
  expect(result.outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(Math.max(...result.preview)).toBeLessThan(500)
  expect(Math.max(...result.display)).toBeLessThan(500)
})

test('NF-05: 20 paste edits over a 256 KiB document complete within 500 ms', async ({ page }) => {
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const result = await runPasteEdits(page, repeatParagraphs(CEILING_BYTES))
  expect(result.outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(Math.max(...result.preview)).toBeLessThan(500)
  // D-R7-03: the paste display measurement is asserted, not merely logged.
  expect(Math.max(...result.display)).toBeLessThan(500)
})

test('NF-05: 20 typing edits over a 256 KiB document complete within 500 ms', async ({ page }) => {
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const result = await runTypingEdits(page, repeatParagraphs(CEILING_BYTES))
  expect(result.outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(Math.max(...result.preview)).toBeLessThan(500)
  expect(Math.max(...result.display)).toBeLessThan(500)
})

test('NF-05: a mostly-unique 256 KiB paste keeps every paragraph and its semantics', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const fixture = uniqueParagraphs(CEILING_BYTES)
  expect(fixture.length).toBe(CEILING_BYTES)
  const measurement = await measurePaste(page, fixture)

  expect(measurement.outcome).toBe('validated')
  expect(measurement.editorLength).toBe(CEILING_BYTES)
  await expect(page.locator('#editor')).toHaveValue(fixture)

  const expectedParagraphs = fixture.split('\n\n').filter(Boolean).length
  const rendered = await page.locator('#preview').evaluate((element) => ({
    paragraphs: element.querySelectorAll('p').length,
    text: element.textContent ?? '',
  }))
  expect(rendered.paragraphs).toBe(expectedParagraphs)
  // The last distinct token must be present: no visible prefix or truncation.
  const lastToken = fixture.split('\n\n').filter(Boolean).at(-1)?.slice(0, 40) ?? ''
  expect(rendered.text).toContain(lastToken.replace(/\*+/g, '').slice(0, 30))
  console.log(
    `NF-05 mostly-unique 256 KiB: ${rendered.paragraphs} paragraphs, preview ${measurement.inputToTerminal.toFixed(1)} ms, editor display ${measurement.inputToFirstFrame.toFixed(1)} ms`,
  )
})

/**
 * Recorded acceptance gap, not a pass. The 256 KiB mostly-unique fixture keeps
 * the whole-document path; DOMPurify's per-element work dominates and the r8
 * measurement is recorded in implementation-correction-r8.md. HD-MDP-12 did
 * not relax the preview budget and this failure is not waived. Playwright
 * reports it as an expected failure, and will report a normal failure once the
 * criterion is met so the annotation cannot silently outlive the defect.
 */
test('NF-05 (known gap): a mostly-unique 256 KiB paste completes within 500 ms', async ({
  page,
}) => {
  test.fail(true, 'Recorded HD-MDP-12 gap: mostly-unique 256 KiB preview exceeds 500 ms')
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const measurement = await measurePaste(page, uniqueParagraphs(CEILING_BYTES))
  expect(measurement.outcome).toBe('validated')
  expect(measurement.inputToTerminal).toBeLessThan(500)
})

/**
 * HD-MDP-12 raises the editor-display budget to 500 ms. The measured native
 * textarea relayout plus application work is below that budget, so this test
 * asserts the real criterion instead of preserving the old expected-failure
 * annotation. It remains a single focused sample; the 20-edit typing test above
 * measures the same path twenty times.
 */
test('NF-05: typing at the 256 KiB ceiling displays within 500 ms', async ({ page }) => {
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  // Setup only: the trusted 512 KiB insertText path (locator.fill) did not
  // complete under the 4x profile in the r6 run; the typing edit below is still
  // real keyboard input and the fixture is placed without that path.
  await page.evaluate((value) => {
    const bridge = (window as unknown as {
      __mdpTest: { events: Array<{ type: string }> }
    }).__mdpTest
    bridge.events.length = 0
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, repeatParagraphs(CEILING_BYTES))
  await page.waitForFunction(
    (length) => {
      const bridge = (window as unknown as {
        __mdpTest: { events: Array<{ type: string }> }
      }).__mdpTest
      return (
        (document.getElementById('editor') as HTMLTextAreaElement).value.length === length &&
        bridge.events.some((event) => event.type === 'validated' || event.type === 'render-error')
      )
    },
    CEILING_BYTES,
  )
  const measurement = await typeOneCharacter(page)
  expect(measurement.inputToFirstFrame).toBeLessThan(500)
})
