import { expect, test } from '@playwright/test'
import { gotoApp, measureRender } from './helpers'

/**
 * The large-document path reuses per-block results once a document has enough
 * repeated blocks. That optimisation must not change what the document means:
 * link reference definitions are document-scoped, and a list stays one list
 * even when blank lines separate its items.
 */

const FILLER = 'Same repeated filler line.\n\n'.repeat(24)

test.describe('large-document rendering keeps document semantics', () => {
  test('a reference defined in one block resolves in another block', async ({ page }) => {
    await gotoApp(page)
    const source =
      'See [the reference][ref-doc] early.\n\n' +
      '[ref-doc]: https://example.org/defined-here\n\n' +
      FILLER +
      'Also use [the same reference][ref-doc] later.\n\n'

    const measurement = await measureRender(page, source)
    expect(measurement.outcome).toBe('validated')

    const links = page.locator('#preview a')
    await expect(links).toHaveCount(2)
    for (const href of await links.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute('href')),
    )) {
      expect(href).toBe('https://example.org/defined-here')
    }
    await expect(page.locator('#preview')).not.toContainText('[ref-doc]')
  })

  test('a loose unordered list stays one list', async ({ page }) => {
    await gotoApp(page)
    const source = `- alpha\n\n- beta\n\n- gamma\n\n${FILLER}`

    const measurement = await measureRender(page, source)
    expect(measurement.outcome).toBe('validated')

    await expect(page.locator('#preview ul')).toHaveCount(1)
    await expect(page.locator('#preview ul > li')).toHaveCount(3)
    await expect(page.locator('#preview')).toContainText('alpha')
    await expect(page.locator('#preview')).toContainText('gamma')
  })

  test('a loose ordered list stays one list', async ({ page }) => {
    await gotoApp(page)
    const source = `1. one\n\n2. two\n\n3. three\n\n${FILLER}`

    const measurement = await measureRender(page, source)
    expect(measurement.outcome).toBe('validated')

    await expect(page.locator('#preview ol')).toHaveCount(1)
    await expect(page.locator('#preview ol > li')).toHaveCount(3)
  })
})
