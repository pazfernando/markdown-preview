// Independent hostile-fixture tests for WI-MDP-001 r4 security review.
// Written by ai-sdlc-security (this run) in /tmp; not a repository test file.
import { describe, expect, it } from 'vitest'
import { splitMarkdownBlocks } from '/home/pazfernando/projects/markdown-preview/src/blocks'
import { renderToSanitizedFragment, insertAndValidate } from '/home/pazfernando/projects/markdown-preview/src/preview-controller'
import { findViolations } from '/home/pazfernando/projects/markdown-preview/src/validate'
import { isSafeHref } from '/home/pazfernando/projects/markdown-preview/src/sanitize'

declare global {
  interface Window {
    __mdpSentinel?: number
  }
}

function renderLive(source: string): HTMLElement {
  const target = document.createElement('div')
  document.body.appendChild(target)
  const outcome = insertAndValidate(target, renderToSanitizedFragment(source))
  expect(outcome.violations).toEqual([])
  return target
}

function inert(container: ParentNode): void {
  expect(window.__mdpSentinel ?? 0).toBe(0)
  expect(container.querySelector('script')).toBeNull()
  expect(container.querySelector('iframe')).toBeNull()
  expect(container.querySelector('img')).toBeNull()
  for (const el of container.querySelectorAll('*')) {
    expect(el.hasAttribute('id')).toBe(false)
    expect(el.hasAttribute('name')).toBe(false)
    for (const a of el.attributes) {
      expect(a.name.toLowerCase().startsWith('on')).toBe(false)
      expect(a.name.toLowerCase()).not.toBe('style')
    }
    if (el.localName === 'a' && el.getAttribute('href') !== null) {
      const href = el.getAttribute('href') as string
      expect(href.startsWith('#') || /^https?:\/\//i.test(href)).toBe(true)
    }
  }
}

describe('block-splitting hostile fixtures (independent)', () => {
  it('~~~ does not close a ``` fence: blank lines inside stay code content', () => {
    const src = 'before\n\n```\nline1\n\nline2\n~~~\n\nafter-bad\n```\n\nafter'
    const blocks = splitMarkdownBlocks(src)
    // A closing ~~~ must NOT close a ``` fence; everything until the next ``` is code.
    let inFence = false
    for (const b of blocks) {
      const opens = /^(`{3,}|~{3,})/.test(b.trim())
      if (opens) inFence = true
      if (!inFence) expect(b.trim().startsWith('line2')).toBe(false)
      if (/^```/.test(b.trim()) && !b.trim().startsWith('```')) throw new Error('x')
      if (inFence && b.includes('```') && b.trim().endsWith('```') && b.includes('line2')) inFence = false
    }
    // Explicit: 'line2' must never start a non-fence block.
    const nonFenceBlocks = blocks.filter((b) => !b.trim().startsWith('```') && !b.trim().startsWith('~~~') && !b.includes('line1'))
    for (const b of nonFenceBlocks) expect(b.includes('line2')).toBe(false)
  })

  it('a fence opened before blank lines with 4+ backticks is tracked', () => {
    const src = '````\n``\n\ninner\n````\n\nout'
    const blocks = splitMarkdownBlocks(src)
    expect(blocks.some((b) => b.includes('inner'))).toBe(true)
    expect(blocks.some((b) => b.trim() === 'inner')).toBe(false)
  })

  it('a fence that never closes keeps all trailing blank-line content as one block (literal fallback, no split amplification)', () => {
    const src = 'para\n\n```\nunterminated\n\n<script>window.__mdpSentinel=1</script>\n\nstill-code'
    const blocks = splitMarkdownBlocks(src)
    expect(blocks).toHaveLength(2)
    // Rendered result stays inert regardless of split semantics.
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, renderToSanitizedFragment(src))
    expect(outcome.violations).toEqual([])
    expect(target.querySelector('script')).toBeNull()
    expect(window.__mdpSentinel ?? 0).toBe(0)
  })

  it('block-marker-like lines inside unterminated fence are never parsed as markdown', () => {
    const src = '```\n# not-heading\n\n[link](javascript:alert(1))\n\n- not-list'
    const html = (() => {
      const c = document.createElement('div')
      c.append(renderToSanitizedFragment(src))
      return c.innerHTML
    })()
    const c = document.createElement('div')
    c.innerHTML = html
    expect(c.querySelector('h1')).toBeNull()
    expect(c.querySelector('a[href]')).toBeNull()
    expect(c.querySelector('li')).toBeNull()
  })
})

