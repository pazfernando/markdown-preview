// QA-owned independent probe library for WI-MDP-001 r9.
// It uses public UI + the documented acceptance seam only. Every measurement is
// expressed from the requirement's own clock (input event, picker change event,
// render-start event); no implementation assertion is imported here.
import { expect, type Page } from '@playwright/test'

export const CEILING = 262_144
export const CANARY = 'QA9-CANARY-6d2f81'
export const RENDER_BUDGET = 2_000
export const DISPLAY_BUDGET = 500
export const FILE_BUDGET = 1_000

export interface BridgeEvent {
  type: string
  revision: number
  at: number
  detail?: string
}

export interface BridgeState {
  revision: number
  busy: boolean
  pending: boolean
  error: string | null
  empty: boolean
}

interface Bridge {
  hooks: Record<string, unknown>
  events: BridgeEvent[]
  releaseRead(): void
  releaseRender(): void
  reset(): void
  state(): BridgeState
}

declare global {
  interface Window {
    __mdpTest: Bridge
    __mdpSentinel?: number
    __qaInputAt?: number | null
  }
}

export async function gotoApp(page: Page): Promise<void> {
  await page.goto('/')
  await page.waitForFunction(() => Boolean((window as unknown as { __mdpTest?: unknown }).__mdpTest))
  await expect(page.locator('#editor')).toBeVisible()
  await expect(page.locator('#open-file')).toBeVisible()
}

export async function throttle(page: Page): Promise<void> {
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
}

export async function events(page: Page): Promise<BridgeEvent[]> {
  return page.evaluate(() => window.__mdpTest.events)
}

export async function bridgeState(page: Page): Promise<BridgeState> {
  return page.evaluate(() => window.__mdpTest.state())
}

export async function setHooks(page: Page, patch: Record<string, unknown>): Promise<void> {
  await page.evaluate((value) => Object.assign(window.__mdpTest.hooks, value), patch)
}

export async function resetHooks(page: Page): Promise<void> {
  await page.evaluate(() => window.__mdpTest.reset())
}

export async function releaseRender(page: Page): Promise<void> {
  await page.evaluate(() => window.__mdpTest.releaseRender())
}

export async function releaseRead(page: Page): Promise<void> {
  await page.evaluate(() => window.__mdpTest.releaseRead())
}

export async function previewHtml(page: Page): Promise<string> {
  return page.locator('#preview').evaluate((element) => element.innerHTML)
}

export async function sentinel(page: Page): Promise<number> {
  return page.evaluate(() => window.__mdpSentinel ?? 0)
}

/** Repeated-paragraph fixture (QA-owned spelling, ASCII so bytes == chars). */
export function repeatedFixture(bytes: number): string {
  const paragraph = 'Alpha paragraph with **strong** and *emphasis* and [a link](https://example.org).\n\n'
  return paragraph.repeat(Math.ceil(bytes / paragraph.length)).slice(0, bytes)
}

/** Mostly-unique paragraph fixture with a distinct token in every block. */
export function uniqueFixture(bytes: number): string {
  const parts: string[] = []
  let total = 0
  for (let index = 0; total < bytes; index += 1) {
    const token = `qa9-${index.toString().padStart(6, '0')}-${(index * 2246822519) % 1000003}`
    const paragraph = `Paragraph ${token} with **strong ${index}** and *emphasis ${index}* and [link ${index}](https://example.org/${index}).\n\n`
    const take = Math.min(paragraph.length, bytes - total)
    parts.push(take === paragraph.length ? paragraph : paragraph.slice(0, take))
    total += take
  }
  return parts.join('')
}

export function expectedParagraphs(fixture: string): number {
  return fixture.split('\n\n').filter(Boolean).length
}

export function lastToken(fixture: string): string {
  const last = fixture.split('\n\n').filter(Boolean).at(-1) ?? ''
  return last.replace(/\*+/g, '').slice(0, 28)
}

export interface PasteMeasurement {
  inputToFrame1: number
  inputToFrame2: number
  inputToTerminal: number
  outcome: string | null
  editorLength: number
  paragraphs: number
  containsLast: boolean
  revision: number
}

