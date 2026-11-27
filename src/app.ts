import { FileLoadError, loadMarkdownFile, validateFileSelection } from './file-loader'
import {
  createDefaultHooks,
  type AppStateSnapshot,
  type RenderEvent,
  type TestHooks,
} from './hooks'
import { MESSAGES } from './messages'
import { insertAndValidate, renderToSanitizedFragment } from './preview-controller'

export interface AppElements {
  layout: HTMLElement
  editor: HTMLTextAreaElement
  preview: HTMLElement
  status: HTMLElement
  pending: HTMLElement
  emptyHint: HTMLElement
  errorBox: HTMLElement
  errorMessage: HTMLElement
  retryButton: HTMLButtonElement
  fileInput: HTMLInputElement
  openFileButton: HTMLButtonElement
  viewSource: HTMLButtonElement
  viewPreview: HTMLButtonElement
}

/** FR-20 / SEC-06: rendering must complete inside this budget. */
export const RENDER_TIMEOUT_MS = 2_000

type View = 'source' | 'preview'

export interface AppOptions {
  hooks?: Partial<TestHooks>
}

export class MarkdownPreviewApp {
  readonly hooks: TestHooks
  readonly events: RenderEvent[] = []

  private readonly el: AppElements
  private revision = 0
  private generation = 0
  private renderScheduled = false
  private active: { generation: number; revision: number; done: boolean } | null = null
  private busy = false
  private readRelease: (() => void) | null = null
  private renderRelease: (() => void) | null = null

  constructor(elements: AppElements, options: AppOptions = {}) {
    this.el = elements
    this.hooks = { ...createDefaultHooks(), ...options.hooks }
    this.bind()
    void this.renderCurrent()
  }

  // ---------------------------------------------------------------- binding

  private bind(): void {
    this.el.editor.addEventListener('input', () => this.onInput())
    this.el.openFileButton.addEventListener('click', () => this.el.fileInput.click())
    this.el.fileInput.addEventListener('change', () => this.onFileChange())
    this.el.retryButton.addEventListener('click', () => this.retry())
    this.el.viewSource.addEventListener('click', () => this.setView('source'))
    this.el.viewPreview.addEventListener('click', () => this.setView('preview'))
  }

  private setView(view: View): void {
    this.el.layout.dataset.view = view
    const source = view === 'source'
    this.el.viewSource.setAttribute('aria-pressed', String(source))
    this.el.viewPreview.setAttribute('aria-pressed', String(!source))
  }

  // ------------------------------------------------------------------ input

  private onInput(): void {
    if (this.busy) return
    this.revision += 1
    this.recordEvent('input', this.revision)
    this.clearError()
    this.showPending(true)
    if (!this.renderScheduled) {
      this.renderScheduled = true
      // A microtask coalesces synchronous input bursts but still runs before
      // the browser lays out a large textarea, so preview work starts within
      // the measured input-to-preview window instead of behind that layout.
      queueMicrotask(() => {
        this.renderScheduled = false
        void this.renderCurrent()
      })
    }
  }

  // ----------------------------------------------------------------- render

  async renderCurrent(): Promise<void> {
    const revision = this.revision
    const text = this.el.editor.value
    const generation = ++this.generation
    const record = { generation, revision, done: false }
    this.active = record
    this.recordEvent('render-start', revision)

    this.clearError()

    if (text === '') {
      this.commitEmpty()
      return
    }

    this.showPending(true)
    const startedAt = performance.now()

    const watchdog = window.setTimeout(() => {
      if (this.active === record && !record.done) {
        record.done = true
        this.failRender()
      }
    }, RENDER_TIMEOUT_MS)

    try {
      const fragment = renderToSanitizedFragment(text, this.hooks)
      if (performance.now() - startedAt > RENDER_TIMEOUT_MS) {
        throw new Error('render exceeded the 2 second budget')
      }

      // The "never completes" seam: the watchdog above converts this into
      // FR-20 rather than leaving a live subtree on screen.
      if (this.hooks.renderNeverCompletes) {
        await new Promise<void>(() => {})
      }

      if (this.hooks.holdRenderAtRevision !== null && this.hooks.holdRenderAtRevision === revision) {
        await this.waitForRenderRelease()
      }

      if (!this.isCommitEligible(record, revision)) return

      this.recordEvent('insertion', revision)
      const outcome = insertAndValidate(this.el.preview, fragment, {
        forcePostInsertionViolation: this.hooks.forcePostInsertionViolation,
      })

      if (outcome.violations.length > 0) {
        this.recordEvent('violation', revision, outcome.violations.join('; '))
        throw new Error('post-insertion violation')
      }

      record.done = true
      this.recordEvent('validated', revision)
      this.showPending(false)
      this.el.emptyHint.hidden = true
    } catch (error) {
      record.done = true
      this.recordEvent('failed', revision, error instanceof Error ? error.message : String(error))
      if (this.active === record) this.failRender()
    } finally {
      window.clearTimeout(watchdog)
    }
  }

