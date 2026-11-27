import { MESSAGES } from './messages'

/**
 * FR-18 / HD-MDP-11 (superseding the HD-MDP-08 ceiling): 262,144 bytes
 * inclusive, measured on the raw bytes before decoding. 256 KiB is
 * 256 * 1024 bytes, so the limit counts bytes, never characters.
 */
export const MAX_FILE_BYTES = 262_144

export type FileErrorCode = 'extension' | 'size' | 'encoding' | 'read'

export class FileLoadError extends Error {
  readonly code: FileErrorCode

  constructor(code: FileErrorCode, message: string) {
    super(message)
    this.name = 'FileLoadError'
    this.code = code
  }
}

/**
 * Test-only seams (see the instrumented acceptance seam in requirements §8).
 * They are supplied by the test harness; the ordinary build never sets them.
 */
export interface FileLoaderHooks {
  failRead?: boolean
  holdRead?: boolean
  onReadStarted?: () => void
  waitForReadRelease?: () => Promise<void>
}

export function validateFileSelection(file: Pick<File, 'name' | 'size'>): void {
  if (!/\.md$/i.test(file.name)) {
    throw new FileLoadError('extension', MESSAGES.chooseMd)
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new FileLoadError('size', MESSAGES.tooLarge)
  }
}

/**
 * FR-07: strict UTF-8 decoding with one leading BOM stripped. `fatal: true`
 * makes TextDecoder reject invalid byte sequences instead of inserting
 * replacement characters.
 */
export function decodeUtf8(buffer: ArrayBuffer): string {
  let text: string
  try {
    text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(buffer)
  } catch {
    throw new FileLoadError('encoding', MESSAGES.encoding)
  }
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text
}

export async function loadMarkdownFile(
  file: File,
  hooks: FileLoaderHooks = {},
): Promise<string> {
  // FR-06 / FR-18 / FR-08: rejection happens before any document replacement.
  validateFileSelection(file)

  hooks.onReadStarted?.()
  if (hooks.holdRead && hooks.waitForReadRelease) {
    await hooks.waitForReadRelease()
  }

  if (hooks.failRead) {
    throw new FileLoadError('read', MESSAGES.readFailed)
  }

  let buffer: ArrayBuffer
  try {
    buffer = await file.arrayBuffer()
  } catch {
    throw new FileLoadError('read', MESSAGES.readFailed)
  }

  // Defensive re-check: the File's declared size and the bytes actually read
  // must both respect the ceiling.
  if (buffer.byteLength > MAX_FILE_BYTES) {
    throw new FileLoadError('size', MESSAGES.tooLarge)
  }

  return decodeUtf8(buffer)
}
