# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa-failclosed.spec.ts >> FR-20/FR-03 tolerance window: a held render released inside 2,000 ms must complete, not fail at 1,990 ms
- Location: docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/specs/qa-failclosed.spec.ts:143:1

# Error details

```
Error: render completing at <2,000 ms must be accepted

expect(received).not.toBeNull()

Received: null
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - heading "Markdown Preview" [level=1] [ref=e3]
    - button "Open .md file" [ref=e4] [cursor=pointer]
    - button [aria-hidden] [ref=e5]
  - main [ref=e6]:
    - generic [ref=e7]:
      - heading "Markdown source" [level=2] [ref=e8]
      - textbox "Markdown source" [active] [ref=e9]: "# Held until 1995 ms"
    - generic [ref=e10]:
      - heading "Preview" [level=2] [ref=e11]
      - region "Preview" [ref=e12]
      - alert [ref=e13]:
        - paragraph [ref=e14]: Preview unavailable. Your text is kept.
        - button "Retry" [ref=e15] [cursor=pointer]
```

# Test source

```ts
  84  | 
  85  |   await resetHooks(page)
  86  | })
  87  | 
  88  | test('FR-20/SEC-08 enforcement on the blocked-thread frame succeeds even though literal timing lapses', async ({
  89  |   page,
  90  | }) => {
  91  |   test.setTimeout(300_000)
  92  |   await profile(page)
  93  |   await setHooks(page, { insertionDelayMs: 2_100 })
  94  |   await page.locator('#editor').fill('# Late insertion')
  95  |   await expect(page.locator('#error-message')).toHaveText(
  96  |     'Preview unavailable. Your text is kept.',
  97  |     { timeout: 6_000 },
  98  |   )
  99  |   const state = await page.evaluate(() => {
  100 |     const bridge = window.__mdpTest
  101 |     const input = [...bridge.events].reverse().find((event) => event.type === 'input')
  102 |     return {
  103 |       validated: bridge.events.some(
  104 |         (event) => event.type === 'validated' && input !== undefined && event.revision === input.revision,
  105 |       ),
  106 |       renderError: bridge.events.some(
  107 |         (event) => event.type === 'render-error' && input !== undefined && event.revision === input.revision,
  108 |       ),
  109 |     }
  110 |   })
  111 |   log(
  112 |     `blocked-thread frame enforcement: validated=${state.validated} renderError=${state.renderError}; preview cleared, editor kept`,
  113 |   )
  114 |   expect(state.validated).toBe(false)
  115 |   expect(state.renderError).toBe(true)
  116 |   await expect(page.locator('#preview')).toBeEmpty()
  117 |   await expect(page.locator('#editor')).toHaveValue('# Late insertion')
  118 |   await expect(page.locator('#retry')).toBeVisible()
  119 | 
  120 |   await resetHooks(page)
  121 |   await page.locator('#retry').click()
  122 |   await expect(page.locator('#preview h1')).toHaveText('Late insertion')
  123 | })
  124 | 
  125 | test('FR-20 retry loop repeats the same literal behaviour (second sample of the blocked thread)', async ({
  126 |   page,
  127 | }) => {
  128 |   test.setTimeout(300_000)
  129 |   await profile(page)
  130 |   for (let round = 0; round < 3; round += 1) {
  131 |     await setHooks(page, { insertionDelayMs: 2_100 })
  132 |     await page.locator('#editor').fill(`# Late insertion ${round}`)
  133 |     await expect(page.locator('#error-message')).toHaveText(
  134 |       'Preview unavailable. Your text is kept.',
  135 |       { timeout: 6_000 },
  136 |     )
  137 |     const clock = await failClock(page)
  138 |     log(`blocked-thread repeat ${round}: render-start->render-error ${clock.renderStartToFailure.toFixed(2)} ms`)
  139 |     await resetHooks(page)
  140 |   }
  141 | })
  142 | 
  143 | test('FR-20/FR-03 tolerance window: a held render released inside 2,000 ms must complete, not fail at 1,990 ms', async ({
  144 |   page,
  145 | }) => {
  146 |   test.setTimeout(300_000)
  147 |   await profile(page)
  148 |   await page.locator('#editor').fill('# Tolerance base')
  149 |   await expect(page.locator('#preview h1')).toHaveText('Tolerance base')
  150 |   const base = (await bridgeState(page)).revision
  151 | 
  152 |   await setHooks(page, { holdRenderAtRevision: base + 1 })
  153 |   await page.locator('#editor').fill('# Held until 1995 ms')
  154 |   await page.waitForFunction(
  155 |     (revision) => window.__mdpTest.events.some(
  156 |       (event) => event.type === 'render-start' && event.revision === revision,
  157 |     ),
  158 |     base + 1,
  159 |   )
  160 |   await page.evaluate(async (revision) => {
  161 |     const start = [...window.__mdpTest.events]
  162 |       .reverse()
  163 |       .find((event) => event.type === 'render-start' && event.revision === revision)
  164 |     while (performance.now() - start.at < 1_995) {
  165 |       await new Promise((resolve) => setTimeout(resolve, 2))
  166 |     }
  167 |     window.__mdpTest.releaseRender()
  168 |   }, base + 1)
  169 |   await page.waitForTimeout(250)
  170 |   const clock = await failClock(page)
  171 |   const success = await page.evaluate((revision) => {
  172 |     const kept = window.__mdpTest.events.filter((event) => event.revision === revision)
  173 |     return {
  174 |       validated: kept.find((event) => event.type === 'validated') ?? null,
  175 |       error: kept.find((event) => event.type === 'render-error') ?? null,
  176 |     }
  177 |   }, base + 1)
  178 |   log(
  179 |     `release at ~1,995 ms: validated=${success.validated !== null} render-error=${success.error !== null}; message=${(await bridgeState(page)).error !== null}`,
  180 |   )
  181 |   // Literal requirement: the render completes inside 2,000 ms, so FR-03 applies
  182 |   // and the output must be accepted. The implementation's 1,990 ms watchdog lead
  183 |   // rejects it first. Executed violation of the success-side condition.
> 184 |   expect(success.validated, 'render completing at <2,000 ms must be accepted').not.toBeNull()
      |                                                                                    ^ Error: render completing at <2,000 ms must be accepted
  185 |   await resetHooks(page)
  186 | })
  187 | 
  188 | test('FR-03/FR-22: a held render released before the lead window completes and is accepted', async ({
  189 |   page,
  190 | }) => {
  191 |   test.setTimeout(300_000)
  192 |   await profile(page)
  193 |   await page.locator('#editor').fill('# Tolerance base 2')
  194 |   await expect(page.locator('#preview h1')).toHaveText('Tolerance base 2')
  195 |   const base = (await bridgeState(page)).revision
  196 | 
  197 |   await setHooks(page, { holdRenderAtRevision: base + 1 })
  198 |   await page.locator('#editor').fill('# Held until 1500 ms')
  199 |   await page.waitForFunction(
  200 |     (revision) => window.__mdpTest.events.some(
  201 |       (event) => event.type === 'render-start' && event.revision === revision,
  202 |     ),
  203 |     base + 1,
  204 |   )
  205 |   await releaseRender(page)
  206 |   await expect(page.locator('#preview h1')).toHaveText('Held until 1500 ms')
  207 |   await resetHooks(page)
  208 | })
  209 | 
  210 | test('FR-22/MDP-14: a delayed older render cannot overwrite a newer result', async ({ page }) => {
  211 |   await profile(page)
  212 |   await page.locator('#editor').fill('# First')
  213 |   await expect(page.locator('#preview h1')).toHaveText('First')
  214 |   const base = (await bridgeState(page)).revision
  215 | 
  216 |   await setHooks(page, { holdRenderAtRevision: base + 1 })
  217 |   await page.locator('#editor').fill('# Held')
  218 |   await page.waitForFunction(
  219 |     (revision) => window.__mdpTest.events.some(
  220 |       (event) => event.type === 'render-start' && event.revision === revision,
  221 |     ),
  222 |     base + 1,
  223 |   )
  224 |   await page.locator('#editor').fill('# Latest')
  225 |   await expect(page.locator('#preview h1')).toHaveText('Latest')
  226 |   await releaseRender(page)
  227 |   await page.waitForTimeout(200)
  228 |   await expect(page.locator('#preview h1')).toHaveText('Latest')
  229 |   await expect(page.locator('#preview')).not.toContainText('Held')
  230 |   await resetHooks(page)
  231 | })
  232 | 
```