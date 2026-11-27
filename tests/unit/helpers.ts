import { MarkdownPreviewApp, type AppElements, type AppOptions } from '../../src/app'

/** Builds the same element ids the application queries in main.ts. */
export function createApp(options: AppOptions = {}): {
  app: MarkdownPreviewApp
  el: AppElements
} {
  document.body.innerHTML = `
    <main id="layout" data-view="source">
      <textarea id="editor"></textarea>
      <p id="status"></p>
      <p id="pending" hidden></p>
      <p id="empty-hint"></p>
      <div id="preview"></div>
      <div id="error" hidden>
        <p id="error-message"></p>
        <button id="retry" type="button" hidden></button>
      </div>
      <input id="file-input" type="file" />
      <button id="open-file" type="button"></button>
      <button id="view-source" type="button"></button>
      <button id="view-preview" type="button"></button>
    </main>
  `

  const byId = <T extends HTMLElement>(id: string): T =>
    document.getElementById(id) as unknown as T

  const el: AppElements = {
    layout: byId('layout'),
    editor: byId<HTMLTextAreaElement>('editor'),
    preview: byId('preview'),
    status: byId('status'),
    pending: byId('pending'),
    emptyHint: byId('empty-hint'),
    errorBox: byId('error'),
    errorMessage: byId('error-message'),
    retryButton: byId<HTMLButtonElement>('retry'),
    fileInput: byId<HTMLInputElement>('file-input'),
    openFileButton: byId<HTMLButtonElement>('open-file'),
    viewSource: byId<HTMLButtonElement>('view-source'),
    viewPreview: byId<HTMLButtonElement>('view-preview'),
  }

  const app = new MarkdownPreviewApp(el, options)
  return { app, el }
}

export async function waitFor(
  predicate: () => boolean,
  { timeout = 3_000, interval = 10 }: { timeout?: number; interval?: number } = {},
): Promise<void> {
  const start = Date.now()
  while (!predicate()) {
    if (Date.now() - start > timeout) {
      throw new Error('waitFor timed out')
    }
    await new Promise((resolve) => setTimeout(resolve, interval))
  }
}

export function type(el: AppElements, text: string): void {
  el.editor.value = text
  el.editor.dispatchEvent(new Event('input', { bubbles: true }))
}

export function html(text: string, name = 'notes.md'): File {
  return new File([text], name, { type: 'text/markdown' })
}
