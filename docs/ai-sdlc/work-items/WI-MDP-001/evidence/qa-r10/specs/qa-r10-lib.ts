// Shared helpers for the r10 independent QA coverage probes.
import type { CDPSession } from 'playwright-core'
import type { Page } from '@playwright/test'

export const CANARY = 'QA10-CANARY-88f4c1'

export interface RequestRecord {
  url: string
  method: string
}

const monitors = new Map<string, CDPSession & { requestQueue?: RequestRecord[] }>()
let counter = 0

/**
 * Attaches a CDP network monitor to the page. Only requests observed after the
 * call are collected, so the monitor must be attached after the page and its
 * own assets have loaded.
 */
export async function startNetworkMonitor(page: Page): Promise<string> {
  const client = (await page.context().newCDPSession(page)) as CDPSession & {
    requestQueue?: RequestRecord[]
  }
  client.requestQueue = []
  await client.send('Network.enable')
  client.on('Network.requestWillBeSent', (event) => {
    client.requestQueue?.push({ url: event.request.url, method: event.request.method })
  })
  const handle = `qa10-monitor-${++counter}`
  monitors.set(handle, client)
  return handle
}

export async function readRequests(handle: string): Promise<RequestRecord[]> {
  const client = monitors.get(handle)
  return client?.requestQueue ?? []
}

/** WCAG relative luminance contrast ratio between two sRGB hex colours. */
export function contrastRatio(foreground: string, background: string): number {
  const lum = (hex: string): number => {
    const value = hex.replace('#', '')
    const channels = [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16) / 255)
    const [r, g, b] = channels.map((c) =>
      c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4),
    )
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const l1 = lum(foreground)
  const l2 = lum(background)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}
