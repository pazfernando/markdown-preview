/**
 * Correction r5 measurement harness (WI-MDP-001).
 *
 * Reproduces the numbers recorded in implementation-correction-r5.md:
 *   1. Native textarea frame latency at the NF-05 profile.
 *   2. Whole-document parse/sanitise/validate/insert breakdown.
 *   3. Per-block versus whole-document cost for a mostly-unique 1 MiB document.
 *   4. End-to-end app timings per fixture size.
 *
 * Requires a Vite dev server started with VITE_TEST_HOOKS=true (the pipeline
 * breakdown imports /src modules), e.g.:
 *
 *   VITE_TEST_HOOKS=true npx vite --port 5188 --strictPort
 *   BASE=http://127.0.0.1:5188 node docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/measure-r5.mjs
 *
 * Profile: Chromium, 375x812 CSS px, Emulation.setCPUThrottlingRate(4).
 */
import { chromium } from '@playwright/test'

const base = process.env.BASE || 'http://127.0.0.1:5202'
const PARAGRAPH = 'A paragraph with **strong** and *emphasis* and a [link](https://example.org).\n\n'

function repeatParagraphs(bytes) {
  return PARAGRAPH.repeat(Math.ceil(bytes / PARAGRAPH.length)).slice(0, bytes)
}

function uniqueParagraphs(bytes) {
  const parts = []
  let total = 0
  for (let index = 0; total < bytes; index += 1) {
    const token = `uqa-${index.toString().padStart(6, '0')}-${(index * 2654435761) % 1000000}`
    const paragraph = `Paragraph ${token} with **strong ${index}** and *emphasis ${index}* and a [link ${index}](https://example.org/${index}).\n\n`
    const take = Math.min(paragraph.length, bytes - total)
    parts.push(take < paragraph.length ? paragraph.slice(0, take) : paragraph)
    total += take
  }
  return parts.join('')
}

const round = (value) => Math.round(value * 10) / 10
const stats = (values) => {
  const sorted = [...values].sort((a, b) => a - b)
  return {
    min: round(sorted[0]),
    median: round(sorted[Math.floor(sorted.length / 2)]),
    max: round(sorted[sorted.length - 1]),
  }
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 375, height: 812 } })
await page.goto(base)
await page.waitForFunction(() => Boolean(window.__mdpTest))
const client = await page.context().newCDPSession(page)
await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

const result = {
  browser: browser.version(),
  profile: { viewport: '375x812', cpuThrottle: 4 },
  coldUnique1MiB: null,
  nativeTextareaFrameLatency: {},
  pipeline: {},
  perBlockVsWhole: {},
  app: {},
}

// 0. Cold first render of a mostly-unique 1 MiB document (the QA-observed
//    defect: the first paste in a freshly loaded page).
{
  const cold = await page.evaluate(async () => {
    function unique(bytes) {
      const parts = []
      let total = 0
      for (let index = 0; total < bytes; index += 1) {
        const token = `uqa-${index.toString().padStart(6, '0')}-${(index * 2654435761) % 1000000}`
        const paragraph = `Paragraph ${token} with **strong ${index}** and *emphasis ${index}* and a [link ${index}](https://example.org/${index}).\n\n`
        const take = Math.min(paragraph.length, bytes - total)
        parts.push(take < paragraph.length ? paragraph.slice(0, take) : paragraph)
        total += take
      }
      return parts.join('')
    }
    const editor = document.getElementById('editor')
    const bridge = window.__mdpTest
    bridge.events.length = 0
    const startedAt = performance.now()
    editor.value = unique(1048576)
    editor.dispatchEvent(new Event('input', { bubbles: true }))
    const wait = performance.now()
    while (performance.now() - wait < 30000) {
      const terminal = bridge.events.find(
        (event) => event.type === 'validated' || event.type === 'render-error',
      )
      if (terminal) {
        return {
          elapsed: Math.round((terminal.at - startedAt) * 10) / 10,
          terminal: terminal.type,
          detail: terminal.detail ?? null,
        }
      }
      await new Promise((resolve) => setTimeout(resolve, 20))
    }
    return { elapsed: -1, terminal: 'timeout', detail: null }
  })
  result.coldUnique1MiB = cold
  // Leave the app in the empty state before the remaining measurements.
  await page.evaluate(async () => {
    const editor = document.getElementById('editor')
    editor.value = ''
    editor.dispatchEvent(new Event('input', { bubbles: true }))
    await new Promise((resolve) => setTimeout(resolve, 200))
  })
}

