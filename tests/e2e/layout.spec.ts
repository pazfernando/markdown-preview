import { expect, test, type Page } from '@playwright/test'
import { gotoApp, setHooks, tabCycle } from './helpers'

const CONTENT = `# Heading

Paragraph with [a link](https://example.org) and \`inline code\`.

- one
- two

\`\`\`
${'x'.repeat(240)}
\`\`\`
`

async function prepare(page: Page): Promise<void> {
  await gotoApp(page)
  await page.locator('#editor').fill(CONTENT)
  await expect(page.locator('#preview h1')).toHaveText('Heading')
}

async function assertNoPageOverflow(page: Page): Promise<void> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    innerWidth: window.innerWidth,
  }))
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1)
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 1)
}

async function assertNoOverlap(page: Page, width: number): Promise<void> {
  const boxes = await page.evaluate(() => {
    const rect = (selector: string) => {
      const element = document.querySelector(selector)
      if (element === null) return null
      const box = element.getBoundingClientRect()
      return { x: box.x, y: box.y, width: box.width, height: box.height, bottom: box.bottom }
    }
    return {
      header: rect('.app-header'),
      switcher: rect('.view-switch'),
      editor: rect('#editor'),
      preview: rect('#preview'),
    }
  })
  expect(boxes.header).not.toBeNull()
  expect(boxes.switcher).not.toBeNull()

  if (boxes.header && boxes.switcher && width < 768) {
    expect(boxes.header.bottom).toBeLessThanOrEqual(boxes.switcher.y + 1)
  }
  if (width >= 768 && boxes.editor && boxes.preview) {
    expect(boxes.editor.x + boxes.editor.width).toBeLessThanOrEqual(boxes.preview.x + 1)
    expect(Math.abs(boxes.editor.y - boxes.preview.y)).toBeLessThanOrEqual(1)
  }
}

for (const width of [320, 375, 768, 1280]) {
  test(`MDP-10: layout at ${width} CSS px has no page overflow and keeps every surface reachable`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 812 })
    await prepare(page)
    await assertNoPageOverflow(page)
    await assertNoOverlap(page, width)

    await expect(page.locator('#open-file')).toBeVisible()

    if (width < 768) {
      await expect(page.locator('#view-source')).toBeVisible()
      await expect(page.locator('#editor')).toBeVisible()
      await expect(page.locator('#preview')).toBeHidden()

      await page.locator('#view-preview').click()
      await expect(page.locator('#preview')).toBeVisible()
      await expect(page.locator('#editor')).toBeHidden()
      await assertNoPageOverflow(page)
    } else {
      await expect(page.locator('#view-source')).toBeHidden()
      await expect(page.locator('#editor')).toBeVisible()
      await expect(page.locator('#preview')).toBeVisible()
    }
  })
}

