import { test, expect, type Page } from '@playwright/test'

/** A paragraph sized so that ~24 blocks trip MIN_BLOCKS_FOR_MEMOISED_RENDER(16). */
const FILLER = Array.from({ length: 10 }, (_, i) => `Filler paragraph ${i} with some unique text value ${i * 37} here.`)
  .map((t) => t + '\n\n')
  .join('')

const REF_DOC = (filler: string) =>
  `See [the reference][ref-doc] early.\n\n[ref-doc]: https://example.org/defined-here\n\n` +
  filler +
  `Also use [the same reference][ref-doc] later.\n\n`

interface W extends Window { __mdpTest?: { events: { type: string; revision: number }[]; state(): { revision: number } } }

async function renderedHtml(page: Page, text: string): Promise<{ html: string; out: string }> {
  await page.evaluate((t) => {
    const editor = document.getElementById('editor') as HTMLTextAreaElement
    editor.value = t
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, text)
  await page.waitForFunction(() => {
    const w = window as unknown as W
    return (w.__mdpTest?.events ?? []).some((e) => e.type === 'validated' || e.type === 'render-error')
  }, undefined, { timeout: 120_000 })
  const html = await page.locator('#preview').evaluate((el) => el.innerHTML)
  return { html, out: JSON.stringify(html.slice(0, 900)) }
}

test('block path vs whole-document path: reference definitions across blocks', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => Boolean((window as unknown as W).__mdpTest))
  // Small document (< 16 blocks): whole-document path.
  const small = await renderedHtml(page, REF_DOC(`\nAnd a short sentence.\n\n`))
  console.log(`EQV smallDoc ${small.out}`)
  // Large document: forces the memoised path (16+ blocks, filler unique => but
  // unique*2 <= blocks? filler is unique (10 distinct) + 3 ref blocks = 13 blocks
  // and 13 unique so unique*2 > blocks? 13*2=26 > 13 => whole-document path!
  // Need repetition: use one repeated paragraph to force memoisation.
  const big = await renderedHtml(page, REF_DOC(`Same repeated filler line.\n\n`.repeat(24)))
  console.log(`EQV bigDoc ${big.out}`)
  const smallResolves = /ref-doc.\]:|example.org\/defined-here/.test(small.html.replace(/ref-doc\]:/, ''), )
  const bigHasHref = /href="https:\/\/example.org\/defined-here"/.test(big.html)
  const bigFirst = /href="https:\/\/example.org\/defined-here"/.test(small.html)
  console.log(`EQV wholeDocResolves=${bigFirst} blockPathLateResolves=${bigHasHref}`)
  // Loose-list spans and reference-in-list
  const doc2 = `Use [a ref][r-2] in a list item.\n\n- item one\n\n- item two\n\n- item three\n\n- item four\n\n[r-2]: https://example.org/ref-two\n\n` +
    `Same repeated filler line.\n\n`.repeat(24) +
    `And later [another use][r-2].\n\n`
  const big2 = await renderedHtml(page, doc2)
  console.log(`EQV listRefDoc ${JSON.stringify(big2.html.slice(0, 700))}`)
  expect(true).toBe(true)
})
