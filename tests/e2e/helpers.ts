import { expect, type Page } from '@playwright/test'

export const CANARY = 'CANARY-DO-NOT-LEAK-7f3a91'

export interface RequestRecord {
  url: string
  method: string
  resourceType: string
}

export interface HookPatch {
  failRead?: boolean
  holdRead?: boolean
  forceParseThrow?: boolean
  forceSanitizeThrow?: boolean
  forceSanitizeInvalid?: boolean
  renderNeverCompletes?: boolean
  substituteParserOutput?: string | null
  holdRenderAtRevision?: number | null
  forcePostInsertionViolation?: boolean
  insertionDelayMs?: number
}

export interface BridgeState {
  revision: number
  busy: boolean
  pending: boolean
  error: string | null
  empty: boolean
}

export interface AppEvent {
  type: string
  revision: number
  at: number
  detail?: string
}

/** Records every network request the page makes from this point on. */
export function recordRequests(page: Page): RequestRecord[] {
  const requests: RequestRecord[] = []
  page.on('request', (request) => {
    requests.push({
      url: request.url(),
      method: request.method(),
      resourceType: request.resourceType(),
    })
  })
  return requests
}

export async function gotoApp(page: Page): Promise<void> {
  await page.goto('/')
  await page.waitForFunction(() => Boolean((window as unknown as WindowWithBridge).__mdpTest))
  await expect(page.locator('#editor')).toBeVisible()
  await expect(page.locator('#open-file')).toBeVisible()
}

interface WindowWithBridge extends Window {
  __mdpTest: {
    hooks: HookPatch
    events: AppEvent[]
    releaseRead(): void
    releaseRender(): void
    reset(): void
    state(): BridgeState
  }
  __mdpSentinel?: number
  __cspInline?: number
}

export async function bridgeState(page: Page): Promise<BridgeState> {
  return page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state())
}

export async function events(page: Page): Promise<AppEvent[]> {
  return page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.events)
}

export async function setHooks(page: Page, patch: HookPatch): Promise<void> {
  await page.evaluate((value) => {
    Object.assign((window as unknown as WindowWithBridge).__mdpTest.hooks, value)
  }, patch)
}

export async function resetHooks(page: Page): Promise<void> {
  await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.reset())
}

export async function releaseRead(page: Page): Promise<void> {
  await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.releaseRead())
}

export async function releaseRender(page: Page): Promise<void> {
  await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.releaseRender())
}

export async function previewInnerHtml(page: Page): Promise<string> {
  return page.locator('#preview').evaluate((element) => element.innerHTML)
}

export async function previewText(page: Page): Promise<string> {
  return page.locator('#preview').evaluate((element) => element.textContent ?? '')
}

export async function loadFile(page: Page, name: string, buffer: Buffer): Promise<void> {
  await page.locator('#file-input').setInputFiles({
    name,
    mimeType: 'text/markdown',
    buffer,
  })
}

export async function waitForPreviewText(page: Page, text: string, timeout = 10_000): Promise<void> {
  await page.waitForFunction(
    (expected) => (document.getElementById('preview')?.textContent ?? '').includes(expected),
    text,
    { timeout },
  )
}

export interface RenderMeasurement {
  elapsed: number
  outcome: string
  revision: number
  editorLength: number
  previewText: string
}

/**
 * Sets editor text, dispatches one input event and measures from that event to
 * the matching insertion/validation or failure event (page clock).
 */
export async function measureRender(page: Page, text: string): Promise<RenderMeasurement> {
  return page.evaluate(async (value) => {
    const w = window as unknown as WindowWithBridge
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
    const startedAt = performance.now()
    const revision = w.__mdpTest.state().revision
    await new Promise<void>((resolve) => {
      const poll = (): void => {
        const match = w.__mdpTest.events.find(
          (event) =>
            (event.type === 'validated' || event.type === 'render-error') &&
            event.revision === revision,
        )
        if (match) resolve()
        else if (performance.now() - startedAt > 30_000) resolve()
        else setTimeout(poll, 5)
      }
      poll()
    })
    const match = w.__mdpTest.events.find(
      (event) =>
        (event.type === 'validated' || event.type === 'render-error') && event.revision === revision,
    )
    return {
      elapsed: match ? match.at - startedAt : -1,
      outcome: match?.type ?? 'none',
      revision,
      editorLength: editor.value.length,
      previewText: document.getElementById('preview')?.textContent ?? '',
    }
  }, text)
}

export function repeatParagraphs(bytes: number): string {
  const paragraph =
    'A paragraph with **strong** and *emphasis* and a [link](https://example.org).\n\n'
  return paragraph.repeat(Math.ceil(bytes / paragraph.length)).slice(0, bytes)
}

