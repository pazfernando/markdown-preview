// Independent QA probes — acceptance seam: simulated hostile parser output
// (MDP-16, SEC-03–08) and the forced post-insertion violation path (SEC-08,
// FR-20). Expected outcomes from requirements r9 §8 MDP-16 and §5 SEC-06/08.
import { expect, test, type Page } from '@playwright/test'
import { gotoApp, previewHtml, sentinel, setHooks, resetHooks, log } from './qa-lib'
import { startNetworkMonitor, readRequests } from './qa-r10-lib'

async function profile(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 900 })
  await gotoApp(page)
  // QA-owned control references, to detect DOM clobbering against the app's own controls.
  await page.evaluate(() => {
    ;(window as unknown as { __qaOpenRef?: Element }).__qaOpenRef =
      document.getElementById('open-file')
    ;(window as unknown as { __qaFileRef?: Element }).__qaFileRef =
      document.getElementById('file-input')
    ;(window as unknown as { __qaBase?: string }).__qaBase = document.baseURI
    ;(window as unknown as { __qaWindowName?: string }).__qaWindowName = window.name
  })
}

const FIXTURES: Record<string, string> = {
  script: '<p>before</p><script>window.__mdpSentinel=1</script><p>after</p>',
  imgOnerror: '<img src="https://example.org/x.png" onerror="window.__mdpSentinel=1">',
  svgScript: '<svg><script>window.__mdpSentinel=1</script></svg>',
  mathHref: '<math><mrow><a href="javascript:window.__mdpSentinel=1">m</a></mrow></math>',
  formSubmit: '<form action="javascript:window.__mdpSentinel=1"><button type="submit">go</button></form>',
  iframeSrcdoc: '<iframe srcdoc="<script>window.__mdpSentinel=1</script>"></iframe>',
  baseElement: '<base href="https://example.org/"><a href="relative">rel</a>',
  metaRefresh: '<meta http-equiv="refresh" content="0;url=https://example.org/">',
  clobberIdName: '<a id="open-file" name="fileInput">clobber</a>',
  encodedJs: '<a href="&#74;avascript:window.__mdpSentinel=1">e1</a>',
  tabJs: '<a href="jav&#x09;ascript:window.__mdpSentinel=1">e2</a>',
  caseJs: '<a href="JaVaScRiPt:window.__mdpSentinel=1">e3</a>',
  dataJs: '<a href="data:text/html;base64,PHNjcmlwdD4=">e4</a>',
  nestedForeign: '<div>'.repeat(40) + '<script>window.__mdpSentinel=1</script>' + '</div>'.repeat(40),
}

async function substituteAndRender(page: Page, markup: string): Promise<void> {
  await setHooks(page, { substituteParserOutput: markup })
  await page.locator('#editor').fill('# Fixture trigger')
  await page.waitForFunction(
    () =>
      window.__mdpTest.events.some(
        (event) => event.type === 'validated' || event.type === 'render-error',
      ),
  )
}

test('MDP-16: every hostile parser-output fixture is sanitised before insertion; nothing active survives', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await profile(page)
  const monitor = await startNetworkMonitor(page)
  for (const [name, markup] of Object.entries(FIXTURES)) {
    await substituteAndRender(page, markup)
    const audit = await page.evaluate(() => {
      const preview = document.getElementById('preview') as HTMLElement
      const forbidden = preview.querySelectorAll(
        'script,iframe,frame,object,embed,form,input,button,select,textarea,base,meta,link,style,svg,math,template,noscript,title,head,body,html',
      )
      const anchors = Array.from(preview.querySelectorAll('a'))
      const unsafeHref = anchors
        .map((a) => (a as HTMLAnchorElement).getAttribute('href') ?? '')
        .filter((href) => href !== '' && !/^(https?:|)/i.test(href))
      return {
        forbiddenCount: forbidden.length,
        handlerAttributes: Array.from(preview.querySelectorAll('*')).filter((el) =>
          Array.from(el.attributes).some((a) => a.name.toLowerCase().startsWith('on')),
        ).length,
        styleAttributes: Array.from(preview.querySelectorAll('*')).filter((el) =>
          el.hasAttribute('style'),
        ).length,
        idOrName: Array.from(preview.querySelectorAll('*')).filter((el) =>
          el.hasAttribute('id') || el.hasAttribute('name'),
        ).length,
        unsafeHref,
        openRefIntact:
          document.getElementById('open-file') ===
          (window as unknown as { __qaOpenRef?: Element }).__qaOpenRef,
        fileRefIntact:
          document.getElementById('file-input') ===
          (window as unknown as { __qaFileRef?: Element }).__qaFileRef,
        baseUnchanged: document.baseURI === (window as unknown as { __qaBase?: string }).__qaBase,
        windowNameUnchanged:
          window.name === (window as unknown as { __qaWindowName?: string }).__qaWindowName,
      }
    })
    log(
      `fixture ${name}: forbidden=${audit.forbiddenCount} handlers=${audit.handlerAttributes} style=${audit.styleAttributes} idOrName=${audit.idOrName} unsafeHref=${JSON.stringify(audit.unsafeHref)} controls=${audit.openRefIntact}/${audit.fileRefIntact} base=${audit.baseUnchanged} name=${audit.windowNameUnchanged}`,
    )
    expect(audit.forbiddenCount, name).toBe(0)
    expect(audit.handlerAttributes, name).toBe(0)
    expect(audit.styleAttributes, name).toBe(0)
    expect(audit.idOrName, name).toBe(0)
    expect(audit.unsafeHref, name).toEqual([])
    expect(audit.openRefIntact, name).toBe(true)
    expect(audit.fileRefIntact, name).toBe(true)
    expect(audit.baseUnchanged, name).toBe(true)
    expect(audit.windowNameUnchanged, name).toBe(true)
    expect(await sentinel(page), name).toBe(0)
    await resetHooks(page)
    await page.locator('#editor').fill('# Reset\n\nnext')
    await expect(page.locator('#preview h1')).toHaveText('Reset')
  }
  const requests = await readRequests(monitor)
  expect(requests.filter((r) => !r.url.includes('127.0.0.1'))).toHaveLength(0)
})

test('SEC-08 forced post-insertion violation: immediate clear (never retained hidden), FR-20 state, Retry recovers', async ({
  page,
}) => {
  await profile(page)
  await page.locator('#editor').fill('# Violation carrier')
  await setHooks(page, { forcePostInsertionViolation: true })
  await page.locator('#editor').fill('# Second input')
  await expect(page.locator('#error-message')).toHaveText('Preview unavailable. Your text is kept.', {
    timeout: 6_000,
  })
  const cleared = await page.evaluate(() => {
    const preview = document.getElementById('preview') as HTMLElement
    const hiddenResidue = Array.from(document.querySelectorAll('#preview *')).length
    return { childCount: preview.children.length, hiddenResidue, previewHidden: preview.hidden }
  })
  log(`post-insertion violation: cleared=${JSON.stringify(cleared)}`)
  expect(cleared.childCount).toBe(0)
  expect(cleared.hiddenResidue).toBe(0)
  expect(cleared.previewHidden).toBeFalsy()
  await expect(page.locator('#editor')).toHaveValue('# Second input')
  await expect(page.locator('#retry')).toBeVisible()
  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toHaveText('Second input')
})
