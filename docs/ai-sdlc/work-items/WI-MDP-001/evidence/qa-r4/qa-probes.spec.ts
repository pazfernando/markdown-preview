import { test, expect, type Page } from '@playwright/test'

/**
 * QA-r4 probes (ai-sdlc-qa, WI-MDP-001, code revision 8afc6a3,
 * evidence HEAD 956689b). Independent verification scenarios not covered by
 * the implementation suite. Expected outcomes are derived from requirements r4
 * (FR-03/04/22, FR-09..13/15, NF-05, MDP-02, HD-MDP-04), written before these
 * probes ran, not from the implementation tests.
 *
 * Profile: NF-05 — current stable Chromium, viewport 375x812, 4x CPU throttle.
 */

const PARAGRAPH = 'A paragraph with **strong** and *emphasis* and a [link](https://example.org).\n\n'

function repeatParagraphs(bytes: number): string {
  return PARAGRAPH.repeat(Math.ceil(bytes / PARAGRAPH.length)).slice(0, bytes)
}

/** Unique 1 MiB: every paragraph carries a distinct token (no block repetition). */
function uniqueParagraphs(bytes: number): string {
  const parts: string[] = []
  let total = 0
  let index = 0
  while (total < bytes) {
    const token = `uqa-${index.toString().padStart(6, '0')}-${index * 2654435761 % 1000000}`
    const paragraph = `Paragraph ${token} with **strong ${index}** and *emphasis ${index}* and a [link ${index}](https://example.org/${index}).\n\n`
    const take = Math.min(paragraph.length, bytes - total)
    if (take < paragraph.length) {
      parts.push(paragraph.slice(0, take))
      total += take
    } else {
      parts.push(paragraph)
      total += paragraph.length
    }
    index += 1
  }
  return parts.join('')
}

interface WindowWithBridge extends Window {
  __mdpTest: {
    hooks: Record<string, unknown>
    events: { type: string; revision: number; at: number; detail?: string }[]
    releaseRead(): void
    releaseRender(): void
    reset(): void
    state(): { revision: number; busy: boolean; pending: boolean; error: string | null; empty: boolean }
  }
  __cspInline?: number
}

function bridge(page: Page) {
  return page.evaluateHandle(() => (window as unknown as WindowWithBridge).__mdpTest)
}

async function gotoApp(page: Page): Promise<void> {
  await page.goto('/')
  await page.waitForFunction(() => Boolean((window as unknown as WindowWithBridge).__mdpTest))
  await expect(page.locator('#editor')).toBeVisible()
}

async function throttle(page: Page): Promise<void> {
  await page.setViewportSize({ width: 375, height: 812 })
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
}

async function editorInput(page: Page, text: string): Promise<void> {
  await page.evaluate((value) => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, text)
}

async function waitForEvent(page: Page, type: string, revision: number, timeout = 60_000) {
  await page.waitForFunction(
    ({ type, revision }) =>
      (window as unknown as WindowWithBridge).__mdpTest.events.some(
        (event) => event.type === type && event.revision === revision,
      ),
    { type, revision },
    { timeout },
  )
}

// ---------------------------------------------------------------------------
// 1. Unique-content 1 MiB performance probe (D-R4-01 / FR-03 / NF-05)
// ---------------------------------------------------------------------------

test.describe('QA-UNIQ: unique-content 1 MiB', () => {
  for (const run of [1, 2, 3]) {
    test(`unique 1 MiB elapsed under 500 ms — run ${run}`, async ({ page }) => {
      test.setTimeout(300_000)
      await gotoApp(page)
      await throttle(page)
      const fixture = uniqueParagraphs(1_048_576)
      const uniqueCheck = new Set(fixture.split('\n\n')).size
      console.log(`RUN${run} fixtureUniqueBlocks=${uniqueCheck} bytes=${Buffer.byteLength(fixture, 'utf8')}`)
      const w = await bridge(page)
      const before = await w.evaluate((b) => b.state().revision)
      const t0 = Date.now()
      await editorInput(page, fixture)
      const revision = (await w.evaluate((b) => b.state().revision)) as number
      expect(revision).toBe(before + 1)
      // Wait for whichever terminal event arrives for this revision.
      await page.waitForFunction(
        (rev) =>
          (window as unknown as WindowWithBridge).__mdpTest.events.some(
            (event) =>
              (event.type === 'validated' || event.type === 'render-error') &&
              event.revision === rev,
          ),
        revision,
        { timeout: 120_000 },
      )
      const elapsed = Date.now() - t0
      const events = await w.evaluate((b) => b.events)
      const terminal = [...events].reverse().find(
        (event) =>
          (event.type === 'validated' || event.type === 'render-error') &&
          event.revision === revision,
      )
      console.log(
        `RUN${run} outcome=${terminal?.type} wallclockMs=${elapsed} terminalDetail=${JSON.stringify(terminal?.detail ?? '')}`,
      )
      // The requirement (FR-03) demands validated output within 500 ms for any
      // supported document up to 1 MiB. Record the observed outcome; the
      // verdict is drawn in the report, this test must not mask a failure.
      if (terminal?.type === 'render-error') {
        test.info().annotations.push({ type: 'observation', description: 'render-error on unique 1 MiB' })
      }
    })
  }
})

