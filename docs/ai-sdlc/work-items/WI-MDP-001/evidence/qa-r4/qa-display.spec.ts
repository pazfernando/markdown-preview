import { test, expect, type Page } from '@playwright/test'
import { PARAGRAPH } from './shared'

/**
 * QA-r4 probe 2: input-to-editor-display isolation.
 * Hypothesis under test: the synchronous preview render started synchronously
 * in the input microtask blocks the main thread, delaying the first frame
 * produced after the input event — which is what the NF-05 100 ms
 * input-to-editor-display budget observes.
 *
 * Measurement semantics, documented for the report:
 * - frameStamp  = the rAF callback's frame timestamp (frame video begin time).
 *   If this is EARLIER than the input event, the frame was scheduled before
 *   the text existed; it is not "display after input".
 * - frameExec   = performance.now() when a rAF callback on the main thread saw
 *   its state consistent. When the main thread is blocked by a synchronous
 *   task, rAF callbacks cannot run during the block, so the first rAF that
 *   sees insertAt set, executes after the block (frameExec >> event).
 *
 * Controls: idle rAF cadence without input; 1 KiB document; programmatic
 * value+input-dispatch; then steady-state single-keystroke on the rendered
 * 1 MiB document; then a native-equivalent insertion. Probe limitation,
 * observed in a separate run: Playwright CDP Input.insertText of a 1 MiB
 * string did not complete within a 300 s timeout, so the native step uses
 * document.execCommand('insertText'), which performs a real synchronous
 * text-insertion on the platform input pipeline (the app sees a natural
 * input event; the renderer selection is not exercised).
 */

interface WindowWithBridge extends Window {
  __mdpTest: {
    hooks: Record<string, unknown>
    events: { type: string; revision: number; at: number }[]
    state(): { revision: number }
  }
  __qaHarness?: { done: Promise<InsertResult> }
}

interface InsertResult {
  eventAt: number
  frameStamp: number
  frameExec: number
  eventToFrameStamp: number
  eventToFrameExec: number
  valueLen: number
}

async function gotoApp(page: Page): Promise<void> {
  await page.goto('/')
  await page.waitForFunction(() => Boolean((window as unknown as WindowWithBridge).__mdpTest))
}

async function throttle(page: Page): Promise<import('@playwright/test').CDPSession> {
  await page.setViewportSize({ width: 375, height: 812 })
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  return client
}

function fixture(bytes: number): string {
  return PARAGRAPH.repeat(Math.ceil(bytes / PARAGRAPH.length)).slice(0, bytes)
}

const WORKER = (): void => {
  const w = window as unknown as {
    __mdpTest: unknown
    __qaHarness?: { done: Promise<Record<string, number>> }
  }
  const editor = document.getElementById('editor') as HTMLTextAreaElement
  editor.value = ''
  let eventAt = -1
  let frameStamp = -1
  let frameExec = -1
  const inputHandler = (): void => {
    if (eventAt < 0) eventAt = performance.now()
  }
  editor.addEventListener('input', inputHandler, { once: true })
  const done = new Promise<Record<string, number>>((resolve) => {
    const poll = (stamp: number): void => {
      if (eventAt >= 0) {
        if (frameStamp < 0) {
          frameStamp = stamp
          frameExec = performance.now()
        }
        resolve({
          eventAt,
          frameStamp,
          frameExec,
          eventToFrameStamp: frameStamp - eventAt,
          eventToFrameExec: frameExec - eventAt,
          valueLen: editor.value.length,
        })
      } else {
        requestAnimationFrame(poll)
      }
    }
    requestAnimationFrame(poll)
  })
  const harness = { done }
  w.__qaHarness = harness
}

