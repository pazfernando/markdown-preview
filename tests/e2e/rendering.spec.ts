import { expect, test, type Page } from '@playwright/test'
import {
  CEILING_BYTES,
  gotoApp,
  loadFile,
  measureRender,
  recordRequests,
  waitForPreviewText,
  repeatParagraphs,
} from './helpers'

async function throttle(page: Page): Promise<void> {
  const client = await page.context().newCDPSession(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
}

test.describe('typing and live preview', () => {
  test('MDP-01: typing # Title renders a level-one heading within 2,000 ms', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    await throttle(page)

    const measurement = await measureRender(page, '# Title')
    console.log(`MDP-01 render: ${measurement.elapsed.toFixed(1)} ms (${measurement.outcome})`)

    expect(measurement.outcome).toBe('validated')
    await expect(page.locator('#preview h1')).toHaveText('Title')
    expect(measurement.elapsed).toBeLessThan(2_000)
  })

  test('MDP-02: a 256 KiB paste is accepted without truncation and meets the latency budget', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    await throttle(page)

    const fixture = repeatParagraphs(CEILING_BYTES)
    const measurement = await measureRender(page, fixture)
    console.log(
      `MDP-02 render: ${measurement.elapsed.toFixed(1)} ms (${measurement.outcome}), editor ${measurement.editorLength} chars`,
    )

    expect(measurement.editorLength).toBe(fixture.length)
    await expect(page.locator('#editor')).toHaveValue(fixture)
    expect(measurement.outcome).toBe('validated')
    expect(measurement.elapsed).toBeLessThan(2_000)

    // No truncation on the preview path either: every source block is present
    // in the rendered document, not merely a visible prefix.
    const expectedParagraphs = fixture.split('\n\n').filter(Boolean).length
    const renderedParagraphs = await page
      .locator('#preview')
      .evaluate((element) => element.querySelectorAll('p').length)
    expect(renderedParagraphs).toBe(expectedParagraphs)
  })
})