/** HD-MDP-11 ceiling: 256 KiB = 262,144 bytes, superseding the HD-MDP-08
 * 524,288-byte ceiling. The fixtures below are ASCII, so one character is one
 * UTF-8 byte and `.length` equals the raw byte count. */
export const CEILING_BYTES = 262_144

/**
 * A mostly-unique document: every paragraph carries a distinct token, so the
 * block memoisation cannot reuse one block for another. This is the fixture the
 * requirements say must pass, not only the cache-friendly repeated one.
 */
export function uniqueParagraphs(bytes: number): string {
  const parts: string[] = []
  let total = 0
  for (let index = 0; total < bytes; index += 1) {
    const token = `uqa-${index.toString().padStart(6, '0')}-${(index * 2654435761) % 1_000_000}`
    const paragraph = `Paragraph ${token} with **strong ${index}** and *emphasis ${index}* and a [link ${index}](https://example.org/${index}).\n\n`
    const take = Math.min(paragraph.length, bytes - total)
    parts.push(take < paragraph.length ? paragraph.slice(0, take) : paragraph)
    total += take
  }
  return parts.join('')
}

/**
 * Input probe for real keyboard typing. It records the time of the `input`
 * event (capture phase, before any application handler) and the first
 * animation frame that follows it, so the measurement is not the handler's own
 * duration.
 */
export interface InputProbeResult {
  revision: number
  inputAt: number | null
  firstFrameAt: number | null
  terminalAt: number | null
  outcome: string | null
}

interface WindowWithProbe extends WindowWithBridge {
  __mdpProbe: { inputAt: number | null; firstFrameAt: number | null }
}

export async function beginInputProbe(page: Page): Promise<number> {
  return page.evaluate(() => {
    const w = window as unknown as WindowWithProbe
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    w.__mdpTest.events.length = 0
    w.__mdpProbe = { inputAt: null, firstFrameAt: null }
    const listener = (): void => {
      if (w.__mdpProbe.inputAt !== null) return
      w.__mdpProbe.inputAt = performance.now()
      requestAnimationFrame(() => {
        w.__mdpProbe.firstFrameAt = performance.now()
      })
      editor.removeEventListener('input', listener, true)
    }
    editor.addEventListener('input', listener, true)
    return w.__mdpTest.state().revision
  })
}

export async function finishInputProbe(page: Page, revision: number): Promise<InputProbeResult> {
  return page.evaluate(async (expected) => {
    const w = window as unknown as WindowWithProbe
    const startedAt = performance.now()
    let terminal = w.__mdpTest.events.find(
      (event) =>
        event.revision === expected &&
        (event.type === 'validated' || event.type === 'render-error'),
    )
    while (terminal === undefined && performance.now() - startedAt < 30_000) {
      await new Promise((resolve) => setTimeout(resolve, 5))
      terminal = w.__mdpTest.events.find(
        (event) =>
          event.revision === expected &&
          (event.type === 'validated' || event.type === 'render-error'),
      )
    }
    return {
      revision: expected,
      inputAt: w.__mdpProbe.inputAt,
      firstFrameAt: w.__mdpProbe.firstFrameAt,
      terminalAt: terminal?.at ?? null,
      outcome: terminal?.type ?? null,
    }
  }, revision)
}

export interface PasteMeasurement {
  inputToFirstFrame: number
  inputToTerminal: number
  outcome: string | null
  editorLength: number
  previewText: string
}

/**
 * Simulates a paste: replaces the editor value, dispatches one input event and
 * measures from that event to the first animation frame and to the matching
 * preview terminal event.
 */
export async function measurePaste(page: Page, text: string): Promise<PasteMeasurement> {
  return page.evaluate(async (value) => {
    const w = window as unknown as WindowWithProbe
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    w.__mdpTest.events.length = 0
    w.__mdpProbe = { inputAt: null, firstFrameAt: null }
    const listener = (): void => {
      if (w.__mdpProbe.inputAt !== null) return
      w.__mdpProbe.inputAt = performance.now()
      requestAnimationFrame(() => {
        w.__mdpProbe.firstFrameAt = performance.now()
      })
    }
    editor.addEventListener('input', listener, true)
    const revision = w.__mdpTest.state().revision + 1
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
    editor.removeEventListener('input', listener, true)

    const startedAt = performance.now()
    let terminal = w.__mdpTest.events.find(
      (event) =>
        event.revision === revision &&
        (event.type === 'validated' || event.type === 'render-error'),
    )
    while (terminal === undefined && performance.now() - startedAt < 30_000) {
      await new Promise((resolve) => setTimeout(resolve, 5))
      terminal = w.__mdpTest.events.find(
        (event) =>
          event.revision === revision &&
          (event.type === 'validated' || event.type === 'render-error'),
      )
    }

    return {
      inputToFirstFrame:
        w.__mdpProbe.inputAt !== null && w.__mdpProbe.firstFrameAt !== null
          ? w.__mdpProbe.firstFrameAt - w.__mdpProbe.inputAt
          : -1,
      inputToTerminal:
        w.__mdpProbe.inputAt !== null && terminal !== undefined
          ? terminal.at - w.__mdpProbe.inputAt
          : -1,
      outcome: terminal?.type ?? null,
      editorLength: editor.value.length,
      previewText: document.getElementById('preview')?.textContent ?? '',
    }
  }, text)
}

