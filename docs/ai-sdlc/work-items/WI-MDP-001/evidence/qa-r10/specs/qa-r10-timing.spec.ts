// Independent QA probes for WI-MDP-001 r10 — the two deadlines on their own clocks.
// Expected outcomes derived from requirements r9 (HD-MDP-16), before reading
// implementation assertions:
//   - Success clock: a render completing inside 2,000 ms of render start must be
//     ACCEPTED (validated), with no early success-side rejection. In particular, a
//     render released at ~1,995 ms must validate, never render-error.
//   - Success ceiling: a result whose final stage completes after 2,000 ms must NOT
//     be presented as a success (no validated event for that revision).
//   - Failure clock: parsing/sanitisation throw, a never-completing render, a
//     post-2,000 ms completion, or a synchronous blocked insertion must surface
//     FR-20 ("Preview unavailable. Your text is kept."), clear the preview, keep
//     editor text and expose Retry within 5,000 ms of render-start, never sooner
//     than proceed without a failure (i.e. for a never-completing render the
//     failure must not complete before 5,000 ms; the watchdog commits at ~4,990 ms
//     by design and this must still be measured, not assumed).
//   - Retry uses current editor text.
import { expect, test, type Page } from '@playwright/test'
import {
  bridgeState,
  failClock,
  gotoApp,
  log,
  releaseRender,
  resetHooks,
  setHooks,
} from './qa-lib'

async function profile(page: Page): Promise<void> {
  await gotoApp(page)
}

test('FR-20 (parse throw): failure state within 5,000 ms; cleared preview; Retry recovers', async ({
  page,
}) => {
  await profile(page)
  await setHooks(page, { forceParseThrow: true })
  await page.locator('#editor').fill('# Broken parse')
  await expect(page.locator('#error-message')).toHaveText(
    'Preview unavailable. Your text is kept.',
    { timeout: 3_000 },
  )
  const clock = await failClock(page)
  log(`parse-throw render-start->render-error: ${clock.renderStartToFailure.toFixed(2)} ms`)
  expect(clock.renderStartToFailure).toBeGreaterThanOrEqual(0)
  expect(clock.renderStartToFailure).toBeLessThan(5_000)
  await expect(page.locator('#preview')).toBeEmpty()
  await expect(page.locator('#editor')).toHaveValue('# Broken parse')
  await expect(page.locator('#retry')).toBeVisible()

  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toHaveText('Broken parse')
})

test('FR-20 (never completes): failure at the ~4,990 ms watchdog commit, inside 5,000 ms and never before 5,000 ms minus lead', async ({
  page,
}) => {
  await profile(page)
  await setHooks(page, { renderNeverCompletes: true })
  await page.locator('#editor').fill('# Never')
  await expect(page.locator('#error-message')).toHaveText(
    'Preview unavailable. Your text is kept.',
    { timeout: 6_000 },
  )
  const clock = await failClock(page)
  log(`never-completing render-start->render-error: ${clock.renderStartToFailure.toFixed(2)} ms`)
  expect(clock.renderStartToFailure).toBeGreaterThan(4_000)
  expect(clock.renderStartToFailure).toBeLessThan(5_000)
  await expect(page.locator('#preview')).toBeEmpty()
  await expect(page.locator('#editor')).toHaveValue('# Never')
  await expect(page.locator('#retry')).toBeVisible()
  await expect(page.locator('#error-message')).toHaveText(
    'Preview unavailable. Your text is kept.',
  )
  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toHaveText('Never')
})

test('FR-03/FR-05 success-side boundary: held render released ~1,995 ms is ACCEPTED with validated before 2,000 ms', async ({
  page,
}) => {
  test.setTimeout(300_000)
  await profile(page)
  await page.locator('#editor').fill('# Tolerance base')
  await expect(page.locator('#preview h1')).toHaveText('Tolerance base')
  const base = (await bridgeState(page)).revision

  await setHooks(page, { holdRenderAtRevision: base + 1 })
  await page.locator('#editor').fill('# Held until 1995 ms')
  await page.waitForFunction(
    (revision) => window.__mdpTest.events.some(
      (event) => event.type === 'render-start' && event.revision === revision,
    ),
    base + 1,
  )
  await page.evaluate(async (revision) => {
    const start = [...window.__mdpTest.events]
      .reverse()
      .find((event) => event.type === 'render-start' && event.revision === revision)
    while (performance.now() - start.at < 1_995) {
      await new Promise((resolve) => setTimeout(resolve, 2))
    }
    window.__mdpTest.releaseRender()
  }, base + 1)
  await page.waitForTimeout(300)
  const r10 = await page.evaluate((revision) => {
    const kept = window.__mdpTest.events.filter((event) => event.revision === revision)
    const startEv = kept.find((event) => event.type === 'render-start')
    const validated = kept.find((event) => event.type === 'validated')
    const error = kept.find((event) => event.type === 'render-error')
    return {
      validatedAt: validated?.at ?? null,
      startAt: startEv?.at ?? null,
      validated: validated ?? null,
      error: error ?? null,
      deltaValidated: startEv && validated ? validated.at - startEv.at : null,
      messageVisible: !(document.getElementById('error') as HTMLElement).hidden,
      heading: document.querySelector('#preview h1')?.textContent ?? null,
    }
  }, base + 1)
  log(
    `r3-10 boundary: startMs=${r10.startAt?.toFixed(1)} validated=${r10.validated !== null} ` +
      `render-error=${r10.error !== null} validatedDelta=${r10.deltaValidated?.toFixed(1)}ms ` +
      `messageVisible=${r10.messageVisible}`,
  )
  expect(r10.validated, 'a render completing inside 2,000 ms must be accepted').not.toBeNull()
  expect(r10.error, 'no render-error may fire for a render accepted inside the budget').toBeNull()
  expect(r10.deltaValidated).not.toBeNull()
  expect(r10.deltaValidated as number).toBeLessThan(2_000)
  expect(r10.messageVisible).toBe(false)
  expect(r10.heading).toBe('Held until 1995 ms')
  await expect(page.locator('#editor')).toHaveValue('# Held until 1995 ms')
  await resetHooks(page)
})