  private isCommitEligible(record: { done: boolean }, revision: number): boolean {
    return (
      this.active !== null &&
      this.active === record &&
      !record.done &&
      this.revision === revision
    )
  }

  private commitEmpty(): void {
    this.generation += 1
    this.el.preview.replaceChildren()
    this.el.emptyHint.textContent = MESSAGES.empty
    this.el.emptyHint.hidden = false
    this.el.errorBox.hidden = true
    this.el.errorMessage.textContent = ''
    this.showPending(false)
    this.recordEvent('empty', this.revision)
    this.active = null
  }

  private failRender(): void {
    // SEC-06 / SEC-08: the preview is cleared, never left visible or hidden.
    this.el.preview.replaceChildren()
    this.el.emptyHint.hidden = true
    this.showPending(false)
    this.el.errorMessage.textContent = MESSAGES.renderFailed
    this.el.retryButton.hidden = false
    this.el.errorBox.hidden = false
    this.active = null
    this.generation += 1
    this.recordEvent('render-error', this.revision, MESSAGES.renderFailed)
  }

  private retry(): void {
    if (this.busy) return
    this.clearError()
    void this.renderCurrent()
  }

  // ------------------------------------------------------------------- file

  private onFileChange(): void {
    const file = this.el.fileInput.files?.[0] ?? null
    // Clearing the input allows the same file to be chosen again (FR-19).
    this.el.fileInput.value = ''
    if (file === null) return // FR-21: a cancelled picker is a no-op.
    void this.loadFile(file)
  }

  async loadFile(file: File): Promise<void> {
    if (this.busy) return

    this.clearError()
    try {
      validateFileSelection(file)
    } catch (error) {
      if (error instanceof FileLoadError) {
        this.showError(error.message, false)
        return
      }
      throw error
    }

    // A newer document action invalidates any in-flight render (FR-22).
    this.generation += 1
    this.active = null
    this.setBusy(true)
    this.showPending(false)
    this.setStatus(MESSAGES.opening)
    this.recordEvent('read-start', this.revision)

    try {
      const text = await loadMarkdownFile(file, {
        failRead: this.hooks.failRead,
        holdRead: this.hooks.holdRead,
        onReadStarted: () => this.recordEvent('read-started', this.revision),
        waitForReadRelease: () => this.waitForReadRelease(),
      })
      // FR-08: a single atomic replacement, no confirmation, no append.
      this.el.editor.value = text
      this.revision += 1
      this.setBusy(false)
      this.setStatus(`Opened ${file.name}.`)
      this.recordEvent('file-loaded', this.revision, file.name)
      await this.renderCurrent()
    } catch (error) {
      this.setBusy(false)
      this.setStatus('')
      const message = error instanceof FileLoadError ? error.message : MESSAGES.readFailed
      // FR-06/07/18/19: the existing document and preview are retained.
      this.showError(message, false)
      this.recordEvent('file-error', this.revision, message)
    }
  }

  private setBusy(busy: boolean): void {
    this.busy = busy
    this.el.editor.disabled = busy
    this.el.openFileButton.disabled = busy
    this.el.fileInput.disabled = busy
    this.el.layout.setAttribute('aria-busy', String(busy))
  }

  // ------------------------------------------------------------------ state

  private showPending(pending: boolean): void {
    this.el.pending.hidden = !pending
  }

  private setStatus(status: string): void {
    this.el.status.textContent = status
  }

  private showError(message: string, withRetry: boolean): void {
    this.el.errorMessage.textContent = message
    this.el.retryButton.hidden = !withRetry
    this.el.errorBox.hidden = false
    this.showPending(false)
  }

  private clearError(): void {
    if (this.el.errorBox.hidden) return
    this.el.errorBox.hidden = true
    this.el.errorMessage.textContent = ''
    this.el.retryButton.hidden = true
  }

  private recordEvent(type: string, revision: number, detail?: string): void {
    this.events.push({ type, revision, at: performance.now(), ...(detail ? { detail } : {}) })
  }

  getState(): AppStateSnapshot {
    return {
      revision: this.revision,
      busy: this.busy,
      pending: !this.el.pending.hidden,
      error: this.el.errorBox.hidden ? null : this.el.errorMessage.textContent,
      empty: !this.el.emptyHint.hidden,
    }
  }

  // ------------------------------------------------------- acceptance gates

  private waitForReadRelease(): Promise<void> {
    return new Promise<void>((resolve) => {
      this.readRelease = resolve
    })
  }

  releaseRead(): void {
    this.readRelease?.()
    this.readRelease = null
  }

  private waitForRenderRelease(): Promise<void> {
    return new Promise<void>((resolve) => {
      this.renderRelease = resolve
    })
  }

  releaseRender(): void {
    this.renderRelease?.()
    this.renderRelease = null
  }
}
