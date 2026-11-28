import { expect, test } from '@playwright/test'
import {
  gotoApp,
  loadFile,
  previewInnerHtml,
  releaseRead,
  releaseRender,
  resetHooks,
  setHooks,
  bridgeState,
  CANARY,
  waitForPreviewText,
} from './helpers'

test.describe('failure, retry and concurrency', () => {
  test('MDP-13: a file-read failure preserves the document and the same file can be retried', async ({
    page,
  }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('kept')
    await waitForPreviewText(page, 'kept')

    await setHooks(page, { failRead: true })
    await loadFile(page, 'notes.md', Buffer.from('## New', 'utf8'))
    await expect(page.locator('#error-message')).toHaveText('Cannot read this file. Try again.')
    await expect(page.locator('#editor')).toHaveValue('kept')
    await expect(page.locator('#preview')).toContainText('kept')
    await expect(page.locator('#editor')).toBeEnabled()

    await resetHooks(page)
    await loadFile(page, 'notes.md', Buffer.from('## New', 'utf8'))
    await expect(page.locator('#preview h2')).toHaveText('New')
  })

  test('MDP-13: a parse failure shows FR-20 within 2 seconds and Retry recovers', async ({
    page,
  }) => {
    await gotoApp(page)
    await setHooks(page, { forceParseThrow: true })

    const startedAt = Date.now()
    await page.locator('#editor').fill('# Broken')
    await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.', {
      timeout: 2_500,
    })
    const elapsed = Date.now() - startedAt
    const inPage = await page.evaluate(() => {
      const bridge = (window as unknown as {
        __mdpTest: { events: Array<{ type: string; revision: number; at: number }> }
      }).__mdpTest
      const input = [...bridge.events].reverse().find((event) => event.type === 'input')
      const start = [...bridge.events].reverse().find((event) => event.type === 'render-start')
      const failure = [...bridge.events].reverse().find((event) => event.type === 'render-error')
      return {
        inputToFailure: input && failure && failure.revision === input.revision ? failure.at - input.at : -1,
        // FR-20's deadline runs from render start, not from the input event.
        renderStartToFailure:
          start && failure && failure.revision === start.revision ? failure.at - start.at : -1,
      }
    })
    console.log(
      `MDP-13 parse failure surfaced after ${elapsed} ms wall clock, input-to-failure ${inPage.inputToFailure.toFixed(1)} ms, render-start-to-failure ${inPage.renderStartToFailure.toFixed(1)} ms`,
    )

    expect(inPage.renderStartToFailure).toBeGreaterThanOrEqual(0)
    expect(inPage.renderStartToFailure).toBeLessThan(2_000)
    expect(await previewInnerHtml(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Broken')
    await expect(page.locator('#retry')).toBeVisible()

    await resetHooks(page)
    await page.locator('#retry').click()
    await expect(page.locator('#preview h1')).toHaveText('Broken')
  })

  test('MDP-13: a sanitiser failure and a render that never completes both fail closed', async ({
    page,
  }) => {
    await gotoApp(page)

    await setHooks(page, { forceSanitizeThrow: true })
    await page.locator('#editor').fill('# Sanitiser')
    await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.')
    expect(await previewInnerHtml(page)).toBe('')

    await resetHooks(page)
    await page.locator('#retry').click()
    await expect(page.locator('#preview h1')).toHaveText('Sanitiser')

    await setHooks(page, { renderNeverCompletes: true })
    await page.locator('#editor').fill('# Never')
    const startedAt = Date.now()
    await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.', {
      timeout: 2_500,
    })
    const elapsed = Date.now() - startedAt
    const inPage = await page.evaluate(() => {
      const bridge = (window as unknown as {
        __mdpTest: { events: Array<{ type: string; revision: number; at: number }> }
      }).__mdpTest
      const input = [...bridge.events].reverse().find((event) => event.type === 'input')
      const start = [...bridge.events].reverse().find((event) => event.type === 'render-start')
      const failure = [...bridge.events].reverse().find((event) => event.type === 'render-error')
      return {
        inputToFailure: input && failure && failure.revision === input.revision ? failure.at - input.at : -1,
        renderStartToFailure:
          start && failure && failure.revision === start.revision ? failure.at - start.at : -1,
      }
    })
    console.log(
      `MDP-13 never-completing render surfaced after ${elapsed} ms wall clock, input-to-failure ${inPage.inputToFailure.toFixed(1)} ms, render-start-to-failure ${inPage.renderStartToFailure.toFixed(1)} ms`,
    )

    expect(inPage.renderStartToFailure).toBeGreaterThan(1_000)
    expect(inPage.renderStartToFailure).toBeLessThan(2_000)
    expect(await previewInnerHtml(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Never')
    await resetHooks(page)
  })

  test('MDP-13: an insertion that overruns the 2 second deadline fails closed instead of displaying', async ({
    page,
  }) => {
    await gotoApp(page)
    // The watchdog timer cannot fire while synchronous insertion blocks the
    // event loop. This seam reproduces that final-stage overrun.
    await setHooks(page, { insertionDelayMs: 2_100 })

    const startedAt = Date.now()
    await page.locator('#editor').fill('# Late insertion')
    await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.', {
      timeout: 6_000,
    })
    const elapsed = Date.now() - startedAt
    const inPage = await page.evaluate(() => {
      const bridge = (window as unknown as {
        __mdpTest: { events: Array<{ type: string; revision: number; at: number }> }
      }).__mdpTest
      const input = [...bridge.events].reverse().find((event) => event.type === 'input')
      const start = [...bridge.events].reverse().find((event) => event.type === 'render-start')
      const failure = [...bridge.events].reverse().find((event) => event.type === 'render-error')
      const validated = bridge.events.find(
        (event) => event.type === 'validated' && input !== undefined && event.revision === input.revision,
      )
      return {
        inputToFailure: input && failure && failure.revision === input.revision ? failure.at - input.at : -1,
        renderStartToFailure:
          start && failure && failure.revision === start.revision ? failure.at - start.at : -1,
        validated: validated !== undefined,
      }
    })
    // The seam busy-waits for 2,100 ms on the page's only thread. While that
    // synchronous block runs, no timer and no paint can happen, so the failure
    // state can only be committed once control returns: the measured
    // render-start-to-failure is therefore above 2,000 ms by construction.
    // This is recorded as a blocked-thread gap in implementation-correction-r9.md,
    // not presented as literal 2-second compliance. The enforcement assertions
    // below verify that the late result is never displayed and is cleared
    // immediately when the thread is released.
    console.log(
      `MDP-13 slow insertion surfaced after ${elapsed} ms wall clock, input-to-failure ${inPage.inputToFailure.toFixed(1)} ms, render-start-to-failure ${inPage.renderStartToFailure.toFixed(1)} ms (blocked-thread gap)`,
    )

    expect(inPage.validated).toBe(false)
    expect(await previewInnerHtml(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Late insertion')
    await expect(page.locator('#retry')).toBeVisible()

    await resetHooks(page)
    await page.locator('#retry').click()
    await expect(page.locator('#preview h1')).toHaveText('Late insertion')
  })

  test('MDP-14: a delayed older render cannot overwrite a newer result', async ({ page }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('# First')
    await expect(page.locator('#preview h1')).toHaveText('First')

    const revisionAfterFirst = (await bridgeState(page)).revision
    await setHooks(page, { holdRenderAtRevision: revisionAfterFirst + 1 })

    await page.locator('#editor').fill('# Held')
    await page.waitForFunction(
      (revision) =>
        (window as unknown as { __mdpTest: { events: Array<{ type: string; revision: number }> } }).__mdpTest.events.some(
          (event) => event.type === 'render-start' && event.revision === revision,
        ),
      revisionAfterFirst + 1,
    )

    await page.locator('#editor').fill('# Latest')
    await expect(page.locator('#preview h1')).toHaveText('Latest')

    await releaseRender(page)
    await page.waitForTimeout(150)
    await expect(page.locator('#preview h1')).toHaveText('Latest')
    await expect(page.locator('#preview')).not.toContainText('Held')
  })

  test('MDP-14: editing and file selection are disabled while a read is pending', async ({
    page,
  }) => {
    await gotoApp(page)
    await setHooks(page, { holdRead: true })

    const loading = page.locator('#file-input').setInputFiles({
      name: 'held.md',
      mimeType: 'text/markdown',
      buffer: Buffer.from('## Held', 'utf8'),
    })
    await expect(page.locator('#status')).toHaveText('Opening file\u2026')
    await expect(page.locator('#editor')).toBeDisabled()
    await expect(page.locator('#open-file')).toBeDisabled()

    await releaseRead(page)
    await loading
    await expect(page.locator('#editor')).toBeEnabled()
    await expect(page.locator('#preview h2')).toHaveText('Held')
  })
})

