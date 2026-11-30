// QA-owned extra checks for WI-MDP-001 r7 (independent verification).
// Covers explicit paste-display assertion at the 256 KiB ceiling (DevOps
// D-R7-03), a real trusted clipboard paste attempt at the ceiling (D-R7-10)
// and literal 2-second fail-closed measurements (D-R7-04).
import { expect, test, type Page } from '@playwright/test'
import {
  CEILING_BYTES,
  beginInputProbe,
  finishInputProbe,
  gotoApp,
  measurePaste,
  repeatParagraphs,
  type InputProbeResult,
} from '../../../../../../tests/e2e/helpers'

async function throttle(page: Page): Promise<void> {
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}

/** Explicit editor-display assertion for the paste path at the ceiling. */
test('QA-D-R7-03: 20 paste edits at the 256 KiB ceiling assert editor display within 100 ms', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const fixture = repeatParagraphs(CEILING_BYTES)
  const preview: number[] = []
  const display: number[] = []
  const outcomes: string[] = []
  for (let index = 0; index < 20; index += 1) {
    const text = fixture.slice(0, -1) + String(index % 10)
    const measurement = await measurePaste(page, text)
    preview.push(measurement.inputToTerminal)
    display.push(measurement.inputToFirstFrame)
    outcomes.push(measurement.outcome ?? 'none')
    expect(measurement.editorLength, 'no truncation: editor keeps every pasted character').toBe(
      text.length,
    )
  }
  console.log(
    `QA-D-R7-03 preview median ${median(preview).toFixed(1)} ms max ${Math.max(...preview).toFixed(1)} ms; ` +
      `editor display median ${median(display).toFixed(1)} ms max ${Math.max(...display).toFixed(1)} ms; ` +
      `outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  expect(Math.max(...preview), 'FR-03 preview budget at ceiling (paste)').toBeLessThan(500)
  // Literal criterion (FR-03/04, NF-05): input-to-editor-display within 100 ms.
  expect(Math.max(...display), 'input-to-editor-display budget at ceiling (paste)').toBeLessThan(
    100,
  )
})

/** Trusted clipboard paste at the ceiling: real browser paste event path. */
test('QA-D-R7-10: a trusted 256 KiB clipboard paste keeps the full text and is timed', async ({
  page,
  context,
}) => {
  test.setTimeout(300_000)
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const fixture = repeatParagraphs(CEILING_BYTES)
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.evaluate((text) => navigator.clipboard.writeText(text), fixture)

  await page.locator('#editor').focus()
  const revisionBefore = await beginInputProbe(page)
  await page.keyboard.press('ControlOrMeta+V')
  const probe: InputProbeResult = await finishInputProbe(page, revisionBefore + 1)

  const editorValue = await page.locator('#editor').inputValue()
  console.log(
    `QA-D-R7-10 trusted paste: outcome ${probe.outcome}, inputToFirstFrame ` +
      `${(probe.firstFrameAt !== null && probe.inputAt !== null ? probe.firstFrameAt - probe.inputAt : -1).toFixed(1)} ms, ` +
      `inputToTerminal ${probe.terminalAt !== null && probe.inputAt !== null ? (probe.terminalAt - probe.inputAt).toFixed(1) : '-1'} ms, ` +
      `editor chars ${editorValue.length} (fixture ${CEILING_BYTES})`,
  )
  const inPage = await page.evaluate(() => {
    const bridge = (
      window as unknown as { __mdpTest?: { events: Array<{ type: string; revision: number }> } }
    ).__mdpTest
    return bridge ? bridge.events.some((event) => event.type === 'validated') : false
  })
  expect(inPage, 'paste render terminal event observed').toBe(true)
  expect(probe.outcome, 'paste render outcome').toBe('validated')
  expect(
    editorValue.length,
    'trusted paste must not truncate the editor text',
  ).toBe(CEILING_BYTES)
  const timing = await page.evaluate(() => {
    const w = window as unknown as {
      __mdpProbe: { inputAt: number | null; firstFrameAt: number | null }
      __mdpTest: { events: Array<{ type: string; revision: number; at: number }> }
    }
    return { probe: w.__mdpProbe, events: w.__mdpTest.events }
  })
  void timing

  const firstFrame =
    probe.inputAt !== null && probe.firstFrameAt !== null ? probe.firstFrameAt - probe.inputAt : -1
  const terminal =
    probe.inputAt !== null && probe.terminalAt !== null ? probe.terminalAt - probe.inputAt : -1
  console.log(
    `QA-D-R7-10 measured: display(firstFrame) ${firstFrame.toFixed(1)} ms [budget 100 ms], preview terminal ${terminal.toFixed(1)} ms [budget 500 ms]`,
  )
  expect(terminal, 'FR-03 preview budget for a trusted 256 KiB paste').toBeLessThan(500)
  expect(firstFrame, 'input-to-editor-display budget for a trusted paste').toBeLessThan(100)
})

/** Literal fail-closed timing: the deadline path must surface FR-20 by 2,000 ms
 * (page clock, measured from the input event, 5 samples). */
test.describe('literal fail-closed timing', () => {
  for (let sample = 1; sample <= 5; sample += 1) {
    test(`QA-D-R7-04 sample ${sample}: FR-20 surfaces within 2,000 ms (page clock)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 812 })
      await gotoApp(page)
      await setHookNeverCompletes(page)

      const startedAt = Date.now()
      await page.locator('#editor').fill(`# Never ${sample}`)
      await expect(page.locator('#error-message')).toHaveText(
        'Preview unavailable. Your text is kept.',
        { timeout: 4_000 },
      )
      const wall = Date.now() - startedAt
      const inPage = await page.evaluate(() => {
        const bridge = (
          window as unknown as {
            __mdpTest: { events: Array<{ type: string; revision: number; at: number }> }
          }
        ).__mdpTest
        const input = [...bridge.events].reverse().find((event) => event.type === 'input')
        const failure = [...bridge.events].reverse().find((event) => event.type === 'render-error')
        return input && failure && failure.revision === input.revision
          ? failure.at - input.at
          : -1
      })
      const previewHtml = await page.locator('#preview').evaluate((element) => element.innerHTML)
      const retryHidden = await page
        .locator('#retry')
        .evaluate((element) => (element as HTMLElement).hidden)
      console.log(`QA-D-R7-04 sample ${sample}: wall ${wall} ms, in-page ${inPage} ms, preview HTML "${previewHtml}"`)
      expect(previewHtml, 'FR-20 clears the failing output, not merely hides it').toBe('')
      await expect(page.locator('#editor')).toHaveValue(`# Never ${sample}`)
      // At 375 px the panes alternate (Source/Preview tabs), so Retry lives in
      // the preview pane; FR-20 requires it to be provided and reachable.
      expect(retryHidden, 'FR-20 provides a Retry control').toBe(false)
      await page.locator('#view-preview').click()
      await expect(page.locator('#retry'), 'Retry is reachable at phone width').toBeVisible()
      // Literal FR-20/SEC-06 budget: within 2 seconds.
      expect(inPage, 'FR-20 surfaced within 2,000 ms (page clock)').toBeLessThan(2_000)
    })
  }
})

async function setHookNeverCompletes(page: Page): Promise<void> {
  await page.evaluate(() => {
    const bridge = (
      window as unknown as {
        __mdpTest?: { hooks: Record<string, unknown>; reset(): void }
      }
    ).__mdpTest
    if (bridge === undefined) throw new Error('test bridge absent')
    bridge.reset()
    bridge.hooks.renderNeverCompletes = true
  })
}