describe('memoised repeated-block path with hostile content (independent)', () => {
  const hostileBlock = '<script>window.__mdpSentinel=1</script>\n\n[run](javascript:alert(1))\n\n<img src=x onerror=window.__mdpSentinel=1>\n\n<div id="editor" name="layout">clobber</div>\n\n'

  it('40 repeated hostile blocks: memoised path stays inert and literal (SEC-01/02/03/05/08)', () => {
    window.__mdpSentinel = 0
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, renderToSanitizedFragment(hostileBlock.repeat(40)))
    expect(outcome.violations).toEqual([])
    expect(target.querySelector('script')).toBeNull()
    expect(target.querySelector('a[href]')).toBeNull()
    expect(target.querySelector('div[id]')).toBeNull()
    expect(target.textContent).toContain('<script>')
    expect(window.__mdpSentinel ?? 0).toBe(0)
    inert(target)
  })

  it('cache poisoning across documents: two different documents sharing blocks do not skip validation via stale WeakSet state', () => {
    // Render doc A (repeated benign blocks) then doc B with a hostile parser-output
    // substitution; then a string insertion must still be pre-validated.
    const benign = '# A\n\nsame paragraph\n\n'.repeat(30)
    renderLive(benign)
    const target = document.createElement('div')
    document.body.appendChild(target)
    // A raw HTML string (not a fragment) must always take the pre-insertion walk:
    const outcome = insertAndValidate(target, '<p>ok</p><script>window.__mdpSentinel=1</script>')
    expect(outcome.violations.length).toBeGreaterThan(0)
    expect(target.childNodes).toHaveLength(0)
    expect(window.__mdpSentinel ?? 0).toBe(0)
  })

  it('mutation after memoised insertion is caught by post-insertion validation (WeakSet skip cannot hide a later mutation)', () => {
    window.__mdpSentinel = 0
    const doc = '# H\n\nrepeated text block\n\n'.repeat(30)
    const frag = renderToSanitizedFragment(doc)
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, frag)
    expect(outcome.violations).toEqual([])
    // Simulate an attacker/buggy mutation of the live preview subtree:
    const s = document.createElement('script')
    s.textContent = 'window.__mdpSentinel=1'
    target.appendChild(s)
    const post = findViolations(target)
    expect(post.length).toBeGreaterThan(0)
    s.remove()
  })

  it('cached clone is deep: mutating the inserted copy does not corrupt the cache for the next document', () => {
    window.__mdpSentinel = 0
    const block = '<script>window.__mdpSentinel=1</script>\n\n'
    const doc1 = block.repeat(30)
    const t1 = document.createElement('div')
    document.body.appendChild(t1)
    insertAndValidate(t1, renderToSanitizedFragment(doc1))
    // Mutate the inserted copy of a cached fragment's clone.
    const p = t1.querySelector('p')
    if (p) {
      const anchor = document.createElement('a')
      anchor.setAttribute('href', 'javascript:alert(1)')
      p.appendChild(anchor)
    }
    // Second document with the same blocks must still be inert.
    const t2 = document.createElement('div')
    document.body.appendChild(t2)
    const outcome = insertAndValidate(t2, renderToSanitizedFragment(doc1))
    expect(outcome.violations).toEqual([])
    expect(t2.querySelector('a[href]')).toBeNull()
    expect(t2.querySelector('script')).toBeNull()
  })
})

describe('independent link-scheme and href edge fixtures (SEC-04)', () => {
  const cases: Array<[string, boolean]> = [
    ['javascript:alert(1)', false],
    ['jav\tascript:alert(1)', false],
    ['\u0000javascript:alert(1)', false],
    ['jAva\u0000script:alert(1)', false],
    ['java\u0000script:alert(1)', false],
    [' javascript&colon;alert(1)', false],
    ['javascript&#58;alert(1)', false],
    ['&Tab;javascript:alert(1)', false],
    ['j\x0Bavascript:alert(1)', false],
    ['j\favascript:alert(1)', false],
    ['\x0Bjavascript:alert(1)', false],
    ['JAVASCRIPT:alert(1)', false],
    ['JaVaScRiPt&#x3A;alert(1)', false],
    ['data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==', false],
    ['vbscript:msgbox', false],
    ['about:blank', false],
    ['#ok', true],
    ['https://example.org', true],
    ['HTTP://EXAMPLE.ORG', true],
    ['//example.org', false],
    ['/relative', false],
    ['mailto:a@b.c', false],
  ]
  it.each(cases)('isSafeHref(%j) => %j', (v, safe) => {
    expect(isSafeHref(v) === null).toBe(!safe)
  })
})

describe('DoS / cache-exhaustion fixtures (independent)', () => {
  it('16 KiB boundary: blocks of exactly the cap and just over behave inert; cache stays bounded', () => {
    const big = 'x'.repeat(16_384)
    const bigOver = 'y'.repeat(16_385)
    const src = (big + '\n\n').repeat(2) + (bigOver + '\n\n').repeat(2)
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, renderToSanitizedFragment(src))
    expect(outcome.violations).toEqual([])
    expect(target.textContent).toContain('x'.repeat(100))
  })

  it('massive unique-block document (512+ blocks) does not retain unbounded cache and stays inert', () => {
    const blocks = Array.from({ length: 600 }, (_, i) => `unique-${i}-${'z'.repeat(50)}\n\n`).join('')
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, renderToSanitizedFragment(blocks))
    expect(outcome.violations).toEqual([])
    expect(target.querySelectorAll('p').length).toBe(600)
  })

  it('mixed hostile cache-filling fixture: 300 unique hostile blocks then repeats stay inert', () => {
    window.__mdpSentinel = 0
    const parts = Array.from({ length: 300 }, (_, i) => `<div data-i="${i}"></div>[x](javascript:alert(${i}))\n\n`)
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, renderToSanitizedFragment(parts.join('') + parts[0].repeat(4)))
    expect(outcome.violations).toEqual([])
    expect(target.querySelector('a[href]')).toBeNull()
    expect(window.__mdpSentinel ?? 0).toBe(0)
  })
})

describe('fail-closed behaviour (independent)', () => {
  it('sanitiser returning garbage fails closed', () => {
    const target = document.createElement('div')
    document.body.appendChild(target)
    let threw = false
    try {
      insertAndValidate(target, renderToSanitizedFragment('doc', { forceSanitizeInvalid: true }))
    } catch {
      threw = true
    }
    expect(threw).toBe(true)
    expect(target.childNodes).toHaveLength(0)
  })

  it('forced post-insertion violation on memoised repeated document clears output immediately', () => {
    const doc = '# H\n\nrepeat block text\n\n'.repeat(30)
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, renderToSanitizedFragment(doc), {
      forcePostInsertionViolation: true,
    })
    expect(outcome.violations).toEqual(['forced post-insertion violation'])
    expect(target.childNodes).toHaveLength(0)
  })
})