test.describe('privacy, reload and connectivity', () => {
  test('MDP-17: no content-bearing request occurs and no persistent draft storage exists', async ({
    page,
    context,
  }) => {
    await gotoApp(page)
    const requests: Array<{ url: string }> = []
    page.on('request', (request) => requests.push({ url: request.url() }))

    await page.locator('#editor').fill(`# ${CANARY}\n\nsecret draft body ${CANARY}`)
    await page.waitForFunction(
      (canary) => (document.getElementById('preview')?.textContent ?? '').includes(canary),
      CANARY,
    )
    await loadFile(page, `${CANARY}.md`, Buffer.from(`# ${CANARY}\n`, 'utf8'))
    await page.waitForFunction(
      (canary) => (document.getElementById('preview')?.textContent ?? '').includes(canary),
      CANARY,
    )

    const storage = await page.evaluate(async () => ({
      local: localStorage.length,
      session: sessionStorage.length,
      cookie: document.cookie,
      databases: typeof indexedDB.databases === 'function' ? (await indexedDB.databases()).length : 0,
    }))
    expect(storage).toEqual({ local: 0, session: 0, cookie: '', databases: 0 })
    expect(requests.filter((request) => request.url.includes(CANARY))).toEqual([])
    expect(requests).toEqual([])

    await context.setOffline(true)
    await page.locator('#editor').fill(`# offline ${CANARY}`)
    await expect(page.locator('#preview h1')).toHaveText(`offline ${CANARY}`)
    await loadFile(page, 'offline.md', Buffer.from('## offline file', 'utf8'))
    await expect(page.locator('#preview h2')).toHaveText('offline file')
    await context.setOffline(false)

    await page.reload()
    await page.waitForFunction(() => Boolean((window as unknown as { __mdpTest?: unknown }).__mdpTest))
    await expect(page.locator('#editor')).toHaveValue('')
    await expect(page.locator('#empty-hint')).toBeVisible()
  })

  test('MDP-17: a canary filename never appears in a request while a read is failing and retried', async ({
    page,
  }) => {
    await gotoApp(page)
    const requests: string[] = []
    page.on('request', (request) => requests.push(request.url()))

    await setHooks(page, { failRead: true })
    await loadFile(page, `${CANARY}.md`, Buffer.from('x', 'utf8'))
    await expect(page.locator('#error-message')).toHaveText('Cannot read this file. Try again.')

    await resetHooks(page)
    if (await page.locator('#retry').isVisible()) {
      await page.locator('#retry').click()
    }
    await loadFile(page, `${CANARY}.md`, Buffer.from('# ok', 'utf8'))
    await expect(page.locator('#preview h1')).toHaveText('ok')

    expect(requests.filter((url) => url.includes(CANARY))).toEqual([])
    expect(requests).toEqual([])
  })
})

test.describe('cancelled picker', () => {
  test('MDP-11: a change event with no files is a no-op (real native dialog cancellation is not automatable headlessly)', async ({
    page,
  }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('kept')
    await waitForPreviewText(page, 'kept')
    const before = await page.evaluate(() => ({
      text: (document.getElementById('editor') as HTMLTextAreaElement).value,
      preview: document.getElementById('preview')?.innerHTML ?? '',
      status: document.getElementById('status')?.textContent ?? '',
    }))

    await page.evaluate(() => {
      const input = document.getElementById('file-input') as HTMLInputElement
      Object.defineProperty(input, 'files', { value: [], configurable: true })
      input.dispatchEvent(new Event('change', { bubbles: true }))
    })
    await page.waitForTimeout(200)

    const after = await page.evaluate(() => ({
      text: (document.getElementById('editor') as HTMLTextAreaElement).value,
      preview: document.getElementById('preview')?.innerHTML ?? '',
      status: document.getElementById('status')?.textContent ?? '',
      errorHidden: document.getElementById('error')?.hasAttribute('hidden') ?? true,
    }))
    expect(after).toEqual({ ...before, errorHidden: true })
  })
})