/**
 * Assigns editor text and dispatches one input event.
 * - inputToFrame1: input event -> first animation frame callback (before paint).
 * - inputToFrame2: input event -> second frame callback, i.e. after the first
 *   frame that can paint the new content. This is an upper bound of first paint.
 * - inputToTerminal: input event -> validated / render-error for that revision.
 */
export async function pasteAndMeasure(
  page: Page,
  text: string,
  checkToken?: string,
): Promise<PasteMeasurement> {
  return page.evaluate(
    async ({ value, token }) => {
      const bridge = window.__mdpTest
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      bridge.events.length = 0
      let inputAt: number | null = null
      let frame1: number | null = null
      let frame2: number | null = null
      const listener = (): void => {
        if (inputAt !== null) return
        inputAt = performance.now()
        requestAnimationFrame(() => {
          frame1 = performance.now()
          requestAnimationFrame(() => {
            frame2 = performance.now()
          })
        })
      }
      editor.addEventListener('input', listener, true)
      const revision = bridge.state().revision + 1
      editor.value = value
      editor.dispatchEvent(new Event('input', { bubbles: true }))
      editor.removeEventListener('input', listener, true)

      const startedAt = performance.now()
      const terminalFor = (): BridgeEvent | undefined =>
        bridge.events.find(
          (event) =>
            event.revision === revision &&
            (event.type === 'validated' || event.type === 'render-error'),
        )
      let terminal = terminalFor()
      while (terminal === undefined && performance.now() - startedAt < 60_000) {
        await new Promise((resolve) => setTimeout(resolve, 5))
        terminal = terminalFor()
      }
      while (frame2 === null && performance.now() - startedAt < 10_000) {
        await new Promise((resolve) => setTimeout(resolve, 5))
      }
      const preview = document.getElementById('preview') as HTMLElement
      return {
        inputToFrame1: inputAt !== null && frame1 !== null ? frame1 - inputAt : -1,
        inputToFrame2: inputAt !== null && frame2 !== null ? frame2 - inputAt : -1,
        inputToTerminal: inputAt !== null && terminal !== undefined ? terminal.at - inputAt : -1,
        outcome: terminal?.type ?? null,
        editorLength: editor.value.length,
        paragraphs: preview.querySelectorAll('p').length,
        containsLast: token === undefined ? true : (preview.textContent ?? '').includes(token),
        revision,
      }
    },
    { value: text, token: checkToken },
  )
}

export interface TypingMeasurement {
  inputToFrame1: number
  inputToFrame2: number
  inputToTerminal: number
  outcome: string | null
}

/** Types one real keyboard character at the end of the editor. */
export async function typeOneChar(page: Page): Promise<TypingMeasurement> {
  await page.locator('#editor').focus()
  await page.evaluate(() => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.setSelectionRange(editor.value.length, editor.value.length)
  })
  const revision = await page.evaluate(() => {
    const bridge = window.__mdpTest
    bridge.events.length = 0
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    let inputAt: number | null = null
    let frame1: number | null = null
    let frame2: number | null = null
    const listener = (): void => {
      if (inputAt !== null) return
      inputAt = performance.now()
      requestAnimationFrame(() => {
        frame1 = performance.now()
        requestAnimationFrame(() => {
          frame2 = performance.now()
        })
      })
    }
    editor.addEventListener('input', listener, true)
    ;(window as unknown as { __qaProbe: unknown }).__qaProbe = {
      listener,
      get: () => ({ inputAt, frame1, frame2 }),
      clear: () => editor.removeEventListener('input', listener, true),
    }
    return bridge.state().revision + 1
  })

  await page.keyboard.type('x')
  return page.evaluate(async (expected) => {
    const bridge = window.__mdpTest
    const probe = (window as unknown as {
      __qaProbe: {
        get(): { inputAt: number | null; frame1: number | null; frame2: number | null }
        clear(): void
      }
    }).__qaProbe
    probe.clear()
    const startedAt = performance.now()
    const terminalFor = (): BridgeEvent | undefined =>
      bridge.events.find(
        (event) =>
          event.revision === expected &&
          (event.type === 'validated' || event.type === 'render-error'),
      )
    let terminal = terminalFor()
    while (terminal === undefined && performance.now() - startedAt < 60_000) {
      await new Promise((resolve) => setTimeout(resolve, 5))
      terminal = terminalFor()
    }
    while (probe.get().frame2 === null && performance.now() - startedAt < 10_000) {
      await new Promise((resolve) => setTimeout(resolve, 5))
    }
    const probeValue = probe.get()
    return {
      inputToFrame1:
        probeValue.inputAt !== null && probeValue.frame1 !== null
          ? probeValue.frame1 - probeValue.inputAt
          : -1,
      inputToFrame2:
        probeValue.inputAt !== null && probeValue.frame2 !== null
          ? probeValue.frame2 - probeValue.inputAt
          : -1,
      inputToTerminal:
        probeValue.inputAt !== null && terminal !== undefined
          ? terminal.at - probeValue.inputAt
          : -1,
      outcome: terminal?.type ?? null,
    }
  }, revision)
}

