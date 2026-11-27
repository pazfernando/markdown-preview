/**
 * Correction r6 measurement harness (WI-MDP-001, HD-MDP-08 ceiling).
 *
 * Measures, at the mandated NF-05 profile (Chromium, 375x812 CSS px, 4x CPU
 * throttling, assets loaded):
 *
 *   1. The native textarea paint floor for a single-character edit.
 *   2. The application matrix: 20 paste edits and 20 real-keyboard typing edits
 *      over 1 KiB, 100 KiB and the 512 KiB (524,288-byte) ceiling, for both a
 *      repeated-paragraph fixture and a mostly-unique fixture, recording
 *      input-event-to-first-frame, input-event-to-latest-preview-completion and
 *      semantic completeness (editor length and rendered paragraph count).
 *   3. Local file processing from read start to editor replacement for 1 KiB,
 *      100 KiB and exactly 512 KiB.
 *
 * Requires a Vite dev server with the test bridge:
 *
 *   VITE_TEST_HOOKS=true npx vite --port 5199 --strictPort
 *   BASE=http://127.0.0.1:5199 node docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/measure-r6.mjs
 *
 * The first animation frame is the point at which the updated editor can be
 * painted; input is captured in the capture phase, before any application
 * handler, so the numbers are not handler durations. The double-rAF native
 * probe is a separate paint-completion floor for the input surface alone.
 */
import { chromium } from '@playwright/test'

const base = process.env.BASE || 'http://127.0.0.1:5199'
const CEILING = 524_288
const EDITS = 20

function repeatParagraphs(bytes) {
  const paragraph =
    'A paragraph with **strong** and *emphasis* and a [link](https://example.org).\n\n'
  return paragraph.repeat(Math.ceil(bytes / paragraph.length)).slice(0, bytes)
}

function uniqueParagraphs(bytes) {
  const parts = []
  let total = 0
  for (let index = 0; total < bytes; index += 1) {
    const token = `uqa-${index.toString().padStart(6, '0')}-${(index * 2654435761) % 1_000_000}`
    const paragraph = `Paragraph ${token} with **strong ${index}** and *emphasis ${index}* and a [link ${index}](https://example.org/${index}).\n\n`
    const take = Math.min(paragraph.length, bytes - total)
    parts.push(take < paragraph.length ? paragraph.slice(0, take) : paragraph)
    total += take
  }
  return parts.join('')
}

const round = (value) => Math.round(value * 10) / 10

function stats(values) {
  const sorted = [...values].sort((a, b) => a - b)
  const at = (p) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))]
  return {
    min: round(sorted[0]),
    median: round(at(0.5)),
    p95: round(at(0.95)),
    max: round(sorted[sorted.length - 1]),
  }
}

function expectedParagraphs(source) {
  return source.split('\n\n').filter(Boolean).length
}

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 375, height: 812 } })
const page = await context.newPage()
await page.goto(base)
await page.waitForFunction(() => Boolean(window.__mdpTest))
const client = await context.newCDPSession(page)
await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })

const result = {
  browser: browser.version(),
  profile: { viewport: '375x812', cpuThrottle: 4, editsPerCell: EDITS },
  nativeFloor: {},
  matrix: {},
  fileProcessing: {},
}

// Warm up the module graph and JIT with a small edit.
await page.evaluate(async () => {
  const editor = document.getElementById('editor')
  editor.value = '# warm up'
  editor.dispatchEvent(new Event('input', { bubbles: true }))
  const bridge = window.__mdpTest
  const until = performance.now() + 5000
  while (performance.now() < until) {
    if (bridge.events.some((e) => e.type === 'validated' || e.type === 'render-error')) break
    await new Promise((r) => setTimeout(r, 5))
  }
})

