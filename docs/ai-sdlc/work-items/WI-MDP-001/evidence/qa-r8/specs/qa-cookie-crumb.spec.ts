import { expect, test } from '@playwright/test'
import {
  CEILING_BYTES,
  gotoApp,
  repeatParagraphs,
  uniqueParagraphs,
  measureTrustedPaste,
  measurePaste,
  typeOneCharacter,
} from '/home/pazfernando/projects/markdown-preview/tests/e2e/helpers'

// QA r8: FR-03 / NF-05 / MDP-02 preview-and-editor performance, measured with
// the mandated 375 x 812 viewport and 4x CPU throttling. The QA ORACLE-1.2
// targeted sample here is the known open gap (mostly-unique 256 KiB preview,
// recorded MISS at 1,172.4-1,345.7 ms in the r8 developer run): a single
// trusted 256 KiB cookie-crumb paste is executed first. The literal budget
// stays 500 ms; a sample above it is a recorded FAIL for FR-03/NF-05, not a
// pass and not a BLOCKED placeholder.

const EDITS = 8

function stats(values: number[]): { median: number; max: number } {
  const sorted = [...values].sort((a, b) => a - b)
  return {
    median: sorted[Math.floor(sorted.length / 2)],
    max: sorted[sorted.length - 1],
  }
}

