# WI-MDP-001 — independent QA report (r9)

- Reviewer: `ai-sdlc-qa` (independent verification; not implementation, not Security, not acceptance).
- Date: 2026-11-28 (America/Bogota, UTC-5).
- Observed runtime/model for this run: **`nan/deepseek-v4-flash`** (runtime context), explicitly authorized by Fernando Paz for this recovery only (HD-MDP-15). The agent's configured default `nan/glm5.3-flash` was not changed; no task-level override was requested by this reviewer.
- Product: `markdown-preview`. Work item: `WI-MDP-001`.
- Reviewed code revision (Implementation-attested): `ae274c5e32c32ad8bbb70a36693d2798876f6553`; evidence HEAD `d4f95850d50739961d6b879160d4ca5ffec7ea41`; branch `feat/wi-mdp-001`; base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. No Git or `.git` command was executed by this reviewer; these identities are the Coordinator/Implementation handoff, and the working tree was bound by hash in §2.
- Evidence directory: `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/`.

## 1. Verdict

**FAIL.**

Two mandatory scoped checks were executed and violated acceptance criteria:

1. **FR-20 literal fail-closed budget** on the required synchronous blocked-thread seam: the message and cleared state surface at **2,100.6–2,104.4 ms** from `render-start` across four samples, against **2,000 ms**.
2. **FR-03/FR-20 success-side boundary**: a held render released at ≈1,995 ms — inside the 2,000 ms preview budget, with only sub-millisecond insertion remaining for the small document — was **rejected** (`validated=false`, `render-error=true`) in one executed run, because the fail-closed watchdog is armed at 1,990 ms and fires before the deadline. The same probe was accepted in an earlier run, so the boundary outcome is nondeterministic; the rejection window [1,990 ms, 2,000 ms) is deterministic by construction.

These are executed violations, not missing evidence. They remain **unwaived**: nothing in requirements r8, HD-MDP-13 or this report relaxes them, and no grace, tolerance or safety bypass is approved.

The NF-05 editor-display measurement for the mostly-unique 256 KiB paste is **not resolved** by the available instrumentation (blocked, see §7 F-3); it is reported as unverified, not passed. Every criterion not executed in this bounded recovery is listed as **BLOCKED** in §6 and is **not** reported as passed. PASS would additionally have required all mandatory scoped checks executed and passing.

## 2. Binding inputs (re-hashed by this reviewer from disk)

| Input | SHA-256 | Result |
| --- | --- | --- |
| `requirements.md` (r8, the reviewed criterion set) | `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` | matches handoff |
| `requirements-review-r8.md` (independent requirements PASS) | `3e3906979f7d53f96068151c6df6a51b600458b565ec66f66cda9fa98a821da0` | matches handoff |
| `implementation-correction-r9.md` (developer report) | `d953acf7d79fec5e6cf03ab801176a027bcd2fd1bdb830144c8c53773fd896b4` | matches handoff |
| `devops-report-r9.md` (local build/scan evidence) | `fab5a75efea32320bdab22e5147a613e65b02a7806bd93fcc72b412d05a3a32d` | matches handoff |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` | matches handoff |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` | matches |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` | matches |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` | matches |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` | matches |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` | matches |
| `ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` | matches |
| `evidence/r9/source-test-manifest.txt` (36 entries) | `f3e1b9bf8fefbefa5bb25e9699cee09797cbdaa6fcaf762e894d77b6feefcc1b` | `sha256sum -c`: **36/36 OK** in this run |
| `WORK_ITEM.md` (current bytes) | `c992d25362825d6f6ea81f358e348f88db247788ed175cf10d1078893ec1064e` | extended after the developer/DevOps runs by the HD-MDP-15 dispatch record; read, not edited |
| `owner-decisions.md` (current bytes) | `fa1e5b5a8f32f791318cd3b7e0e7dbc702e7529dfbd2e5bbf9ca63a3d0be51c8` | extended after the developer/DevOps runs by HD-MDP-15; read, not edited |