// 1. Native textarea relayout cost (no application render work).
{
  const sizes = { '1KiB': 1024, '100KiB': 102400, '256KiB': 262144, '512KiB': 524288, '1MiB': 1048576 }
  const measurements = await page.evaluate(async (sizes) => {
    const editor = document.getElementById('editor')
    const make = (n, salt) => {
      const p = 'A paragraph with **strong** and a [link](https://example.org).\n\n'
      return p.repeat(Math.ceil(n / p.length)).slice(0, n) + salt
    }
    const out = {}
    for (const [name, bytes] of Object.entries(sizes)) {
      const frames = []
      for (let run = 0; run < 3; run += 1) {
        editor.value = ''
        await new Promise((r) => requestAnimationFrame(r))
        editor.value = make(bytes, run)
        const startedAt = performance.now()
        await new Promise((r) => requestAnimationFrame(r))
        frames.push(performance.now() - startedAt)
      }
      editor.value = ''
      out[name] = frames
    }
    return out
  }, sizes)
  for (const [name, frames] of Object.entries(measurements)) {
    result.nativeTextareaFrameLatency[name] = stats(frames)
  }
}

// 2 & 3. Pipeline cost, with and without the per-block decomposition.
{
  const pipeline = await page.evaluate(async () => {
    const { parseMarkdown } = await import('/src/parser.ts')
    const { sanitizeToFragment } = await import('/src/sanitize.ts')
    const { findViolations } = await import('/src/validate.ts')
    const { splitMarkdownBlocks } = await import('/src/blocks.ts')
    const P = 'A paragraph with **strong** and *emphasis* and a [link](https://example.org).\n\n'
    const repeat = (n) => P.repeat(Math.ceil(n / P.length)).slice(0, n)
    function unique(bytes) {
      const parts = []
      let total = 0
      for (let i = 0; total < bytes; i += 1) {
        const token = `uqa-${i.toString().padStart(6, '0')}-${(i * 2654435761) % 1000000}`
        const p = `Paragraph ${token} with **strong ${i}** and *emphasis ${i}* and a [link ${i}](https://example.org/${i}).\n\n`
        const take = Math.min(p.length, bytes - total)
        parts.push(take < p.length ? p.slice(0, take) : p)
        total += take
      }
      return parts.join('')
    }
    const measureWhole = (src) => {
      const started = performance.now()
      let t = performance.now()
      const html = parseMarkdown(src)
      const parse = performance.now() - t
      t = performance.now()
      const frag = sanitizeToFragment(html)
      const sanitize = performance.now() - t
      t = performance.now()
      findViolations(frag)
      const preValidate = performance.now() - t
      t = performance.now()
      const target = document.createElement('div')
      document.body.append(target)
      target.replaceChildren(frag)
      const insert = performance.now() - t
      t = performance.now()
      findViolations(target)
      const postValidate = performance.now() - t
      target.remove()
      return {
        parse,
        sanitize,
        preValidate,
        insert,
        postValidate,
        total: performance.now() - started,
      }
    }
    const measureBlocks = (src) => {
      const started = performance.now()
      const blocks = splitMarkdownBlocks(src)
      const combined = document.createDocumentFragment()
      let parse = 0
      let sanitize = 0
      let validate = 0
      for (const block of blocks) {
        let t = performance.now()
        const html = parseMarkdown(block)
        parse += performance.now() - t
        t = performance.now()
        const frag = sanitizeToFragment(html)
        sanitize += performance.now() - t
        t = performance.now()
        findViolations(frag)
        validate += performance.now() - t
        combined.append(frag)
      }
      return {
        blocks: blocks.length,
        parse,
        sanitize,
        validate,
        total: performance.now() - started,
      }
    }
    const out = { pipeline: {}, perBlock: {} }
    for (const [name, src] of [
      ['repeat100KiB', repeat(102400)],
      ['repeat1MiB', repeat(1048576)],
      ['unique100KiB', unique(102400)],
      ['unique1MiB', unique(1048576)],
    ]) {
      const runs = []
      for (let run = 0; run < 2; run += 1) runs.push(measureWhole(src))
      out.pipeline[name] = runs
      const blockRuns = []
      for (let run = 0; run < 2; run += 1) blockRuns.push(measureBlocks(src))
      out.perBlock[name] = blockRuns
    }
    return out
  })
  for (const [name, runs] of Object.entries(pipeline.pipeline)) {
    result.pipeline[name] = runs.map((run) => ({
      parse: round(run.parse),
      sanitize: round(run.sanitize),
      preValidate: round(run.preValidate),
      insert: round(run.insert),
      postValidate: round(run.postValidate),
      total: round(run.total),
    }))
  }
  for (const [name, runs] of Object.entries(pipeline.perBlock)) {
    result.perBlockVsWhole[name] = runs.map((run) => ({
      blocks: run.blocks,
      parse: round(run.parse),
      sanitize: round(run.sanitize),
      validate: round(run.validate),
      total: round(run.total),
    }))
  }
}

