// Independent QA probes for FR-20/SEC-06/08 fail-closed timing and the
// watchdog-lead tolerance window. Expected outcomes from requirements r8:
// a failure, violation or never-completing render must stop being shown as
// current with the FR-20 message within 2,000 ms measured ON ITS OWN CLOCK
// (render-start -> render-error); an editor render that completes inside
// 2,000 ms must be accepted, not failed early.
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

test('FR-20 (parse throws): FR-20 within 2,000 ms on the render-start clock; recovery by Retry', async ({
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
  expect(clock.renderStartToFailure).toBeLessThan(2_000)
  await expect(page.locator('#preview')).toBeEmpty()
  await expect(page.locator('#editor')).toHaveValue('# Broken parse')
  await expect(page.locator('#retry')).toBeVisible()

  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toHaveText('Broken parse')
})

test('FR-20 (never completes): failure within 2,000 ms but measured early by the 10 ms watchdog lead', async ({
  page,
}) => {
  await profile(page)
  await setHooks(page, { renderNeverCompletes: true })
  await page.locator('#editor').fill('# Never')
  await expect(page.locator('#error-message')).toHaveText(
    'Preview unavailable. Your text is kept.',
    { timeout: 3_000 },
  )
  const clock = await failClock(page)
  log(`never-completing render-start->render-error: ${clock.renderStartToFailure.toFixed(2)} ms`)
  expect(clock.renderStartToFailure).toBeGreaterThan(1_000)
  expect(clock.renderStartToFailure).toBeLessThan(2_000)
  await expect(page.locator('#preview')).toBeEmpty()
  await expect(page.locator('#editor')).toHaveValue('# Never')
  await resetHooks(page)
})

test('FR-20 literal timing (blocked-thread frame): 2,100 ms synchronous insertion must surface FR-20 within 2,000 ms', async ({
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
  const clock = await failClock(page)
  log(
    `synchronous 2,100 ms insertion render-start->render-error: ${clock.renderStartToFailure.toFixed(2)} ms (budget 2,000; known blocked-thread gap)`,
  )
  // Literal criterion: this MUST be within 2,000 ms. The current implementation
  // surfaces it only after the blocked thread returns (~2,10x ms). Recorded as
  // the executed violation of the literal fail-closed budget (no
  // expected-failure inversion: enforcement is asserted again below).
  expect(clock.renderStartToFailure).toBeLessThan(2_000)

  await resetHooks(page)
})

test('FR-20/SEC-08 enforcement on the blocked-thread frame succeeds even though literal timing lapses', async ({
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
  const state = await page.evaluate(() => {
    const bridge = window.__mdpTest
    const input = [...bridge.events].reverse().find((event) => event.type === 'input')
    return {
      validated: bridge.events.some(
        (event) => event.type === 'validated' && input !== undefined && event.revision === input.revision,
      ),
      renderError: bridge.events.some(
        (event) => event.type === 'render-error' && input !== undefined && event.revision === input.revision,
      ),
    }
  })
  log(
    `blocked-thread frame enforcement: validated=${state.validated} renderError=${state.renderError}; preview cleared, editor kept`,
  )
  expect(state.validated).toBe(false)
  expect(state.renderError).toBe(true)
  await expect(page.locator('#preview')).toBeEmpty()
  await expect(page.locator('#editor')).toHaveValue('# Late insertion')
  await expect(page.locator('#retry')).toBeVisible()

  await resetHooks(page)
  await page.locator('#retry').click()
  await expect(page.locator('#preview h1')).toHaveText('Late insertion')
})

test('FR-20 retry loop repeats the same literal behaviour (second sample of the blocked thread)', async ({
  page,
}) => {
  test.setTimeout(300_000)
  await profile(page)
  for (let round = 0; round < 3; round += 1) {
    await setHooks(page, { insertionDelayMs: 2_100 })
    await page.locator('#editor').fill(`# Late insertion ${round}`)
    await expect(page.locator('#error-message')).toHaveText(
      'Preview unavailable. Your text is kept.',
      { timeout: 6_000 },
    )
    const clock = await failClock(page)
    log(`blocked-thread repeat ${round}: render-start->render-error ${clock.renderStartToFailure.toFixed(2)} ms`)
    await resetHooks(page)
  }
})

test('FR-20/FR-03 tolerance window: a held render released inside 2,000 ms must complete, not fail at 1,990 ms', async ({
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
  await page.waitForTimeout(250)
  const clock = await failClock(page)
  const success = await page.evaluate((revision) => {
    const kept = window.__mdpTest.events.filter((event) => event.revision === revision)
    return {
      validated: kept.find((event) => event.type === 'validated') ?? null,
      error: kept.find((event) => event.type === 'render-error') ?? null,
    }
  }, base + 1)
  log(
    `release at ~1,995 ms: validated=${success.validated !== null} render-error=${success.error !== null}; message=${(await bridgeState(page)).error !== null}`,
  )
  // Literal requirement: the render completes inside 2,000 ms, so FR-03 applies
  // and the output must be accepted. The implementation's 1,990 ms watchdog lead
  // rejects it first. Executed violation of the success-side condition.
  expect(success.validated, 'render completing at <2,000 ms must be accepted').not.toBeNull()
  await resetHooks(page)
})

test('FR-03/FR-22: a held render released before the lead window completes and is accepted', async ({
  page,
}) => {
  test.setTimeout(300_000)
  await profile(page)
  await page.locator('#editor').fill('# Tolerance base 2')
  await expect(page.locator('#preview h1')).toHaveText('Tolerance base 2')
  const base = (await bridgeState(page)).revision

  await setHooks(page, { holdRenderAtRevision: base + 1 })
  await page.locator('#editor').fill('# Held until 1500 ms')
  await page.waitForFunction(
    (revision) => window.__mdpTest.events.some(
      (event) => event.type === 'render-start' && event.revision === revision,
    ),
    base + 1,
  )
  await releaseRender(page)
  await expect(page.locator('#preview h1')).toHaveText('Held until 1500 ms')
  await resetHooks(page)
})

test('FR-22/MDP-14: a delayed older render cannot overwrite a newer result', async ({ page }) => {
  await profile(page)
  await page.locator('#editor').fill('# First')
  await expect(page.locator('#preview h1')).toHaveText('First')
  const base = (await bridgeState(page)).revision

  await setHooks(page, { holdRenderAtRevision: base + 1 })
  await page.locator('#editor').fill('# Held')
  await page.waitForFunction(
    (revision) => window.__mdpTest.events.some(
      (event) => event.type === 'render-start' && event.revision === revision,
    ),
    base + 1,
  )
  await page.locator('#editor').fill('# Latest')
  await expect(page.locator('#preview h1')).toHaveText('Latest')
  await releaseRender(page)
  await page.waitForTimeout(200)
  await expect(page.locator('#preview h1')).toHaveText('Latest')
  await expect(page.locator('#preview')).not.toContainText('Held')
  await resetHooks(page)
})
