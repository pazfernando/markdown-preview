# WI-MDP-001 r9 — measurements and counts

Code revision: `ae274c5e32c32ad8bbb70a36693d2798876f6553` (branch `feat/wi-mdp-001`, base `main`
`2b78c6f2d96534cdeaca564bbf269f8f6cc18def`).
Profile: Chromium 159.0.8154.6 (Playwright `chromium-1255`), clean page, 375 x 812 CSS px,
4x CPU throttling via CDP, assets loaded; AMD Ryzen 7 7730U, Node v24.22.2.

Two independent r9 executions are shown: the full suite (`e2e.log`) and a focused performance
repeat (`performance-repeat.log`). Fail-closed was repeated three more times
(`failclosed-repeat.log`).

## Suite counts

| Suite | Executed | Genuine pass | Expected-failure pass | Unexpected failure | Expected-gap failure | Skipped |
| --- | --- | --- | --- | --- | --- | --- |
| typecheck (`tsc --noEmit`) | 1 | 1 | — | 0 | 0 | 0 |
| unit (Vitest) | 113 | 113 | — | 0 | 0 | 0 |
| browser (Playwright) | 55 | 55 | 0 | 0 | 0 | 0 |

Playwright stats from `e2e.json`: `expected: 55, skipped: 0, unexpected: 0, flaky: 0`.
No `test.fail` annotation remains in the suite. The r8 mostly-unique `test.fail` was removed only
after the r9 measurement below genuinely passed the 2,000 ms criterion.

## Preview and display (two separate clocks)

Preview = input event to `validated`; display = input event to first animation frame.
Budgets: preview < 2,000 ms (FR-03/NF-05, HD-MDP-13); display < 500 ms (HD-MDP-12).

| Criterion / fixture | Full run | Focused repeat | Budget | Result |
| --- | --- | --- | --- | --- |
| Real trusted clipboard paste, 256 KiB: display / preview | 55.9 / 213.6 ms | 57.6 / 214.5 ms | 500 / 2,000 ms | pass |
| 20 paste edits, repeated 256 KiB: preview median / max | 330.6 / 468.5 ms | 294.2 / 404.5 ms | 2,000 ms | pass |
| 20 paste edits, repeated 256 KiB: display median | 203.3 ms | 186.5 ms | 500 ms | pass |
| 20 keyboard edits, repeated 256 KiB: preview median / max | 95.4 / 169.2 ms | 100.1 / 122.2 ms | 2,000 ms | pass |
| 20 keyboard edits, repeated 256 KiB: display median | 111.0 ms | 117.0 ms | 500 ms | pass |
| 20 paste edits, 100 KiB: preview max / display median | 182.7 / 73.2 ms | 171.4 / 73.4 ms | 2,000 / 500 ms | pass |
| 20 paste edits, 1 KiB: preview max / display median | 53.9 / 5.0 ms | 40.6 / 4.0 ms | 2,000 / 500 ms | pass |
| Mostly-unique 256 KiB paste: preview | 1,156.6 ms | 1,169.2 ms | 2,000 ms | pass |
| Mostly-unique 256 KiB: completeness / semantics | 2,321 paragraphs, last token present | same fixture | complete | pass |
| Single typed edit at 256 KiB: display | asserted < 500, passed | not repeated | 500 ms | pass |
| MDP-02 single 256 KiB render | 396.9 ms, 262,144 chars | — | 2,000 ms | pass |
| MDP-03 file load 1 KiB / 100 KiB / 256 KiB | 6.0 / 9.4 / 43.4 ms | — | 1,000 ms | pass |

The mostly-unique preview is complete and validated at both runs. It is no longer an expected gap.

## Fail-closed (render-start clock, separate from preview)

Fail-closed clock = `render-start` event to `render-error` event. Budget: 2,000 ms (FR-20).
The success clock (input to preview) is never substituted for this clock.

| Criterion / seam | Full run | Repeat runs | Budget | Result |
| --- | --- | --- | --- | --- |
| Parse failure | 0.3 ms | — | 2,000 ms | pass |
| Render never completes (async seam) | 1,990.5 ms | 1,990.4 / 1,990.4 / 1,990.4 ms | 2,000 ms | pass |
| Synchronous insertion busy-waits 2,100 ms | 2,104.9 ms | 2,103.6 / 2,103.6 / 2,104.0 ms | 2,000 ms | **blocked-thread gap** |

The watchdog is armed at `RENDER_TIMEOUT_MS - 10 ms`. Without that lead the same seam committed at
2,000.1-2,000.5 ms (r9 probe, five samples), i.e. timer scheduling jitter above the deadline. The
post-render deadline checks still use the unmodified 2,000 ms value; a synchronous render blocks the
timer entirely, so a render that completes inside the budget is not rejected early.

The synchronous-insertion row is **not a pass**. The 2,100 ms busy-wait occupies the page's only
thread, so no timer and no paint can run until it returns. Enforcement is correct (no `validated`
event, preview cleared, editor retained, Retry recovers), but the literal failure state cannot be
committed before 2,104 ms. Surfacing it earlier would require moving rendering/insertion off the main
thread or chunking it, which is a material architecture change and is not authorised. This is
recorded as an unwaived gap, not silently tolerated and not waived by the equal preview budget.

## Boundaries and safety (unchanged behaviour, executed)

- MDP-05: 262,145 bytes rejected, 262,144 bytes accepted, including multibyte and BOM variants — passed.
- MDP-06/07/08/16: script, handler, dangerous-link and hostile-parser-output containment; forced
  post-insertion violation clears output — passed.
- Smoke: ordinary build has no test bridge, inline script or inline style; strict CSP without
  `unsafe-inline`/`unsafe-eval`; no network/storage/beacon API; no request after load — passed.
- MDP-10: layout, hit areas including Retry, accessible names, contrast, keyboard order — passed.
- MDP-11/14/17: cancelled picker, stale render, load disabling, privacy/reload/connectivity — passed.

`src/` changed only in `src/app.ts` (watchdog lead plus comments). Parser, sanitiser, allowlist, link
policy, CSP, pre/post-insertion validation and the ceiling are byte-identical to r8.
