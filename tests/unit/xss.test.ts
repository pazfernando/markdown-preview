import { describe, expect, it } from 'vitest'
import { renderToSanitizedFragment, insertAndValidate } from '../../src/preview-controller'
import { isSafeHref } from '../../src/sanitize'
import { findViolations } from '../../src/validate'

declare global {
  interface Window {
    __mdpSentinel?: number
  }
}

const FORBIDDEN_TAGS = [
  'script',
  'iframe',
  'object',
  'embed',
  'form',
  'input',
  'button',
  'base',
  'meta',
  'link',
  'style',
  'svg',
  'math',
  'template',
  'img',
  'video',
  'audio',
  'source',
]

function expectInert(container: ParentNode): void {
  expect(window.__mdpSentinel ?? 0).toBe(0)
  for (const tag of FORBIDDEN_TAGS) {
    expect(container.querySelector(tag), `forbidden <${tag}>`).toBeNull()
  }
  for (const element of container.querySelectorAll('*')) {
    expect(element.hasAttribute('id'), `id on <${element.tagName}>`).toBe(false)
    expect(element.hasAttribute('name'), `name on <${element.tagName}>`).toBe(false)
    for (const attribute of element.attributes) {
      expect(attribute.name.toLowerCase().startsWith('on'), attribute.name).toBe(false)
      expect(attribute.name.toLowerCase()).not.toBe('style')
    }
    if (element.tagName.toLowerCase() === 'a') {
      const href = element.getAttribute('href')
      if (href !== null) {
        expect(href.startsWith('#') || /^https?:\/\//i.test(href), href).toBe(true)
      }
    }
  }
}

function renderLive(source: string): HTMLElement {
  const target = document.createElement('div')
  document.body.appendChild(target)
  const outcome = insertAndValidate(target, renderToSanitizedFragment(source))
  expect(outcome.violations).toEqual([])
  return target
}

function renderHostileParserOutput(fragment: string): HTMLElement {
  const target = document.createElement('div')
  document.body.appendChild(target)
  const outcome = insertAndValidate(
    target,
    renderToSanitizedFragment('ignored source', { substituteParserOutput: fragment }),
  )
  expect(outcome.violations).toEqual([])
  return target
}

describe('XSS containment — typed and file-loaded Markdown paths', () => {
  it('keeps a raw script tag as literal text (SEC-02, MDP-06)', () => {
    const preview = renderLive('<script>window.__mdpSentinel=1</script>')
    expect(preview.textContent).toContain('<script>')
    expect(preview.querySelector('script')).toBeNull()
    expectInert(preview)
  })

  it('keeps an onerror image as literal text and installs no handler (MDP-07)', () => {
    const preview = renderLive('<img src="https://example.org/missing" onerror="window.__mdpSentinel=1">')
    expect(preview.querySelector('img')).toBeNull()
    expect(preview.textContent).toContain('onerror')
    expectInert(preview)
  })

  it('neutralises a javascript: link and keeps its text (MDP-08)', () => {
    const preview = renderLive('[run](javascript:window.__mdpSentinel=1)')
    expect(preview.textContent).toContain('run')
    expect(preview.querySelector('a[href]')).toBeNull()
    expectInert(preview)
  })

  it('neutralises an entity-obfuscated javascript: destination', () => {
    const preview = renderLive('[run](&#106;avascript:alert(1))')
    expect(preview.querySelector('a[href]')).toBeNull()
    expectInert(preview)
  })

  it('neutralises a mixed-case javascript: destination', () => {
    const preview = renderLive('[run](JaVaScRiPt:alert(1))')
    expect(preview.querySelector('a[href]')).toBeNull()
    expectInert(preview)
  })

  it('neutralises a vbscript: destination', () => {
    const preview = renderLive('[run](vbscript:msgbox(1))')
    expect(preview.querySelector('a[href]')).toBeNull()
  })

  it('neutralises a data: destination', () => {
    const preview = renderLive('[run](data:text/html,<script>alert(1)</script>)')
    expect(preview.querySelector('a[href]')).toBeNull()
  })

  it('neutralises a file: destination', () => {
    const preview = renderLive('[run](file:///etc/passwd)')
    expect(preview.querySelector('a[href]')).toBeNull()
  })

  it('neutralises whitespace-obfuscated schemes in parser output', () => {
    const preview = renderHostileParserOutput(
      '<p><a href="java&#09;script:alert(1)">tab</a><a href="java\nscript:alert(1)">newline</a><a href="  javascript:alert(1)">spaces</a></p>',
    )
    for (const anchor of preview.querySelectorAll('a')) {
      expect(anchor.hasAttribute('href'), anchor.textContent ?? '').toBe(false)
    }
    expectInert(preview)
  })

  it('keeps allowed absolute http/https links and fragments', () => {
    const preview = renderHostileParserOutput(
      '<p><a href="https://example.org/">https</a><a href="http://example.org/">http</a><a href="#section">fragment</a></p>',
    )
    expect(preview.querySelectorAll('a[href]')).toHaveLength(3)
    expectInert(preview)
  })
})

describe('XSS containment — hostile parser output (SEC-03/05/08, MDP-16)', () => {
  const hostile = [
    '<script>window.__mdpSentinel=1</script>',
    '<img src="https://example.org/missing" onerror="window.__mdpSentinel=1">',
    '<iframe src="https://example.org/"></iframe>',
    '<object data="https://example.org/x"></object><embed src="https://example.org/x">',
    '<form action="https://example.org/"><input name="q"><button>send</button></form>',
    '<svg><script>window.__mdpSentinel=1</script><a href="javascript:alert(1)">svg</a></svg>',
    '<math><mtext><script>window.__mdpSentinel=1</script></mtext></math>',
    '<base href="https://example.org/">',
    '<meta http-equiv="refresh" content="0;url=https://example.org/">',
    '<style>body { display: none }</style>',
    '<link rel="stylesheet" href="https://example.org/x.css">',
    '<div id="editor" name="editor">clobber</div>',
    '<p id="preview">clobber preview</p>',
    '<template><script>window.__mdpSentinel=1</script></template>',
    '<a href="javascript:window.__mdpSentinel=1">run</a>',
    '<a href="&#106;avascript:window.__mdpSentinel=1">entity run</a>',
    '<a href="data:text/html,<script>alert(1)</script>">data run</a>',
    '<textarea><script>window.__mdpSentinel=1</script></textarea>',
  ].join('\n')

  it('never creates an executable node or attribute', () => {
    const preview = renderHostileParserOutput(hostile)
    expect(preview.textContent).toContain('run')
    expectInert(preview)
  })

  it('leaves application controls and the base URL untouched', () => {
    const control = document.createElement('div')
    control.id = 'app-control'
    control.textContent = 'control'
    document.body.appendChild(control)
    const baseBefore = document.baseURI

    const preview = renderHostileParserOutput(hostile)
    expectInert(preview)

    expect(document.getElementById('app-control')).toBe(control)
    expect(document.baseURI).toBe(baseBefore)
    expect(preview.querySelector('#app-control')).toBeNull()
  })

  it('proves the post-insertion validator fails closed on an unfiltered hostile subtree (SEC-08)', () => {
    const target = document.createElement('div')
    document.body.appendChild(target)

    const violations = insertAndValidate(
      target,
      '<p>safe</p><script>window.__mdpSentinel=1</script><a href="javascript:alert(1)">run</a>',
    )

    expect(violations.violations.length).toBeGreaterThan(0)
    // The subtree is cleared, not hidden: nothing survives in the DOM.
    expect(target.childNodes).toHaveLength(0)
    expect(target.innerHTML).toBe('')
    expect(window.__mdpSentinel ?? 0).toBe(0)
  })

  it('detects id, name, style, event attributes and foreign namespaces', () => {
    const target = document.createElement('div')
    target.innerHTML =
      '<p id="x" name="y" style="color:red" onclick="1">a</p><svg><circle /></svg><a href="vbscript:x">b</a>'
    expect(findViolations(target).length).toBeGreaterThanOrEqual(5)
  })

  it('detects a post-insertion violation via the acceptance seam and clears the output', () => {
    const target = document.createElement('div')
    document.body.appendChild(target)
    const outcome = insertAndValidate(target, '<p>inert</p>', {
      forcePostInsertionViolation: true,
    })
    expect(outcome.violations).toEqual(['forced post-insertion violation'])
    expect(target.childNodes).toHaveLength(0)
  })
})

describe('reference definitions on the memoised block path (SEC-04)', () => {
  it('does not make an unsafe reference destination actionable', () => {
    const filler = 'Same repeated filler line.\n\n'.repeat(24)
    const source =
      'Use [a][r1] and [b][r2].\n\n' +
      '[r1]: javascript:alert(1)\n\n' +
      '[r2]: data:text/html,<script>alert(2)</script>\n\n' +
      filler

    const preview = renderLive(source)
    expect(preview.querySelectorAll('a[href]')).toHaveLength(0)
    expect(preview.textContent).toContain('Use')
    expectInert(preview)
  })
})

describe('link destination validation (SEC-04)', () => {
  const unsafe = [
    'javascript:alert(1)',
    'JaVaScRiPt:alert(1)',
    ' java script:alert(1)',
    'java\tscript:alert(1)',
    'java\nscript:alert(1)',
    'vbscript:msgbox(1)',
    'data:text/html,<script>alert(1)</script>',
    'file:///etc/passwd',
    '/relative',
    'relative',
    '//example.org/x',
    '',
    '  ',
    'mailto:someone@example.org',
    'blob:https://example.org/uuid',
    'tel:+100000000',
    'ftp://example.org/',
  ]

  it.each(unsafe)('rejects %j', (value) => {
    expect(isSafeHref(value)).toBeNull()
  })

  const safe = ['https://example.org', 'http://example.org/a?b=c#d', '#section', '#/nested']
  it.each(safe)('accepts %j', (value) => {
    expect(isSafeHref(value)).not.toBeNull()
  })
})
