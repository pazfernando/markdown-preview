# r10 measurements — success preview clock vs failure-state clock

Date: 2026-11-28. Developer evidence only; not independent QA or Security.

Profile: current Chromium 159.0.8154.6 (Playwright chromium-1255), clean page,
viewport 375 x 812 CSS px, CDP `Emulation.setCPUThrottlingRate = 4` for the
NF-05 performance checks, assets already loaded, host `fernando-OC`, AMD Ryzen 7
7730U. Failure-clock probes in `tests/e2e/resilience.spec.ts` run unthrottled,
as before.

Two clocks are measured separately and never substituted:

- **Success preview clock**: last input event -> `validated` (FR-03, 2,000 ms).
  The in-app post-render guard also compares render start -> completion against
  the same 2,000 ms success deadline.
- **Failure-state clock**: `render-start` -> `render-error` (FR-20, 5,000 ms as
  of HD-MDP-16).

## 1. Failure-state clock and success-side boundary (repository browser suite)

Raw lines: `e2e.log`, `resilience-repeat-1.log`, `resilience-repeat-2.log`,
`resilience-repeat-3.log`, `resilience.json` (stdout of the JSON run).

| Probe | Full run | Repeat 1 | Repeat 2 | Repeat 3 | JSON run | Criterion |
| --- | --- | --- | --- | --- | --- | --- |
| Parse throw, render-start -> failure | 0.3 ms | 0.3 ms | 0.4 ms | 0.3 ms | 0.4 ms | < 5,000 ms (immediate) |
| Never-completing render, render-start -> failure | 4,990.5 ms | 4,990.4 ms | 4,990.3 ms | 4,990.4 ms | 4,990.3 ms | < 5,000 ms |
| Held render released near 1,995 ms, render-start -> validated | 1,993.6 ms | 1,992.9 ms | 1,992.9 ms | 1,992.7 ms | 1,993.2 ms | accepted, < 2,000 ms |
| Held render released near 2,100 ms, render-start -> failure | 2,100.5 ms | 2,100.8 ms | 2,100.6 ms | 2,100.7 ms | 2,100.6 ms | rejected (`validated=false`), < 5,000 ms |
| Synchronous 2,100 ms insertion, render-start -> failure | 2,103.7 ms | 2,104.4 ms | 2,103.8 ms | 2,104.9 ms | 2,104.0 ms | rejected, < 5,000 ms |

Each row also passed the suite's state assertions:

- Early release (about 1,995 ms): `validated=true`, no `render-error`, error box
  hidden, preview contains the level-one heading, editor text intact.
- Late release (about 2,100 ms): `validated=false`, preview cleared, editor text
  retained, FR-20 message and Retry visible, Retry recovers the current text.
- Synchronous 2,100 ms insertion: `validated=false`, preview cleared, editor text
  retained, FR-20 message and Retry visible, Retry recovers the current text.

Before r10 the same seam was measured by QA r9 at 2,100.6-2,104.4 ms against a
2,000 ms failure deadline (F-1, FAIL) and a held render released at about
1,995 ms was rejected by the 1,990 ms success-side watchdog (F-2, FAIL). Those
historical results keep their original binding and are not reclassified here.

## 2. Success preview and editor-display budgets (unchanged)

Focused run of `tests/e2e/performance.spec.ts` and `tests/e2e/clipboard.spec.ts`
(`performance-repeat.log`, 8 passed):

| Fixture | Preview median / max | Editor display median | Budget |
| --- | --- | --- | --- |
| Real trusted clipboard paste 256 KiB (1 input event) | 215.2 ms | 52.7 ms | 2,000 / 500 ms |
| 20 paste edits, 1 KiB | 13.1 / 42.2 ms | 5.1 ms | 2,000 / 500 ms |
| 20 paste edits, 100 KiB | 109.8 / 171.3 ms | 72.4 ms | 2,000 / 500 ms |
| 20 paste edits, 256 KiB | 335.7 / 415.7 ms | 190.7 ms | 2,000 / 500 ms |
| 20 typing edits, 256 KiB | 99.0 / 120.1 ms | 114.1 ms | 2,000 / 500 ms |
| Mostly-unique 256 KiB paste | 1,163.8 ms | 1.0 ms (first-frame proxy) | 2,000 ms |

The mostly-unique display value is the repository's first-`requestAnimationFrame`
proxy, which QA r9 identified as pre-paint and therefore not evidence of visible
display (F-3/F-5). It is reported here as an unresolved instrument gap, not as a
display pass. No success above 2,000 ms was accepted in any run.

## 3. Counts and outcomes

| Suite | Executed | Passed | Failed | Expected-gap | Skipped | Flaky |
| --- | --- | --- | --- | --- | --- | --- |
| typecheck | 1 | 1 | 0 | — | 0 | 0 |
| unit | 114 | 114 | 0 | 0 | 0 | 0 |
| browser (full) | 57 | 57 | 0 | 0 | 0 | 0 |
| resilience focused x3 | 11 each | 11 each | 0 | 0 | 0 | 0 |
| resilience JSON run | 11 | 11 | 0 | 0 | 0 | 0 |
| performance + clipboard focused | 8 | 8 | 0 | 0 | 0 | 0 |
| build | 1 | 1 | 0 | — | 0 | — |

No expected-failure annotation remains in the suite. The r9 'blocked-thread gap'
row was converted into a passing failure-state assertion because HD-MDP-16's
5,000 ms failure budget covers the approximately 2,104 ms surfacing time; the
2,000 ms success deadline still rejects the late result.
