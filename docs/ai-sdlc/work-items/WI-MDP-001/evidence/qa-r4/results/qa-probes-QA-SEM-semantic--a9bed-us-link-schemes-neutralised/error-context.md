# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa-probes.spec.ts >> QA-SEM: semantic output >> semantic: dangerous-link-schemes-neutralised
- Location: qa-probes.spec.ts:368:5

# Error details

```
Error: missing expected semantics in dangerous-link-schemes-neutralised

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "<a ",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - heading "Markdown Preview" [level=1] [ref=e3]
    - button "Open .md file" [ref=e4] [cursor=pointer]
    - button [aria-hidden] [ref=e5]
  - main [ref=e6]:
    - generic [ref=e7]:
      - heading "Markdown source" [level=2] [ref=e8]
      - textbox "Markdown source" [ref=e9]: "[x](javascript:alert(1)) and [y](data:text/html,hi)"
    - generic [ref=e10]:
      - heading "Preview" [level=2] [ref=e11]
      - region "Preview" [ref=e12]:
        - paragraph [ref=e13]: "[x](javascript:alert(1)) and [y](data:text/html,hi)"
```

# Test source

```ts
  282 |       name: 'reference-link-first-definition-wins',
  283 |       source: '[x][ref]\n\n[ref]: https://example.org/first\n\n[ref]: https://example.org/second',
  284 |       expectContains: ['href="https://example.org/first"'],
  285 |       expectNotContains: ['example.org/second'],
  286 |     },
  287 |     {
  288 |       name: 'reference-link-case-insensitive-label',
  289 |       source: '[Link][My REF]\n\n[my ref]: https://example.org/case',
  290 |       expectContains: ['href="https://example.org/case"', '>Link</a>'],
  291 |       expectNotContains: [],
  292 |     },
  293 |     {
  294 |       name: 'undefined-reference-stays-literal',
  295 |       source: 'A [broken][nope] reference.',
  296 |       expectContains: ['[broken][nope]'],
  297 |       expectNotContains: ['href="https'],
  298 |     },
  299 |     {
  300 |       name: 'simple-unordered-list',
  301 |       source: '- alpha\n- beta\n- gamma',
  302 |       expectContains: ['<ul>', '<li>alpha</li>', '<li>beta</li>', '<li>gamma</li>', '</ul>'],
  303 |       expectNotContains: [],
  304 |     },
  305 |     {
  306 |       name: 'simple-ordered-list',
  307 |       source: '1. one\n2. two\n3. three',
  308 |       expectContains: ['<ol>', '<li>one</li>', '<li>two</li>', '<li>three</li>', '</ol>'],
  309 |       expectNotContains: [],
  310 |     },
  311 |     {
  312 |       name: 'loose-list-paragraphs',
  313 |       source: '- alpha\n\n- beta',
  314 |       expectContains: ['<ul>', 'alpha', 'beta'],
  315 |       expectNotContains: [],
  316 |     },
  317 |     {
  318 |       name: 'list-not-nested-out-of-scope',
  319 |       source: '- alpha\n  - nested\n- beta',
  320 |       expectContains: ['<li>'],
  321 |       expectNotContains: ['<script'],
  322 |     },
  323 |     {
  324 |       name: 'heading-levels',
  325 |       source: '# H1\n\n## H2\n\n### H3',
  326 |       expectContains: ['<h1>H1</h1>', '<h2>H2</h2>', '<h3>H3</h3>'],
  327 |       expectNotContains: [],
  328 |     },
  329 |     {
  330 |       name: 'emphasis-and-strong',
  331 |       source: 'This is *italic* and **bold** text.',
  332 |       expectContains: ['<em>italic</em>', '<strong>bold</strong>'],
  333 |       expectNotContains: ['<em><strong'],
  334 |     },
  335 |     {
  336 |       name: 'blockquote',
  337 |       source: '> quoted text',
  338 |       expectContains: ['<blockquote>', 'quoted text'],
  339 |       expectNotContains: [],
  340 |     },
  341 |     {
  342 |       name: 'fenced-code',
  343 |       source: '```\nconst x = 1\n```',
  344 |       expectContains: ['<pre>', '<code>'],
  345 |       expectNotContains: ['<script'],
  346 |     },
  347 |     {
  348 |       name: 'inline-code',
  349 |       source: 'Use `md_preview()` inline.',
  350 |       expectContains: ['<code>md_preview()</code>'],
  351 |       expectNotContains: [],
  352 |     },
  353 |     {
  354 |       name: 'raw-html-escaped-as-text',
  355 |       source: '<img src=x onerror=alert(1)> and <script>alert(2)</script>',
  356 |       expectContains: ['<img', 'alert(1)'],
  357 |       expectNotContains: ['<img', '<script'],
  358 |     },
  359 |     {
  360 |       name: 'dangerous-link-schemes-neutralised',
  361 |       source: '[x](javascript:alert(1)) and [y](data:text/html,hi)',
  362 |       expectContains: ['<a '],
  363 |       expectNotContains: ['javascript:', 'data:text/html'],
  364 |     },
  365 |   ]
  366 | 
  367 |   for (const c of cases) {
  368 |     test(`semantic: ${c.name}`, async ({ page }) => {
  369 |       await gotoApp(page)
  370 |       // No throttle: semantics, not timing. Small inputs render synchronously.
  371 |       await editorInput(page, c.source)
  372 |       const rev = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state().revision)
  373 |       await waitForEvent(page, 'validated', rev)
  374 |       await page.waitForTimeout(50)
  375 |       const html = await page.locator('#preview').evaluate((el) => el.innerHTML)
  376 |       const text = await page.locator('#preview').evaluate((el) => el.textContent ?? '')
  377 |       const missing = c.expectContains.filter((needle) => !html.includes(needle))
  378 |       const forbidden = c.expectNotContains.filter((needle) => html.includes(needle))
  379 |       console.log(
  380 |         `SEM ${c.name} missing=${JSON.stringify(missing)} forbidden=${JSON.stringify(forbidden)} html=${JSON.stringify(html.slice(0, 400))}`,
  381 |       )
> 382 |       expect(missing, `missing expected semantics in ${c.name}`).toEqual([])
      |                                                                  ^ Error: missing expected semantics in dangerous-link-schemes-neutralised
  383 |       expect(forbidden, `forbidden content in ${c.name}`).toEqual([])
  384 |       expect(text.length).toBeGreaterThan(0)
  385 |     })
  386 |   }
  387 | })
  388 | 
  389 | // ---------------------------------------------------------------------------
  390 | // 4. Cancellation and stale-render probes
  391 | // ---------------------------------------------------------------------------
  392 | 
  393 | test.describe('QA-CANCEL: cancellation and freshness', () => {
  394 |   test('file picker cancellation is a no-op (FR-21)', async ({ page }) => {
  395 |     await gotoApp(page)
  396 |     await editorInput(page, 'Existing document text.')
  397 |     const rev = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state().revision)
  398 |     await waitForEvent(page, 'validated', rev)
  399 |     const editorValueBefore = await page.locator('#editor').inputValue()
  400 |     // Synthetic seam: the real native picker cannot be driven by automation;
  401 |     // dispatch the DOM 'cancel' event the browser fires on the input element.
  402 |     await page.evaluate(() => {
  403 |       const input = document.getElementById('file-input') as HTMLInputElement
  404 |       input.dispatchEvent(new Event('cancel', { bubbles: true }))
  405 |     })
  406 |     await page.waitForTimeout(200)
  407 |     const state = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state())
  408 |     const editorValueAfter = await page.locator('#editor').inputValue()
  409 |     console.log(`CANCEL picker state=${JSON.stringify(state)} editorUnchanged=${editorValueBefore === editorValueAfter}`)
  410 |     expect(state.busy).toBe(false)
  411 |     expect(state.error).toBeNull()
  412 |     expect(editorValueAfter).toBe(editorValueBefore)
  413 |     // App remains usable afterwards.
  414 |     const rev2 = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state().revision)
  415 |     await editorInput(page, 'After cancellation.')
  416 |     await waitForEvent(page, 'validated', rev2 + 1)
  417 |   })
  418 | 
  419 |   test('older render never overwrites newer (FR-22) under held render', async ({ page }) => {
  420 |     await gotoApp(page)
  421 |     const w = await bridge(page)
  422 |     await editorInput(page, 'FIRST-VERSION')
  423 |     let rev = await w.evaluate((b) => b.state().revision)
  424 |     // Hold the render for this revision.
  425 |     await w.evaluate((b) => {
  426 |       b.hooks.holdRenderAtRevision = b.state().revision
  427 |     })
  428 |     // The first render is held before insertion; type a second, newer text.
  429 |     await editorInput(page, 'SECOND-VERSION')
  430 |     const rev2 = await w.evaluate((b) => b.state().revision)
  431 |     // Release the held older render.
  432 |     await w.evaluate((b) => {
  433 |       b.hooks.holdRenderAtRevision = null
  434 |       b.releaseRender()
  435 |     })
  436 |     await page.waitForTimeout(300)
  437 |     await waitForEvent(page, 'validated', rev2)
  438 |     const text = await page.locator('#preview').textContent()
  439 |     const events = await w.evaluate((b) => b.events)
  440 |     console.log(`CANCEL stale events=${JSON.stringify(events.slice(-6))}`)
  441 |     console.log(`CANCEL stale finalPreview=${JSON.stringify(text)}`)
  442 |     expect(text).toContain('SECOND-VERSION')
  443 |     expect(rev2).toBeGreaterThan(rev)
  444 |   })
  445 | 
  446 |   test('rapid successive edits converge on the latest content (FR-03/FR-22)', async ({ page }) => {
  447 |     await gotoApp(page)
  448 |     await throttle(page)
  449 |     const w = await bridge(page)
  450 |     for (const text of ['EDIT-A', 'EDIT-B', 'EDIT-C', 'EDIT-D', 'EDIT-E']) {
  451 |       await editorInput(page, text)
  452 |     }
  453 |     const rev = await w.evaluate((b) => b.state().revision)
  454 |     await waitForEvent(page, 'validated', rev, 30_000)
  455 |     const text = await page.locator('#preview').textContent()
  456 |     console.log(`CANCEL rapid final=${JSON.stringify(text)}`)
  457 |     expect(text).toContain('EDIT-E')
  458 |     expect(text).not.toContain('EDIT-A')
  459 |   })
  460 | })
  461 | 
```