// Independent QA probe — the F-3/F-5 editor-display instrument (r10).
//
// Instruments RECORDED AS INVALID/non-decisional in this environment (not used
// to assert passes):
//   – Element Timing API: `element` is in supportedEntryTypes and observe()
//     succeeds, but zero entries are produced even for a painted marker
//     (paintdiag evidence qa-r10-paintdiag.spec.ts) — unusable here.
//   – first requestAnimationFrame: pre-paint callback timestamp, not paint.
//   – second requestAnimationFrame (frame2): runs one rendering opportunity
//     after the change frame and conflates the application's blocking render
//     with paint; recorded only as a non-decisional reference.
//   – screenshot round-trips: ≈91 ms capture overhead (QA r9 F-x evidence).
//   – the repository's first-frame proxy metric (developer display metric).
//
// Instrument USED: IntersectionObserver (IO) with a display:none→block marker.
// IO notifications run inside "update the rendering" immediately before the
// paint step of the same rendering frame. The marker is inserted hidden
// (zero area, so no intersection) and switched to block in the input-event
// capture listener, so the first intersecting notification provably belongs to
// a rendering frame at/after the change (paintdiag baseline: 0.6–1.6 ms after
// the change). `entry.time` is that frame's timestamp; the editor's new text is
// laid out and painted in that same frame (the change forces the rendering
// pipeline). Reported value: input → first intersecting IO notification.
// This is a render-pipeline frame timestamp, not a screenshot estimate.
import { expect, test, type Page } from '@playwright/test'
import {
  CEILING,
  DISPLAY_BUDGET,
  gotoApp,
  log,
  repeatedFixture,
  stats,
  throttle,
  uniqueFixture,
} from './qa-lib'

interface PaintResult {
  inputToPaint: number
  inputToFrame2: number
  valid: boolean
}

interface Active {
  markerId: string
  marker: Element
  editor: HTMLTextAreaElement
  captureListener: (event: Event) => void
  inputAt: () => number | null
  ioTime: () => number | null
  frame2: () => number | null
}

async function install(page: Page): Promise<void> {
  await page.evaluate(() => {
    const host = window as unknown as { __qaPaint?: unknown }
    if (host.__qaPaint) return
    const api = {
      seq: 0,
      arm(): void {
        api.seq += 1
        const editor = document.getElementById('editor') as HTMLTextAreaElement
        const panel = editor.closest('.panel') as HTMLElement
        const marker = document.createElement('p')
        marker.id = `qa-io-marker-${api.seq}`
        marker.textContent = 'Z'.repeat(24)
        marker.style.cssText = 'display:none;height:2px;color:transparent;margin:0;'
        panel.appendChild(marker)
        const state = { inputAt: null as number | null, ioTime: null as number | null, frame2: null as number | null }
        let armed = true
        new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && state.ioTime === null) {
              state.ioTime = entry.time
              requestAnimationFrame(() => {
                state.frame2 = performance.now()
              })
            }
          }
        }).observe(marker)
        const captureListener = (event: Event): void => {
          if (!armed) return
          armed = false
          state.inputAt = performance.now()
          marker.style.display = 'block'
          // No stopPropagation: the application's own input handler must also run
          // in this task so the instrument observes the real application frame.
        }
        editor.addEventListener('input', captureListener, true)
        ;(window as unknown as { __qaPaintActive?: unknown }).__qaPaintActive = {
          markerId: marker.id,
          marker,
          editor,
          captureListener,
          inputAt: () => state.inputAt,
          ioTime: () => state.ioTime,
          frame2: () => state.frame2,
        }
      },
      async collect(): Promise<PaintResult> {
        const active = (window as unknown as { __qaPaintActive?: Active | undefined }).__qaPaintActive
        if (!active) return { inputToPaint: -1, inputToFrame2: -1, valid: false }
        const startedAt = performance.now()
        while (active.ioTime() === null && performance.now() - startedAt < 60_000) {
          await new Promise((resolve) => setTimeout(resolve, 4))
        }
        while (active.frame2() === null && performance.now() - startedAt < 60_000) {
          await new Promise((resolve) => setTimeout(resolve, 4))
        }
        const inputAt = active.inputAt()
        const ioTime = active.ioTime()
        const frame2 = active.frame2()
        const result: PaintResult = {
          inputToPaint: ioTime !== null && inputAt !== null ? ioTime - inputAt : -1,
          inputToFrame2: frame2 !== null && inputAt !== null ? frame2 - inputAt : -1,
          valid: ioTime !== null && inputAt !== null,
        }
        active.marker.remove()
        delete (window as unknown as { __qaPaintActive?: unknown }).__qaPaintActive
        return result
      },
    }
    ;(window as unknown as { __qaPaint: unknown }).__qaPaint = api
  })
}

