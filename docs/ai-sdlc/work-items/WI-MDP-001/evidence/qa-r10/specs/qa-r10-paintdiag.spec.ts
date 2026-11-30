// QA instrument diagnostic (r10): which paint-frame APIs actually produce
// entries in this Chromium headless build. Records supportedEntryTypes,
// Element Timing behaviour and IntersectionObserver timing relative to a
// controlled text change.
import { test, type Page } from '@playwright/test'
import { gotoApp } from './qa-lib'

test('diagnostic: paint instruments availability', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await gotoApp(page)
  const report = await page.evaluate(
    () =>
      new Promise<Record<string, unknown>>((resolve) => {
        const supported = PerformanceObserver.supportedEntryTypes?.slice() ?? []
        // Element Timing
        const elementEntries: unknown[] = []
        let elementObserveError: string | null = null
        let observer: PerformanceObserver | null = null
        try {
          observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              const timing = entry as PerformanceElementTiming
              elementEntries.push({
                id: entry.id,
                startTime: timing.startTime,
                renderTime: timing.renderTime,
              })
            }
          })
          observer.observe({ type: 'element', buffered: false })
        } catch (error) {
          elementObserveError = String(error)
        }
        // IntersectionObserver on a marker we mutate at t0
        let ioTime: number | null = null
        let changeAt: number | null = null
        const marker = document.createElement('p')
        marker.id = 'qa-io-marker'
        marker.textContent = 'start'
        marker.style.cssText = 'height:2px;color:transparent;margin:0;'
        document.querySelector('.editor-panel')!.appendChild(marker)
        new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (ioTime === null) ioTime = entry.time
          }
        }).observe(marker)
        setTimeout(() => {
          marker.textContent = 'CHANGED-' + Date.now()
          changeAt = performance.now()
        }, 300)
        setTimeout(() => {
          observer?.disconnect()
          resolve({
            supported,
            elementObserveError,
            elementEntries,
            ioTime,
            changeAt,
            ioDelta: ioTime !== null && changeAt !== null ? ioTime - changeAt : null,
          })
        }, 1500)
      }),
  )
  console.log('PAINT-DIAG', JSON.stringify(report))
})
