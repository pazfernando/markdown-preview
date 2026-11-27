import { expect, test, type Page } from '@playwright/test'
import {
  gotoApp,
  loadFile,
  previewInnerHtml,
  previewText,
  recordRequests,
  resetHooks,
  setHooks,
} from './helpers'

const SCRIPT_PAYLOAD = '<script>window.__mdpSentinel=1</script>'
const HANDLER_PAYLOAD =
  '<img src="https://example.org/missing" onerror="window.__mdpSentinel=1">'

async function sentinel(page: Page): Promise<number> {
  return page.evaluate(
    () => (window as Window & { __mdpSentinel?: number }).__mdpSentinel ?? 0,
  )
}

async function expectNoForbiddenElements(page: Page): Promise<void> {
  const counts = await page.evaluate(() => {
    const preview = document.getElementById('preview')
    if (preview === null) return { total: -1, ids: 0, handlers: 0 }
    const tags = [
      'script',
      'iframe',
      'object',
      'embed',
      'form',
      'input',
      'button',
      'base',
      'meta',
      'link',
      'style',
      'svg',
      'math',
      'img',
    ]
    let total = 0
    for (const tag of tags) total += preview.querySelectorAll(tag).length
    let ids = 0
    let handlers = 0
    for (const element of Array.from(preview.querySelectorAll('*'))) {
      if (element.hasAttribute('id') || element.hasAttribute('name')) ids += 1
      for (const attribute of Array.from(element.attributes)) {
        if (attribute.name.toLowerCase().startsWith('on')) handlers += 1
      }
    }
    return { total, ids, handlers }
  })
  expect(counts).toEqual({ total: 0, ids: 0, handlers: 0 })
}

test.describe('rendered document safety', () => {
  test('MDP-06: a typed and a file-loaded script tag stay inert literal text', async ({ page }) => {
    await gotoApp(page)
    await page.locator('#editor').fill(SCRIPT_PAYLOAD)
    await expect(page.locator('#preview')).toContainText('<script>')
    await expectNoForbiddenElements(page)
    expect(await sentinel(page)).toBe(0)

    await loadFile(page, 'script.md', Buffer.from(SCRIPT_PAYLOAD, 'utf8'))
    await expect(page.locator('#preview')).toContainText('<script>')
    await expectNoForbiddenElements(page)
    expect(await sentinel(page)).toBe(0)
  })

  test('MDP-07: an onerror image pasted and loaded is inert and makes no request', async ({
    page,
  }) => {
    await gotoApp(page)
    const requests = recordRequests(page)

    await page.locator('#editor').fill(HANDLER_PAYLOAD)
    await page.waitForFunction(() => (document.getElementById('preview')?.textContent ?? '').includes('onerror'))
    await expectNoForbiddenElements(page)
    expect(await sentinel(page)).toBe(0)

    await loadFile(page, 'handler.md', Buffer.from(HANDLER_PAYLOAD, 'utf8'))
    await page.waitForFunction(() => (document.getElementById('preview')?.textContent ?? '').includes('onerror'))
    await expectNoForbiddenElements(page)
    expect(await sentinel(page)).toBe(0)

    expect(requests.filter((request) => request.url.includes('example.org'))).toEqual([])
  })

  test('MDP-08: a javascript: link has no actionable destination and does not navigate', async ({
    page,
  }) => {
    await gotoApp(page)
    const urlBefore = page.url()

    await page.locator('#editor').fill('[run](javascript:window.__mdpSentinel=1)')
    await expect(page.locator('#preview')).toContainText('run')

    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('#preview a')).map((anchor) => anchor.getAttribute('href')),
    )
    expect(hrefs.every((href) => href === null || href.startsWith('#'))).toBe(true)

    await page.locator('#preview p').click()
    await page.waitForTimeout(100)
    expect(page.url()).toBe(urlBefore)
    expect(await sentinel(page)).toBe(0)
  })

  test('MDP-16: simulated hostile parser output is sanitised on the render path', async ({
    page,
  }) => {
    await gotoApp(page)
    const requests = recordRequests(page)
    const urlBefore = page.url()

    const hostile = [
      '<script>window.__mdpSentinel=1</script>',
      '<img src="https://example.org/x.png" onerror="window.__mdpSentinel=1">',
      '<iframe src="https://example.org/"></iframe>',
      '<object data="https://example.org/x"></object><embed src="https://example.org/x">',
      '<form action="https://example.org/"><input name="q"><button>send</button></form>',
      '<svg><script>window.__mdpSentinel=1</script></svg>',
      '<math><mtext><script>window.__mdpSentinel=1</script></mtext></math>',
      '<base href="https://example.org/">',
      '<meta http-equiv="refresh" content="0;url=https://example.org/">',
      '<a href="javascript:window.__mdpSentinel=1">js</a>',
      '<a href="&#106;avascript:window.__mdpSentinel=1">entity js</a>',
      '<a href="data:text/html,<script>alert(1)</script>">data</a>',
      '<div id="editor" name="editor">clobber editor</div>',
      '<p id="preview" name="preview">clobber preview</p>',
    ].join('\n')

    await page.evaluate(() => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement & { __marker?: number }
      editor.__marker = 7
    })

    await setHooks(page, { substituteParserOutput: hostile })
    await page.locator('#editor').fill('trigger hostile parser output')
    await page.waitForFunction(() => document.getElementById('preview')?.childNodes.length !== 0 || !document.getElementById('error')?.hasAttribute('hidden'))

    await expectNoForbiddenElements(page)
    expect(await page.evaluate(() => document.baseURI)).toBe(urlBefore)
    expect(page.url()).toBe(urlBefore)
    expect(await sentinel(page)).toBe(0)
    expect(requests.filter((request) => request.url.includes('example.org'))).toEqual([])

    const controlIntact = await page.evaluate(() => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement & { __marker?: number }
      return editor.__marker === 7 && editor.tagName === 'TEXTAREA'
    })
    expect(controlIntact).toBe(true)

    await resetHooks(page)
  })

  test('MDP-16: a forced post-insertion violation clears the output immediately', async ({
    page,
  }) => {
    await gotoApp(page)
    await setHooks(page, { forcePostInsertionViolation: true })
    await page.locator('#editor').fill('# Inert fixture')

    await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.')
    await expect(page.locator('#preview')).toBeEmpty()
    const html = await previewInnerHtml(page)
    expect(html).toBe('')
    expect(await previewText(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Inert fixture')
    await expect(page.locator('#retry')).toBeVisible()

    await resetHooks(page)
    await page.locator('#retry').click()
    await expect(page.locator('#preview h1')).toHaveText('Inert fixture')
    await expect(page.locator('#error')).toBeHidden()
  })
})