Context declaration check: `skills` is an explicit empty list; **no skill was selected, installed or claimed**. The declared reviewer is `ai-sdlc-security` (its accepted same-reviewer limitation is restated in §11). The shared procedure read: `/home/pazfernando/.openclaw/workspace/shared/ai-sdlc/{README.md,PROJECT_EXECUTION.md,VERIFICATION_DELIVERY.md,PRODUCT_CONTEXT_CONTRACT.md,GLOSSARY.md}`, plus role `AGENTS.md`/`SOUL.md`/`USER.md`/`IDENTITY.md`.

**Working-tree binding.** The 36-file source/test manifest supplied with the r9 developer evidence reproduces byte-for-byte against the checkout in this run (`36/36 OK`). This binds the bytes QA exercised to the r9 code revision without a Git command. It does not independently prove the commit identity; that remains the Implementation/Coordinator record.

## 3. Independence and method

1. The requirement-to-scenario matrix (`evidence/qa-r9/criteria-matrix.md`, written in the earlier attempt of this same QA task) was derived from `requirements.md` r8 and the owner decisions **before** reading implementation assertions. Expected outcomes are stated from requirement text; the implementation's own tests are not the oracle.
2. Independent QA probes (QA-owned spec files under `evidence/qa-r9/specs/`) were used as the primary execution instrument. The repository's own browser suite was **not** re-executed in this bounded recovery (developer evidence only; §8).
3. Timing clocks are kept separate, as the requirements review requires: preview uses `input` → `validated`; fail-closed uses `render-start` → `render-error`. The two are never substituted.
4. This is a recovery of the prior QA attempt: captured evidence under `evidence/qa-r9/` was re-used and preserved; previously unexecuted QA-owned probes were executed once. No new suite was authored; no source, test, dependency or configuration was changed.
5. No Git, `.git`, provider, publication, deployment, install or external action occurred.

## 4. Environment and profile

| Fact | Value |
| --- | --- |
| Host / OS | `fernando-OC`, Linux `7.0.0-43-generic` x86_64 |
| CPU | AMD Ryzen 7 7730U, 16 threads |
| Node / npm | v24.22.2 / 11.19.1 |
| Playwright | 1.65.1 |
| Browser | Chromium `chromium-1255`, Chrome for Testing **159.0.8154.6** |
| Test build | `VITE_TEST_HOOKS=true` Vite build into `evidence/qa-r9/build-dist-test` (instrumented; never the shared `dist/`) |
| Server | `vite preview` on loopback `127.0.0.1:5231` only |
| Profile per timing check | viewport 375 × 812 CSS px, CDP `Emulation.setCPUThrottlingRate` = 4, assets loaded, clean page |
| Fixtures | synthetic ASCII: repeated-paragraph and mostly-unique 262,144-byte (256 KiB) documents; paragraph count 2,362 on the unique fixture |

Environment record: `evidence/qa-r9/logs/qa-env-r9.txt`.

## 5. Executions actually performed

| # | Command (repository root unless noted) | Result | Log |
| --- | --- | --- | --- |
| 1 | `sha256sum -c docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/source-test-manifest.txt` | 36/36 OK | shell output; recorded here |
| 2 | `npx playwright test -c docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/playwright-qa.config.ts qa-timing.spec.ts` | **7 passed / 0 failed** (24.1 s) | `logs/qa-timing.log`, `logs/qa-e2e.json` |
| 3 | `npx playwright test -c docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/playwright-qa.config.ts qa-paint.spec.ts qa-paint2.spec.ts qa-keypaint.spec.ts` | **4 passed / 4 failed** (25.2 s) | `logs/qa-paint.log`, `test-results/` |
| 4 | Recovered execution: fail-closed suite (8 tests) | **7 passed / 1 failed** (20.4 s) | `logs/qa-failclosed.log` |
| 5 | Recovered execution: tolerance window alone | **1 failed** | `logs/qa-failclosed-tolerance.log` |

