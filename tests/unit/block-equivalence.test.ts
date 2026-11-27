import { describe, expect, it } from 'vitest'
import { splitMarkdownBlocks } from '../../src/blocks'
import { parseMarkdown } from '../../src/parser'
import { sanitizeToFragment } from '../../src/sanitize'
import { renderToSanitizedFragment } from '../../src/preview-controller'

/**
 * The large-document path parses and sanitises blocks independently and
 * reuses results. It must produce exactly what a whole-document parse
 * produces, otherwise the same source would render differently depending on
 * its size or how repetitive it is.
 */

const REPEATED = 'Same repeated filler line.\n\n'

function wholeDocumentHtml(source: string): string {
  const container = document.createElement('div')
  container.append(sanitizeToFragment(parseMarkdown(source)))
  return container.innerHTML
}

function renderedHtml(source: string): string {
  const container = document.createElement('div')
  container.append(renderToSanitizedFragment(source))
  return container.innerHTML
}

function usesMemoisedPath(source: string): boolean {
  const blocks = splitMarkdownBlocks(source)
  return blocks.length >= 16 && new Set(blocks).size * 2 <= blocks.length
}

function memoisedFixture(prefix: string, suffix: string, repeats = 24): string {
  const source = `${prefix}${REPEATED.repeat(repeats)}${suffix}`
  expect(usesMemoisedPath(source)).toBe(true)
  return source
}

describe('memoised block path matches whole-document rendering', () => {
  it('resolves a link reference defined in another block', () => {
    const source = memoisedFixture(
      'See [the reference][ref-doc] early.\n\n[ref-doc]: https://example.org/defined-here\n\n',
      'Also use [the same reference][ref-doc] later.\n\n',
    )

    const html = renderedHtml(source)
    expect(html).toBe(wholeDocumentHtml(source))
    expect(html.match(/href="https:\/\/example\.org\/defined-here"/g)).toHaveLength(2)
    expect(html).not.toContain('[ref-doc]')
  })

  it('keeps the first definition of a repeated label', () => {
    const source = memoisedFixture(
      '[x][ref]\n\n[ref]: https://example.org/first\n\n[ref]: https://example.org/second\n\n',
      'And [x][ref] again.\n\n',
    )

    const html = renderedHtml(source)
    expect(html).toBe(wholeDocumentHtml(source))
    expect(html).toContain('https://example.org/first')
    expect(html).not.toContain('https://example.org/second')
  })

  it('keeps a loose unordered list as one list', () => {
    const source = memoisedFixture(
      'Use [a ref][r-2] in a list item.\n\n- item one\n\n- item two\n\n- item three\n\n- item four\n\n[r-2]: https://example.org/ref-two\n\n',
      'And later [another use][r-2].\n\n',
    )

    const html = renderedHtml(source)
    expect(html).toBe(wholeDocumentHtml(source))
    expect(html.match(/<ul>/g)).toHaveLength(1)
    expect(html).toContain('href="https://example.org/ref-two"')
  })

  it('keeps a loose ordered list as one list', () => {
    const source = memoisedFixture('1. one\n\n2. two\n\n3. three\n\n', 'Tail.\n\n')
    const html = renderedHtml(source)
    expect(html).toBe(wholeDocumentHtml(source))
    expect(html.match(/<ol>/g)).toHaveLength(1)
  })

  it('keeps a multi-paragraph list item together', () => {
    const source = memoisedFixture(
      '- first item\n\n  a second paragraph of the same item\n\n- second item\n\n',
      'Tail.\n\n',
    )
    const html = renderedHtml(source)
    expect(html).toBe(wholeDocumentHtml(source))
    expect(html.match(/<ul>/g)).toHaveLength(1)
    expect(html.match(/<li>/g)).toHaveLength(2)
  })

  it('still separates lists that use different markers', () => {
    const source = memoisedFixture('- alpha\n\n1. beta\n\n', 'Tail.\n\n')
    const html = renderedHtml(source)
    expect(html).toBe(wholeDocumentHtml(source))
    expect(html).toContain('<ul>')
    expect(html).toContain('<ol>')
  })

  it('does not leak a definition block as visible text', () => {
    const source = memoisedFixture(
      '[hidden]: https://example.org/hidden\n\n',
      'Visible paragraph.\n\n',
    )
    const html = renderedHtml(source)
    expect(html).toBe(wholeDocumentHtml(source))
    expect(html).not.toContain('[hidden]')
    expect(html).not.toContain('example.org/hidden')
  })
})