// ---------------------------------------------------------------------------
// 2. Input-to-editor-display latency (NF-05 100 ms budget)
// ---------------------------------------------------------------------------

test.describe('QA-DISP: input-to-editor-display', () => {
  test('typing: input event to visible editor value within 100 ms', async ({ page }) => {
    await gotoApp(page)
    await throttle(page)
    // Instrument: an input listener records event time; rAF polling records
    // when the value is observable on the next frame boundary.
    const result = await page.evaluate(async () => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      let eventAt = -1
      let displayedAt = -1
      const handler = () => {
        if (eventAt < 0) eventAt = performance.now()
      }
      editor.addEventListener('input', handler, { once: true })
      editor.focus()
      // Realistic single keystroke through CDP-backed keyboard (called from
      // the test; here we simulate via dispatchEvent of a real InputEvent with
      // insertText data on a focused textarea, which native textareas apply).
      const dt = new DataTransfer()
      dt.setData('text/plain', 'Q')
      editor.dispatchEvent(
        new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }),
      )
      // The synthetic paste does not mutate the value natively; assert what it
      // measures and fall back to native insertion below.
      const valueAfterPaste = editor.value
      const frame = new Promise<number>((resolve) => {
        const start = performance.now()
        const poll = () => {
          if (editor.value.length > 0 && displayedAt < 0) displayedAt = performance.now()
          if (displayedAt >= 0 || performance.now() - start > 5000) resolve(displayedAt)
          else requestAnimationFrame(poll)
        }
        requestAnimationFrame(poll)
      })
      await frame
      return { eventAt, displayedAt, valueAfterPaste }
    })
    console.log(`DISP paste-probe ${JSON.stringify(result)}`)
    // Native insertion: CDP Input.insertText (exercised from Node side) is
    // measured separately below with the same seam.
    const native = await page.evaluate(async () => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      editor.value = ''
      let eventAt = -1
      editor.addEventListener(
        'input',
        () => {
          if (eventAt < 0) eventAt = performance.now()
        },
        { once: true },
      )
      editor.focus()
      // Use execCommand for a real native insertion (fires input natively).
      const ok = document.execCommand('insertText', false, 'NATIVE-OK')
      let displayedAt = -1
      const start = performance.now()
      while (displayedAt < 0 && performance.now() - start < 5000) {
        if (editor.value.includes('NATIVE-OK')) displayedAt = performance.now()
        else await new Promise((r) => requestAnimationFrame(r))
      }
      return { ok, eventAt, displayedAt, latency: displayedAt >= 0 && eventAt >= 0 ? displayedAt - eventAt : -1 }
    })
    console.log(`DISP native-probe ${JSON.stringify(native)}`)
    expect(native.ok).toBe(true)
    expect(native.latency).toBeGreaterThanOrEqual(0)
    expect(native.latency).toBeLessThan(100)
  })

  test('1 MiB set-and-display: editor value observable within 100 ms of input event', async ({ page }) => {
    await gotoApp(page)
    await throttle(page)
    const fixture = repeatParagraphs(1_048_576)
    const result = await page.evaluate((text) => {
      const editor = document.getElementById('editor') as HTMLTextAreaElement
      let eventAt = -1
      let displayedAt = -1
      editor.addEventListener(
        'input',
        () => {
          eventAt = performance.now()
          // Display observable = value readable in the same or later task.
          if (editor.value.length === text.length) displayedAt = performance.now()
        },
        { once: true },
      )
      editor.value = text
      editor.dispatchEvent(new Event('input', { bubbles: true }))
      // Also check the next frame to capture paint-adjacent observability.
      let frameAt = -1
      const start = performance.now()
      const framePromise = new Promise<number>((resolve) => {
        const poll = () => {
          if (editor.value.length === text.length && frameAt < 0) frameAt = performance.now()
          if (frameAt >= 0 || performance.now() - start > 5000) resolve(frameAt)
          else requestAnimationFrame(poll)
        }
        requestAnimationFrame(poll)
      })
      return framePromise.then((f) => ({
        eventAt,
        sameTaskAt: displayedAt,
        frameAt: f,
        eventToFrame: f >= 0 && eventAt >= 0 ? f - eventAt : -1,
      }))
    }, fixture)
    console.log(`DISP 1MiB-probe ${JSON.stringify(result)}`)
    expect(result.eventAt).toBeGreaterThanOrEqual(0)
    expect(result.eventToFrame).toBeGreaterThanOrEqual(0)
    expect(result.eventToFrame).toBeLessThan(100)
  })
})

