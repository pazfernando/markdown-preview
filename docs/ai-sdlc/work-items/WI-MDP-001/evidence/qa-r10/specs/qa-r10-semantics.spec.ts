// Independent QA probes — Markdown semantics and safe-input handling
// (FR-09–17; MDP-01/06/07/08/09/12). Expected outcomes come from the FR table
// in requirements r9 (the HD-MDP-04 decided features) and the HD-MDP-01 escape
// resolution; the thematic separator and tables/nested lists are NOT asserted
// (explicitly outside the guaranteed scope; recorded as exclusions).
import { expect, test, type Page } from '@playwright/test'
import { previewHtml, sentinel, gotoApp, log, setHooks, resetHooks } from './qa-lib'
import { startNetworkMonitor, readRequests } from './qa-r10-lib'

async function profile(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await gotoApp(page)
}

async function render(page: Page, markdown: string): Promise<void> {
  await page.locator('#editor').fill(markdown)
}

test('MDP-12/FR-09–15: each decided syntax feature produces its specified semantic output', async ({
  page,
}) => {
  await profile(page)

  await render(page, '# One\n## Two\n### Three\n#### Four\n##### Five\n###### Six')
  for (let level = 1; level <= 6; level += 1) {
    await expect(page.locator(`#preview h${level}`)).toHaveText(
      ['One', 'Two', 'Three', 'Four', 'Five', 'Six'][level - 1],
    )
  }

  await render(page, 'First paragraph.\n\nSecond paragraph.')
  await expect(page.locator('#preview p')).toHaveCount(2)
  await expect(page.locator('#preview p').first()).toHaveText('First paragraph.')
  await expect(page.locator('#preview p').nth(1)).toHaveText('Second paragraph.')

  await render(page, 'Line one\nLine two')
  await expect(page.locator('#preview')).toContainText('Line two')
  const soft = await page.locator('#preview p').first().textContent()
  expect(soft).toContain('Line one')
  expect(soft).toContain('Line two')
  await expect(page.locator('#preview p')).toHaveCount(1)

  await render(page, '*emphasis* and **strong**')
  await expect(page.locator('#preview em')).toHaveText('emphasis')
  await expect(page.locator('#preview strong')).toHaveText('strong')
  const emphasisHtml = await page.locator('#preview p').first().textContent()
  expect(emphasisHtml).not.toContain('*')

  await render(page, '- alpha\n- beta')
  await expect(page.locator('#preview ul li')).toHaveCount(2)
  await expect(page.locator('#preview ul li').first()).toHaveText('alpha')

  await render(page, '1. first\n2. second')
  await expect(page.locator('#preview ol li')).toHaveCount(2)
  const ordered = await page.locator('#preview ol li').allTextContents()
  expect(ordered).toEqual(['first', 'second'])

  await render(page, '> quoted words')
  await expect(page.locator('#preview blockquote')).toContainText('quoted words')

  await render(page, 'inline `code span` here')
  await expect(page.locator('#preview p code')).toHaveText('code span')

  await render(page, '```\nline one\nline two\n```')
  const fenced = await page.locator('#preview pre code').textContent()
  expect(fenced).toContain('line one')
  expect(fenced).toContain('line two')
  expect(fenced).toContain('\n')

  await render(page, '```html\n<script>alert(1)</script>\n```')
  await expect(page.locator('#preview pre code')).toContainText('<script>')
  const fencedHtml = (await page.locator('#preview pre code').textContent()) ?? ''
  expect(fencedHtml).toContain('<script>')
  expect(await page.locator('#preview script')).toHaveCount(0)

  // Degenerate inline-backtick prose (not a valid CommonMark fence) is FR-17
  // fallback behaviour: readable and inert, no crash. Recorded as an observation,
  // not a named-syntax assertion.
  await render(page, 'Fenced keeps ```html\n<script>alert(1)</script>\n``` literal')
  await expect(page.locator('#preview')).toContainText('alert(1)')
  expect(await page.locator('#preview script')).toHaveCount(0)

  await render(page, '[Example](https://example.org)')
  const link = page.locator('#preview a')
  await expect(link).toHaveText('Example')
  expect(await link.getAttribute('href')).toBe('https://example.org/')

  await render(page, '![diagram](https://example.org/a.png)')
  await expect(page.locator('#preview')).toContainText('diagram')
  expect(await page.locator('#preview img')).toHaveCount(0)
  const requests = await readRequests(await startNetworkMonitor(page))
  expect(requests.filter((r) => r.url.includes('example.org/a.png'))).toHaveLength(0)

  await render(page, 'an unmatched ` backtick')
  await expect(page.locator('#preview p').first()).toContainText('an unmatched ` backtick')
  log('semantics: all decided features rendered as specified; unmatched backtick literal.')
})

test('FR-17: unsupported syntax (table-like pipe row) stays readable text and does not crash', async ({
  page,
}) => {
  await profile(page)
  await render(page, '| col a | col b |\n| --- | --- |')
  await expect(page.locator('#preview')).toContainText('col a')
  const text = (await page.locator('#preview').textContent()) ?? ''
  expect(text).toContain('col a')
  await expect(page.locator('#preview table')).toHaveCount(0)
  await expect(page.locator('#error')).toBeHidden()
})

