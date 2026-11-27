import { test, expect } from '@playwright/test'
import { gotoApp, measureRender, repeatParagraphs } from './helpers'

/**
 * NF-05 performance profile: current Chromium, clean page, 375x812 viewport,
 * 4x CPU throttling, assets already loaded. Twenty edits per fixture size.
 */
async function runEdits(
  page: import('@playwright/test').Page,
  bytes: number,
  edits: number,
): Promise<{ max: number; median: number; outcomes: string[] }> {
  const fixture = repeatParagraphs(bytes)
  const elapsed: number[] = []
  const outcomes: string[] = []

  for (let index = 0; index < edits; index += 1) {
    const measurement = await measureRender(page, `${fixture}${index}`)
    elapsed.push(measurement.elapsed)
    outcomes.push(measurement.outcome)
  }

  const sorted = [...elapsed].sort((a, b) => a - b)
  const median = sorted[Math.floor(sorted.length / 2)]
  const max = sorted[sorted.length - 1]
  console.log(
    `NF-05 ${bytes} bytes, ${edits} edits: median ${median.toFixed(1)} ms, max ${max.toFixed(1)} ms, outcomes ${[...new Set(outcomes)].join(',')}`,
  )
  return { max, median, outcomes }
}

test('NF-05: 20 edits over a 1 KiB document complete within 300 ms', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

  const result = await runEdits(page, 1_024, 20)
  expect(result.outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(result.max).toBeLessThan(300)
})

test('NF-05: 20 edits over a 100 KiB document complete within 300 ms', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

  const result = await runEdits(page, 102_400, 20)
  expect(result.outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(result.max).toBeLessThan(300)
})

test('NF-05: 20 edits over a 1 MiB document complete within 300 ms', async ({ page }) => {
  test.setTimeout(600_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

  const result = await runEdits(page, 1_048_576, 20)
  expect(result.outcomes.every((outcome) => outcome === 'validated')).toBe(true)
  expect(result.max).toBeLessThan(300)
})
