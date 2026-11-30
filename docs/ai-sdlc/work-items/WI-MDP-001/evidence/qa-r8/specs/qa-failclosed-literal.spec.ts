import { expect, test } from '@playwright/test'
import {
  gotoApp,
  setHooks,
  previewInnerHtml,
  events,
  type AppEvent,
} from '/home/pazfernando/projects/markdown-preview/tests/e2e/helpers'

// QA r8: FR-20 / SEC-06 / MDP-13 fail-closed timing, measured with literal
// deadlines, not only with the mechanism-works claim. For every scenario the
// QA ORACLE-1.2 short bound is "the FR-20 message evaporates?" — never
// appearing at +2,500 ms is a recorded MISS, after which a graceful
// waitVisible further monitors whitout altering agent or CPU state, and check
// the literal two-second deadline using in-page event clocks.
// The in-page delta uses the `input` event timestamp and the `render-error`
// timestamp recorded by the application itself (bridge events), which is the
// deadline the literal requirement measures.

const FR20 = 'Preview unavailable. Your text is kept.'

async function lastInputErrorDelta(page: import('@playwright/test').Page): Promise<number> {
  const list = (await events(page)) as AppEvent[]
  const input = [...list].reverse().find((event) => event.type === 'input')
  const failure = [...list].reverse().find((event) => event.type === 'render-error')
  if (input === undefined || failure === undefined || failure.revision !== input.revision) {
    return -1
  }
  return failure.at - input.at
}

test.describe('FR-20 literal fail-closed timing', () => {
  test('FR-20A: a parsing pipeline that never completes shows FR-20 by the literal 2 s deadline (in page) — deadline: unlock delay that blocks the main thread', async ({
    page,
  }) => {
    test.setTimeout(120_000)
    await gotoApp(page)
    await setHooks(page, { renderNeverCompletes: true })

    const before = Date.now()
    await page.locator('#editor').fill('# Never completes 1')
    let surfaced = false
    try {
      await expect
        .poll(async () => (await page.locator('#error-message').innerText()).length > 0, {
          timeout: 2_500,
          intervals: [2, 5, 25, 100, 250],
        })
        .toBe(true)
      surfaced = true
    } catch {
      // MISS is recorded by the assertion below
    }
    const wall = Date.now() - before
    const errorNow = await page.locator('#error-message').innerText()
    const inPage = await lastInputErrorDelta(page)
    console.log(
      `QA-R8 FR-20A never-completing render: surfaced=${surfaced} wall=${wall} ms, in-page input→render-error=${inPage} ms, error text visible=${errorNow === FR20}`,
    )
    expect(surfaced, 'FR-20 must surface (mechanism works)').toBe(true)
    expect(
      inPage,
      'QA oracle 1.2: in-page input→render-error must be ≤ 2000 ms to satisfy the literal "within 2 seconds" deadline',
    ).toBeLessThanOrEqual(2_000)
    expect(await previewInnerHtml(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Never completes 1')
    await expect(page.locator('#retry')).toBeVisible()
    await setHooks(page, { renderNeverCompletes: false })
  })

  test('FR-20B: an insertion that overruns the deadline fails closed after 2.1 s of injected delay — literal deadline recorded with in-page clock', async ({
    page,
  }) => {
    test.setTimeout(120_000)
    await gotoApp(page)
    await setHooks(page, { insertionDelayMs: 2_100 })

    const before = Date.now()
    await page.locator('#editor').fill('# Late insertion')
    let surfaced = false
    try {
      await expect
        .poll(async () => (await page.locator('#error-message').innerText()).length > 0, {
          timeout: 6_000,
          intervals: [2, 5, 25, 100, 250, 500],
        })
        .toBe(true)
      surfaced = true
    } catch {
      surfaced = surfaced
    }
    const wall = Date.now() - before
    const list = (await events(page)) as AppEvent[]
    const input = [...list].reverse().find((event) => event.type === 'input')
    const failure = [...list].reverse().find((event) => event.type === 'render-error')
    const validated = list.find(
      (event) =>
        event.type === 'validated' && input !== undefined && event.revision === input.revision,
    )
    const inPage =
      input !== undefined && failure !== undefined && failure.revision === input.revision
        ? failure.at - input.at
        : -1
    console.log(
      `QA-R8 FR-20B slow insertion: surfaced=${surfaced} wall=${wall} ms, in-page input→render-error=${inPage} ms, late validated=${validated !== undefined}`,
    )
    expect(surfaced).toBe(true)
    expect(validated).toBeUndefined()
    expect(
      inPage,
      'QA oracle 1.2: late-insertion path must also be evaluated against the literal 2000 ms deadline (FR-20)',
    ).toBeLessThanOrEqual(2_000)
    expect(await previewInnerHtml(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Late insertion')
    await expect(page.locator('#retry')).toBeVisible()
    await setHooks(page, { insertionDelayMs: 0 })
  })

  test('FR-20C: parse-throw does not leak text; Retry after the hook is removed renders current text', async ({
    page,
  }) => {
    test.setTimeout(60_000)
    await gotoApp(page)
    await setHooks(page, { forceParseThrow: true })
    await page.locator('#editor').fill('# Broken')
    await expect(page.locator('#error-message')).toHaveText(FR20)
    expect(await previewInnerHtml(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Broken')

    await setHooks(page, { forceParseThrow: false })
    await page.locator('#retry').click()
    await expect(page.locator('#preview h1')).toHaveText('Broken')
  })

  test('FR-20D: sanitiser-throw fails closed with no unverified DOM in the preview', async ({
    page,
  }) => {
    test.setTimeout(60_000)
    await gotoApp(page)
    await setHooks(page, { forceSanitizeThrow: true })
    await page.locator('#editor').fill('# Sanitiser')
    await expect(page.locator('#error-message')).toHaveText(FR20)
    expect(await previewInnerHtml(page)).toBe('')
    await expect(page.locator('#editor')).toHaveValue('# Sanitiser')
    await setHooks(page, { forceSanitizeThrow: false })
  })
})