/** Places the fixture without the native insertText path, then waits for a settled preview. */
export async function placeFixture(page: Page, text: string): Promise<void> {
  await page.evaluate((value) => {
    const bridge = window.__mdpTest
    bridge.events.length = 0
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, text)
  await page.waitForFunction(
    (length) => {
      const bridge = window.__mdpTest
      return (
        (document.getElementById('editor') as HTMLTextAreaElement).value.length === length &&
        bridge.events.some((event) => event.type === 'validated' || event.type === 'render-error')
      )
    },
    text.length,
    { timeout: 60_000 },
  )
}

export interface TrustedPasteMeasurement {
  inputToFrame1: number
  inputToFrame2: number
  inputToTerminal: number
  outcome: string | null
  editorLength: number
  inputEvents: number
}

/** Real trusted clipboard paste via Ctrl+V (browser insertion, not value assignment). */
export async function trustedPaste(page: Page, text: string): Promise<TrustedPasteMeasurement> {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.evaluate(async (value) => navigator.clipboard.writeText(value), text)
  await page.locator('#editor').focus()
  await page.evaluate(() => {
    const bridge = window.__mdpTest
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.setSelectionRange(editor.value.length, editor.value.length)
    bridge.events.length = 0
    let inputAt: number | null = null
    let frame1: number | null = null
    let frame2: number | null = null
    const listener = (): void => {
      if (inputAt !== null) return
      inputAt = performance.now()
      requestAnimationFrame(() => {
        frame1 = performance.now()
        requestAnimationFrame(() => {
          frame2 = performance.now()
        })
      })
      editor.removeEventListener('input', listener, true)
    }
    editor.addEventListener('input', listener, true)
    ;(window as unknown as { __qaPaste: unknown }).__qaPaste = {
      get: () => ({ inputAt, frame1, frame2 }),
    }
  })
  await page.keyboard.press('Control+V')
  await page.waitForFunction(
    (length) => (document.getElementById('editor') as HTMLTextAreaElement).value.length === length,
    text.length,
    { timeout: 180_000 },
  )
  return page.evaluate(async () => {
    const bridge = window.__mdpTest
    const probe = (window as unknown as {
      __qaPaste: { get(): { inputAt: number | null; frame1: number | null; frame2: number | null } }
    }).__qaPaste
    const startedAt = performance.now()
    let terminal = [...bridge.events]
      .reverse()
      .find((event) => event.type === 'validated' || event.type === 'render-error')
    while (terminal === undefined && performance.now() - startedAt < 60_000) {
      await new Promise((resolve) => setTimeout(resolve, 5))
      terminal = [...bridge.events]
        .reverse()
        .find((event) => event.type === 'validated' || event.type === 'render-error')
    }
    while (probe.get().frame2 === null && performance.now() - startedAt < 10_000) {
      await new Promise((resolve) => setTimeout(resolve, 5))
    }
    const value = probe.get()
    return {
      inputToFrame1:
        value.inputAt !== null && value.frame1 !== null ? value.frame1 - value.inputAt : -1,
      inputToFrame2:
        value.inputAt !== null && value.frame2 !== null ? value.frame2 - value.inputAt : -1,
      inputToTerminal:
        value.inputAt !== null && terminal !== undefined ? terminal.at - value.inputAt : -1,
      outcome: terminal?.type ?? null,
      editorLength: (document.getElementById('editor') as HTMLTextAreaElement).value.length,
      inputEvents: bridge.events.filter((event) => event.type === 'input').length,
    }
  })
}

export interface FailClock {
  inputAt: number | null
  renderStartAt: number | null
  renderErrorAt: number | null
  validatedAt: number | null
  renderStartToFailure: number
  inputToFailure: number
}

export async function failClock(page: Page): Promise<FailClock> {
  return page.evaluate(() => {
    const list = window.__mdpTest.events
    const input = [...list].reverse().find((event) => event.type === 'input')
    const start = [...list].reverse().find((event) => event.type === 'render-start')
    const failure = [...list].reverse().find((event) => event.type === 'render-error')
    const validated = [...list].reverse().find((event) => event.type === 'validated')
    return {
      inputAt: input?.at ?? null,
      renderStartAt: start?.at ?? null,
      renderErrorAt: failure?.at ?? null,
      validatedAt: validated?.at ?? null,
      renderStartToFailure:
        start !== undefined && failure !== undefined && start.revision === failure.revision
          ? failure.at - start.at
          : -1,
      inputToFailure:
        input !== undefined && failure !== undefined && input.revision === failure.revision
          ? failure.at - input.at
          : -1,
    }
  })
}

export interface FileClock {
  changeToLoaded: number
  readStartToLoaded: number
  editorLength: number
  error: string | null
}

/**
 * Loads a file and measures from the picker's `change` event (picker return in
 * automation) to the completed replacement, plus the application read clock.
 */
export async function loadFileAndMeasure(
  page: Page,
  name: string,
  buffer: Buffer,
): Promise<FileClock> {
  await page.evaluate(() => {
    const input = document.getElementById('file-input') as HTMLInputElement
    const bridge = window.__mdpTest
    bridge.events.length = 0
    ;(window as unknown as { __qaChangeAt: number | null }).__qaChangeAt = null
    if (!(input as unknown as { __qaBound?: boolean }).__qaBound) {
      ;(input as unknown as { __qaBound?: boolean }).__qaBound = true
      input.addEventListener(
        'change',
        () => {
          ;(window as unknown as { __qaChangeAt: number | null }).__qaChangeAt =
            performance.now()
        },
        true,
      )
    }
  })

  await page.locator('#file-input').setInputFiles({ name, mimeType: 'text/markdown', buffer })
  await page.waitForFunction(
    () => {
      const bridge = window.__mdpTest
      return bridge.events.some(
        (event) => event.type === 'file-loaded' || event.type === 'file-error',
      )
    },
    undefined,
    { timeout: 60_000 },
  )
  return page.evaluate(() => {
    const bridge = window.__mdpTest
    const changeAt = (window as unknown as { __qaChangeAt: number | null }).__qaChangeAt
    const readStart = [...bridge.events].reverse().find((event) => event.type === 'read-start')
    const loaded = [...bridge.events].reverse().find((event) => event.type === 'file-loaded')
    const errorBox = document.getElementById('error') as HTMLElement
    const errorText = errorBox.hidden
      ? null
      : (document.getElementById('error-message')?.textContent ?? '')
    return {
      changeToLoaded:
        changeAt !== null && loaded !== undefined ? loaded.at - changeAt : -1,
      readStartToLoaded:
        readStart !== undefined && loaded !== undefined ? loaded.at - readStart.at : -1,
      editorLength: (document.getElementById('editor') as HTMLTextAreaElement).value.length,
      error: errorText,
    }
  })
}

export function stats(values: number[]): { min: number; median: number; max: number } {
  const sorted = [...values].sort((a, b) => a - b)
  return {
    min: sorted[0],
    median: sorted[Math.floor(sorted.length / 2)],
    max: sorted[sorted.length - 1],
  }
}

export function log(line: string): void {
  console.log(`[QA9] ${line}`)
}
