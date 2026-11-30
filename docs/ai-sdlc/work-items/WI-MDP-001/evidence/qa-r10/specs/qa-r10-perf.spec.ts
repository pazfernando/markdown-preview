// Independent QA probes — NF-05 performance set on the success clock
// (input → validated < 2,000 ms), 20 edits per size/path, including typing
// and paste on repeated and mostly-unique 256 KiB fixtures, and real trusted
// clipboard pastes. Editor-display values are measured separately by the
// paint spec (qa-r10-paint.spec.ts); frame2 numbers logged here are a
// NON-DECISIONAL reference and never assert the display budget (F-3/F-5).
import { expect, test, type Page } from '@playwright/test'
import {
  CEILING,
  DISPLAY_BUDGET,
  RENDER_BUDGET,
  expectedParagraphs,
  gotoApp,
  lastToken,
  log,
  pasteAndMeasure,
  placeFixture,
  repeatedFixture,
  stats,
  throttle,
  trustedPaste,
  typeOneChar,
  uniqueFixture,
} from './qa-lib'

async function profile(page: Page): Promise<void> {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)
}

function variant(fixture: string, index: number): string {
  return fixture.slice(0, -2) + String(index % 10) + fixture.slice(-1)
}

test('NF-05/MDP-02: 20 paste edits over the repeated 256 KiB fixture stay validated under 2,000 ms', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await profile(page)
  const fixture = repeatedFixture(CEILING)
  const preview: number[] = []
  const outcomes: string[] = []
  for (let index = 0; index < 20; index += 1) {
    const text = variant(fixture, index)
    const measurement = await pasteAndMeasure(page, text)
    expect(measurement.editorLength, `edit ${index} truncation`).toBe(text.length)
    expect(measurement.outcome).toBe('validated')
    preview.push(measurement.inputToTerminal)
    outcomes.push(measurement.outcome ?? 'none')
  }
  const p = stats(preview)
  log(
    `repeated 256KiB paste x20: preview min/med/max ${p.min.toFixed(1)}/${p.median.toFixed(1)}/${p.max.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  expect(p.max).toBeLessThan(RENDER_BUDGET)
})

test('NF-05/MDP-02: 20 typed-input edits at 256 KiB stay validated under 2,000 ms', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await profile(page)
  await placeFixture(page, repeatedFixture(CEILING))
  const preview: number[] = []
  const outcomes: string[] = []
  for (let index = 0; index < 20; index += 1) {
    const measurement = await typeOneChar(page)
    expect(measurement.outcome).toBe('validated')
    preview.push(measurement.inputToTerminal)
    outcomes.push(measurement.outcome ?? 'none')
  }
  const p = stats(preview)
  log(
    `repeated 256KiB typing x20: preview min/med/max ${p.min.toFixed(1)}/${p.median.toFixed(1)}/${p.max.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  expect(p.max).toBeLessThan(RENDER_BUDGET)
})

test('NF-05: 20 paste edits each for 1 KiB and 100 KiB documents stay inside the 2,000 ms budget', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await profile(page)
  for (const bytes of [1_024, 102_400]) {
    const fixture = repeatedFixture(bytes)
    const preview: number[] = []
    for (let index = 0; index < 20; index += 1) {
      const measurement = await pasteAndMeasure(page, variant(fixture, index))
      expect(measurement.outcome).toBe('validated')
      preview.push(measurement.inputToTerminal)
    }
    const p = stats(preview)
    log(`${bytes} bytes paste x20: preview median/max ${p.median.toFixed(1)}/${p.max.toFixed(1)} ms`)
    expect(p.max).toBeLessThan(RENDER_BUDGET)
  }
})

test('NF-05/MDP-02: 20 paste edits of the mostly-unique 256 KiB fixture complete, keep every paragraph and stay under 2,000 ms', async ({
  page,
}) => {
  test.setTimeout(1_200_000)
  await profile(page)
  const samples: number[] = []
  for (let round = 0; round < 20; round += 1) {
    const fixture = uniqueFixture(CEILING)
    const measurement = await pasteAndMeasure(page, fixture, lastToken(fixture))
    expect(measurement.editorLength).toBe(CEILING)
    expect(measurement.outcome).toBe('validated')
    expect(measurement.paragraphs).toBe(expectedParagraphs(fixture))
    expect(measurement.containsLast).toBe(true)
    samples.push(measurement.inputToTerminal)
  }
  const s = stats(samples)
  log(
    `mostly-unique 256KiB paste x20: preview min/med/max ${s.min.toFixed(1)}/${s.median.toFixed(1)}/${s.max.toFixed(1)} ms`,
  )
  expect(s.max).toBeLessThan(RENDER_BUDGET)
})

test('NF-05/MDP-02: real trusted clipboard 256 KiB paste (2 rounds) stays validated under 2,000 ms', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await profile(page)
  const fixture = repeatedFixture(CEILING)
  for (let round = 0; round < 2; round += 1) {
    const measurement = await trustedPaste(page, fixture)
    log(
      `trusted paste 256KiB round ${round}: ${measurement.inputEvents} input event(s), preview ${measurement.inputToTerminal.toFixed(1)} ms (${measurement.outcome})`,
    )
    expect(measurement.inputEvents).toBeGreaterThan(0)
    expect(measurement.outcome).toBe('validated')
    expect(measurement.editorLength).toBe(CEILING)
    expect(measurement.inputToTerminal).toBeLessThan(RENDER_BUDGET)
    await page.evaluate(() => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      editor.value = ''
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await page.waitForFunction(() =>
      window.__mdpTest.events.some((event) => event.type === 'empty'),
    )
  }
})