Command #2/#3 webServer rebuilt the instrumented bundle (34 modules; `index-BXkpZCbh.js` 143.25 kB gzip 58.30 kB; `test-hooks-Bi6b9tgW.js` 0.30 kB), with the same bundle names and sizes recorded by the recovered fail-closed runs. No shared `dist/` or `dist-test/` write occurred; the build target was `evidence/qa-r9/build-dist-test` only.

Key observed values (full logs in `evidence/qa-r9/logs/`):

| Measurement | Observed | Budget | Status |
| --- | --- | --- | --- |
| Repeated 256 KiB, 20 paste edits: preview min/median/max | 258.9 / 288.2 / 413.9 ms (`validated`) | 2,000 ms | pass |
| Repeated 256 KiB, 20 paste edits: display (frame 2) max | 414.5 ms | 500 ms | pass by frame metric |
| Repeated 256 KiB, 20 keyboard edits: preview max | 144.9 ms | 2,000 ms | pass |
| Repeated 256 KiB, 20 keyboard edits: display (frame 2) max | 168.3 ms | 500 ms | pass |
| 1 KiB / 100 KiB, 20 paste edits: preview max | 39.0 / 153.0 ms | 2,000 ms | pass |
| 1 KiB / 100 KiB, 20 paste edits: display max | 39.2 / 153.1 ms | 500 ms | pass |
| Trusted clipboard 256 KiB paste ×2: display frame 2 / preview | 64.8 / 61.0 ms; 200.1 / 182.2 ms (`validated`, 1 input event) | 500 / 2,000 ms | pass |
| Mostly-unique 256 KiB paste ×3: preview | 1,164.2 / 914.1 / 829.2 ms (`validated`, 2,362 paragraphs, last token present) | 2,000 ms | pass |
| Mostly-unique 256 KiB paste: display (frame 2) | 1,164.9 / 914.2 / 829.3 ms | 500 ms | **unresolved metric** (F-3) |
| `# Title` typing → level-1 heading | 16.5 ms preview, no submit | 2,000 ms | pass |
| Parse-throw fail-closed (`render-start` → `render-error`) | 0.30 ms; cleared preview, editor kept, Retry recovers | 2,000 ms | pass |
| Never-completing render fail-closed | 1,990.70 ms | 2,000 ms | pass, but triggered 9.3 ms early by design |
| **Synchronous 2,100 ms blocked-thread insertion** | **2,104.40 / 2,103.90 / 2,101.00 / 2,100.60 ms** | 2,000 ms | **FAIL (F-1)** |
| Blocked-thread enforcement | `validated=false`, `render-error=true`, preview cleared, editor kept, Retry visible/recoverable | — | pass |
| **Held render released at ≈1,995 ms** | **`validated=false`, `render-error=true`, message shown** | must be accepted (<2,000 ms) | **FAIL (F-2)** |
| Held render released at 1,500 ms | accepted, correct heading | — | pass |
| Delayed older render after newer input | older result cannot overwrite newer | — | pass |
| Paint cross-check, repeated 256 KiB paste (pixel, upper bound) | 566.7 ms (probe A) / 494.9 ms (probe B, capture ≈91 ms) | 500 ms | borderline, see F-4 |
| Paint, mostly-unique 256 KiB paste (pixel, upper bound) | 1,397.6 ms (probe A) / 1,332.2 ms (probe B) | 500 ms | unresolved metric (F-3) |
| Native 256 KiB textarea paint, no app render | 373.0 ms (repeated) / 294.1 ms (unique), incl. ≈91 ms capture | — | reference for F-3 |
| Real keystroke at 256 KiB (bottom-clipped probe) | 343.5 ms, length 262,144 → 262,145 | 500 ms | pass |

## 6. Criteria-to-result matrix

