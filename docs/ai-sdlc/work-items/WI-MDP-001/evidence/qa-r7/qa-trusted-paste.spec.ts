// QA-owned: 20 trusted clipboard paste edits at the 256 KiB ceiling (NF-05 paste path).
// Select-all + real Ctrl/Cmd+V, one trusted clipboard write per edit.
import { expect, test, type Page } from '@playwright/test'
import {
  CEILING_BYTES,
  beginInputProbe,
  finishInputProbe,
  gotoApp,
  repeatParagraphs,
} from '../../../../../../tests/e2e/helpers'

async function throttle(page: Page): Promise<void> {
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}

test('QA trusted 20 paste edits at the 256 KiB ceiling: display and preview budgets', async ({
  page,
  context,
}) => {
  test.setTimeout(600_000)
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await throttle(page)

  const fixture = repeatParagraphs(CEILING_BYTES)
  const display: number[] = []
  const preview: number[] = []
  const outcomes: string[] = []
  const lengths: number[] = []

  for (let index = 0; index < 20; index += 1) {
    const text = fixture.slice(0, -1) + String(index % 10)
    await page.evaluate((value) => navigator.clipboard.writeText(value), text)
    await page.locator('#editor').focus()
    await page.keyboard.press('ControlOrMeta+A')
    const revisionBefore = await beginInputProbe(page)
    await page.keyboard.press('ControlOrMeta+V')
    const probe = await finishInputProbe(page, revisionBefore + 1)
    display.push(
      probe.inputAt !== null && probe.firstFrameAt !== null ? probe.firstFrameAt - probe.inputAt : -1,
    )
    preview.push(
      probe.inputAt !== null && probe.terminalAt !== null ? probe.terminalAt - probe.inputAt : -1,
    )
    outcomes.push(probe.outcome ?? 'none')
    lengths.push(await page.locator('#editor').evaluate((element) => (element as HTMLTextAreaElement).value.length))
  }

  console.log(
    `QA trusted paste x20 ceiling: preview median ${median(preview).toFixed(1)} ms max ${Math.max(...preview).toFixed(1)} ms; ` +
      `editor display median ${median(display).toFixed(1)} ms max ${Math.max(...display).toFixed(1)} ms; ` +
      `outcomes ${[...new Set(outcomes)].join(',')}; lengths ${[...new Set(lengths)].join(',')}`,
  )
  expect(outcomes.every((outcome) => outcome === 'validated'), 'every trusted paste validates').toBe(
    true,
  )
  expect(lengths.every((length) => length === CEILING_BYTES), 'no truncation on any paste').toBe(true)
  expect(Math.max(...preview), 'FR-03 preview budget (trusted paste)').toBeLessThan(500)
  expect(Math.max(...display), 'input-to-editor-display budget (trusted paste)').toBeLessThan(100)
})
