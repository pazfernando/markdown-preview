// QA instrument diagnostic 2 (r10): IntersectionObserver display:none→block
// method — does the first intersection notification land in the rendering
// frame of the controlled change (ioTime >= changeAt, small delta)?
import { test, type Page } from '@playwright/test'
import { gotoApp } from './qa-lib'

test('diagnostic: IO paint-frame method', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await gotoApp(page)
  for (let round = 0; round < 4; round += 1) {
    const result = await page.evaluate(
      (round) =>
        new Promise<{ changeAt: number; ioTime: number | null }>((resolve) => {
          const editor = document.getElementById('editor') as HTMLTextAreaElement
          const panel = editor.closest('.panel') as HTMLElement
          const marker = document.createElement('p')
          marker.id = `qa-io-${round}`
          marker.textContent = 'Z'.repeat(20)
          marker.style.cssText = 'display:none;height:2px;color:transparent;margin:0;'
          panel.appendChild(marker)
          let changeAt = 0
          let ioTime: number | null = null
          new IntersectionObserver((entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting && ioTime === null) ioTime = entry.time
            }
          }).observe(marker)
          const capture = (): void => {
            changeAt = performance.now()
            marker.style.display = 'block'
            editor.removeEventListener('input', capture, true)
            // resolve after one subsequent rendering opportunity has passed
            requestAnimationFrame(() =>
              requestAnimationFrame(() => setTimeout(() => resolve({ changeAt, ioTime }), 50)),
            )
          }
          editor.addEventListener('input', capture, true)
          editor.value = `# Diagnostic round ${round} ${Date.now()}`
          editor.dispatchEvent(new Event('input', { bubbles: true }))
        }),
    )
    const delta = result.changeAt && result.ioTime !== null ? result.ioTime - result.changeAt : null
    console.log(`IO-DIAG round ${round}: changeAt=${result.changeAt.toFixed(1)} ioTime=${result.ioTime?.toFixed(1)} delta=${delta?.toFixed(1)} ms valid=${delta !== null && delta >= 0 && delta < 100}`)
  }
})