Statuses: **PASS** = executed independently and met; **FAIL** = executed and violated; **BLOCKED** = mandatory check not executed/not resolvable in this recovery (never reported as passed). "Developer evidence" is not a QA result.

| Criterion | Status | Basis |
| --- | --- | --- |
| FR-01 editor accepts typing/deletion/paste | BLOCKED (partial) | Typing exercised (MDP-01, keyboard edits); deletion path and untrusted paste variants not independently probed in this recovery |
| FR-02 preview updates without submit | PASS | `# Title` → `h1` with no submit, 16.5 ms |
| FR-03 preview within 2,000 ms, newest wins | **FAIL** (boundary case) | Routine cases pass (max 1,164.2 ms; repeated 413.9 ms; 1 KiB 39.0 ms; 100 KiB 153.0 ms; typing 144.9 ms; trusted paste 200.1 ms). A render released at ≈1,995 ms was rejected by the 1,990 ms watchdog (F-2) |
| FR-04 no truncation at ceiling; keep text on failure + Retry | PASS (truncation/retention) | Editor text equals 262,144-byte fixtures; unique output complete (2,362 paragraphs, last token present); FR-20 failure retains editor and offers Retry. "Editor usable while preview pending" not separately probed → partial gap |
| FR-05–FR-08 file selection, validation, decoding, replacement | BLOCKED | Not executed independently in this recovery (developer suite only) |
| FR-09–FR-17 Markdown semantics | BLOCKED | Not executed independently in this recovery. FR-14 thematic separator remains a DESIGN ASSUMPTION, not a requirement |
| FR-18 256 KiB boundary / message | BLOCKED | Not executed independently in this recovery |
| FR-19 read failure | BLOCKED | Not executed independently |
| FR-20 fail-closed: message/clear/Retry within 2 s | **FAIL** (literal timing) | Enforcement passes; blocked-thread framing at 2,100.6–2,104.4 ms fails the literal budget (F-1). Parse-throw 0.30 ms passes |
| FR-21 picker cancel | BLOCKED | Not executed independently |
| FR-22 latest input wins; load disabling; retry current text | PASS (partial) | Older delayed render cannot overwrite newer; retry after failure renders current text shown in fail-closed probes. Load-state disabling not probed → partial |
| SEC-01–SEC-05, SEC-07 | BLOCKED | No independent sentinel/allowlist/link/network probe executed in this recovery. Developer results are not an independent verdict |
| SEC-06 fail-closed on throw/timeout | PASS (partial) | Parse throw and never-completing render fail closed with cleared preview and retained text |
| SEC-08 post-insertion validation / immediate clear | BLOCKED | Forced post-insertion-violation probe not executed independently in this recovery; only the blocked-thread clear path was observed |
| NF-01–NF-04 layout/accessibility | BLOCKED | Not executed independently in this recovery |
| NF-05 performance | **FAIL / BLOCKED** | Preview budget passes for all executed fixtures. Display budget passes by the application frame metric but is **not resolvable** by the pixel instrument for the mostly-unique paste (F-3); the required 20-edit mostly-unique case was not executed (3 pastes only) → NF-05 cannot be recorded as passing |
| NF-06 privacy/no external send | BLOCKED | Not executed independently |
| NF-07 memory-only draft | BLOCKED | Not executed independently |
| NF-08 open-page connectivity | BLOCKED | Not executed independently |
| DEC-01–DEC-06 | BLOCKED | Only DEC-02/DEC-06 indirectly touched by semantics/security paths, which were not independently probed. No decision mismatch observed |

Overall: **FAIL** on FR-03 boundary and FR-20 literal timing; NF-05 display unverified; the remaining mandatory criteria are BLOCKED in this recovery and are not claimed as passed.

## 7. Findings

### F-1 — ACCEPTANCE-BLOCKING — FR-20 literal fail-closed timing lapses on the blocked-thread seam