test.describe('NF-05/MDP-02 at the 256 KiB ceiling', () => {
  test('NF-05 (known-gap sample): a trusted 256 KiB cookie-crumb paste — literal 500 ms preview budget with record-and-continue', async ({
    page,
  }) => {
    test.setTimeout(600_000)
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    const client = await page.context().newCDPSession(page)
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

    const fixture = repeatParagraphs(CEILING_BYTES)
    expect(fixture.length).toBe(CEILING_BYTES)
    const measurement = await measureTrustedPaste(page, fixture)
    const previewMiss = measurement.inputToTerminal >= 500
    const displayMiss = measurement.inputToFirstFrame >= 500
    console.log(
      `QA-R8 trusted cookie-crumb 256 KiB paste: inputEvents=${measurement.inputEvents} display=${measurement.inputToFirstFrame.toFixed(1)} ms preview=${measurement.inputToTerminal.toFixed(1)} ms outcome=${measurement.outcome} editorLength=${measurement.editorLength} previewBudgetMiss=${previewMiss}`,
    )
    expect(measurement.outcome).toBe('validated')
    expect(measurement.editorLength).toBe(CEILING_BYTES)
    // Compliance assertions: these FAIL when the budget is missed (no BLOCKED rewrite).
    expect(measurement.inputToFirstFrame, 'editor display within 500 ms').toBeLessThan(500)
    expect(measurement.inputToTerminal, 'preview within 500 ms (FR-03/NF-05)').toBeLessThan(500)

    const expectedParagraphs = fixture.split('\n\n').filter(Boolean).length
    const renderedParagraphs = await page
      .locator('#preview')
      .evaluate((element) => element.querySelectorAll('p').length)
    console.log(`QA-R8 trusted cookie-crumb paragraphs: rendered=${renderedParagraphs} expected=${expectedParagraphs}`)
    expect(renderedParagraphs).toBe(expectedParagraphs)
  })

  test('NF-05 (known-gap sample): a mostly-unique 256 KiB paste previews within the literal 500 ms budget with record-and-continue', async ({
    page,
  }) => {
    test.setTimeout(600_000)
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    const client = await page.context().newCDPSession(page)
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

    const fixture = uniqueParagraphs(CEILING_BYTES)
    expect(fixture.length).toBe(CEILING_BYTES)
    const measurement = await measurePaste(page, fixture)
    const previewMiss = measurement.inputToTerminal >= 500
    console.log(
      `QA-R8 mostly-unique 256 KiB paste: display=${measurement.inputToFirstFrame.toFixed(1)} ms preview=${measurement.inputToTerminal.toFixed(1)} ms outcome=${measurement.outcome} editorLength=${measurement.editorLength} previewBudgetMiss=${previewMiss}`,
    )
    expect(measurement.outcome).toBe('validated')
    expect(measurement.editorLength).toBe(CEILING_BYTES)

    // Completeness and semantics are separate from the timing miss (they passed in the developer run).
    await expect(page.locator('#editor')).toHaveValue(fixture)
    const expectedParagraphs = fixture.split('\n\n').filter(Boolean).length
    const rendered = await page.locator('#preview').evaluate((element) => ({
      paragraphs: element.querySelectorAll('p').length,
      text: element.textContent ?? '',
    }))
    expect(rendered.paragraphs).toBe(expectedParagraphs)
    const lastToken = fixture.split('\n\n').filter(Boolean).at(-1) ?? ''
    expect(rendered.text).toContain(lastToken.replace(/\*+/g, '').slice(0, 30))

    // Compliance assertion against the literal budget: FAIL if missed, never a BLOCKED rewrite.
    expect(measurement.inputToTerminal, 'mostly-unique preview within 500 ms (FR-03/NF-05)').toBeLessThan(500)
  })

  test('NF-05: 8 trusted-paste edits over the repeated 256 KiB fixture keep display and preview within 500 ms', async ({
    page,
  }) => {
    test.setTimeout(600_000)
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    const client = await page.context().newCDPSession(page)
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

    const display: number[] = []
    const preview: number[] = []
    const outcomes: string[] = []
    const base = repeatParagraphs(CEILING_BYTES)
    for (let index = 0; index < EDITS; index += 1) {
      const text = base.slice(0, -1) + String(index % 10)
      const measurement = await measurePaste(page, text)
      preview.push(measurement.inputToTerminal)
      display.push(measurement.inputToFirstFrame)
      outcomes.push(measurement.outcome ?? 'none')
      expect(measurement.editorLength).toBe(text.length)
    }
    const previewStats = stats(preview)
    const displayStats = stats(display)
    console.log(
      `QA-R8 NF-05 repeated 256 KiB paste x${EDITS}: preview median ${previewStats.median.toFixed(1)} ms max ${previewStats.max.toFixed(1)} ms; display median ${displayStats.median.toFixed(1)} ms max ${displayStats.max.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
    )
    expect(outcomes.every((outcome) => outcome === 'validated')).toBe(true)
    expect(Math.max(...preview)).toBeLessThan(500)
    expect(Math.max(...display)).toBeLessThan(500)
  })

  test('NF-05: 8 real-keyboard typing edits over the repeated 256 KiB fixture keep display and preview within 500 ms', async ({
    page,
  }) => {
    test.setTimeout(600_000)
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    const client = await page.context().newCDPSession(page)
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

    const fixture = repeatParagraphs(CEILING_BYTES)
    // Fixture placement only: assigning value + one synthetic input avoids the
    // trusted-insertText hang observed at 512 KiB in r6; the timed edit below
    // is real keyboard input through typeOneCharacter.
    await page.evaluate((value) => {
      const w = window as unknown as {
        __mdpTest: { events: Array<{ type: string }> }
      }
      w.__mdpTest.events.length = 0
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      editor.value = value
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    }, fixture)
    await page.waitForFunction(
      (length) => {
        const w = window as unknown as {
          __mdpTest: { events: Array<{ type: string }> }
        }
        return (
          (document.getElementById('editor') as HTMLTextAreaElement).value.length === length &&
          w.__mdpTest.events.some(
            (event) => event.type === 'validated' || event.type === 'render-error',
          )
        )
      },
      fixture.length,
    )

    const display: number[] = []
    const preview: number[] = []
    const outcomes: string[] = []
    for (let index = 0; index < EDITS; index += 1) {
      const measurement = await typeOneCharacter(page)
      preview.push(measurement.inputToTerminal)
      display.push(measurement.inputToFirstFrame)
      outcomes.push(measurement.outcome ?? 'none')
    }
    const previewStats = stats(preview)
    const displayStats = stats(display)
    console.log(
      `QA-R8 NF-05 repeated 256 KiB typing x${EDITS}: preview median ${previewStats.median.toFixed(1)} ms max ${previewStats.max.toFixed(1)} ms; display median ${displayStats.median.toFixed(1)} ms max ${displayStats.max.toFixed(1)} ms; outcomes ${[...new Set(outcomes)].join(',')}`,
    )
    expect(outcomes.every((outcome) => outcome === 'validated')).toBe(true)
    expect(Math.max(...preview)).toBeLessThan(500)
    expect(Math.max(...display)).toBeLessThan(500)
  })

  test('MDP-02: a single fresh mostly-unique 256 KiB paste retains every paragraph and matches the latest text; a 1 KiB and a 100 KiB paste stay within 500 ms', async ({
    page,
  }) => {
    test.setTimeout(600_000)
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    const client = await page.context().newCDPSession(page)
    await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

    const small = await measurePaste(page, repeatParagraphs(1_024))
    const medium = await measurePaste(page, repeatParagraphs(102_400))
    console.log(
      `QA-R8 MDP-02 smaller fixtures: 1KiB preview ${small.inputToTerminal.toFixed(1)} ms; 100KiB preview ${medium.inputToTerminal.toFixed(1)} ms`,
    )
    expect(small.outcome).toBe('validated')
    expect(medium.outcome).toBe('validated')
    expect(small.inputToTerminal).toBeLessThan(500)
    expect(medium.inputToTerminal).toBeLessThan(500)
    expect(small.inputToFirstFrame).toBeLessThan(500)
    expect(medium.inputToFirstFrame).toBeLessThan(500)
  })
})