test.describe('local file loading', () => {
  test('MDP-03: a valid .MD file replaces the document and a BOM is not shown', async ({ page }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('Old')
    await waitForPreviewText(page, 'Old')

    await loadFile(page, 'notes.MD', Buffer.from('\uFEFF## New', 'utf8'))
    await expect(page.locator('#editor')).toHaveValue('## New')
    await expect(page.locator('#preview h2')).toHaveText('New')
    await expect(page.locator('#preview')).not.toContainText('Old')
  })

  test('MDP-03: valid 1 KiB, 100 KiB and 256 KiB files load within 1 second under 4x CPU', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await gotoApp(page)
    await throttle(page)

    for (const bytes of [1_024, 102_400, CEILING_BYTES]) {
      const fixture = repeatParagraphs(bytes)
      await loadFile(page, `fixture-${bytes}.md`, Buffer.from(fixture, 'utf8'))
      await page.waitForFunction(
        (expected) => (document.getElementById('editor') as HTMLTextAreaElement).value.length === expected,
        fixture.length,
      )
      const timing = await page.evaluate(() => {
        const events = (window as unknown as {
          __mdpTest: { events: Array<{ type: string; at: number }> }
        }).__mdpTest.events
        const start = [...events].reverse().find((event) => event.type === 'read-start')
        const end = [...events].reverse().find((event) => event.type === 'file-loaded')
        return start && end ? end.at - start.at : -1
      })
      console.log(`MDP-03 ${bytes} bytes: ${timing.toFixed(1)} ms from read start to load complete`)
      expect(timing, `${bytes} bytes`).toBeGreaterThanOrEqual(0)
      expect(timing, `${bytes} bytes`).toBeLessThan(1_000)
    }
  })

  test('MDP-03: a held read shows "Opening file…" and disables controls', async ({ page }) => {
    await gotoApp(page)
    await page.evaluate(() => {
      const bridge = (window as unknown as { __mdpTest: { hooks: Record<string, unknown> } }).__mdpTest
      bridge.hooks.holdRead = true
    })

    const loading = page.locator('#file-input').setInputFiles({
      name: 'held.md',
      mimeType: 'text/markdown',
      buffer: Buffer.from('## Held', 'utf8'),
    })

    await expect(page.locator('#status')).toHaveText('Opening file\u2026')
    await expect(page.locator('#editor')).toBeDisabled()
    await expect(page.locator('#open-file')).toBeDisabled()
    await expect(page.locator('#file-input')).toBeDisabled()

    await page.evaluate(() => {
      ;(window as unknown as { __mdpTest: { releaseRead(): void } }).__mdpTest.releaseRead()
    })
    await loading
    await expect(page.locator('#editor')).toBeEnabled()
    await expect(page.locator('#preview h2')).toHaveText('Held')
    await expect(page.locator('#status')).toHaveText('Opened held.md.')
  })

  test('MDP-04: invalid UTF-8 is rejected and the current document is preserved', async ({
    page,
  }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('kept')
    await waitForPreviewText(page, 'kept')

    await loadFile(page, 'bad.md', Buffer.from([0xc3, 0x28]))
    await expect(page.locator('#error-message')).toHaveText('Cannot open file: use UTF-8 encoding.')
    await expect(page.locator('#editor')).toHaveValue('kept')
    await expect(page.locator('#preview')).toContainText('kept')
    await expect(page.locator('#file-input')).toBeEnabled()
  })

  test('MDP-05: 262,145 bytes is rejected and 262,144 bytes accepted (raw bytes, multibyte and BOM)', async ({
    page,
  }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('kept')
    await waitForPreviewText(page, 'kept')

    const oversized = Buffer.alloc(CEILING_BYTES + 1, 0x61)
    await loadFile(page, 'big.md', oversized)
    await expect(page.locator('#error-message')).toHaveText('File too large. Maximum: 256 KiB.')
    await expect(page.locator('#editor')).toHaveValue('kept')

    const atCeiling = Buffer.alloc(CEILING_BYTES, 0x61)
    await loadFile(page, 'ceiling.md', atCeiling)
    await page.waitForFunction(
      (length) => (document.getElementById('editor') as HTMLTextAreaElement).value.length === length,
      CEILING_BYTES,
    )
    await expect(page.locator('#error')).toBeHidden()

    // Multibyte content: one two-byte 'é' plus ASCII padding is exactly
    // 262,144 bytes but only 262,143 characters. The limit counts bytes.
    const multibyte = Buffer.concat([Buffer.from('é', 'utf8'), Buffer.alloc(CEILING_BYTES - 2, 0x61)])
    expect(multibyte).toHaveLength(CEILING_BYTES)
    await loadFile(page, 'multibyte.md', multibyte)
    await page.waitForFunction(
      (length) => (document.getElementById('editor') as HTMLTextAreaElement).value.length === length,
      CEILING_BYTES - 1,
    )
    expect(
      await page.locator('#editor').evaluate((element) =>
        (element as HTMLTextAreaElement).value.startsWith('é'),
      ),
    ).toBe(true)

    const multibyteBig = Buffer.concat([Buffer.from('é', 'utf8'), Buffer.alloc(CEILING_BYTES - 1, 0x61)])
    expect(multibyteBig).toHaveLength(CEILING_BYTES + 1)
    await loadFile(page, 'multibyte-big.md', multibyteBig)
    await expect(page.locator('#error-message')).toHaveText('File too large. Maximum: 256 KiB.')
    // The rejected file did not replace the document accepted before it.
    await page.waitForFunction(
      (length) => (document.getElementById('editor') as HTMLTextAreaElement).value.length === length,
      CEILING_BYTES - 1,
    )

    // A leading BOM is part of the raw byte count and is not shown as text.
    const bom = Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.alloc(CEILING_BYTES - 3, 0x61)])
    expect(bom).toHaveLength(CEILING_BYTES)
    await loadFile(page, 'bom.md', bom)
    await page.waitForFunction(
      (length) => (document.getElementById('editor') as HTMLTextAreaElement).value.length === length,
      CEILING_BYTES - 3,
    )
    expect(
      await page.locator('#editor').evaluate((element) =>
        (element as HTMLTextAreaElement).value.startsWith('\uFEFF'),
      ),
    ).toBe(false)

    const bomBig = Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.alloc(CEILING_BYTES - 2, 0x61)])
    expect(bomBig).toHaveLength(CEILING_BYTES + 1)
    await loadFile(page, 'bom-big.md', bomBig)
    await expect(page.locator('#error-message')).toHaveText('File too large. Maximum: 256 KiB.')
  })

  test('MDP-15: a non-.md file is rejected with the exact message', async ({ page }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('kept')
    await waitForPreviewText(page, 'kept')

    await loadFile(page, 'notes.txt', Buffer.from('ignored', 'utf8'))
    await expect(page.locator('#error-message')).toHaveText('Choose a .md file.')
    await expect(page.locator('#editor')).toHaveValue('kept')
    await expect(page.locator('#preview')).toContainText('kept')
  })
})