export interface TrustedPasteMeasurement {
  inputToFirstFrame: number
  inputToTerminal: number
  outcome: string | null
  editorLength: number
  inputEvents: number
}

/**
 * Performs a real, trusted clipboard paste: writes `text` to the browser
 * clipboard, focuses the editor and presses Ctrl+V. This is distinct from
 * measurePaste(), which assigns editor.value and dispatches a synthetic input
 * event; both the insertion and the timing here come from the browser's own
 * paste handling.
 */
export async function measureTrustedPaste(
  page: Page,
  text: string,
): Promise<TrustedPasteMeasurement> {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.evaluate(async (value) => navigator.clipboard.writeText(value), text)
  await page.locator('#editor').focus()

  await page.evaluate(() => {
    const w = window as unknown as WindowWithProbe
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.setSelectionRange(editor.value.length, editor.value.length)
    w.__mdpTest.events.length = 0
    w.__mdpProbe = { inputAt: null, firstFrameAt: null }
    const listener = (): void => {
      if (w.__mdpProbe.inputAt !== null) return
      w.__mdpProbe.inputAt = performance.now()
      requestAnimationFrame(() => {
        w.__mdpProbe.firstFrameAt = performance.now()
      })
      editor.removeEventListener('input', listener, true)
    }
    editor.addEventListener('input', listener, true)
  })

  await page.keyboard.press('Control+V')
  await page.waitForFunction(
    (length) => (document.getElementById('editor') as HTMLTextAreaElement).value.length === length,
    text.length,
    { timeout: 120_000 },
  )

  return page.evaluate(async () => {
    const w = window as unknown as WindowWithProbe
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    const startedAt = performance.now()
    let terminal = [...w.__mdpTest.events]
      .reverse()
      .find((event) => event.type === 'validated' || event.type === 'render-error')
    while (terminal === undefined && performance.now() - startedAt < 30_000) {
      await new Promise((resolve) => setTimeout(resolve, 5))
      terminal = [...w.__mdpTest.events]
        .reverse()
        .find((event) => event.type === 'validated' || event.type === 'render-error')
    }
    return {
      inputToFirstFrame:
        w.__mdpProbe.inputAt !== null && w.__mdpProbe.firstFrameAt !== null
          ? w.__mdpProbe.firstFrameAt - w.__mdpProbe.inputAt
          : -1,
      inputToTerminal:
        w.__mdpProbe.inputAt !== null && terminal !== undefined
          ? terminal.at - w.__mdpProbe.inputAt
          : -1,
      outcome: terminal?.type ?? null,
      editorLength: editor.value.length,
      inputEvents: w.__mdpTest.events.filter((event) => event.type === 'input').length,
    }
  })
}

/** Types one character at the end of the editor using the real keyboard and
 * returns the input-event-to-paint and input-event-to-preview timings. */
export async function typeOneCharacter(page: Page): Promise<{
  inputToFirstFrame: number
  inputToTerminal: number
  outcome: string | null
}> {
  await page.locator('#editor').focus()
  await page.evaluate(() => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.setSelectionRange(editor.value.length, editor.value.length)
  })
  const before = await beginInputProbe(page)
  await page.keyboard.type('x')
  const probe = await finishInputProbe(page, before + 1)
  return {
    inputToFirstFrame:
      probe.inputAt !== null && probe.firstFrameAt !== null
        ? probe.firstFrameAt - probe.inputAt
        : -1,
    inputToTerminal:
      probe.inputAt !== null && probe.terminalAt !== null
        ? probe.terminalAt - probe.inputAt
        : -1,
    outcome: probe.outcome,
  }
}

/**
 * Resolves a keyboard-focusable sequence and reports whether focus ever gets
 * stuck on the same element for several Tab presses (a simple trap check).
 */
export async function tabCycle(page: Page, presses: number): Promise<string[]> {
  const seen: string[] = []
  for (let i = 0; i < presses; i += 1) {
    await page.keyboard.press('Tab')
    seen.push(
      await page.evaluate(() => {
        const active = document.activeElement
        if (active === null) return 'none'
        return `${active.tagName.toLowerCase()}#${active.id}`
      }),
    )
  }
  return seen
}