- Observed: `render-start` → `render-error` = **2,104.40 ms** (full run) and **2,103.90 / 2,101.00 / 2,100.60 ms** (three repeats) when the required seam holds synchronous insertion for 2,100 ms. Budget: 2,000 ms.
- Enforcement is correct and separately verified: no `validated` event, preview cleared, editor text retained, FR-20 message shown, Retry recovers current text.
- Cause (from source, corroborated by DevOps): the 2,100 ms synchronous insertion occupies the only main thread, so neither the watchdog timer nor paint can run; the earliest possible commit is after the block. Meeting the literal budget on this seam would require moving rendering/insertion off the main thread or chunking — an architecture change not authorized by HD-MDP-11/13.
- Evidence: `logs/qa-failclosed.log` (tests at `specs/qa-failclosed.spec.ts:64` literal timing and `:88` enforcement; the blocked-thread failure row with its 2,104.40 ms value). The later tolerance-only run replaced the Playwright `test-results/` failure artifact, so that screenshot was not preserved; the log line and spec are the retained evidence.
- Reproduction: `setHooks({ insertionDelayMs: 2100 })`, fill `# Late insertion`, wait for `#error-message`, read `renderStartToFailure`.
- Disposition required: Human Product Lead. Not waived by QA, by the equal 2,000 ms preview budget, or by the developer's enforcement-only unit test.

### F-2 — ACCEPTANCE-BLOCKING — 1,990 ms watchdog lead rejects a render that completes inside the 2,000 ms budget

- Observed (isolated run): held render released at ≈1,995 ms → `validated=false`, `render-error=true`, FR-20 message shown. The watchdog had been armed at 1,990 ms and fired before the deadline, so the render was failed with roughly 5 ms of the budget and only sub-millisecond insertion work remaining; the requirement required acceptance of output that would complete inside 2,000 ms.
- The same probe **passed** in the earlier combined run (`validated=true`, message=true; that run also logged a `render-error` event for the revision, so it is ambiguous rather than a clean pass), so the boundary outcome is nondeterministic (timer scheduling), while the rejection window [1,990 ms, 2,000 ms) is deterministic by construction: any asynchronous render still pending at 1,990 ms is failed by the watchdog armed at `RENDER_TIMEOUT_MS - WATCHDOG_LEAD_MS`.
- Scope note: today the only paths that await asynchronously inside `renderCurrent` are test seams (`holdRenderAtRevision`, `renderNeverCompletes`); the ordinary synchronous render path cannot be preempted by the timer. The criterion is nevertheless violated on the mandated acceptance seam, and the mechanism would reject a future legitimate asynchronous render completing in that window.
- Evidence: `logs/qa-failclosed-tolerance.log`; failure artifact preserved at `preserved-prior-2026-11-28/test-results/qa-failclosed-FR-20-FR-03--e7a66-mplete-not-fail-at-1-990-ms/` (error context and screenshot); passing counterpart in `logs/qa-failclosed.log` test 6.
- Reproduction: hold render at the next revision, release at ≥1,995 ms from `render-start`, inspect `validated`/`render-error` events for that revision.

### F-3 — ADVISORY (blocks NF-05 display verification) — editor-display instrumentation is contradictory at the 256 KiB ceiling

The "input → editor display ≤ 500 ms" criterion cannot be decided with the available instruments:

- Application frame metric (`input` → second `requestAnimationFrame`) equals render completion for large inputs: 829.2–1,164.9 ms on the mostly-unique paste. On the repeated fixture frame 1 medians ≈1 ms while frame 2 reaches 414.5 ms; frame 1 is a pre-paint callback and frame 2 is a post-render callback, so neither is a paint timestamp.
- Pixel probes are upper bounds contaminated by screenshot capture (≈91 ms) and blocked by the same main-thread render: 1,332.2 / 1,397.6 ms (mostly-unique), 494.9 / 566.7 ms (repeated), against a native textarea reference of 294.1 / 373.0 ms without application work.
- One keystroke probe returned `-1` because its clip covered the top 80 px of the editor while the inserted character was at the end of the document — an invalid measurement, **not** a product failure. The corrected bottom-clipped keystroke probe measured 343.5 ms and passed.