test.describe('empty state and syntax baseline', () => {
  test('MDP-09: deleting all text shows the empty hint outside the document', async ({ page }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('# Title')
    await page.waitForFunction(() => document.querySelector('#preview h1') !== null)

    await page.locator('#editor').fill('')
    await expect(page.locator('#empty-hint')).toBeVisible()
    await expect(page.locator('#preview')).toBeEmpty()
    await expect(page.locator('#editor')).toBeEnabled()
  })

  test('MDP-09: a zero-byte .md file shows the empty hint', async ({ page }) => {
    await gotoApp(page)
    await page.locator('#editor').fill('existing')
    await waitForPreviewText(page, 'existing')

    await loadFile(page, 'empty.md', Buffer.from(''))
    await expect(page.locator('#editor')).toHaveValue('')
    await expect(page.locator('#empty-hint')).toBeVisible()
    await expect(page.locator('#preview')).toBeEmpty()
  })

  test('MDP-12: each approved syntax fixture renders its specified output', async ({ page }) => {
    await gotoApp(page)

    const fixtures: Array<{ source: string; assert: () => Promise<void> }> = [
      {
        source: '# Level one',
        assert: async () => {
          await expect(page.locator('#preview h1')).toHaveText('Level one')
        },
      },
      {
        source: 'first\n\nsecond',
        assert: async () => {
          await expect(page.locator('#preview p')).toHaveCount(2)
        },
      },
      {
        source: '**strong** and *emphasis*',
        assert: async () => {
          await expect(page.locator('#preview strong')).toHaveText('strong')
          await expect(page.locator('#preview em')).toHaveText('emphasis')
        },
      },
      {
        source: '- one\n- two',
        assert: async () => {
          await expect(page.locator('#preview ul li')).toHaveCount(2)
        },
      },
      {
        source: '1. first\n2. second',
        assert: async () => {
          await expect(page.locator('#preview ol li')).toHaveCount(2)
        },
      },
      {
        source: '> quoted',
        assert: async () => {
          await expect(page.locator('#preview blockquote')).toHaveText('quoted')
        },
      },
      {
        source: 'use `a<b>` inline',
        assert: async () => {
          await expect(page.locator('#preview code')).toHaveText('a<b>')
          await expect(page.locator('#preview b')).toHaveCount(0)
        },
      },
      {
        source: '```\n<b>literal</b>\n```',
        assert: async () => {
          await expect(page.locator('#preview pre code')).toHaveText('<b>literal</b>\n')
          await expect(page.locator('#preview b')).toHaveCount(0)
        },
      },
      {
        source: '[Example](https://example.org)',
        assert: async () => {
          await expect(page.locator('#preview a')).toHaveText('Example')
          await expect(page.locator('#preview a')).toHaveAttribute('href', 'https://example.org/')
        },
      },
      {
        source: '![diagram](https://example.org/a.png)',
        assert: async () => {
          await expect(page.locator('#preview')).toContainText('diagram')
          await expect(page.locator('#preview img')).toHaveCount(0)
        },
      },
      {
        source: 'above\n\n---\n\nbelow',
        assert: async () => {
          await expect(page.locator('#preview hr')).toHaveCount(1)
        },
      },
      {
        source: 'an unmatched ` backtick',
        assert: async () => {
          await expect(page.locator('#preview')).toContainText('`')
          await expect(page.locator('#preview code')).toHaveCount(0)
        },
      },
    ]

    const requests = recordRequests(page)
    for (const fixture of fixtures) {
      await page.locator('#editor').fill(fixture.source)
      await fixture.assert()
    }

    expect(requests.filter((request) => request.url.includes('example.org'))).toEqual([])
    await expect(page.locator('#preview')).not.toContainText('<b>literal</b>')
  })
})
