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
