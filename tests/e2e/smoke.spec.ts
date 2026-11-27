import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import { recordRequests, gotoApp, loadFile, CANARY } from './helpers'

test.describe('build and delivery guarantees', () => {
  test('ordinary build contains no test bridge, inline script or inline style', () => {
    const html = readFileSync('dist/index.html', 'utf8')
    const assets = readdirSync('dist/assets')
    const js = assets
      .filter((name) => name.endsWith('.js'))
      .map((name) => readFileSync(join('dist/assets', name), 'utf8'))
      .join('\n')

    expect(html).not.toMatch(/<script(?![^>]*\bsrc=)/i)
    expect(html).not.toContain('style="')
    expect(html).not.toContain('<style')
    expect(js).not.toContain('__mdpTest')
    expect(js).not.toContain('installTestBridge')
    expect(js).not.toContain('XMLHttpRequest')
    expect(js).not.toContain('new WebSocket')
    expect(js).not.toContain('sendBeacon')
  })

  test('served page has a strict CSP without unsafe-inline or unsafe-eval', async ({ page }) => {
    await gotoApp(page)
    const csp = await page
      .locator('meta[http-equiv="Content-Security-Policy"]')
      .getAttribute('content')
    expect(csp).not.toBeNull()
    expect(csp).not.toContain('unsafe-inline')
    expect(csp).not.toContain('unsafe-eval')
    for (const directive of [
      "default-src 'none'",
      "script-src 'self'",
      "style-src 'self'",
      "img-src 'none'",
      "connect-src 'none'",
      "form-action 'none'",
      "base-uri 'none'",
      "object-src 'none'",
    ]) {
      expect(csp).toContain(directive)
    }
  })

  test('CSP blocks an inline script injected into the page', async ({ page }) => {
    await gotoApp(page)
    const executed = await page.evaluate(async () => {
      const script = document.createElement('script')
      script.textContent = 'window.__cspInline = 42'
      document.body.appendChild(script)
      await new Promise((resolve) => setTimeout(resolve, 100))
      return (window as Window & { __cspInline?: number }).__cspInline ?? 0
    })
    expect(executed).toBe(0)
  })

  test('application source contains no network, storage or beacon API', () => {
    const files = readdirSync('src', { recursive: true })
      .filter((entry) => typeof entry === 'string' && entry.endsWith('.ts'))
      .map((entry) => join('src', entry as string))
    const sources = files.map((file) => readFileSync(file, 'utf8')).join('\n')

    for (const forbidden of [
      'fetch(',
      'XMLHttpRequest',
      'WebSocket',
      'EventSource',
      'sendBeacon',
      'navigator.send',
      'localStorage',
      'sessionStorage',
      'indexedDB',
      'document.cookie',
    ]) {
      expect(sources, forbidden).not.toContain(forbidden)
    }
  })

  test('no request is made after load, and canaries never appear in a request (NF-06)', async ({
    page,
  }) => {
    await gotoApp(page)
    const requests = recordRequests(page)

    await page.locator('#editor').fill(`${CANARY}\n\n# Heading`)
    await page.waitForFunction(() => document.querySelector('#preview h1') !== null)

    await loadFile(page, `${CANARY}.md`, Buffer.from(`# ${CANARY}\n`, 'utf8'))
    await page.waitForFunction(
      (canary) => (document.getElementById('preview')?.textContent ?? '').includes(canary),
      CANARY,
    )

    const inlineStyling = await page.evaluate(
      () =>
        document.querySelectorAll('[style]').length +
        document.querySelectorAll('style').length,
    )
    expect(inlineStyling).toBe(0)
    expect(requests).toEqual([])
  })
})