async function measure(page: Page): Promise<PaintResult> {
  return page.evaluate(() =>
    (window as unknown as { __qaPaint: { collect(): Promise<PaintResult> } }).__qaPaint.collect(),
  )
}

async function arm(page: Page): Promise<void> {
  await page.evaluate(() =>
    (window as unknown as { __qaPaint: { arm(): void } }).__qaPaint.arm(),
  )
}

async function pasteValue(page: Page, text: string): Promise<void> {
  await page.evaluate((value) => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, text)
}

test('instrument validation: IO notification lands inside the first rendering frame after a small paste', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await gotoApp(page)
  await install(page)
  const samples: number[] = []
  for (let round = 0; round < 3; round += 1) {
    await arm(page)
    await pasteValue(page, `# Marker validation ${round}`)
    const result = await measure(page)
    log(
      `validation ${round}: inputToPaint=${result.inputToPaint.toFixed(1)} ms inputToFrame2=${result.inputToFrame2.toFixed(1)} ms valid=${result.valid}`,
    )
    expect(result.valid).toBe(true)
    expect(result.inputToPaint).toBeGreaterThanOrEqual(0)
    expect(result.inputToPaint).toBeLessThan(500)
    samples.push(result.inputToPaint)
  }
  const s = stats(samples)
  log(`validation summary: min/med/max ${s.min.toFixed(1)}/${s.median.toFixed(1)}/${s.max.toFixed(1)} ms`)
})

test('instrument corroboration: the app-driven pending indicator lands in the same rendering window', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await gotoApp(page)
  await install(page)
  const probe = await page.evaluate(
    () =>
      new Promise<{ pendingDelta: number | null; valid: boolean }>((resolve) => {
        const pending = document.getElementById('pending') as HTMLElement
        // The pending indicator is hidden at baseline and shown by the app in the
        // same input task: its IO notification comes from the same rendering frame.
        let pendingAt: number | null = null
        new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && pendingAt === null) pendingAt = entry.time
          }
        }).observe(pending)
        const editor = document.getElementById('editor') as HTMLTextAreaElement
        let inputAt: number | null = null
        const capture = (event: Event): void => {
          inputAt = performance.now()
          // No stopPropagation: the app's own handler must run in this task.
        }
        editor.addEventListener('input', capture, true)
        editor.value = '# Corroboration probe'
        editor.dispatchEvent(new Event('input', { bubbles: true }))
        editor.removeEventListener('input', capture, true)
        const startedAt = performance.now()
        const poll = (): void => {
          if (pendingAt !== null && inputAt !== null) {
            resolve({ pendingDelta: pendingAt - inputAt, valid: true })
            return
          }
          if (performance.now() - startedAt > 15_000) {
            resolve({ pendingDelta: null, valid: false })
            return
          }
          setTimeout(poll, 8)
        }
        poll()
      }),
  )
  log(
    `pending corroboration: pendingDelta=${probe.pendingDelta?.toFixed(1)} ms valid=${probe.valid}`,
  )
  expect(probe.valid).toBe(true)
  expect(probe.pendingDelta).not.toBeNull()
  expect(probe.pendingDelta as number).toBeGreaterThanOrEqual(0)
  // The pending indicator becomes visible in the app's input task and paints in
  // the first rendering opportunity: the same window the instrument measures.
  expect(probe.pendingDelta as number).toBeLessThan(500)
})