// 1. Native textarea floor: a single-character edit and a full value set,
//    measured in an isolated textarea so no application work is included.
result.nativeFloor = await page.evaluate(async (bytes) => {
  const src = (() => {
    const parts = []
    let total = 0
    for (let index = 0; total < bytes; index += 1) {
      const token = `uqa-${index.toString().padStart(6, '0')}-${(index * 2654435761) % 1000000}`
      const p = `Paragraph ${token} with **strong ${index}** and *emphasis ${index}* and a [link ${index}](https://example.org/${index}).\n\n`
      const take = Math.min(p.length, bytes - total)
      parts.push(take < p.length ? p.slice(0, take) : p)
      total += take
    }
    return parts.join('')
  })()
  const scratch = document.createElement('textarea')
  scratch.style.cssText = 'width:340px;height:420px;font:16px monospace'
  document.body.append(scratch)
  const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

  scratch.value = src
  scratch.setSelectionRange(src.length, src.length)
  await frames()
  const single = []
  for (let i = 0; i < 5; i += 1) {
    scratch.setSelectionRange(scratch.value.length, scratch.value.length)
    const started = performance.now()
    scratch.setRangeText('x', scratch.value.length, scratch.value.length, 'end')
    await frames()
    single.push(performance.now() - started)
  }

  scratch.value = ''
  await frames()
  const full = []
  for (let i = 0; i < 3; i += 1) {
    scratch.value = ''
    await frames()
    const started = performance.now()
    scratch.value = src
    await frames()
    full.push(performance.now() - started)
  }
  scratch.remove()
  return { singleCharEditToPaintedFrame: single, fullValueToPaintedFrame: full }
}, CEILING)

// 2. Application matrix.
const beginProbe = async () => {
  return page.evaluate(() => {
    const editor = document.getElementById('editor')
    const bridge = window.__mdpTest
    bridge.events.length = 0
    window.__mdpProbe = { inputAt: null, firstFrameAt: null }
    const listener = () => {
      if (window.__mdpProbe.inputAt !== null) return
      window.__mdpProbe.inputAt = performance.now()
      requestAnimationFrame(() => {
        window.__mdpProbe.firstFrameAt = performance.now()
      })
      editor.removeEventListener('input', listener, true)
    }
    editor.addEventListener('input', listener, true)
    return bridge.state().revision
  })
}

const finishProbe = async (revision, expectedParagraphs, lastToken) => {
  return page.evaluate(
    async ({ expected, paragraphs, token }) => {
      const bridge = window.__mdpTest
      const started = performance.now()
      let terminal = bridge.events.find(
        (event) =>
          event.revision === expected &&
          (event.type === 'validated' || event.type === 'render-error'),
      )
      while (terminal === undefined && performance.now() - started < 60_000) {
        await new Promise((r) => setTimeout(r, 5))
        terminal = bridge.events.find(
          (event) =>
            event.revision === expected &&
            (event.type === 'validated' || event.type === 'render-error'),
        )
      }
      const preview = document.getElementById('preview')
      const editor = document.getElementById('editor')
      return {
        inputToFirstFrame:
          window.__mdpProbe.inputAt !== null && window.__mdpProbe.firstFrameAt !== null
            ? window.__mdpProbe.firstFrameAt - window.__mdpProbe.inputAt
            : -1,
        inputToTerminal:
          window.__mdpProbe.inputAt !== null && terminal !== undefined
            ? terminal.at - window.__mdpProbe.inputAt
            : -1,
        outcome: terminal?.type ?? null,
        editorLength: editor.value.length,
        editorChars: editor.value.length,
        previewParagraphs: preview.querySelectorAll('p').length,
        expectedParagraphs: paragraphs,
        previewTextLength: (preview.textContent ?? '').length,
        lastTokenPresent: token === '' || (preview.textContent ?? '').includes(token),
      }
    },
    { expected: revision, paragraphs: expectedParagraphs, token: lastToken },
  )
}

