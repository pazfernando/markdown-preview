import { describe, expect, it, vi } from 'vitest'
import { createApp, html, type, waitFor } from './helpers'
import { MESSAGES } from '../../src/messages'

describe('editor and live preview (FR-01–FR-05)', () => {
  it('starts empty with the hint visible and the editor enabled', () => {
    const { el } = createApp()
    expect(el.editor.disabled).toBe(false)
    expect(el.emptyHint.hidden).toBe(false)
    expect(el.preview.childNodes).toHaveLength(0)
  })

  it('updates the preview from typing without a submit action', async () => {
    const { el } = createApp()
    type(el, '# Title')
    await waitFor(() => el.preview.querySelector('h1') !== null)
    expect(el.preview.querySelector('h1')?.textContent).toBe('Title')
    expect(el.emptyHint.hidden).toBe(true)
  })

  it('defers preview work so the input task is not blocked (NF-05)', async () => {
    vi.useFakeTimers()
    try {
      const { app, el } = createApp()
      const before = app.events.length
      type(el, '# Deferred')
      // The input handler returns without starting the render: the work runs
      // only after a frame boundary and a task, leaving the editor to paint.
      expect(app.events.slice(before).some((event) => event.type === 'render-start')).toBe(false)
      await vi.advanceTimersByTimeAsync(50)
      expect(app.events.slice(before).some((event) => event.type === 'render-start')).toBe(true)
    } finally {
      vi.useRealTimers()
    }
  })

  it('loads a selected file through the change event and replaces the document', async () => {
    const { el } = createApp()
    type(el, 'Old')
    await waitFor(() => el.preview.textContent?.trim() === 'Old')

    const file = html('## New', 'notes.MD')
    Object.defineProperty(el.fileInput, 'files', { value: [file], configurable: true })
    el.fileInput.dispatchEvent(new Event('change'))

    await waitFor(() => el.preview.querySelector('h2') !== null)
    expect(el.editor.value).toBe('## New')
    expect(el.preview.querySelector('h2')?.textContent).toBe('New')
    expect(el.preview.textContent).not.toContain('Old')
  })

  it('does not append on file replacement (FR-08)', async () => {
    const { app, el } = createApp()
    type(el, 'Old text')
    await waitFor(() => el.preview.textContent?.trim() === 'Old text')
    await app.loadFile(html('## New', 'notes.md'))
    expect(el.editor.value).toBe('## New')
  })

  it('treats a cancelled picker as a no-op (FR-21)', async () => {
    const { el } = createApp()
    type(el, 'kept')
    await waitFor(() => el.preview.textContent?.trim() === 'kept')
    const before = { text: el.editor.value, preview: el.preview.innerHTML, status: el.status.textContent }

    Object.defineProperty(el.fileInput, 'files', { value: [], configurable: true })
    el.fileInput.dispatchEvent(new Event('change'))
    await new Promise((resolve) => setTimeout(resolve, 40))

    expect(el.editor.value).toBe(before.text)
    expect(el.preview.innerHTML).toBe(before.preview)
    expect(el.status.textContent).toBe(before.status)
    expect(el.errorBox.hidden).toBe(true)
  })
})

describe('empty state (FR-16, MDP-09)', () => {
  it('clears rendered nodes and shows the hint when all text is deleted', async () => {
    const { el } = createApp()
    type(el, '# Title')
    await waitFor(() => el.preview.querySelector('h1') !== null)

    type(el, '')
    await waitFor(() => el.emptyHint.hidden === false)
    expect(el.preview.childNodes).toHaveLength(0)
    expect(el.emptyHint.textContent).toBe(MESSAGES.empty)
  })

  it('shows the hint for a zero-byte file', async () => {
    const { app, el } = createApp()
    type(el, 'existing')
    await waitFor(() => el.preview.textContent?.trim() === 'existing')
    await app.loadFile(html('', 'empty.md'))
    await waitFor(() => el.emptyHint.hidden === false)
    expect(el.editor.value).toBe('')
    expect(el.preview.childNodes).toHaveLength(0)
  })
})

describe('file rejection and read failures (FR-06, FR-07, FR-18, FR-19)', () => {
  it('rejects a non-.md file and leaves document and preview unchanged', async () => {
    const { app, el } = createApp()
    type(el, 'kept')
    await waitFor(() => el.preview.textContent?.trim() === 'kept')

    await app.loadFile(html('ignored', 'notes.txt'))
    expect(el.errorMessage.textContent).toBe('Choose a .md file.')
    expect(el.errorBox.hidden).toBe(false)
    expect(el.editor.value).toBe('kept')
    expect(el.preview.textContent?.trim()).toBe('kept')
  })

  it('rejects invalid UTF-8 with the exact message and preserves the document', async () => {
    const { app, el } = createApp()
    type(el, 'kept')
    await waitFor(() => el.preview.textContent?.trim() === 'kept')

    const file = new File([new Uint8Array([0xc3, 0x28])], 'bad.md', { type: 'text/markdown' })
    await app.loadFile(file)

    expect(el.errorMessage.textContent).toBe('Cannot open file: use UTF-8 encoding.')
    expect(el.editor.value).toBe('kept')
    expect(el.preview.textContent?.trim()).toBe('kept')
    expect(el.editor.disabled).toBe(false)
  })

  it('rejects an oversized file with the exact message and no replacement', async () => {
    const { app, el } = createApp()
    type(el, 'kept')
    await waitFor(() => el.preview.textContent?.trim() === 'kept')

    const big = new File([new Uint8Array(524_289)], 'big.md', { type: 'text/markdown' })
    await app.loadFile(big)

    expect(el.errorMessage.textContent).toBe('File too large. Maximum: 512 KiB.')
    expect(el.editor.value).toBe('kept')
  })

  it('reports a read failure and allows retrying the same file (FR-19)', async () => {
    const { app, el } = createApp({ hooks: { failRead: true } })
    type(el, 'kept')
    await waitFor(() => el.preview.textContent?.trim() === 'kept')

    await app.loadFile(html('## New', 'notes.md'))
    expect(el.errorMessage.textContent).toBe('Cannot read this file. Try again.')
    expect(el.editor.value).toBe('kept')
    expect(el.editor.disabled).toBe(false)

    app.hooks.failRead = false
    await app.loadFile(html('## New', 'notes.md'))
    await waitFor(() => el.preview.querySelector('h2') !== null)
    expect(el.editor.value).toBe('## New')
  })
})

