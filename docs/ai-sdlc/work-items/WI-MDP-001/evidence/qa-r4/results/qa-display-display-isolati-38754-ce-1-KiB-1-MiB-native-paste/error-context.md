# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa-display.spec.ts >> display isolation: idle cadence, 1 KiB, 1 MiB, native paste
- Location: qa-display.spec.ts:103:1

# Error details

```
Test timeout of 300000ms exceeded.
```

```
Error: page.evaluate: Test timeout of 300000ms exceeded.
```

# Test source

```ts
  41  |   frameStamp: number
  42  |   frameExec: number
  43  |   eventToFrameStamp: number
  44  |   eventToFrameExec: number
  45  |   valueLen: number
  46  | }
  47  | 
  48  | async function gotoApp(page: Page): Promise<void> {
  49  |   await page.goto('/')
  50  |   await page.waitForFunction(() => Boolean((window as unknown as WindowWithBridge).__mdpTest))
  51  | }
  52  | 
  53  | async function throttle(page: Page): Promise<import('@playwright/test').CDPSession> {
  54  |   await page.setViewportSize({ width: 375, height: 812 })
  55  |   const client = await page.context().newCDPSession(page)
  56  |   await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  57  |   return client
  58  | }
  59  | 
  60  | function fixture(bytes: number): string {
  61  |   return PARAGRAPH.repeat(Math.ceil(bytes / PARAGRAPH.length)).slice(0, bytes)
  62  | }
  63  | 
  64  | const WORKER = (): void => {
  65  |   const w = window as unknown as {
  66  |     __mdpTest: unknown
  67  |     __qaHarness?: { done: Promise<Record<string, number>> }
  68  |   }
  69  |   const editor = document.getElementById('editor') as HTMLTextAreaElement
  70  |   editor.value = ''
  71  |   let eventAt = -1
  72  |   let frameStamp = -1
  73  |   let frameExec = -1
  74  |   const inputHandler = (): void => {
  75  |     if (eventAt < 0) eventAt = performance.now()
  76  |   }
  77  |   editor.addEventListener('input', inputHandler, { once: true })
  78  |   const done = new Promise<Record<string, number>>((resolve) => {
  79  |     const poll = (stamp: number): void => {
  80  |       if (eventAt >= 0) {
  81  |         if (frameStamp < 0) {
  82  |           frameStamp = stamp
  83  |           frameExec = performance.now()
  84  |         }
  85  |         resolve({
  86  |           eventAt,
  87  |           frameStamp,
  88  |           frameExec,
  89  |           eventToFrameStamp: frameStamp - eventAt,
  90  |           eventToFrameExec: frameExec - eventAt,
  91  |           valueLen: editor.value.length,
  92  |         })
  93  |       } else {
  94  |         requestAnimationFrame(poll)
  95  |       }
  96  |     }
  97  |     requestAnimationFrame(poll)
  98  |   })
  99  |   const harness = { done }
  100 |   w.__qaHarness = harness
  101 | }
  102 | 
  103 | test('display isolation: idle cadence, 1 KiB, 1 MiB, native paste', async ({ page }) => {
  104 |   test.setTimeout(300_000)
  105 |   await gotoApp(page)
  106 |   const client = await throttle(page)
  107 | 
  108 |   // Control 1: idle rAF cadence with an empty editor (blocked frames would
  109 |   // show as gaps far larger than the idle cadence).
  110 |   const idle = await page.evaluate(
  111 |     () =>
  112 |       new Promise<number[]>((resolve) => {
  113 |         const stamps: number[] = []
  114 |         const execs: number[] = []
  115 |         let count = 0
  116 |         const tick = (stamp: number): void => {
  117 |           stamps.push(stamp)
  118 |           execs.push(performance.now())
  119 |           if (++count < 12) requestAnimationFrame(tick)
  120 |           else resolve([...stamps, ...execs])
  121 |         }
  122 |         requestAnimationFrame(tick)
  123 |       }),
  124 |   )
  125 |   const stamps = idle.slice(0, 12)
  126 |   const stampGaps = stamps.slice(1).map((s, i) => s - stamps[i])
  127 |   console.log(`DISP2 idle frameStampGaps=${stampGaps.map((g) => g.toFixed(1)).join(',')} max=${Math.max(...stampGaps).toFixed(1)}`)
  128 | 
  129 |   const measure = async (label: string, text: string, mode: 'programmatic' | 'native'): Promise<InsertResult> => {
  130 |     await page.evaluate(`(${WORKER.toString()})()`)
  131 |     if (mode === 'programmatic') {
  132 |       await page.evaluate((t) => {
  133 |         const editor = document.getElementById('editor') as HTMLTextAreaElement
  134 |         editor.focus()
  135 |         editor.value = t
  136 |         editor.dispatchEvent(new Event('input', { bubbles: true }))
  137 |       }, text)
  138 |     } else {
  139 |       // Native-equivalent: focus, then real text insertion via the editing
  140 |       // pipeline (execCommand issues the platform input path synchronously).
> 141 |       const native = await page.evaluate(
      |                                 ^ Error: page.evaluate: Test timeout of 300000ms exceeded.
  142 |         async (t: string) => {
  143 |           const editor = document.getElementById('editor') as HTMLTextAreaElement
  144 |           editor.focus()
  145 |           let eventAt = -1
  146 |           let frameExec = -1
  147 |           editor.addEventListener(
  148 |             'input',
  149 |             () => {
  150 |               if (eventAt < 0) eventAt = performance.now()
  151 |             },
  152 |             { once: true },
  153 |           )
  154 |           document.execCommand('insertText', false, t)
  155 |           await new Promise<number>((resolve) => {
  156 |             const poll = (): void => {
  157 |               if (eventAt >= 0 && frameExec < 0) frameExec = performance.now()
  158 |               if (frameExec >= 0) resolve(frameExec)
  159 |               else requestAnimationFrame(poll)
  160 |             }
  161 |             requestAnimationFrame(poll)
  162 |           })
  163 |           return { eventAt, frameExec, eventToFrameExec: frameExec - eventAt, valueLen: editor.value.length }
  164 |         },
  165 |         text,
  166 |       )
  167 |       console.log(
  168 |         `DISP2 ${label}-nativeExec eventToFrameExec=${native.eventToFrameExec.toFixed(1)} valueLen=${native.valueLen}`,
  169 |       )
  170 |     }
  171 |     const result = (await page.evaluate(
  172 |       async () =>
  173 |         (window as unknown as WindowWithBridge).__qaHarness?.done ??
  174 |         Promise.resolve({ eventAt: -1, frameStamp: -1, frameExec: -1, eventToFrameStamp: -1, eventToFrameExec: -1, valueLen: -1 }),
  175 |     )) as InsertResult
  176 |     console.log(
  177 |       `DISP2 ${label} eventToFrameStamp=${result.eventToFrameStamp.toFixed(1)} eventToFrameExec=${result.eventToFrameExec.toFixed(1)} valueLen=${result.valueLen}`,
  178 |     )
  179 |     // Settle before the next measurement.
  180 |     await page
  181 |       .waitForFunction(
  182 |         () =>
  183 |           (window as unknown as WindowWithBridge).__mdpTest.events.some(
  184 |             (e) => e.type === 'validated' || e.type === 'render-error',
  185 |           ),
  186 |         { timeout: 120_000 },
  187 |       )
  188 |       .catch(() => {})
  189 |     await page.waitForTimeout(500)
  190 |     return result
  191 |   }
  192 | 
  193 |   const kb = await measure('1KiB-programmatic', fixture(1024), 'programmatic')
  194 |   const mb = await measure('1MiB-programmatic', fixture(1_048_576), 'programmatic')
  195 |   // Steady state: one more keystroke on the already-rendered 1 MiB document.
  196 |   const plusOne = await measure('1MiB-plus-one-programmatic', fixture(1_048_576) + 'X', 'programmatic')
  197 |   // Real native insertion of 1 MiB (CDP Input.insertText), paste-like.
  198 |   const native = await measure('1MiB-native-insertText', fixture(1_048_576), 'native')
  199 | 
  200 |   // Assertions for the small case (the size where FR-03/NF-05 both claim 500 ms
  201 |   // preview and 100 ms display); the 1 MiB case is recorded as observation, no
  202 |   // assertion masking.
  203 |   expect(kb.eventToFrameStamp).toBeGreaterThanOrEqual(0)
  204 |   expect(kb.eventToFrameStamp).toBeLessThan(100)
  205 |   expect(kb.eventToFrameExec).toBeGreaterThanOrEqual(0)
  206 |   expect(kb.eventToFrameExec).toBeLessThan(100)
  207 |   void mb
  208 |   void plusOne
  209 |   void native
  210 | })
  211 | 
```