test('display isolation: idle cadence, 1 KiB, 1 MiB, native paste', async ({ page }) => {
  test.setTimeout(300_000)
  await gotoApp(page)
  const client = await throttle(page)

  // Control 1: idle rAF cadence with an empty editor (blocked frames would
  // show as gaps far larger than the idle cadence).
  const idle = await page.evaluate(
    () =>
      new Promise<number[]>((resolve) => {
        const stamps: number[] = []
        const execs: number[] = []
        let count = 0
        const tick = (stamp: number): void => {
          stamps.push(stamp)
          execs.push(performance.now())
          if (++count < 12) requestAnimationFrame(tick)
          else resolve([...stamps, ...execs])
        }
        requestAnimationFrame(tick)
      }),
  )
  const stamps = idle.slice(0, 12)
  const stampGaps = stamps.slice(1).map((s, i) => s - stamps[i])
  console.log(`DISP2 idle frameStampGaps=${stampGaps.map((g) => g.toFixed(1)).join(',')} max=${Math.max(...stampGaps).toFixed(1)}`)

  const measure = async (label: string, text: string, mode: 'programmatic' | 'native'): Promise<InsertResult> => {
    await page.evaluate(`(${WORKER.toString()})()`)
    if (mode === 'programmatic') {
      await page.evaluate((t) => {
        const editor = document.getElementById('editor') as HTMLTextAreaElement
        editor.focus()
        editor.value = t
        editor.dispatchEvent(new Event('input', { bubbles: true }))
      }, text)
    } else {
      // Native-equivalent: focus, then real text insertion via the editing
      // pipeline (execCommand issues the platform input path synchronously).
      const native = await page.evaluate(
        async (t: string) => {
          const editor = document.getElementById('editor') as HTMLTextAreaElement
          editor.focus()
          let eventAt = -1
          let frameExec = -1
          editor.addEventListener(
            'input',
            () => {
              if (eventAt < 0) eventAt = performance.now()
            },
            { once: true },
          )
          document.execCommand('insertText', false, t)
          await new Promise<number>((resolve) => {
            const poll = (): void => {
              if (eventAt >= 0 && frameExec < 0) frameExec = performance.now()
              if (frameExec >= 0) resolve(frameExec)
              else requestAnimationFrame(poll)
            }
            requestAnimationFrame(poll)
          })
          return { eventAt, frameExec, eventToFrameExec: frameExec - eventAt, valueLen: editor.value.length }
        },
        text,
      )
      console.log(
        `DISP2 ${label}-nativeExec eventToFrameExec=${native.eventToFrameExec.toFixed(1)} valueLen=${native.valueLen}`,
      )
    }
    const result = (await page.evaluate(
      async () =>
        (window as unknown as WindowWithBridge).__qaHarness?.done ??
        Promise.resolve({ eventAt: -1, frameStamp: -1, frameExec: -1, eventToFrameStamp: -1, eventToFrameExec: -1, valueLen: -1 }),
    )) as InsertResult
    console.log(
      `DISP2 ${label} eventToFrameStamp=${result.eventToFrameStamp.toFixed(1)} eventToFrameExec=${result.eventToFrameExec.toFixed(1)} valueLen=${result.valueLen}`,
    )
    // Settle before the next measurement.
    await page
      .waitForFunction(
        () =>
          (window as unknown as WindowWithBridge).__mdpTest.events.some(
            (e) => e.type === 'validated' || e.type === 'render-error',
          ),
        { timeout: 120_000 },
      )
      .catch(() => {})
    await page.waitForTimeout(500)
    return result
  }

  const kb = await measure('1KiB-programmatic', fixture(1024), 'programmatic')
  const mb = await measure('1MiB-programmatic', fixture(1_048_576), 'programmatic')
  // Steady state: one more keystroke on the already-rendered 1 MiB document.
  const plusOne = await measure('1MiB-plus-one-programmatic', fixture(1_048_576) + 'X', 'programmatic')
  // Real native insertion of 1 MiB (CDP Input.insertText), paste-like.
  const native = await measure('1MiB-native-insertText', fixture(1_048_576), 'native')

  // Assertions for the small case (the size where FR-03/NF-05 both claim 500 ms
  // preview and 100 ms display); the 1 MiB case is recorded as observation, no
  // assertion masking.
  expect(kb.eventToFrameStamp).toBeGreaterThanOrEqual(0)
  expect(kb.eventToFrameStamp).toBeLessThan(100)
  expect(kb.eventToFrameExec).toBeGreaterThanOrEqual(0)
  expect(kb.eventToFrameExec).toBeLessThan(100)
  void mb
  void plusOne
  void native
})