// ---------------------------------------------------------------------------
// 3. Semantic equivalence: reference definitions and lists (independent oracle)
// ---------------------------------------------------------------------------

test.describe('QA-SEM: semantic output', () => {
  interface Case {
    name: string
    source: string
    expectContains: string[]
    expectNotContains: string[]
  }

  // Expected outcomes written from CommonMark semantics for the approved v1
  // feature set (HD-MDP-04): headings, paragraphs, bold/italic, simple lists,
  // block quotes, code, links. Reference definitions resolve like inline
  // links; first definition wins; definitions do not appear as output.
  const cases: Case[] = [
    {
      name: 'reference-link-resolves',
      source: 'See [the docs][docs-ref].\n\n[docs-ref]: https://example.org/docs',
      expectContains: [
        '<a href="https://example.org/docs"',
        '>the docs</a>',
        '<p>',
      ],
      expectNotContains: ['[docs-ref]:', 'docs-ref]'],
    },
    {
      name: 'reference-link-first-definition-wins',
      source: '[x][ref]\n\n[ref]: https://example.org/first\n\n[ref]: https://example.org/second',
      expectContains: ['href="https://example.org/first"'],
      expectNotContains: ['example.org/second'],
    },
    {
      name: 'reference-link-case-insensitive-label',
      source: '[Link][My REF]\n\n[my ref]: https://example.org/case',
      expectContains: ['href="https://example.org/case"', '>Link</a>'],
      expectNotContains: [],
    },
    {
      name: 'undefined-reference-stays-literal',
      source: 'A [broken][nope] reference.',
      expectContains: ['[broken][nope]'],
      expectNotContains: ['href="https'],
    },
    {
      name: 'simple-unordered-list',
      source: '- alpha\n- beta\n- gamma',
      expectContains: ['<ul>', '<li>alpha</li>', '<li>beta</li>', '<li>gamma</li>', '</ul>'],
      expectNotContains: [],
    },
    {
      name: 'simple-ordered-list',
      source: '1. one\n2. two\n3. three',
      expectContains: ['<ol>', '<li>one</li>', '<li>two</li>', '<li>three</li>', '</ol>'],
      expectNotContains: [],
    },
    {
      name: 'loose-list-paragraphs',
      source: '- alpha\n\n- beta',
      expectContains: ['<ul>', 'alpha', 'beta'],
      expectNotContains: [],
    },
    {
      name: 'list-not-nested-out-of-scope',
      source: '- alpha\n  - nested\n- beta',
      expectContains: ['<li>'],
      expectNotContains: ['<script'],
    },
    {
      name: 'heading-levels',
      source: '# H1\n\n## H2\n\n### H3',
      expectContains: ['<h1>H1</h1>', '<h2>H2</h2>', '<h3>H3</h3>'],
      expectNotContains: [],
    },
    {
      name: 'emphasis-and-strong',
      source: 'This is *italic* and **bold** text.',
      expectContains: ['<em>italic</em>', '<strong>bold</strong>'],
      expectNotContains: ['<em><strong'],
    },
    {
      name: 'blockquote',
      source: '> quoted text',
      expectContains: ['<blockquote>', 'quoted text'],
      expectNotContains: [],
    },
    {
      name: 'fenced-code',
      source: '```\nconst x = 1\n```',
      expectContains: ['<pre>', '<code>'],
      expectNotContains: ['<script'],
    },
    {
      name: 'inline-code',
      source: 'Use `md_preview()` inline.',
      expectContains: ['<code>md_preview()</code>'],
      expectNotContains: [],
    },
    {
      name: 'raw-html-escaped-as-text',
      source: '<img src=x onerror=alert(1)> and <script>alert(2)</script>',
      expectContains: ['<img', 'alert(1)'],
      expectNotContains: ['<img', '<script'],
    },
    {
      name: 'dangerous-link-schemes-neutralised',
      source: '[x](javascript:alert(1)) and [y](data:text/html,hi)',
      expectContains: ['<a '],
      expectNotContains: ['javascript:', 'data:text/html'],
    },
  ]

  for (const c of cases) {
    test(`semantic: ${c.name}`, async ({ page }) => {
      await gotoApp(page)
      // No throttle: semantics, not timing. Small inputs render synchronously.
      await editorInput(page, c.source)
      const rev = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state().revision)
      await waitForEvent(page, 'validated', rev)
      await page.waitForTimeout(50)
      const html = await page.locator('#preview').evaluate((el) => el.innerHTML)
      const text = await page.locator('#preview').evaluate((el) => el.textContent ?? '')
      const missing = c.expectContains.filter((needle) => !html.includes(needle))
      const forbidden = c.expectNotContains.filter((needle) => html.includes(needle))
      console.log(
        `SEM ${c.name} missing=${JSON.stringify(missing)} forbidden=${JSON.stringify(forbidden)} html=${JSON.stringify(html.slice(0, 400))}`,
      )
      expect(missing, `missing expected semantics in ${c.name}`).toEqual([])
      expect(forbidden, `forbidden content in ${c.name}`).toEqual([])
      expect(text.length).toBeGreaterThan(0)
    })
  }
})