describe('render failure and retry (FR-20, FR-04, SEC-06)', () => {
  it('keeps editor text, clears the preview and offers Retry when parsing throws', async () => {
    const { app, el } = createApp({ hooks: { forceParseThrow: true } })
    type(el, '# Title')
    await waitFor(() => el.errorBox.hidden === false)

    expect(el.errorMessage.textContent).toBe(MESSAGES.renderFailed)
    expect(el.retryButton.hidden).toBe(false)
    expect(el.preview.childNodes).toHaveLength(0)
    expect(el.editor.value).toBe('# Title')

    app.hooks.forceParseThrow = false
    el.retryButton.click()
    await waitFor(() => el.preview.querySelector('h1') !== null)
    expect(el.errorBox.hidden).toBe(true)
  })

  it('fails closed when sanitisation throws', async () => {
    const { el } = createApp({ hooks: { forceSanitizeThrow: true } })
    type(el, '# Title')
    await waitFor(() => el.errorBox.hidden === false)
    expect(el.preview.childNodes).toHaveLength(0)
    expect(el.errorMessage.textContent).toBe(MESSAGES.renderFailed)
  })

  it('fails closed when sanitisation returns an invalid result', async () => {
    const { el } = createApp({ hooks: { forceSanitizeInvalid: true } })
    type(el, '# Title')
    await waitFor(() => el.errorBox.hidden === false)
    expect(el.preview.childNodes).toHaveLength(0)
  })

  it('clears output immediately on a detected post-insertion violation (SEC-08)', async () => {
    const { el } = createApp({ hooks: { forcePostInsertionViolation: true } })
    type(el, '# Title')
    await waitFor(() => el.errorBox.hidden === false)
    expect(el.preview.childNodes).toHaveLength(0)
    expect(el.preview.innerHTML).toBe('')
    expect(el.errorMessage.textContent).toBe(MESSAGES.renderFailed)
    expect(el.retryButton.hidden).toBe(false)
  })

  it('fails closed to FR-20 when rendering never completes within 2 seconds', async () => {
    vi.useFakeTimers()
    try {
      const { el } = createApp({ hooks: { renderNeverCompletes: true } })
      type(el, '# Title')
      await vi.advanceTimersByTimeAsync(30)
      expect(el.errorBox.hidden).toBe(true)
      await vi.advanceTimersByTimeAsync(2_000)
      expect(el.errorBox.hidden).toBe(false)
      expect(el.errorMessage.textContent).toBe(MESSAGES.renderFailed)
      expect(el.preview.childNodes).toHaveLength(0)
      expect(el.editor.value).toBe('# Title')
    } finally {
      vi.useRealTimers()
    }
  })

  it('fails closed when final insertion completes after the 2 second deadline', async () => {
    // The watchdog timer cannot fire while synchronous insertion blocks the
    // event loop; the post-insertion deadline check must clear the result.
    const { el } = createApp({ hooks: { insertionDelayMs: 2_100 } })
    type(el, '# Late')
    await waitFor(() => el.errorBox.hidden === false, { timeout: 6_000 })

    expect(el.preview.childNodes).toHaveLength(0)
    expect(el.preview.innerHTML).toBe('')
    expect(el.errorMessage.textContent).toBe(MESSAGES.renderFailed)
    expect(el.retryButton.hidden).toBe(false)
    expect(el.editor.value).toBe('# Late')
  })

  it('does not show stale output after a newer edit (FR-22)', async () => {
    const { app, el } = createApp()
    type(el, '# First')
    await waitFor(() => el.preview.querySelector('h1') !== null)
    expect(el.preview.textContent?.trim()).toBe('First')

    app.hooks.holdRenderAtRevision = 2
    type(el, '# Held')
    await waitFor(() => app.events.some((event) => event.type === 'render-start' && event.revision === 2))

    type(el, '# Latest')
    await waitFor(() => el.preview.querySelector('h1')?.textContent === 'Latest')

    app.releaseRender()
    await new Promise((resolve) => setTimeout(resolve, 60))
    expect(el.preview.querySelector('h1')?.textContent).toBe('Latest')
    expect(el.preview.textContent).not.toContain('Held')
  })
})

describe('file-loading concurrency (FR-22, MDP-14)', () => {
  it('disables editor and file selection while a read is pending, then restores them', async () => {
    const { app, el } = createApp({ hooks: { holdRead: true } })
    app.hooks.holdRead = true

    const loading = app.loadFile(html('## New', 'notes.md'))
    await waitFor(() => el.editor.disabled)

    expect(el.openFileButton.disabled).toBe(true)
    expect(el.fileInput.disabled).toBe(true)
    expect(el.status.textContent).toBe(MESSAGES.opening)
    expect(el.editor.value).toBe('')

    app.releaseRead()
    await loading
    await waitFor(() => el.preview.querySelector('h2') !== null)

    expect(el.editor.disabled).toBe(false)
    expect(el.openFileButton.disabled).toBe(false)
    expect(el.fileInput.disabled).toBe(false)
    expect(el.status.textContent).toBe('Opened notes.md.')
  })
})