const paste = async (text, paragraphs, lastToken) => {
  const before = await beginProbe()
  await page.evaluate((value) => {
    const editor = document.getElementById('editor')
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, text)
  return finishProbe(before + 1, paragraphs, lastToken)
}

const typeOne = async (paragraphs, lastToken) => {
  await page.locator('#editor').focus()
  await page.evaluate(() => {
    const editor = document.getElementById('editor')
    editor.setSelectionRange(editor.value.length, editor.value.length)
  })
  const before = await beginProbe()
  await page.keyboard.type('x')
  return finishProbe(before + 1, paragraphs, lastToken)
}

const resetEditor = async () => {
  await page.evaluate(async () => {
    const editor = document.getElementById('editor')
    editor.value = ''
    editor.dispatchEvent(new Event('input', { bubbles: true }))
    await new Promise((r) => setTimeout(r, 60))
  })
}

const fixtures = [
  ['repeat1KiB', repeatParagraphs(1_024)],
  ['repeat100KiB', repeatParagraphs(102_400)],
  ['repeat512KiB', repeatParagraphs(CEILING)],
  ['unique1KiB', uniqueParagraphs(1_024)],
  ['unique100KiB', uniqueParagraphs(102_400)],
  ['unique512KiB', uniqueParagraphs(CEILING)],
]

for (const [name, source] of fixtures) {
  const paragraphs = expectedParagraphs(source)
  const lastParagraph = source.split('\n\n').filter(Boolean).at(-1) ?? ''
  const lastToken = lastParagraph.trim().slice(0, 24)
  const pasteRuns = []
  const typingRuns = []

  for (let index = 0; index < EDITS; index += 1) {
    const variant = source.slice(0, -1) + String(index % 10)
    pasteRuns.push(await paste(variant, expectedParagraphs(variant), lastToken))
  }

  await page.evaluate((value) => {
    const editor = document.getElementById('editor')
    editor.value = value
    editor.dispatchEvent(new Event('input', { bubbles: true }))
  }, source)
  await page.waitForFunction(
    (length) =>
      document.getElementById('editor').value.length === length &&
      window.__mdpTest.events.some((e) => e.type === 'validated' || e.type === 'render-error'),
    source.length,
    { timeout: 60_000 },
  )

  for (let index = 0; index < EDITS; index += 1) {
    typingRuns.push(await typeOne(paragraphs, lastToken))
  }

  const summarize = (runs) => ({
    fixtureChars: source.length,
    fixtureBytes: new TextEncoder().encode(source).length,
    expectedParagraphs: paragraphs,
    preview: stats(runs.map((r) => r.inputToTerminal)),
    editorDisplay: stats(runs.map((r) => r.inputToFirstFrame)),
    outcomes: [...new Set(runs.map((r) => r.outcome))],
    truncations: runs.filter((r) => r.editorLength !== source.length && r.editorLength !== source.length + 20)
      .length,
    paragraphMismatches: runs.filter((r) => r.previewParagraphs !== paragraphs).length,
    lastTokenMissing: runs.filter((r) => !r.lastTokenPresent).length,
  })

  result.matrix[name] = {
    paste: summarize(pasteRuns),
    typing: summarize(typingRuns),
    samples: { paste: pasteRuns.slice(0, 3), typing: typingRuns.slice(0, 3) },
  }
  await resetEditor()
}

// 3. File processing: read start to editor replacement, 1 KiB / 100 KiB / 512 KiB.
for (const [name, bytes] of [
  ['1KiB', 1_024],
  ['100KiB', 102_400],
  ['512KiB', CEILING],
]) {
  const text = repeatParagraphs(bytes)
  await page.evaluate(() => {
    window.__mdpTest.events.length = 0
  })
  const startedAt = Date.now()
  await page.locator('#file-input').setInputFiles({
    name: `fixture-${name}.md`,
    mimeType: 'text/markdown',
    buffer: Buffer.from(text, 'utf8'),
  })
  await page.waitForFunction(
    () => window.__mdpTest.events.some((e) => e.type === 'file-loaded' || e.type === 'file-error'),
    undefined,
    { timeout: 30_000 },
  )
  const timing = await page.evaluate(() => {
    const events = window.__mdpTest.events
    const start = [...events].reverse().find((e) => e.type === 'read-start')
    const end = [...events].reverse().find((e) => e.type === 'file-loaded' || e.type === 'file-error')
    return start && end
      ? { ms: end.at - start.at, outcome: end.type, editorLength: document.getElementById('editor').value.length }
      : { ms: -1, outcome: 'no-events', editorLength: -1 }
  })
  result.fileProcessing[name] = { ...timing, wallClockMs: Date.now() - startedAt, bytes }
  await resetEditor()
}

result.environment = {
  userAgent: await page.evaluate(() => navigator.userAgent),
  platform: await page.evaluate(() => navigator.platform),
}
result.notes = [
  'inputToFirstFrame is input event (capture phase) to the first requestAnimationFrame, i.e. the frame in which the updated editor can paint; paint duration itself is not included.',
  'inputToTerminal is input event to the app latest-preview validated/render-error event.',
  'nativeFloor is measured in an isolated textarea and double requestAnimationFrame, so it is a paint-completion floor for the input surface alone.',
  'Fixtures are ASCII, so character length equals UTF-8 byte length.',
]
console.log(JSON.stringify(result, null, 2))
await browser.close()
