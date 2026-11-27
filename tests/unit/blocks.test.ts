import { describe, expect, it } from 'vitest'
import { splitMarkdownBlocks } from '../../src/blocks'
import { renderToSanitizedFragment } from '../../src/preview-controller'

function renderHtml(source: string): string {
  const container = document.createElement('div')
  container.append(renderToSanitizedFragment(source))
  return container.innerHTML
}

describe('top-level Markdown block splitting', () => {
  it('separates blank-line delimited blocks', () => {
    expect(splitMarkdownBlocks('one\n\ntwo\n\nthree')).toEqual(['one\n', 'two\n', 'three'])
  })

  it('keeps blank lines inside a fenced code block', () => {
    const blocks = splitMarkdownBlocks('before\n\n```\nline one\n\nline three\n```\n\nafter')
    expect(blocks).toHaveLength(3)
    expect(blocks[1]).toBe('```\nline one\n\nline three\n```\n')
  })

  it('keeps list and quote runs together', () => {
    expect(splitMarkdownBlocks('- one\n- two\n\n> quoted')).toEqual(['- one\n- two\n', '> quoted'])
  })

  it('keeps a loose unordered list together across blank lines', () => {
    expect(splitMarkdownBlocks('- one\n\n- two\n\n- three')).toEqual([
      '- one\n\n- two\n\n- three',
    ])
  })

  it('keeps a loose ordered list together when the delimiter matches', () => {
    expect(splitMarkdownBlocks('1. one\n\n2. two')).toEqual(['1. one\n\n2. two'])
  })

  it('does not merge lists that use different markers', () => {
    expect(splitMarkdownBlocks('- one\n\n1. two')).toEqual(['- one\n', '1. two'])
    expect(splitMarkdownBlocks('1. one\n\n2) two')).toEqual(['1. one\n', '2) two'])
  })

  it('keeps an indented continuation paragraph in the list block', () => {
    expect(splitMarkdownBlocks('- one\n\n  second paragraph')).toEqual([
      '- one\n\n  second paragraph',
    ])
  })

  it('still separates a list from a following paragraph', () => {
    expect(splitMarkdownBlocks('- one\n\nplain paragraph')).toEqual([
      '- one\n',
      'plain paragraph',
    ])
  })

  it('returns no blocks for an empty or blank document', () => {
    expect(splitMarkdownBlocks('')).toEqual([])
    expect(splitMarkdownBlocks('\n\n')).toEqual([])
  })
})

describe('memoised block render path', () => {
  it('renders every repeated block without truncation', () => {
    const block = '# Heading\n\nA paragraph with **strong** and *emphasis*.\n\n'
    const source = block.repeat(40)
    const html = renderHtml(source)
    const container = document.createElement('div')
    container.innerHTML = html
    expect(container.querySelectorAll('h1')).toHaveLength(40)
    expect(container.querySelectorAll('p')).toHaveLength(40)
    expect(container.textContent).toContain('A paragraph with strong and emphasis.')
  })

  it('sanitises each repeated block before it can be cloned into the output', () => {
    const block = '<script>window.__mdpSentinel=1</script> and [run](javascript:alert(1))\n\n'
    const source = block.repeat(40)
    const container = document.createElement('div')
    container.append(renderToSanitizedFragment(source))

    expect(container.querySelector('script')).toBeNull()
    expect(container.querySelector('a[href]')).toBeNull()
    expect(container.textContent).toContain('<script>')
    expect(container.textContent).toContain('run')
  })

  it('keeps an allowed link actionable when a block is reused', () => {
    const block = '[Example](https://example.org)\n\n'
    const container = document.createElement('div')
    container.append(renderToSanitizedFragment(block.repeat(40)))
    const links = container.querySelectorAll('a')
    expect(links).toHaveLength(40)
    for (const link of links) {
      expect(link.getAttribute('href')).toBe('https://example.org/')
      expect(link.getAttribute('rel')).toBe('noopener noreferrer')
    }
  })
})
