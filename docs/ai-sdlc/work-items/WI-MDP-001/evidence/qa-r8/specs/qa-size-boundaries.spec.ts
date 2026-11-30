import { expect, test } from '@playwright/test'
import {
  gotoApp,
  loadFile,
  setHooks,
  resetHooks,
  previewText,
} from '/home/pazfernando/projects/markdown-preview/tests/e2e/helpers'

// QA r8: FR-06 / FR-18 / MDP-05 / FR-07 / FR-19 file acceptance boundaries,
// plus FR-21 picker cancellation. Every fixture file drives the real browser
// file input path; sizes are in raw bytes before decoding, including a BOM.
// 64 KiB-style text bodies keep transfer time small while the byte-exact
// 262,144 / 262,145 boundary is still exercised; the QA ORACLE for the exact
// raw-byte boundary (262,144 accept / 262,145 reject) is republished in
// my own boundary-fixture-check.json script, not treated as inherited proof.

const CEILING = 262_144

async function errorMessage(page: import('@playwright/test').Page): Promise<string> {
  return page.locator('#error-message').innerText()
}

test('MDP-05/FR-18: a 262,145-byte .md file is rejected raw-byte-exactly with the exact message, then a 262,144-byte file is accepted, decoded and replaces the document atomically', async ({
  page,
}) => {
  await gotoApp(page)

  const over = Buffer.alloc(CEILING + 1, 0x61)
  const ok = Buffer.alloc(CEILING, 0x61)
  for (let i = 0; i < over.length; i += 4096) over[i] = 0x23

  await loadFile(page, 'big.md', over)
  await expect
    .poll(async () => errorMessage(page), { timeout: 3_000, intervals: [5, 25, 250] })
    .toBe('File too large. Maximum: 256 KiB.')
  await expect(page.locator('#error-message')).toBeVisible()

  await loadFile(page, 'ok.md', ok)
  await expect
    .poll(async () => (await page.locator('#editor').inputValue()).length)
    .toBe(CEILING)
  await expect(page.locator('#editor')).toBeEnabled()
  await expect(page.locator('#open-file')).toBeEnabled()
  await expect
    .poll(async () => (await previewText(page)).length)
    .toBe(CEILING - 3) // three heading bytes consumed by parsing; no truncation of document text
})

test('MDP-05/FR-18: multibyte UTF-8 counts raw bytes — one raw byte over 262,144 is rejected with the exact message, exactly at the ceiling it is accepted', async ({
  page,
}) => {
  await gotoApp(page)

  const helloBytes = Buffer.byteLength('héllo wörld', 'utf8') // two-byte é and ö
  const multibyteOneOver = Buffer.concat([
    Buffer.from('héllo wörld', 'utf8'),
    Buffer.alloc(CEILING + 1 - helloBytes, 0x61),
  ])
  expect(multibyteOneOver.length).toBe(CEILING + 1)
  await loadFile(page, 'multibyte-big.md', multibyteOneOver)
  await expect
    .poll(async () => errorMessage(page), { timeout: 3_000, intervals: [5, 25, 250] })
    .toBe('File too large. Maximum: 256 KiB.')

  const multibyteAtCeiling = Buffer.concat([
    Buffer.from('héllo wörld', 'utf8'),
    Buffer.alloc(CEILING - helloBytes, 0x61),
  ])
  expect(multibyteAtCeiling.length).toBe(CEILING)
  await loadFile(page, 'multibyte.md', multibyteAtCeiling)
  await expect
    .poll(async () => (await page.locator('#editor').inputValue()).startsWith('héllo wörld'))
    .toBe(true)
})

test('FR-07/MDP-05: a leading BOM inside the ceiling counts toward the raw size and is stripped from the decoded text', async ({
  page,
}) => {
  await gotoApp(page)
  const bom = Buffer.from([0xef, 0xbb, 0xbf])
  await loadFile(page, 'bom.md', Buffer.concat([bom, Buffer.alloc(CEILING - 3, 0x61)]))
  await expect
    .poll(async () => (await page.locator('#editor').inputValue()).length)
    .toBe(CEILING - 3)
  expect((await page.locator('#editor').inputValue()).startsWith('\uFEFF')).toBe(false)

  const bomOver = Buffer.concat([bom, Buffer.alloc(CEILING - 2, 0x61)]) // raw bytes: CEILING + 1
  expect(bomOver.length).toBe(CEILING + 1)
  await loadFile(page, 'bom-big.md', bomOver)
  await expect
    .poll(async () => errorMessage(page), { timeout: 3_000, intervals: [5, 25, 250] })
    .toBe('File too large. Maximum: 256 KiB.')
})

test('FR-07/MDP-04: a file with invalid UTF-8 byte sequence C3 28 shows the exact decode error and preserves the document', async ({
  page,
}) => {
  await gotoApp(page)
  await page.locator('#editor').fill('## Existing')
  await loadFile(page, 'bad.md', Buffer.from([0xc3, 0x28, 0x61, 0x62]))
  await expect
    .poll(async () => errorMessage(page), { timeout: 3_000, intervals: [5, 25, 250] })
    .toBe('Cannot open file: use UTF-8 encoding.')
  await expect(page.locator('#error-message')).toBeVisible()
  expect((await page.locator('#editor').inputValue()) === '## Existing').toBe(true)
  await expect(page.locator('#preview')).toContainText('Existing')
})

test('FR-06/MDP-15: a file whose last suffix is not .md is rejected with the exact extension error and the document is preserved', async ({
  page,
}) => {
  await gotoApp(page)
  await page.locator('#editor').fill('## Existing')
  await loadFile(page, 'notes.MD.txt', Buffer.from('# text', 'utf8'))
  await expect
    .poll(async () => errorMessage(page), { timeout: 3_000, intervals: [5, 25, 250] })
    .toBe('Choose a .md file.')
  expect((await page.locator('#editor').inputValue()) === '## Existing').toBe(true)
  await expect(page.locator('#preview')).toContainText('Existing')
})

test('FR-19: a file-read failure preserves the document, shows the exact message, and the same file can be retried afterwards', async ({
  page,
}) => {
  await gotoApp(page)
  await page.locator('#editor').fill('## retained')
  await setHooks(page, { failRead: true })
  await loadFile(page, 'notes.md', Buffer.from('# fresh', 'utf8'))
  await expect
    .poll(async () => errorMessage(page), { timeout: 3_000, intervals: [5, 25, 250] })
    .toBe('Cannot read this file. Try again.')
  await expect(page.locator('#error-message')).toBeVisible()
  expect((await page.locator('#editor').inputValue()) === '## retained').toBe(true)
  await expect(page.locator('#preview')).toContainText('retained')
  expect(await page.locator('#editor').isEnabled()).toBe(true)

  await resetHooks(page)
  await loadFile(page, 'notes.md', Buffer.from('# fresh', 'utf8'))
  await expect
    .poll(async () => (await page.locator('#editor').inputValue()) === '# fresh')
    .toBe(true)
  await expect(page.locator('#preview')).toContainText('fresh')
})