test('NF-05 display (paste): repeated and mostly-unique 256 KiB x5 painted/edit-displayed within 500 ms', async ({
  page,
}) => {
  test.setTimeout(1_200_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await install(page)
  await throttle(page)

  const repeated: number[] = []
  const base = repeatedFixture(CEILING)
  for (let index = 0; index < 5; index += 1) {
    const text = base.slice(0, -2) + String(index) + base.slice(-1)
    await arm(page)
    await pasteValue(page, text)
    const result = await measure(page)
    log(
      `paint repeated ${index}: inputToPaint=${result.inputToPaint.toFixed(1)} ms frame2Ref=${result.inputToFrame2.toFixed(1)} ms`,
    )
    expect(result.valid).toBe(true)
    expect(result.inputToPaint).toBeGreaterThanOrEqual(0)
    repeated.push(result.inputToPaint)
  }

  const unique: number[] = []
  for (let index = 0; index < 5; index += 1) {
    await arm(page)
    await pasteValue(page, uniqueFixture(CEILING))
    const result = await measure(page)
    log(
      `paint mostly-unique ${index}: inputToPaint=${result.inputToPaint.toFixed(1)} ms frame2Ref=${result.inputToFrame2.toFixed(1)} ms`,
    )
    expect(result.valid).toBe(true)
    expect(result.inputToPaint).toBeGreaterThanOrEqual(0)
    unique.push(result.inputToPaint)
  }
  const r = stats(repeated)
  const u = stats(unique)
  log(
    `paint summary: repeated min/med/max ${r.min.toFixed(1)}/${r.median.toFixed(1)}/${r.max.toFixed(1)} ms; mostly-unique ${u.min.toFixed(1)}/${u.median.toFixed(1)}/${u.max.toFixed(1)} ms; budget ${DISPLAY_BUDGET} ms`,
  )
  expect(r.max).toBeLessThan(DISPLAY_BUDGET)
  expect(u.max).toBeLessThan(DISPLAY_BUDGET)
})

test('NF-05 display (typing): a real keystroke at 256 KiB is displayed within 500 ms (5 samples)', async ({
  page,
}) => {
  test.setTimeout(900_000)
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await install(page)
  await throttle(page)
  await pasteValue(page, repeatedFixture(CEILING))
  await page.waitForFunction(() =>
    window.__mdpTest.events.some((event) => event.type === 'validated'),
  )
  await page.locator('#editor').focus()
  const samples: number[] = []
  for (let index = 0; index < 5; index += 1) {
    await page.evaluate(() => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      editor.setSelectionRange(editor.value.length, editor.value.length)
    })
    await arm(page)
    await page.keyboard.type('x')
    const result = await measure(page)
    log(`typing paint ${index}: inputToPaint=${result.inputToPaint.toFixed(1)} ms`)
    expect(result.valid).toBe(true)
    expect(result.inputToPaint).toBeGreaterThanOrEqual(0)
    expect(result.inputToPaint).toBeLessThan(DISPLAY_BUDGET)
    samples.push(result.inputToPaint)
  }
  const s = stats(samples)
  log(`typing paint summary: min/med/max ${s.min.toFixed(1)}/${s.median.toFixed(1)}/${s.max.toFixed(1)} ms`)
})

// Trusted-paste display is recorded with the controlled-dispatch path only: the
// real Ctrl+V measurement depends on the same Playwright change-input delivery
// documented in the file spec; the real keyboard path is validated by the
// trusted-paste PREVIEW test (perf spec) and the typing display test above.
test.skip('NF-05 display (trusted Ctrl+V) — skipped: guarded by perf-spec trusted-paste probe and IO instrument limits', async () => {})
