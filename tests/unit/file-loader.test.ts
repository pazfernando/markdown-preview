import { describe, expect, it } from 'vitest'
import {
  MAX_FILE_BYTES,
  decodeUtf8,
  loadMarkdownFile,
  validateFileSelection,
  FileLoadError,
  type FileLoaderHooks,
} from '../../src/file-loader'

function fileFromBytes(bytes: Uint8Array, name: string): File {
  return new File([bytes as unknown as BlobPart], name, { type: 'text/markdown' })
}

function encode(text: string): Uint8Array {
  return new TextEncoder().encode(text)
}

describe('file selection validation (FR-06, FR-18)', () => {
  it('accepts a case-insensitive final .md suffix', () => {
    expect(() => validateFileSelection({ name: 'notes.md', size: 1 })).not.toThrow()
    expect(() => validateFileSelection({ name: 'notes.MD', size: 1 })).not.toThrow()
    expect(() => validateFileSelection({ name: 'NOTES.Md', size: 1 })).not.toThrow()
  })

  it('rejects other suffixes with the exact message', () => {
    for (const name of ['notes.txt', 'notes.md.txt', 'notes.mdx', 'md', 'notes.md.bak']) {
      expect(() => validateFileSelection({ name, size: 1 }), name).toThrow(
        'Choose a .md file.',
      )
    }
  })

  it('accepts exactly 512 KiB (524,288 bytes) and rejects one byte more', () => {
    expect(MAX_FILE_BYTES).toBe(524_288)
    expect(() =>
      validateFileSelection({ name: 'ok.md', size: MAX_FILE_BYTES }),
    ).not.toThrow()
    expect(() =>
      validateFileSelection({ name: 'big.md', size: MAX_FILE_BYTES + 1 }),
    ).toThrow('File too large. Maximum: 512 KiB.')
  })
})

describe('strict UTF-8 decoding (FR-07)', () => {
  it('decodes valid Unicode without replacement characters', () => {
    const text = decodeUtf8(encode('héllo 世界 🎉').buffer as ArrayBuffer)
    expect(text).toBe('héllo 世界 🎉')
    expect(text).not.toContain('\uFFFD')
  })

  it('strips exactly one leading BOM', () => {
    const bytes = new Uint8Array([0xef, 0xbb, 0xbf, ...encode('## New')])
    expect(decodeUtf8(bytes.buffer as ArrayBuffer)).toBe('## New')
  })

  it('strips only one of two leading BOMs', () => {
    const bytes = new Uint8Array([0xef, 0xbb, 0xbf, 0xef, 0xbb, 0xbf, ...encode('x')])
    expect(decodeUtf8(bytes.buffer as ArrayBuffer).startsWith('\uFEFF')).toBe(true)
  })

  it('rejects the invalid byte sequence C3 28', () => {
    expect(() => decodeUtf8(new Uint8Array([0xc3, 0x28]).buffer as ArrayBuffer)).toThrow(
      'Cannot open file: use UTF-8 encoding.',
    )
  })

  it('rejects UTF-16 input rather than accepting replacement characters', () => {
    const utf16 = new Uint8Array([0xff, 0xfe, 0x23, 0x00])
    expect(() => decodeUtf8(utf16.buffer as ArrayBuffer)).toThrow(FileLoadError)
  })
})

describe('loadMarkdownFile', () => {
  it('loads a valid empty file', async () => {
    await expect(loadMarkdownFile(fileFromBytes(new Uint8Array(), 'empty.md'))).resolves.toBe('')
  })

  it('loads exactly 512 KiB', async () => {
    const bytes = new Uint8Array(MAX_FILE_BYTES).fill(0x61)
    const text = await loadMarkdownFile(fileFromBytes(bytes, 'ok.md'))
    expect(text).toHaveLength(MAX_FILE_BYTES)
  })

  it('rejects 512 KiB + 1 before reading', async () => {
    const bytes = new Uint8Array(MAX_FILE_BYTES + 1).fill(0x61)
    await expect(loadMarkdownFile(fileFromBytes(bytes, 'big.md'))).rejects.toMatchObject({
      code: 'size',
      message: 'File too large. Maximum: 512 KiB.',
    })
  })

  it('counts raw bytes, not characters, at the multibyte boundary', async () => {
    // One two-byte 'é' plus ASCII padding: 524,288 bytes is 524,287 characters.
    const atCeiling = encode('é' + 'a'.repeat(MAX_FILE_BYTES - 2))
    expect(atCeiling.byteLength).toBe(MAX_FILE_BYTES)
    const text = await loadMarkdownFile(fileFromBytes(atCeiling, 'multibyte.md'))
    expect(text).toHaveLength(MAX_FILE_BYTES - 1)
    expect(text.startsWith('é')).toBe(true)

    const oneByteMore = encode('é' + 'a'.repeat(MAX_FILE_BYTES - 1))
    expect(oneByteMore.byteLength).toBe(MAX_FILE_BYTES + 1)
    await expect(
      loadMarkdownFile(fileFromBytes(oneByteMore, 'multibyte-big.md')),
    ).rejects.toMatchObject({ code: 'size', message: 'File too large. Maximum: 512 KiB.' })
  })

  it('counts a leading BOM in the ceiling and still strips it after acceptance', async () => {
    const withBom = new Uint8Array(MAX_FILE_BYTES)
    withBom.set([0xef, 0xbb, 0xbf], 0)
    withBom.fill(0x61, 3)
    expect(withBom.byteLength).toBe(MAX_FILE_BYTES)

    const text = await loadMarkdownFile(fileFromBytes(withBom, 'bom.md'))
    expect(text).toHaveLength(MAX_FILE_BYTES - 3)
    expect(text.startsWith('\uFEFF')).toBe(false)

    const bomOverCeiling = new Uint8Array(MAX_FILE_BYTES + 1)
    bomOverCeiling.set([0xef, 0xbb, 0xbf], 0)
    bomOverCeiling.fill(0x61, 3)
    await expect(
      loadMarkdownFile(fileFromBytes(bomOverCeiling, 'bom-big.md')),
    ).rejects.toMatchObject({ code: 'size', message: 'File too large. Maximum: 512 KiB.' })
  })

  it('reports a read failure with the exact message', async () => {
    const hooks: FileLoaderHooks = { failRead: true }
    await expect(loadMarkdownFile(fileFromBytes(encode('x'), 'x.md'), hooks)).rejects.toMatchObject({
      code: 'read',
      message: 'Cannot read this file. Try again.',
    })
  })

  it('holds a read until released (acceptance seam)', async () => {
    let release!: () => void
    const gate = new Promise<void>((resolve) => {
      release = resolve
    })
    const hooks: FileLoaderHooks = {
      holdRead: true,
      waitForReadRelease: () => gate,
    }
    const promise = loadMarkdownFile(fileFromBytes(encode('## held'), 'held.md'), hooks)
    let settled = false
    void promise.then(() => {
      settled = true
    })
    await new Promise((resolve) => setTimeout(resolve, 20))
    expect(settled).toBe(false)
    release()
    await expect(promise).resolves.toBe('## held')
  })
})