test('FR-03/FR-20 success ceiling: held render released ~2,100 ms is REJECTED (no validated) and fails inside 5,000 ms', async ({
  page,
}) => {
  test.setTimeout(300_000)
  await profile(page)
  await page.locator('#editor').fill('# Boundary base')
  await expect(page.locator('#preview h1')).toHaveText('Boundary base')
  const base = (await bridgeState(page)).revision

  await setHooks(page, { holdRenderAtRevision: base + 1 })
  await page.locator('#editor').fill('# Held past deadline')
  await page.waitForFunction(
    (revision) => window.__mdpTest.events.some(
      (event) => event.type === 'render-start' && event.revision === revision,
    ),
    base + 1,
  )
  await page.evaluate(async (revision) => {
    const start = [...window.__mdpTest.events]
      .reverse()
      .find((event) => event.type === 'render-start' && event.revision === revision)
    while (performance.now() - start.at < 2_100) {
      await new Promise((resolve) => setTimeout(resolve, 2))
    }
    window.__mdpTest.releaseRender()
  }, base + 1)
  await page.waitForTimeout(400)
  const r10 = await page.evaluate((revision) => {
    const kept = window.__mdpTest.events.filter((event) => event.revision === revision)
    const startEv = kept.find((event) => event.type === 'render-start')
    const error = kept.find((event) => event.type === 'render-error')
    const validated = kept.find((event) => event.type === 'validated')
    return {
      validated, error, startAt: startEv?.at ?? null,
      deltaError: startEv && error ? error.at - startEv.at : null,
    }
  }, base + 1)
  log(
    `r3-11 boundary: validated=${r10.validated !== null} render-error=${r10.error !== null} ` +
      `errorDelta=${r10.deltaError?.toFixed(1)}ms`,
  )
  expect(r10.validated, 'a render completing after 2,000 ms must never be a success').toBeUndefined()
  expect(r10.error).not.toBeNull()
  expect(r10.deltaError).not.toBeNull()
  expect(r10.deltaError as number).toBeLessThan(5_000)
  expect(r10.deltaError as number).toBeGreaterThan(2_000)
  await expect(page.locator('#preview')).toBeEmpty()
  await expect(page.locator('#editor')).toHaveValue('# Held past deadline')
  await expect(page.locator('#retry')).toBeVisible()
  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toHaveText('Held past deadline')
})

test('FR-20 (synchronous 2,100 ms blocked-thread insertion): rejected as success; FR-20 inside 5,000 ms', async ({
  page,
}) => {
  test.setTimeout(300_000)
  await profile(page)
  await setHooks(page, { insertionDelayMs: 2_100 })
  await page.locator('#editor').fill('# Late insertion')
  await expect(page.locator('#error-message')).toHaveText(
    'Preview unavailable. Your text is kept.',
    { timeout: 6_000 },
  )
  const r10 = await page.evaluate(() => {
    const list = window.__mdpTest.events
    const start = [...list].reverse().find((event) => event.type === 'render-start')
    const failure = [...list].reverse().find((event) => event.type === 'render-error')
    const validated = [...list].reverse().find((event) => event.type === 'validated')
    return {
      validated: validated ?? null,
      delta: start && failure && start.revision === failure.revision
        ? failure.at - start.at
        : -1,
    }
  })
  log(`blocked-thread 2,100 ms: validated=${r10.validated !== null} render-start->render-error=${r10.delta}`)
  expect(r10.validated, 'the late result must not be presented as current').toBeNull()
  expect(r10.delta).toBeGreaterThan(2_000)
  expect(r10.delta).toBeLessThan(5_000)
  await expect(page.locator('#preview')).toBeEmpty()
  await expect(page.locator('#editor')).toHaveValue('# Late insertion')
  await expect(page.locator('#retry')).toBeVisible()

  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toHaveText('Late insertion')
})

test('FR-20 blocked-thread literal failure timing: three independent samples stay inside 5,000 ms', async ({
  page,
}) => {
  test.setTimeout(600_000)
  await profile(page)
  const samples: number[] = []
  for (let round = 0; round < 3; round += 1) {
    await setHooks(page, { insertionDelayMs: 2_100 })
    await page.locator('#editor').fill(`# Blocked sample ${round}`)
    await expect(page.locator('#error-message')).toHaveText(
      'Preview unavailable. Your text is kept.',
      { timeout: 6_000 },
    )
    const delta = await page.evaluate(() => {
      const list = window.__mdpTest.events
      const start = [...list].reverse().find((event) => event.type === 'render-start')
      const failure = [...list].reverse().find((event) => event.type === 'render-error')
      return start && failure && start.revision === failure.revision
        ? failure.at - start.at
        : -1
    })
    log(`blocked-thread sample ${round}: ${delta.toFixed(1)} ms`)
    expect(delta).toBeGreaterThan(2_000)
    expect(delta).toBeLessThan(5_000)
    samples.push(delta)
    await resetHooks(page)
    await page.locator('#retry').click()
    await expect(page.locator('#preview h1')).toHaveText(`Blocked sample ${round}`)
  }
  const worst = Math.max(...samples)
  log(`blocked-thread worst of 3: ${worst.toFixed(1)} ms (budget 5,000 ms)`)
})
