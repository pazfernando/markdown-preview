# WI-MDP-001 — implementation correction r6 (HD-MDP-08: 512 KiB)

Date: 2026-11-27. Role: `ai-sdlc-implementation` through the configured OpenCode ACP route. Observed runtime model: **`nan/deepseek-v4-flash`** (the configured default; no model override, no descendant agent dispatched, no onward delegation).

This is an implementation record. It is not independent QA, a Security verdict, human acceptance, publication or deployment authority. The run was interrupted by the runtime and resumed once under a bounded report/cleanup instruction; the sections below separate what was actually executed from what was not.

## 1. Authority and inputs verified before code

| Input | SHA-256 verified on disk |
| --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `requirements.md` (r5) | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `requirements-review-r5.md` (PASS) | `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f` |
| `requirements-change-r5.md` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` |
| `owner-decisions.md` (current, includes HD-MDP-08/09) | `0fc27d1306787076bd8048ef8ca43b19518e95c18eceefbd96826817aa845bb0` |
| `ASSUMPTIONS-FOR-APPROVAL.md` (HD-MDP-06) | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |

Raw record: `evidence/r6/revisions.txt` (re-hashed from disk after the report was written). The r5 review PASS binds only to requirements `bc6d6b6f…f74037`; it is a requirements verdict, not implementation, QA, Security or acceptance. HD-MDP-08 supersedes only the size ceiling: 512 KiB = 524,288 bytes inclusive; every other budget is unchanged (preview 500 ms, editor display 100 ms, file processing 1 s, fail-closed 2 s, 375 × 812 / 4× CPU). A smaller ceiling is not performance evidence. HD-MDP-09's `nan/deepseek-v4-flash` was a one-off requirements-review recovery; this implementation run used its own configured default and observed it as `nan/deepseek-v4-flash`.

The context declares `skills: []`; none was loaded. The declared reviewer is `ai-sdlc-security`; its later Security verdict remains non-independent of its own requirements advice, and that limitation must be restated in that report.

## 2. Git preflight and ownership

Actual Git CLI evidence, not filesystem inspection:

```text
realpath:        /home/pazfernando/projects/markdown-preview
git top-level:   /home/pazfernando/projects/markdown-preview
branch:          feat/wi-mdp-001
HEAD:            3f0615b8b9f59c9f76eb690b4a8caeef0d735945
base main:       2b78c6f2d96534cdeaca564bbf269f8f6cc18def
remote:          none
identity:        Fernando Paz <paz.fernando@gmail.com> (repository-local)
ancestry:        base, r5 code b1ec11a and r5 evidence 3f0615b are ancestors of HEAD: yes
```

Preserved untouched and unstaged: the Coordinator's working-tree edits to `WORK_ITEM.md`, `owner-decisions.md` and `requirements.md`; all historical reviews, revisions, `evidence/qa-r4/**`, `evidence/security-r4/**`, `evidence/devops-r4/**`, `evidence/requirements-review-r5/**`; `.bench-opt.mjs` and `.openclaw/`. No blanket `git add`. No remote, push, PR, login, publication or deployment. Ports 4173/5199 and all test processes started by this run were stopped; no orphan remains.

## 3. Changes made

Code revision **`7509f8c8ef1d8a06ea52d220cbfd625b61e6f443`** on `feat/wi-mdp-001`, commit message "Apply the HD-MDP-08 512 KiB ceiling and enforce the fail-closed deadline across insertion for WI-MDP-001".

| File | Change |
| --- | --- |
| `src/file-loader.ts` | `MAX_FILE_BYTES = 524_288` (was 1,048,576); comment cites FR-18 / HD-MDP-08 and byte (not character) counting. |
| `src/messages.ts` | `tooLarge` is now exactly “File too large. Maximum: 512 KiB.” |
| `src/app.ts` | Comments updated for the 512 KiB ceiling; FR-20 deadline re-checked after insertion and post-insertion validation, so a final stage that completes after 2 s is cleared and shown as unavailable instead of displayed. |
| `src/hooks.ts` | Test-only `insertionDelayMs` hook (default 0). |
| `src/preview-controller.ts` | Test-only `delayMs` seam in `insertAndValidate` to reproduce a synchronous insertion overrun. |
| `tests/unit/file-loader.test.ts` | 524,288 accepted / 524,289 rejected with the exact message; multibyte boundary (one two-byte `é` plus ASCII padding, 524,288 bytes = 524,287 chars); BOM counted in raw bytes and stripped after acceptance. |
| `tests/unit/app.test.ts` | Oversized file at 524,289 bytes; new test that an insertion completing after the 2 s deadline clears the preview, shows FR-20 and keeps editor text. |
| `tests/e2e/rendering.spec.ts` | MDP-02 at 512 KiB repeated; MDP-03 sizes 1 KiB/100 KiB/512 KiB; MDP-05 rewritten for both boundaries, multibyte and BOM. |
| `tests/e2e/performance.spec.ts` | 20 real-paste-shape edits at 1 KiB/100 KiB/512 KiB repeated; 20 real-keyboard typing edits at 512 KiB repeated; mostly-unique 512 KiB completeness test; two recorded-gap tests marked `test.fail(...)` for the unique 500 ms and ceiling display 100 ms criteria. |
| `tests/e2e/helpers.ts` | `CEILING_BYTES`, `uniqueParagraphs`, `measurePaste`, input probe (capture-phase input → first animation frame → terminal) and `typeOneCharacter`. |
| `tests/e2e/resilience.spec.ts` | MDP-13 browser test: a 2.1 s insertion fails closed, no `validated` event, Retry recovers. |

Deliberately **not** changed: `README.md` still says the ceiling is 1 MiB (outside the authorized `src`/`tests`/`config` scope — recorded as a gap for the Coordinator); `index.html` contains no ceiling text; the parser, sanitiser, allowlists, CSP, link policy, semantics fixes and 44 px hit areas are untouched.

The `test.fail(...)` annotations are not pass claims: each asserts the real budget and will **fail the run once the criterion is met**, so the annotation cannot silently outlive the defect. QA may replace them with its own oracle. The 512 KiB typing test's fixture placement was changed after the aborted run from `locator.fill()` to value assignment (see §7); that edited test was **not re-executed**.

## 4. Commands and results actually executed

### 4.1 Static and unit

```text
npm run typecheck          exit 0 (no diagnostics)
npx vitest run             6 test files passed, 113 tests passed, 3.67 s
```

Raw: `evidence/r6/typecheck-unit.log`. The 113 include the new 524,288/524,289, multibyte, BOM and insertion-deadline tests. These are developer tests, not independent verification.

### 4.2 Browser suite — partial, stopped

```text
npx playwright test        # repo config: build + build:test + preview on 4173
Running 54 tests using 1 worker
  ✓ 14 layout tests (MDP-10), 0 failures
  ✓ NF-05 paste 1 KiB:   median 13.4 ms, max 39.9 ms; display median 3.6 ms; validated
  ✓ NF-05 paste 100 KiB: median 115.9 ms, max 178.9 ms; display median 74.5 ms; validated
  ✓ NF-05 paste 512 KiB: median 206.9 ms, max 299.8 ms; display median 683.8 ms; validated
  -> stopped during test 18 (20 real-keyboard edits at 512 KiB)
17 passed; 37 not executed
```

Raw: `evidence/r6/e2e-partial.log`. The stop was not an app assertion failure: the test stalled in `locator.fill()` for the 512 KiB fixture. An isolated `DEBUG=pw:api` run reached `attempting fill action` and did not finish within a 200 s shell timeout (`evidence/r6/isolated-fill-stall-debug.extract.txt`). The 17 passes above are real but they are **not** a completed suite, and they cover only the repeated-paragraph paste path, not typing, mostly-unique content, MDP-03/05, resilience, security, semantics or smoke.

### 4.3 Controlled typing loop (outside the test runner)

20 real keyboard edits at the 512 KiB repeated fixture, final source, same profile: **20/20 validated**, no truncation, preview 171–365 ms (median 211 ms), editor display 201–405 ms (median 244 ms), about 7 s total. Raw: `evidence/r6/typing-loop-512.txt`.

This corrects the aborted test's stall diagnosis: typing itself is fine; the trusted 512 KiB insertion path is not.

## 5. Measurements at the 512 KiB ceiling

All numbers are Chromium headless-shell, 375 × 812, 4× CPU throttle, assets loaded. Raw records: `measurements-baseline-512.json`, `pipeline-microbench-512.txt`, `native-and-app-display-512.json`, `typing-loop-512.txt`.

### 5.1 Whole-document render pipeline (two runs)

| Stage | mostly-unique 512 KiB | repeated 512 KiB |
| --- | --- | --- |
| markdown-it parse | 418.9 / 246.7 ms | 254.3 / 234.4 ms |
| DOMPurify sanitise | 660.9 / 529.1 ms | 708.8 / 570.3 ms |
| pre-insertion validate | 85.1 / 81.0 ms | 97.0 / 63.4 ms |
| insertion | 44.3 / 40.2 ms | 37.1 / 50.7 ms |
| post-insertion validate | 70.6 / 71.4 ms | 42.8 / 52.1 ms |
| **total** | **1,287.8 / 974.7 ms** | **1,150.2 / 980.4 ms** |
| rendered elements | 18,409 | 26,547 |

The microbenchmark isolates the cause: parsing the 694,570-byte parser output costs 97.3 ms, but the full sanitise call costs **519.5–582.7 ms over 18,409 elements**. The per-block path is worse (4,603 blocks, 1,858.2 ms of sanitising, 2,275.1 ms total). DOMPurify's per-element policy engine, not the parser or insertion, dominates.

### 5.2 Application results

| Case | Latest preview (input → terminal) | Editor display |
| --- | --- | --- |
| repeated 512 KiB, 20 paste-shape edits | median 206.9 ms, max 299.8 ms (e2e) | median 683.8 ms to first frame (e2e) |
| repeated 512 KiB, 20 real-keyboard edits | median 211 ms, max 365 ms (controlled) | median 244 ms, 201–405 ms (controlled) |
| mostly-unique 512 KiB paste | 848.7–1,031.2 ms (median 909 ms) | 1,208.4–1,469.7 ms to painted frame |
| mostly-unique 512 KiB keyboard edit | 867.3–954.6 ms (median 912.6 ms) | 1,230.9–1,423.0 ms to painted frame (double rAF) |

### 5.3 Native textarea floor (no application work)

Single-character edit, isolated textarea, double animation frame to painted frame:

| Size | runs (ms) |
| --- | --- |
| 1 KiB | 34.1, 32.8, 33.8, 32.6, 33.8 |
| 100 KiB | 98.9, 100.1, 99.6, 100.6, 99.5 |
| 512 KiB | **379.5, 498.2, 390.1, 423.3, 536.0** |

A plain `<textarea>` therefore cannot meet the 100 ms display budget at 512 KiB: the floor alone is 4–5× the budget. At 100 KiB it sits on the boundary (≈100 ms).

### 5.4 File processing

The 1-second file-processing measurement at 512 KiB was **not executed**. r5 measured 72.7 ms for 1 MiB on the same machine, but that is not a 512 KiB claim and is not used as one here.

## 6. Requirement status (honest)

| Criterion | Status |
| --- | --- |
| FR-18 524,288 accepted / 524,289 rejected, exact “512 KiB” message, raw-byte counting including BOM and multibyte | **Implemented; unit-verified** (typecheck + 113/113). Browser MDP-05 not executed. |
| FR-03/FR-04/NF-05 repeated-paragraph 512 KiB preview ≤ 500 ms | **Partially verified**: 20/20 paste edits max 299.8 ms and 20/20 typing edits max 365 ms, developer-run only. |
| Mostly-unique 512 KiB preview ≤ 500 ms | **Not met**: 849–1,031 ms application, 975–1,288 ms pipeline. |
| Input display ≤ 100 ms at 512 KiB | **Not met**; native textarea floor 379.5–536.0 ms, independent of application work. |
| File processing ≤ 1 s at 512 KiB | **Not measured** in r6. |
| Fail-closed 2 s across final insertion | **Implemented; unit-verified**. Browser MDP-13 not executed. |
| Semantics, 44 px targets, layout/accessibility | Layout suite 14/14 passed in the partial run; semantics/security/layout specs otherwise not re-run. Code paths unchanged apart from scheduling/deadline. |
| Security (sanitiser, allowlist, CSP, no network, XSS) | Code untouched; **independent Security review of these bytes still required**. |

## 7. New blocker: trusted large-insertion path

`Input.insertText`, the trusted path `locator.fill()` uses and the closest automation to a real large paste, produced:

| Payload | Result |
| --- | --- |
| 1 KiB | 24 ms, 37 input events, 1 validated |
| 100 KiB | **19,623 ms**, 3,889 input events, 1 validated |
| 512 KiB | **did not complete**; after 277,264 ms the CDP target was reported closed; no `validated` |

The unthrottled comparison was interrupted by the bounded-report instruction; no result is claimed. Raw: `trusted-paste-characterisation.txt`.

Consequences: (a) 20-edit "paste" evidence in the committed suite sets the editor value and dispatches an input event — it is not a trusted clipboard paste; (b) `fill()` must not be used to place a ceiling fixture; (c) QA must characterise a real clipboard paste at 512 KiB on a real browser profile, and decide whether the product needs an explicit `paste` handler that inserts the clipboard text once. None was implemented; it is a behaviour/security-relevant change requiring its own review.

## 8. Material architecture decision required

The two remaining unmet budgets cannot be met in the approved architecture with the current renderer and editor surface:

- **Mostly-unique 512 KiB ≤ 500 ms** is dominated by DOMPurify's per-element work (519.5–582.7 ms at 512 KiB; 18,409 elements). The per-block path is worse (2,275.1 ms).
- **100 ms editor display at 512 KiB** is dominated by the native `<textarea>` relayout (379.5–536.0 ms with no application work).

**Option 1 — token-to-DOM rendering with the existing allowlist validator (recommended first).** Build the DOM directly from markdown-it tokens (raw HTML remains disabled), apply the existing independent allowlist/href policy walker before insertion, keep the post-insertion validation and the CSP, and keep DOMPurify as a conformance oracle in tests. Measured basis: the parse-and-validate floor without DOMPurify's per-element engine was 160.2 ms, the only measured evidence that a sub-500 ms path is physically possible. This is security-critical: it needs a prototype, an equivalence/abuse test suite and independent Security review before any acceptance claim. It does not address the editor-display floor.

**Option 2 — windowed/virtualised surfaces (escalation or display fix).** Render only the visible preview region plus overscan, and/or replace the plain textarea with a windowed editor. Material fidelity trade-offs: find-in-page, text selection, the accessibility tree and “output matching the latest edit”. Needs owner approval, its own QA/Security, and an explicit decision for the 100 ms display budget, which a plain textarea cannot meet at any realistic optimisation.

**Recommendation.** Time-box Option 1 as a Security-reviewed prototype against the exact mostly-unique 512 KiB fixture, with a hard stop if it cannot demonstrate a stable sub-500 ms result including validation. If it cannot, escalate Option 2 for the preview and obtain an explicit owner decision for the editor-display budget or editor surface. Do not reduce the ceiling, the fixtures or the budgets as a substitute (HD-MDP-08, HD-MDP-07). Nothing in this section was implemented.

## 9. Unexecuted or incomplete checks

- Full browser suite: 37 of 54 tests not executed (typing, mostly-unique completeness, recorded-gap probes, MDP-03/05, resilience, security, semantics, smoke).
- The committed 512 KiB typing test's setup change was not re-executed after the aborted run.
- The planned `evidence/r6/measure-r6.mjs` 20-edit matrix across all six fixture/size cells was **not executed**; only the repeated 512 KiB typing loop and the baseline paste measurements exist.
- File processing ≤ 1 s at 512 KiB; MDP-05 e2e; MDP-13 e2e insertion overrun.
- Real clipboard paste; unthrottled insertion comparison.
- Native picker cancellation, true browser zoom, real screen-reader output (pre-existing limitations).
- Independent QA, independent Security review of `7509f8c`, DevOps re-run and human acceptance.

## 10. Handoff

- **QA:** start from exact code revision `7509f8c8ef1d8a06ea52d220cbfd625b61e6f443`; do not treat the 17 partial passes or any developer number as a verdict. Verify MDP-05 boundaries (including BOM/multibyte), the insertion fail-closed path, and a **real trusted paste** at 512 KiB. Decide whether `test.fail(...)` annotations are acceptable as recorded gaps.
- **Security:** re-review the changed bytes: the post-insertion deadline check, the test-only insertion seam, and (if Option 1 is ever approved) the renderer replacement. Restate the accepted same-reviewer limitation.
- **DevOps:** local environment/scan re-run is sufficient; no remote or deployment is authorized.
- **Human Product Lead / Coordinator:** the material decision in §8; the stale `README.md` ceiling line; the trusted-paste blocker in §7.

No acceptance, publication or deployment is claimed or implied.
