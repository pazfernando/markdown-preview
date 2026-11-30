// Independent QA probes — privacy, reload and connectivity (MDP-17, NF-06/07/08).
// Expected outcomes from requirements r9: no request may carry document content
// or the canary; reload starts empty with no persistent draft; open-page
// connectivity loss keeps local actions working. Fresh offline reload has NO
// guaranteed outcome and is excluded rather than asserted.
import { expect, test, type Page } from '@playwright/test'
import { gotoApp, previewHtml, log, setHooks, resetHooks } from './qa-lib'
import { CANARY, startNetworkMonitor, readRequests } from './qa-r10-lib'

async function profile(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await gotoApp(page)
}

test('MDP-17/NF-06: no request carries the canary through type/paste/load/render-error/retry', async ({
  page,
}) => {
  test.setTimeout(300_000)
  await profile(page)
  const monitor = await startNetworkMonitor(page)

  await page.locator('#editor').fill(`${CANARY} typed document`)
  await expect(page.locator('#preview p').first()).toContainText(CANARY)

  // Paste the canary (value-assignment paste path).
  await page.locator('#editor').fill(`${CANARY} pasted document`)
  await expect(page.locator('#preview p').first()).toContainText(CANARY)

  // Load a canary-named file with canary content.
  await page
    .locator('#file-input')
    .setInputFiles({
      name: `canary-${CANARY}.md`,
      mimeType: 'text/markdown',
      buffer: Buffer.from(`# ${CANARY} in file`, 'utf8'),
    })
  await expect(page.locator('#preview h1')).toContainText(CANARY)

  // Force a render failure and retry with the canary still in the editor.
  await setHooks(page, { forceParseThrow: true })
  await page.locator('#editor').fill(`# ${CANARY} failing render`)
  await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.')
  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toContainText(CANARY)

  const requests = await readRequests(monitor)
  const offenders = requests.filter(
    (r) =>
      r.url.includes(CANARY) ||
      r.url.includes('canary') ||
      (!r.url.includes('127.0.0.1') && !r.url.startsWith('data:')),
  )
  log(`privacy: ${requests.length} requests observed after load; offenders=${offenders.length}`)
  expect(offenders).toEqual([])
})

test('NF-07/DEC-01: reload starts empty and no persistent draft store exists', async ({ page }) => {
  await profile(page)
  await page.locator('#editor').fill(`${CANARY} draft before reload`)
  await expect(page.locator('#preview p').first()).toContainText(CANARY)
  await page.reload()
  await expect(page.locator('#editor')).toHaveValue('')
  await expect(page.locator('#empty-hint')).toBeVisible()
  const stores = await page.evaluate(async () => ({
    cookies: document.cookie,
    localStorage: localStorage.length,
    sessionStorage: sessionStorage.length,
    indexedDb: (await indexedDB.databases()).length,
    cacheKeys: (await caches.keys()).length,
  }))
  log(`privacy stores after reload: ${JSON.stringify(stores)}`)
  expect(stores.cookies).toBe('')
  expect(stores.localStorage).toBe(0)
  expect(stores.sessionStorage).toBe(0)
  expect(stores.indexedDb).toBe(0)
})

test('NF-08: with the open page offline, editing, preview and local file loading continue', async ({
  page,
}) => {
  test.setTimeout(300_000)
  await profile(page)
  const monitor = await startNetworkMonitor(page)
  await page.context().setOffline(true)
  await page.locator('#editor').fill('# Offline editing works')
  await expect(page.locator('#preview h1')).toHaveText('Offline editing works')
  await page
    .locator('#file-input')
    .setInputFiles({
      name: 'offline.md',
      mimeType: 'text/markdown',
      buffer: Buffer.from('## Offline file', 'utf8'),
    })
  await expect(page.locator('#editor')).toHaveValue('## Offline file')
  await expect(page.locator('#preview h2')).toHaveText('Offline file')
  const requests = await readRequests(monitor)
  expect(requests.filter((r) => !r.url.includes('127.0.0.1'))).toHaveLength(0)
  await page.context().setOffline(false)
})