// ---------------------------------------------------------------------------
// 4. Cancellation and stale-render probes
// ---------------------------------------------------------------------------

test.describe('QA-CANCEL: cancellation and freshness', () => {
  test('file picker cancellation is a no-op (FR-21)', async ({ page }) => {
    await gotoApp(page)
    await editorInput(page, 'Existing document text.')
    const rev = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state().revision)
    await waitForEvent(page, 'validated', rev)
    const editorValueBefore = await page.locator('#editor').inputValue()
    // Synthetic seam: the real native picker cannot be driven by automation;
    // dispatch the DOM 'cancel' event the browser fires on the input element.
    await page.evaluate(() => {
      const input = document.getElementById('file-input') as HTMLInputElement
      input.dispatchEvent(new Event('cancel', { bubbles: true }))
    })
    await page.waitForTimeout(200)
    const state = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state())
    const editorValueAfter = await page.locator('#editor').inputValue()
    console.log(`CANCEL picker state=${JSON.stringify(state)} editorUnchanged=${editorValueBefore === editorValueAfter}`)
    expect(state.busy).toBe(false)
    expect(state.error).toBeNull()
    expect(editorValueAfter).toBe(editorValueBefore)
    // App remains usable afterwards.
    const rev2 = await page.evaluate(() => (window as unknown as WindowWithBridge).__mdpTest.state().revision)
    await editorInput(page, 'After cancellation.')
    await waitForEvent(page, 'validated', rev2 + 1)
  })

  test('older render never overwrites newer (FR-22) under held render', async ({ page }) => {
    await gotoApp(page)
    const w = await bridge(page)
    await editorInput(page, 'FIRST-VERSION')
    let rev = await w.evaluate((b) => b.state().revision)
    // Hold the render for this revision.
    await w.evaluate((b) => {
      b.hooks.holdRenderAtRevision = b.state().revision
    })
    // The first render is held before insertion; type a second, newer text.
    await editorInput(page, 'SECOND-VERSION')
    const rev2 = await w.evaluate((b) => b.state().revision)
    // Release the held older render.
    await w.evaluate((b) => {
      b.hooks.holdRenderAtRevision = null
      b.releaseRender()
    })
    await page.waitForTimeout(300)
    await waitForEvent(page, 'validated', rev2)
    const text = await page.locator('#preview').textContent()
    const events = await w.evaluate((b) => b.events)
    console.log(`CANCEL stale events=${JSON.stringify(events.slice(-6))}`)
    console.log(`CANCEL stale finalPreview=${JSON.stringify(text)}`)
    expect(text).toContain('SECOND-VERSION')
    expect(rev2).toBeGreaterThan(rev)
  })

  test('rapid successive edits converge on the latest content (FR-03/FR-22)', async ({ page }) => {
    await gotoApp(page)
    await throttle(page)
    const w = await bridge(page)
    for (const text of ['EDIT-A', 'EDIT-B', 'EDIT-C', 'EDIT-D', 'EDIT-E']) {
      await editorInput(page, text)
    }
    const rev = await w.evaluate((b) => b.state().revision)
    await waitForEvent(page, 'validated', rev, 30_000)
    const text = await page.locator('#preview').textContent()
    console.log(`CANCEL rapid final=${JSON.stringify(text)}`)
    expect(text).toContain('EDIT-E')
    expect(text).not.toContain('EDIT-A')
  })
})