// A 200% browser zoom halves the effective CSS viewport. Playwright cannot set
// the browser's zoom level directly, so the equivalent CSS widths are used and
// that substitution is recorded as a limitation.
for (const width of [160, 188, 384, 640]) {
  test(`MDP-10: 200% zoom equivalent at ${width} CSS px has no page overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await prepare(page)
    await assertNoPageOverflow(page)
    await expect(page.locator('#open-file')).toBeVisible()

    if (width < 768) {
      await page.locator('#view-preview').click()
      await expect(page.locator('#preview')).toBeVisible()
      await assertNoPageOverflow(page)
    }
  })
}

test('MDP-10: long code scrolls inside its block, not the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 })
  await prepare(page)
  await page.locator('#view-preview').click()

  const code = page.locator('#preview pre')
  await expect(code).toBeVisible()
  const scroll = await code.evaluate((element) => ({
    scrollWidth: element.scrollWidth,
    clientWidth: element.clientWidth,
  }))
  expect(scroll.scrollWidth).toBeGreaterThan(scroll.clientWidth)
  await assertNoPageOverflow(page)
})

test('MDP-10: controls meet 44x44 hit areas, including Retry in its error state', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await prepare(page)

  const measure = async (selector: string): Promise<{ width: number; height: number }> => {
    const box = await page.locator(selector).boundingBox()
    expect(box, selector).not.toBeNull()
    return box as { width: number; height: number }
  }

  for (const selector of ['#open-file', '#view-source', '#view-preview', '#editor']) {
    const box = await measure(selector)
    expect(box.width, selector).toBeGreaterThanOrEqual(44)
    expect(box.height, selector).toBeGreaterThanOrEqual(44)
  }

  await setHooks(page, { forceParseThrow: true })
  await page.locator('#editor').fill('# Failure')
  await page.locator('#view-preview').click()
  await expect(page.locator('#retry')).toBeVisible()
  const retry = await measure('#retry')
  expect(retry.width).toBeGreaterThanOrEqual(44)
  expect(retry.height).toBeGreaterThanOrEqual(44)
  await setHooks(page, { forceParseThrow: false })
})

test('MDP-10: inline preview links meet the 44x44 hit area', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await prepare(page)
  await page.locator('#view-preview').click()
  await expect(page.locator('#preview')).toBeVisible()

  const measure = async (): Promise<{ width: number; height: number }> => {
    const box = await page.locator('#preview a').first().boundingBox()
    expect(box).not.toBeNull()
    return box as { width: number; height: number }
  }

  const normal = await measure()
  expect(normal.width).toBeGreaterThanOrEqual(44)
  expect(normal.height).toBeGreaterThanOrEqual(44)

  // A one-character link must still have a 44x44 target.
  await page.locator('#view-source').click()
  await page.locator('#editor').fill('[a](https://example.org)')
  await page.locator('#view-preview').click()
  await expect(page.locator('#preview a')).toHaveText('a')
  const short = await measure()
  expect(short.width).toBeGreaterThanOrEqual(44)
  expect(short.height).toBeGreaterThanOrEqual(44)

  await page.setViewportSize({ width: 320, height: 812 })
  await assertNoPageOverflow(page)
})

test('MDP-10: distinct accessible names and semantic document output', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await prepare(page)

  await expect(page.getByRole('textbox', { name: 'Markdown source' })).toHaveCount(1)

  await page.locator('#view-preview').click()
  await expect(page.getByRole('region', { name: 'Preview' })).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1, name: 'Heading' })).toHaveCount(1)
  await expect(page.getByRole('list')).toHaveCount(1)
  await expect(page.getByRole('listitem')).toHaveCount(2)
  await expect(page.locator('#preview pre code')).toHaveCount(1)
})

test('MDP-10: text contrast meets 4.5:1 and the focus indicator meets 3:1', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await prepare(page)

  await page.mouse.click(2, 8)
  await page.keyboard.press('Tab')
  const metrics = await page.evaluate(() => {
    const rgb = (value: string): number[] => {
      const match = value.match(/\d+(\.\d+)?/g)
      return match ? match.slice(0, 3).map(Number) : [0, 0, 0]
    }
    const channel = (value: number): number => {
      const v = value / 255
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    }
    const luminance = (colour: number[]): number =>
      0.2126 * channel(colour[0]) + 0.7152 * channel(colour[1]) + 0.0722 * channel(colour[2])
    const ratio = (a: number[], b: number[]): number => {
      const x = luminance(a)
      const y = luminance(b)
      const high = Math.max(x, y)
      const low = Math.min(x, y)
      return (high + 0.05) / (low + 0.05)
    }
    const style = (selector: string): CSSStyleDeclaration =>
      getComputedStyle(document.querySelector(selector) as Element)
    const background = rgb(style('body').backgroundColor)
    const active = document.activeElement as HTMLElement
    const activeStyle = getComputedStyle(active)

    return {
      activeId: active.id,
      bodyText: ratio(rgb(style('body').color), background),
      mutedText: ratio(rgb(style('#empty-hint').color), background),
      buttonText: ratio(
        rgb(style('#open-file').color),
        rgb(style('#open-file').backgroundColor),
      ),
      errorText: ratio(rgb(style('#error-message').color), background),
      linkText: ratio(rgb(style('#preview a').color), background),
      focusWidth: Number.parseFloat(activeStyle.outlineWidth),
      focusStyle: activeStyle.outlineStyle,
      focusContrast: ratio(rgb(activeStyle.outlineColor), background),
    }
  })

  expect(metrics.activeId).toBe('open-file')
  expect(metrics.bodyText).toBeGreaterThanOrEqual(4.5)
  expect(metrics.mutedText).toBeGreaterThanOrEqual(4.5)
  expect(metrics.buttonText).toBeGreaterThanOrEqual(4.5)
  expect(metrics.errorText).toBeGreaterThanOrEqual(4.5)
  expect(metrics.linkText).toBeGreaterThanOrEqual(4.5)
  expect(metrics.focusStyle).not.toBe('none')
  expect(metrics.focusWidth).toBeGreaterThanOrEqual(3)
  expect(metrics.focusContrast).toBeGreaterThanOrEqual(3)
})

test('MDP-10: keyboard order reaches every surface without a trap', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await prepare(page)

  const seen = await tabCycle(page, 8)
  console.log(`MDP-10 tab order: ${seen.join(' -> ')}`)

  expect(seen).toContain('button#open-file')
  expect(seen).toContain('button#view-source')
  expect(seen).toContain('button#view-preview')
  expect(new Set(seen).size).toBeGreaterThanOrEqual(4)
  for (let index = 4; index < seen.length; index += 1) {
    expect(
      seen[index] === seen[index - 1] &&
        seen[index] === seen[index - 2] &&
        seen[index] === seen[index - 3],
    ).toBe(false)
  }

  // On a phone the preview surface is reachable by activating the Preview tab.
  await page.locator('#view-preview').click()
  await page.evaluate(() => {
    ;(document.activeElement as HTMLElement | null)?.blur()
  })
  const previewOrder = await tabCycle(page, 6)
  console.log(`MDP-10 preview tab order: ${previewOrder.join(' -> ')}`)
  expect(previewOrder).toContain('div#preview')
})
