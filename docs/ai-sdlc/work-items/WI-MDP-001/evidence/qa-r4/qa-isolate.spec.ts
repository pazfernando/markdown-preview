import { test, expect, type Page } from '@playwright/test'

interface Result { eventAt: number; frameExec: number; eventToFrameExec: number; valueLen: number }

const WORKER = (): void => {
  const editor = document.getElementById('editor') as HTMLTextAreaElement
  let eventAt = -1
  let frameExec = -1
  editor.addEventListener('input', () => { if (eventAt < 0) eventAt = performance.now() }, { once: true })
  const done = new Promise<Record<string, number>>((resolve) => {
    const poll = (): void => {
      if (eventAt >= 0 && frameExec < 0) frameExec = performance.now()
      if (frameExec >= 0) resolve({ eventAt, frameExec, eventToFrameExec: frameExec - eventAt, valueLen: editor.value.length })
      else requestAnimationFrame(poll)
    }
    requestAnimationFrame(poll)
  })
  ;(window as unknown as { __qaDone?: Promise<Record<string, number>> }).__qaDone = done
}

async function boot(page: Page): Promise<void> {
  await page.setViewportSize({ width: 375, height: 812 })
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await page.goto('/')
  await page.waitForFunction(() => Boolean((window as unknown as { __mdpTest?: unknown }).__mdpTest))
}

async function run(page: Page, label: string, held: boolean): Promise<void> {
  if (held) {
    await page.evaluate(() => {
      const w = window as unknown as { __mdpTest: { hooks: { holdRenderAtRevision: number | null }; state(): { revision: number } } }
      w.__mdpTest.hooks.holdRenderAtRevision = w.__mdpTest.state().revision + 1
    })
  }
  await page.evaluate(`(${WORKER.toString()})()`)
  await page.evaluate(() => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.focus()
    document.execCommand('insertText', false, 'X')
  })
  const r = (await page.evaluate(() => (window as unknown as { __qaDone?: Promise<Result> }).__qaDone)) as Result
  console.log(`ISOL ${label} eventToFrameExec=${r.eventToFrameExec?.toFixed(1)} valueLen=${r.valueLen}`)
  if (held) {
    // Release and observe whether the pending render completes (there may be
    // none if onInput's busy gate skipped it, which is itself an observation).
    const events = await page.evaluate(() => {
      const w = window as unknown as { __mdpTest: { hooks: { holdRenderAtRevision: number | null }; events: { type: string; revision: number }[]; releaseRender(): void } }
      w.__mdpTest.hooks.holdRenderAtRevision = null
      w.__mdpTest.releaseRender()
      return w.__mdpTest.events.slice(-6).map((e) => `${e.type}@${e.revision}`).join(',')
    })
    console.log(`ISOL ${label} afterReleaseEvents=${events}`)
  }
  await page.waitForTimeout(800)
}

test('isolate blocking source on 1 MiB plus-one keystroke', async ({ page }) => {
  test.setTimeout(300_000)
  await boot(page)
  const base = 'A paragraph with **strong** and *emphasis* and a [link](https://example.org).\n\n'
  const fixture = base.repeat(Math.ceil(1048576 / base.length)).slice(0, 1048576)
  // Seed the 1 MiB document via a direct set (allowed once; the probe is the
  // subsequent steady-state keystroke on the rendered document).
  await page.evaluate((t) => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = t
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, fixture)
  await page.waitForFunction(() => {
    const w = window as unknown as { __mdpTest: { events: { type: string }[] } }
    return w.__mdpTest.events.some((e) => e.type === 'validated' || e.type === 'render-error')
  }, undefined, { timeout: 120_000 })
  // Warm cache fully with one more keystroke.
  await run(page, 'warmup-unheld', false)
  await run(page, 'plusone-unheld', false)
  await run(page, 'plusone-HELD', true)
  expect(true).toBe(true)
})