Result: NF-05's display budget for the mostly-unique 256 KiB paste is **NOT VERIFIED** (BLOCKED), and the repeated-paste result is within probe error of the limit. The application's own metric suggests a shortfall; the pixel probe cannot distinguish "late paint" from "capture blocked by render". No PASS is claimed, and no violation is asserted from these numbers alone. A paint-timestamp instrument (e.g. element/paint timing without screenshot round-trips) is required.

Evidence: `logs/qa-timing.log` (unique rounds), `logs/qa-paint.log`, `test-results/qa-paint-*` artifacts.

### F-4 — ADVISORY — repeated 256 KiB paste display is borderline

Pixel-visible upper bound 566.7 ms (probe A) and 494.9 ms (probe B with ≈91 ms capture) versus 500 ms. Given the capture overhead, the true paint is plausibly inside the budget, but the margin is smaller than the instrument's error. Recorded so it is not quoted as a comfortable PASS. The application frame metric reports 288.6 ms median / 414.5 ms max for the same fixture.

### F-5 — INFO — the developer display assertion is a pre-paint proxy and the 1,990–2,000 ms window is untested

The developer suite does assert a display budget, including for the mostly-unique 256 KiB paste (`tests/e2e/performance.spec.ts:182`, `manifest.inputToFirstFrame < 500`), but that metric is the **first `requestAnimationFrame` callback**, which runs before paint and measured ≈1 ms on the repeated fixture. It therefore cannot demonstrate that the new text is actually visible within 500 ms. It also contains no probe of the 1,990–2,000 ms success-side window (that probe is QA-owned). Its unit test `fails closed when final insertion completes after the 2 second deadline` (`tests/unit/app.test.ts:215`) asserts enforcement only and no timing value. The developer pass is therefore consistent with F-1/F-2/F-3 and does not refute them. Developer evidence remains developer evidence.

## 8. Own executions versus developer evidence

| Item | QA-executed in this report | Developer/DevOps evidence (not a QA verdict) |
| --- | --- | --- |
| Preview timing at 256 KiB (repeated, typing, paste, trusted paste) | Yes — `logs/qa-timing.log` | 113 unit / 55 browser passes; measurements in `implementation-correction-r9.md` §5 |
| Mostly-unique 256 KiB preview | Yes (3 pastes, 2,362 paragraphs complete) | 1,156.6 / 1,169.2 ms claimed; same order of magnitude |
| Editor display budget | Partially; contradictory instruments (F-3) | Asserted with the first-frame (pre-paint) metric, including the unique paste; that metric cannot prove visible paint |
| Fail-closed literal timing | Yes — 4 samples, FAIL | Recorded as unwaived gap by Implementation and DevOps; not asserted as pass |
| 1,990 ms boundary acceptance | Yes — FAIL in one of two runs | Trade-off noted but not tested as an acceptance condition |
| File loading, semantics, XSS sentinel, a11y, privacy | No (BLOCKED) | Developer suite/unit results only |
| Build/artifact identity | Not re-run; manifest 36/36 | DevOps reproduced build twice, digest `b76b7a36…` |

No developer claim was converted into a QA PASS. Where QA and developer evidence overlap, the QA execution is the recorded source.

## 9. Coverage gaps and exclusions (explicit)