test('MDP-09/FR-16: empty editor and zero-byte file produce no document nodes and the hint', async ({
  page,
}) => {
  await profile(page)
  await render(page, '# Temporary')
  await expect(page.locator('#preview h1')).toHaveText('Temporary')
  await page.locator('#editor').fill('')
  await expect(page.locator('#empty-hint')).toBeVisible()
  expect(await page.locator('#preview').evaluate((el) => el.children.length)).toBe(0)

  await page
    .locator('#file-input')
    .setInputFiles({ name: 'empty.md', mimeType: 'text/markdown', buffer: Buffer.alloc(0) })
  await expect(page.locator('#editor')).toHaveValue('')
  await expect(page.locator('#empty-hint')).toBeVisible()
  expect(await page.locator('#preview').evaluate((el) => el.children.length)).toBe(0)
})

test('MDP-06/SEC-02: typed and file-loaded <script> stay literal and inert; sentinel stays zero', async ({
  page,
}) => {
  await profile(page)
  const monitor = await startNetworkMonitor(page)
  await render(page, '<script>window.__mdpSentinel=1</script>')
  await expect(page.locator('#preview')).toContainText('<script>window.__mdpSentinel=1</script>')
  expect(await page.locator('#preview script')).toHaveCount(0)
  expect(await sentinel(page)).toBe(0)

  await page
    .locator('#file-input')
    .setInputFiles({
      name: 'script.md',
      mimeType: 'text/markdown',
      buffer: Buffer.from('<script>window.__mdpSentinel=1</script>', 'utf8'),
    })
  await expect(page.locator('#editor')).toHaveValue('<script>window.__mdpSentinel=1</script>')
  expect(await page.locator('#preview script')).toHaveCount(0)
  expect(await sentinel(page)).toBe(0)
  const requests = await readRequests(monitor)
  expect(requests.filter((r) => !r.url.includes('127.0.0.1'))).toHaveLength(0)
})

test('MDP-07: pasted <img onerror> is literal and inert; no image request; no handler', async ({
  page,
}) => {
  await profile(page)
  const monitor = await startNetworkMonitor(page)
  const markup = '<img src="https://example.org/missing" onerror="window.__mdpSentinel=1">'
  await render(page, markup)
  await expect(page.locator('#preview')).toContainText('<img')
  expect(await page.locator('#preview img')).toHaveCount(0)
  expect(await sentinel(page)).toBe(0)
  await page.waitForTimeout(400)
  const requests = await readRequests(monitor)
  expect(requests.filter((r) => r.url.includes('example.org'))).toHaveLength(0)
})

test('MDP-08/SEC-04: dangerous link destinations are neutralised with the link text preserved', async ({
  page,
}) => {
  await profile(page)
  const monitor = await startNetworkMonitor(page)
  await render(page, '[run](javascript:window.__mdpSentinel=1)')
  // SEC-04 requires neutralisation (no actionable dangerous destination) with the
  // readable text preserved. The renderer may keep a de-fanged anchor or reduce
  // the construct to plain text; both satisfy the criterion, neither may produce
  // a javascript: destination or navigate.
  await expect(page.locator('#preview')).toContainText('run')
  const danger = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('#preview a'))
    return {
      dangerousHref: anchors.some((a) =>
        /javascript:|vbscript:|data:|file:/i.test(a.getAttribute('href') ?? ''),
      ),
      anchorCount: anchors.length,
    }
  })
  expect(danger.dangerousHref).toBe(false)
  await page.locator('#preview').click()
  await page.waitForTimeout(300)
  expect(await sentinel(page)).toBe(0)
  expect(page.url()).not.toContain('javascript')

  await render(page, '[click](JaVaScRiPt&#58;window.__mdpSentinel=1)')
  await expect(page.locator('#preview')).toContainText('click')
  const obfuscated = await page.evaluate(() =>
    Array.from(document.querySelectorAll('#preview a')).some((a) =>
      /javascript:/i.test(a.getAttribute('href') ?? ''),
    ),
  )
  expect(obfuscated).toBe(false)
  await page.locator('#preview').click()
  expect(await sentinel(page)).toBe(0)

  await render(page, '[ok](  https://example.org/valid  )\n\n[bad](vbscript:alert(1))\n\n[bad2](file:///etc/passwd)')
  await expect(page.locator('#preview a')).toHaveText('ok')
  const hrefs = await page.locator('#preview a').evaluateAll((links) =>
    links.map((l) => (l as HTMLAnchorElement).getAttribute('href')),
  )
  log(`mixed destination hrefs: ${JSON.stringify(hrefs)}`)
  expect(hrefs.some((href) => /javascript:|vbscript:|data:|file:/i.test(href ?? ''))).toBe(false)
  const valid = hrefs.filter((href) => href !== null)
  expect(valid).toContain('https://example.org/valid')
  await expect(page.locator('#preview')).toContainText('[bad](vbscript:alert(1))')
  await expect(page.locator('#preview')).toContainText('[bad2](file:///etc/passwd)')
  expect(await sentinel(page)).toBe(0)
  const requests = await readRequests(monitor)
  expect(requests.filter((r) => r.url.includes('example.org'))).toHaveLength(0)
})

test('FR-20 states: sanitisation throw and invalid result both fail closed to the 5 s failure state', async ({
  page,
}) => {
  for (const hook of [{ forceSanitizeThrow: true }, { forceSanitizeInvalid: true }]) {
    await profile(page)
    await setHooks(page, hook)
    await page.locator('#editor').fill('# Sanitiser failure')
    await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.', {
      timeout: 6_000,
    })
    await expect(page.locator('#preview')).toBeEmpty()
    await expect(page.locator('#editor')).toHaveValue('# Sanitiser failure')
    await expect(page.locator('#retry')).toBeVisible()
    await resetHooks(page)
    await page.locator('#retry').click()
    await expect(page.locator('#preview h1')).toHaveText('Sanitiser failure')
  }
})
