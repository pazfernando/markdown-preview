// QA diagnostic: why is #retry hidden after the FR-20 timeout path?
import { test } from '@playwright/test'
import { gotoApp } from '../../../../../../tests/e2e/helpers'

test('QA-debug: FR-20 timeout state', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await gotoApp(page)
  await page.evaluate(() => {
    const b = (window as unknown as { __mdpTest: { hooks: Record<string, unknown> } }).__mdpTest
    b.hooks.renderNeverCompletes = true
  })
  await page.locator('#editor').fill('# Never debug')
  await page.waitForFunction(
    () => document.getElementById('error-message')?.textContent === 'Preview unavailable. Your text is kept.',
  )
  const dump = async (label: string): Promise<void> => {
    const state = await page.evaluate(() => {
      const retry = document.getElementById('retry') as HTMLElement
      const box = document.getElementById('error') as HTMLElement
      const b = (window as unknown as { __mdpTest?: { events: Array<{ type: string; revision: number }>; state(): unknown } }).__mdpTest
      return {
        retryHiddenAttr: retry?.hidden,
        retryHiddenProp: retry?.hidden,
        retryDisplay: retry ? getComputedStyle(retry).display : 'absent',
        retryBox: retry ? JSON.stringify(retry.getBoundingClientRect()) : 'absent',
        boxHidden: box?.hidden,
        message: document.getElementById('error-message')?.textContent,
        events: b ? b.events.map((e) => `${e.type}@${e.revision}`) : [],
        appState: b ? JSON.stringify(b.state()) : 'none',
      }
    })
    console.log(label, JSON.stringify(state))
  }
  await dump('QA-debug at-error:')
  await page.waitForTimeout(3000)
  await dump('QA-debug after-3s:')
})