- Not executed by QA in this bounded recovery: repository `tests/e2e` and `tests/unit` suites (developer evidence; running them would not make them an independent oracle), file-loading and boundary probes, semantics probes, XSS/sentinel/resource-request probes, accessibility/layout probes, privacy/reload/connectivity probes, and the forced post-insertion-violation seam.
- The NF-05 requirement of 20 mostly-unique 256 KiB edits was reduced by the existing probe to three pastes; the 20-edit mostly-unique case is unverified.
- Simulated rather than real: native picker cancellation, true browser zoom, screen-reader output (inherited limitation; not probed here).
- Typed/pasted content above the 256 KiB ceiling remains unspecified in requirements; no rule was invented.
- Single machine, single Chromium; variance beyond the four repeated fail-closed samples is not quantified.
- No remote pipeline, environment or deployment exists; delivery-promotion enforcement is UNVERIFIED (DevOps D-R9-08) and outside QA's verdict.

## 10. Evidence index

All paths relative to `docs/ai-sdlc/work-items/WI-MDP-001/`.

```text
qa-report-r9.md                                  this report
evidence/qa-r9/criteria-matrix.md                requirement-to-check matrix (derived before implementation assertions)
evidence/qa-r9/playwright-qa.config.ts           QA runner (instrumented build, loopback 5231)
evidence/qa-r9/playwright-qa-repo.config.ts      QA runner for the repository suite (not used in this recovery)
evidence/qa-r9/specs/qa-lib.ts                   fixtures, profile, clocks, measurement helpers
evidence/qa-r9/specs/qa-timing.spec.ts           FR-03/FR-04/FR-22/NF-05 timing probes (7 tests)
evidence/qa-r9/specs/qa-failclosed.spec.ts       FR-20/SEC-06/FR-22 fail-closed and boundary probes (8 tests)
evidence/qa-r9/specs/qa-paint.spec.ts            pixel paint bounds (3 tests)
evidence/qa-r9/specs/qa-paint2.spec.ts           native vs application paint comparison (4 tests)
evidence/qa-r9/specs/qa-keypaint.spec.ts         bottom-clipped keystroke paint (1 test)
evidence/qa-r9/logs/qa-env-r9.txt                environment and observed model
evidence/qa-r9/logs/qa-timing.log                timing run (7 passed)
evidence/qa-r9/logs/qa-e2e.json                  machine-readable timing run
evidence/qa-r9/logs/qa-paint.log                 paint run (4 passed, 4 failed)
evidence/qa-r9/logs/qa-failclosed.log            recovered fail-closed run (7 passed, 1 failed)
evidence/qa-r9/logs/qa-failclosed-tolerance.log  recovered boundary run (1 failed)
evidence/qa-r9/test-results/                     current paint failure artifacts
evidence/qa-r9/preserved-prior-2026-11-28/       preserved earlier logs, MDP-01 JSON and fail-closed artifacts
evidence/qa-r9/build-dist-test/                  instrumented build exercised (index-BXkpZCbh.js, test-hooks-Bi6b9tgW.js)
evidence/qa-r9/hashes.txt                        SHA-256 manifest of this directory and this report (excluding itself)
```

Historical outputs preserved: the earlier MDP-01 JSON run and the two fail-closed logs were copied byte-for-byte into `preserved-prior-2026-11-28/` before any new execution, together with the fail-closed failure artifacts that were still present at that moment. No historical report, work-item edit or other specialist's evidence was modified.

## 11. Accepted same-reviewer limitation (for the triggered Security gate)

`ai-sdlc-security` is the declared independent requirements reviewer for this product **and** the reviewer who will perform the implementation security gate. That later Security verdict is therefore **not independent** of its own earlier requirements advice: it is one reviewer covering two stages, not two independent opinions. This QA report does not substitute for that gate, and the Security report must restate this limitation.

## 12. Boundaries

Independent QA evidence only. This report does not approve architecture, does not accept the product, does not authorize publication, merge, deployment or release, and does not waive the two failing criteria. It does not modify production code, tests, requirements, owner decisions, the work item or other specialists' artifacts. No Git, `.git`, provider, credential, install or external action occurred. Findings F-1 and F-2 are escalated to the Coordinator for Implementation follow-up and Human Product Lead disposition; a corrected revision requires independent retest, not confirmation of this verdict.
