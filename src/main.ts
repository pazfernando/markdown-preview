import { MarkdownPreviewApp, type AppElements } from './app'

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id)
  if (element === null) {
    throw new Error(`Missing required element #${id}`)
  }
  return element as T
}

const elements: AppElements = {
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

const app = new MarkdownPreviewApp(elements)

/**
 * The instrumented acceptance seam is compiled in only for the test build
 * (`VITE_TEST_HOOKS=true`). In the ordinary build this block is statically
 * eliminated, so no hook bridge exists.
 */
if (import.meta.env.VITE_TEST_HOOKS === 'true') {
  void import('./test-hooks').then(({ installTestBridge }) => installTestBridge(app))
}