// 4. End-to-end app timings.
{
  const app = await page.evaluate(async () => {
    const P = 'A paragraph with **strong** and *emphasis* and a [link](https://example.org).\n\n'
    const repeat = (n) => P.repeat(Math.ceil(n / P.length)).slice(0, n)
    function unique(bytes) {
      const parts = []
      let total = 0
      for (let i = 0; total < bytes; i += 1) {
        const token = `uqa-${i.toString().padStart(6, '0')}-${(i * 2654435761) % 1000000}`
        const p = `Paragraph ${token} with **strong ${i}** and *emphasis ${i}* and a [link ${i}](https://example.org/${i}).\n\n`
        const take = Math.min(p.length, bytes - total)
        parts.push(take < p.length ? p.slice(0, take) : p)
        total += take
      }
      return parts.join('')
    }
    const editor = document.getElementById('editor')
    const bridge = window.__mdpTest
    const out = {}
    for (const [name, text] of [
      ['repeat1KiB', repeat(1024)],
      ['repeat100KiB', repeat(102400)],
      ['unique100KiB', unique(102400)],
      ['repeat256KiB', repeat(262144)],
      ['repeat1MiB', repeat(1048576)],
      ['unique1MiB', unique(1048576)],
    ]) {
      bridge.events.length = 0
      let inputAt = -1
      editor.addEventListener('input', () => { if (inputAt < 0) inputAt = performance.now() }, { once: true })
      editor.value = text
      editor.dispatchEvent(new Event('input', { bubbles: true }))
      let frameAt = -1
      await new Promise((resolve) => requestAnimationFrame(() => { frameAt = performance.now(); resolve() }))
      const wait = performance.now()
      while (performance.now() - wait < 30000) {
        if (bridge.events.some((e) => e.type === 'validated' || e.type === 'render-error')) break
        await new Promise((r) => setTimeout(r, 20))
      }
      const terminal = bridge.events.find((e) => e.type === 'validated' || e.type === 'render-error')
      const start = bridge.events.find((e) => e.type === 'render-start')
      out[name] = {
        inputToFrame: data(inputAt, frameAt),
        inputToRenderStart: data(inputAt, start?.at),
        inputToTerminal: data(inputAt, terminal?.at),
        terminal: terminal?.type ?? null,
        detail: terminal?.detail ?? null,
      }
      editor.value = ''
      editor.dispatchEvent(new Event('input', { bubbles: true }))
      await new Promise((r) => setTimeout(r, 100))
    }
    function data(from, to) {
      return from >= 0 && typeof to === 'number' ? Math.round((to - from) * 10) / 10 : null
    }
    return out
  })
  result.app = app
}

console.log(JSON.stringify(result, null, 2))
await browser.close()
