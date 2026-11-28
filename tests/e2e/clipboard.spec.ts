import { expect, test } from '@playwright/test'
import { CEILING_BYTES, gotoApp, measureTrustedPaste, repeatParagraphs } from './helpers'

/**
 * NF-05 / MDP-02 require paste coverage at the supported ceiling. The other
 * performance tests place the fixture by assigning editor.value and dispatching
 * one synthetic input event, which is valid for measuring the application
 * render path but is not a real paste. This test uses the browser clipboard and
 * Ctrl+V so the insertion itself is trusted; it is reported separately from the
 * synthetic-shape timings.
 */
test('NF-05: a real trusted 256 KiB clipboard paste displays within 500 ms and previews within 2,000 ms', async ({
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

  console.log(
    `NF-05 trusted paste 256 KiB: ${measurement.inputEvents} input event(s), editor display ${measurement.inputToFirstFrame.toFixed(1)} ms, preview ${measurement.inputToTerminal.toFixed(1)} ms (${measurement.outcome})`,
  )

  expect(measurement.inputEvents).toBeGreaterThan(0)
  expect(measurement.outcome).toBe('validated')
  expect(measurement.editorLength).toBe(CEILING_BYTES)
  expect(measurement.inputToFirstFrame).toBeLessThan(500)
  expect(measurement.inputToTerminal).toBeLessThan(2_000)

  const expectedParagraphs = fixture.split('\n\n').filter(Boolean).length
  const renderedParagraphs = await page
    .locator('#preview')
    .evaluate((element) => element.querySelectorAll('p').length)
  expect(renderedParagraphs).toBe(expectedParagraphs)
})
