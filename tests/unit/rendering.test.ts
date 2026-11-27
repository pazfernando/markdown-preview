import { describe, expect, it } from 'vitest'
import { parseMarkdown } from '../../src/parser'
import { renderToSanitizedFragment } from '../../src/preview-controller'
import { MESSAGES } from '../../src/messages'

function renderDom(source: string): HTMLElement {
  const container = document.createElement('div')
  container.append(renderToSanitizedFragment(source))
  return container
}


describe('rendering pipeline — approved v1 syntax (FR-09–FR-15)', () => {
  it('renders heading levels 1–6 with semantic elements', () => {
    for (let level = 1; level <= 6; level += 1) {
      const container = renderDom(`${'#'.repeat(level)} Level ${level}`)
      const heading = container.querySelector(`h${level}`)
      expect(heading, `h${level}`).not.toBeNull()
      expect(heading?.textContent).toBe(`Level ${level}`)
    }
  })

  it('does not render a heading without a following space', () => {
    const container = renderDom('#NotAHeading')
    expect(container.querySelector('h1')).toBeNull()
    expect(container.textContent).toContain('#NotAHeading')
  })

  it('renders separate paragraphs and treats a single newline as a space', () => {
    const container = renderDom('first line\nsecond line\n\nsecond paragraph')
    const paragraphs = container.querySelectorAll('p')
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0].textContent?.replace(/\s+/g, ' ')).toBe('first line second line')
    expect(paragraphs[0].querySelector('br')).toBeNull()
  })

  it('renders emphasis and strong emphasis without delimiters', () => {
    const container = renderDom('*emphasis* and **strong**')
    expect(container.querySelector('em')?.textContent).toBe('emphasis')
    expect(container.querySelector('strong')?.textContent).toBe('strong')
    expect(container.textContent).not.toContain('*')
  })

  it('renders unordered and ordered simple lists in source order', () => {
    const unordered = renderDom('- one\n- two')
    expect(unordered.querySelectorAll('ul > li')).toHaveLength(2)
    expect(unordered.querySelectorAll('ul > li')[1].textContent).toBe('two')

    const ordered = renderDom('1. first\n2. second')
    const items = ordered.querySelectorAll('ol > li')
    expect(items).toHaveLength(2)
    expect(items[0].textContent).toBe('first')
    expect(items[1].textContent).toBe('second')
  })

  it('renders block quotes with readable text', () => {
    const container = renderDom('> quoted text')
    expect(container.querySelector('blockquote')?.textContent?.trim()).toBe('quoted text')
  })

  it('renders inline code literally', () => {
    const container = renderDom('use `a<b>` here')
    const code = container.querySelector('code')
    expect(code?.textContent).toBe('a<b>')
    expect(container.querySelector('b')).toBeNull()
  })

  it('renders fenced code literally, preserving spaces and newlines', () => {
    const container = renderDom('```\n<b>not bold</b>\n  indented\n```')
    const pre = container.querySelector('pre')
    const code = pre?.querySelector('code')
    expect(code?.textContent).toBe('<b>not bold</b>\n  indented\n')
    expect(container.querySelector('b')).toBeNull()
  })

  it('renders an allowed absolute https link', () => {
    const container = renderDom('[Example](https://example.org)')
    const link = container.querySelector('a')
    expect(link?.textContent).toBe('Example')
    expect(link?.getAttribute('href')).toBe('https://example.org/')
    expect(link?.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('shows an image as its alternative text without an img element', () => {
    const container = renderDom('![diagram](https://example.org/a.png)')
    expect(container.querySelector('img')).toBeNull()
    expect(container.textContent).toContain('diagram')
  })

  it('renders a standalone thematic separator', () => {
    const container = renderDom('above\n\n---\n\nbelow')
    expect(container.querySelector('hr')).not.toBeNull()
  })

  it('renders nothing for an empty document', () => {
    expect(renderDom('').childNodes).toHaveLength(0)
  })

  it('renders malformed syntax as readable literal text (FR-17)', () => {
    const container = renderDom('an unmatched ` backtick')
    expect(container.textContent).toContain('`')
    expect(container.querySelector('code')).toBeNull()
  })

  it('does not treat tables as guaranteed syntax (outside v1 scope)', () => {
    const container = renderDom('| a | b |\n| --- | --- |\n| 1 | 2 |')
    expect(container.querySelector('table')).toBeNull()
  })

  it('does not crash on nested lists (outside guaranteed scope)', () => {
    const container = renderDom('- outer\n  - inner')
    expect(container.querySelector('ul')).not.toBeNull()
  })

  it('keeps a relative link readable but not actionable (SEC-04)', () => {
    const container = renderDom('[relative](/local/path)')
    const link = container.querySelector('a')
    expect(link?.textContent).toBe('relative')
    expect(link?.hasAttribute('href')).toBe(false)
  })

  it('accepts evidence that the parser is CommonMark-capable', () => {
    // The preset is CommonMark; this fixture is a known CommonMark construct.
    const parsed = parseMarkdown('**strong**')
    expect(parsed).toContain('<strong>strong</strong>')
  })
})

describe('empty and error state messages', () => {
  it('uses the exact empty-state hint text', () => {
    expect(MESSAGES.empty).toBe('Nothing to preview')
  })

  it('uses the exact render failure message', () => {
    expect(MESSAGES.renderFailed).toBe('Preview unavailable. Your text is kept.')
  })

  it('throws when the parser seam fails', () => {
    expect(() => renderToSanitizedFragment('x', { forceParseThrow: true })).toThrow()
  })

  it('throws when the sanitiser seam fails', () => {
    expect(() => renderToSanitizedFragment('x', { forceSanitizeThrow: true })).toThrow()
  })

  it('throws when the sanitiser returns an invalid result', () => {
    expect(() => renderToSanitizedFragment('x', { forceSanitizeInvalid: true })).toThrow()
  })
})
