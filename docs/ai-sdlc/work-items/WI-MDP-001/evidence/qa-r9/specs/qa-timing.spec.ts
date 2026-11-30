// Independent QA probes for WI-MDP-001 r9 timing criteria (NF-05, MDP-01/02,
// FR-03/04). Expected outcomes are derived from requirements r8: preview
// <= 2,000 ms from the last input event; editor display <= 500 ms; complete
// editor text and complete semantic output at the 262,144-byte ceiling.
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

test('NF-05/MDP-02: 20 paste edits over repeated 256 KiB preview <= 2,000 ms and display <= 500 ms', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await profile(page)
  const fixture = repeatedFixture(CEILING)
  expect(fixture.length).toBe(CEILING)

  const preview: number[] = []
  const frame1: number[] = []
  const frame2: number[] = []
  const outcomes: string[] = []
  for (let index = 0; index < 20; index += 1) {
    const text = variant(fixture, index)
    const measurement = await pasteAndMeasure(page, text)
    expect(measurement.editorLength, `edit ${index} truncation`).toBe(text.length)
    preview.push(measurement.inputToTerminal)
    frame1.push(measurement.inputToFrame1)
    frame2.push(measurement.inputToFrame2)
    outcomes.push(measurement.outcome ?? 'none')
  }
  const p = stats(preview)
  const f1 = stats(frame1)
  const f2 = stats(frame2)
  log(
    `repeated 256KiB paste x20: preview min/med/max ${p.min.toFixed(1)}/${p.median.toFixed(1)}/${p.max.toFixed(1)} ms; ` +
      `frame1 med ${f1.median.toFixed(1)} ms; frame2 min/med/max ${f2.min.toFixed(1)}/${f2.median.toFixed(1)}/${f2.max.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  expect(outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(p.max).toBeLessThan(RENDER_BUDGET)
  expect(f2.max).toBeLessThan(DISPLAY_BUDGET)
})

test('NF-05/MDP-02: mostly-unique 256 KiB paste completes, keeps every paragraph and previews <= 2,000 ms', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await profile(page)

  const samples: number[] = []
  for (let round = 0; round < 3; round += 1) {
    const fixture = uniqueFixture(CEILING)
    expect(fixture.length).toBe(CEILING)
    const measurement = await pasteAndMeasure(page, fixture, lastToken(fixture))
    expect(measurement.editorLength).toBe(CEILING)
    expect(measurement.outcome).toBe('validated')
    expect(measurement.paragraphs).toBe(expectedParagraphs(fixture))
    expect(measurement.containsLast).toBe(true)
    samples.push(measurement.inputToTerminal)
    log(
      `unique 256KiB round ${round}: preview ${measurement.inputToTerminal.toFixed(1)} ms, display frame2 ${measurement.inputToFrame2.toFixed(1)} ms, paragraphs ${measurement.paragraphs}`,
    )
  }
  const s = stats(samples)
  log(`unique 256KiB preview samples min/med/max ${s.min.toFixed(1)}/${s.median.toFixed(1)}/${s.max.toFixed(1)} ms`)
  expect(s.max).toBeLessThan(RENDER_BUDGET)
})

test('NF-05: 20 real keyboard edits at 256 KiB preview <= 2,000 ms and display <= 500 ms', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await profile(page)
  await placeFixture(page, repeatedFixture(CEILING))

  const preview: number[] = []
  const frame1: number[] = []
  const frame2: number[] = []
  const outcomes: string[] = []
  for (let index = 0; index < 20; index += 1) {
    const measurement = await typeOneChar(page)
    preview.push(measurement.inputToTerminal)
    frame1.push(measurement.inputToFrame1)
    frame2.push(measurement.inputToFrame2)
    outcomes.push(measurement.outcome ?? 'none')
  }
  const p = stats(preview)
  const f2 = stats(frame2)
  log(
    `repeated 256KiB typing x20: preview min/med/max ${p.min.toFixed(1)}/${p.median.toFixed(1)}/${p.max.toFixed(1)} ms; ` +
      `frame1 med ${stats(frame1).median.toFixed(1)} ms; frame2 min/med/max ${f2.min.toFixed(1)}/${f2.median.toFixed(1)}/${f2.max.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  expect(outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(p.max).toBeLessThan(RENDER_BUDGET)
  expect(f2.max).toBeLessThan(DISPLAY_BUDGET)
})

test('NF-05: 20 paste edits over 1 KiB and 100 KiB documents stay inside preview and display budgets', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await profile(page)
  for (const bytes of [1_024, 102_400]) {
    const fixture = repeatedFixture(bytes)
    const preview: number[] = []
    const frame2: number[] = []
    for (let index = 0; index < 20; index += 1) {
      const measurement = await pasteAndMeasure(page, variant(fixture, index))
      expect(measurement.outcome).toBe('validated')
      preview.push(measurement.inputToTerminal)
      frame2.push(measurement.inputToFrame2)
    }
    const p = stats(preview)
    const d = stats(frame2)
    log(
      `${bytes} bytes paste x20: preview median/max ${p.median.toFixed(1)}/${p.max.toFixed(1)} ms; display frame2 median/max ${d.median.toFixed(1)}/${d.max.toFixed(1)} ms`,
    )
    expect(p.max).toBeLessThan(RENDER_BUDGET)
    expect(d.max).toBeLessThan(DISPLAY_BUDGET)
  }
})

test('NF-05/MDP-02: real trusted 256 KiB clipboard paste meets display and preview budgets', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await profile(page)
  const fixture = repeatedFixture(CEILING)

  for (let round = 0; round < 2; round += 1) {
    const measurement = await trustedPaste(page, fixture)
    log(
      `trusted paste 256KiB round ${round}: ${measurement.inputEvents} input event(s), frame1 ${measurement.inputToFrame1.toFixed(1)} ms, frame2 ${measurement.inputToFrame2.toFixed(1)} ms, preview ${measurement.inputToTerminal.toFixed(1)} ms (${measurement.outcome})`,
    )
    expect(measurement.inputEvents).toBeGreaterThan(0)
    expect(measurement.outcome).toBe('validated')
    expect(measurement.editorLength).toBe(CEILING)
    expect(measurement.inputToFrame2).toBeLessThan(DISPLAY_BUDGET)
    expect(measurement.inputToTerminal).toBeLessThan(RENDER_BUDGET)
    await page.evaluate(() => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      editor.value = ''
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await page.waitForFunction(() => window.__mdpTest.events.some((event) => event.type === 'empty'))
  }
})

test('NF-05 display cross-check: pixel change in the editor is visible within 500 ms of the input event', async ({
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
  const clip = box as { x: number; y: number; width: number; height: number }
  await page.evaluate(() => {
    ;(document.getElementById('editor') as HTMLTextAreaElement).scrollTop = 0
  })
  const baseline = await page.screenshot({ clip })

  const fixture = repeatedFixture(CEILING)
  await page.evaluate((value) => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    ;(window as unknown as { __qaPasteT0?: number }).__qaPasteT0 = performance.now()
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, fixture)

  let visibleAt = -1
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const shot = await page.screenshot({ clip })
    const elapsed = await page.evaluate(
      () => performance.now() - ((window as unknown as { __qaPasteT0?: number }).__qaPasteT0 ?? 0),
    )
    if (!shot.equals(baseline)) {
      visibleAt = elapsed
      break
    }
  }
  log(`screenshot pixel-change bound after 256KiB paste: ${visibleAt.toFixed(1)} ms (includes capture overhead)`)
  expect(visibleAt).toBeGreaterThanOrEqual(0)
  expect(visibleAt).toBeLessThan(DISPLAY_BUDGET)
})

test('FR-03/MDP-01: typing # Title renders a level-one heading without submit', async ({ page }) => {
  await profile(page)
  const measurement = await pasteAndMeasure(page, '# Title')
  log(`MDP-01 preview ${measurement.inputToTerminal.toFixed(1)} ms (${measurement.outcome})`)
  expect(measurement.outcome).toBe('validated')
  expect(measurement.inputToTerminal).toBeLessThan(RENDER_BUDGET)
  await expect(page.locator('#preview h1')).toHaveText('Title')
})
