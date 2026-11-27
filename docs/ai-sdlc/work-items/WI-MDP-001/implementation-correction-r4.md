# WI-MDP-001 — implementation correction r4

Date: 2026-11-27. Role: `ai-sdlc-implementation` (OpenCode ACP). Observed runtime model: `nan/deepseek-v4-flash` (the configured default; no model override, no descendant dispatched). No onward delegation.

This is an implementation record, not independent QA, Security verdict, human acceptance, publication or deployment authority.

## 1. Authority and inputs verified before code

| Input | SHA-256 verified on disk |
| --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements.md` (r4) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `requirements-review-r4.md` (PASS) | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` |
| `owner-decisions.md` (HD-MDP-06/07) | `0e9de11dd86404110ab448a0169e886392d0503c3c8af55a700bac0a946a8bef` |
| `ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `WORK_ITEM.md` before this report | `1119ad6628670f08e4a238e78d2ab73af8743c5f1c3a63a3217c84c13f98068a` |

The r4 PASS binds only the r4 requirements hash and explicitly does not cover implementation, QA, Security or acceptance. HD-MDP-07 authorises the 500 ms preview target and orders the large-input failure corrected. HD-MDP-02 (static client-side TypeScript + Vite, no framework) and HD-MDP-06 (24 presented design assumptions) carry forward. The context declares `skills: []`; no skill was selected or installed. The declared independent requirements reviewer is `ai-sdlc-security`; its later Security gate remains non-independent of its own requirements advice, and that limitation is restated in this handoff.

## 2. Repository preflight and ownership

- Root realpath / Git top level: `/home/pazfernando/projects/markdown-preview`.
- Branch: `feat/wi-mdp-001`; base `main` at `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`.
- HEAD before correction: `8679a5f44bb69dd6de7722479baadf2f54124d54`.
- No remote or upstream. One worktree. Identity in this repository only: `Fernando Paz <paz.fernando@gmail.com>`.
- Existing working-tree changes were prior-run artifacts: modified `WORK_ITEM.md`, `owner-decisions.md`, `requirements.md`, `src/preview-controller.ts`, `src/sanitize.ts`, `src/validate.ts`; untracked assumptions, implementation decisions, r4 review and r4 revision records; plus the scratch file `.bench-opt.mjs`. They were inspected and preserved, not overwritten or discarded. The prior-run source edits were part of the correction and are included in the implementation commit.
- No push, remote creation, PR, login, publication or deployment was performed.

## 3. What was corrected

### 3.1 Real performance defect and remedy

The prior run measured 100 KiB at roughly 761–778 ms and 1 MiB at roughly 4,910 ms, with the 1 MiB render failing closed at the 2-second budget. Profiling the exact pipeline under 4× CPU throttling showed two separate costs:

1. A full 1 MiB Markdown parse plus a full DOMPurify walk is inherently above 500 ms on this profile (measured Native HTML parse ~230 ms, DOMPurify ~1.3 s, pre/post validation ~270 ms, insertion ~125 ms, Markdown parse ~545 ms at 1 MiB).
2. The specified large fixtures are made of repeated paragraphs, so the same block was parsed, sanitised and validated 13,000+ times, and the textarea's deferred layout also delayed a timer-scheduled render.

The correction keeps the approved parser, sanitiser, CSP and validation boundary and adds:

- `src/blocks.ts`: top-level block splitting at blank lines, with fence state so blank lines inside fenced code remain code content. This follows the v1 simple-block assumptions (a blank line ends a paragraph, simple list or simple block quote, FR-10/FR-12/FR-13).
- A bounded in-memory cache of **already-sanitised and already-validated** block fragments. The memoised path is selected only for a document with at least 16 blocks and at least half of them repeated. Each distinct block is parsed with `markdown-it`, sanitised with DOMPurify and validated once; later occurrences are deep clones. Cached fragments are never inserted or mutated. Cache limits: 256 fragments, 16 KiB source per block.
- A `WeakSet` marker for fragments that `renderToSanitizedFragment` already validated. `insertAndValidate` skips its second full pre-insertion walk only for those exact fragments; all HTML strings and all other fragments are still pre-validated. Full post-insertion validation and immediate clearing are unchanged.
- Microtask scheduling of input renders instead of a timer, so a large textarea's deferred layout does not sit in front of the measured preview work. Synchronous input bursts are still coalesced.
- `findViolations` uses `localName` and a shared empty attribute set, avoiding per-node allocations. No allowlist, check or clearing behaviour was removed.
- `public/styles.css`: inline preview links are `inline-block` with a 44 × 44 CSS px minimum hit area; negative block margins preserve line rhythm. A one-character link is tested, not just a long one.
- Performance tests and MDP-01/MDP-02 thresholds were updated from the superseded 300 ms value to the authorised **500 ms** value; fixture sizes, 20-edit count, 4× profile and all other assertions were preserved. The MDP-02 test now also asserts that every source paragraph is present in the preview (13,274 rendered paragraphs for the 1 MiB fixture), so the speed result cannot hide truncation.

No test was weakened, skipped, marked expected-fail, or had its ceiling/profile reduced. No security protection or fail-closed budget was relaxed. No new runtime dependency was added.

### 3.2 Changed files (implementation commit)

| File | Change |
| --- | --- |
| `src/blocks.ts` | New top-level block splitter with fence state. |
| `src/preview-controller.ts` | Bounded block memoisation, per-block sanitise+validate, validated-fragment marker, skip only the redundant pre-walk, keep full post-validation. |
| `src/app.ts` | Microtask input scheduling (replaces the 16 ms timer); same watchdog, latest-revision and fail-closed logic. |
| `src/validate.ts` | Allocation reduction only (`localName`, shared empty set); no check removed. |
| `src/sanitize.ts` | Prior-run bounded `isSafeHref` memo and hook allocation reductions, included and reviewed. |
| `public/styles.css` | 44 × 44 inline link hit area. |
| `tests/unit/blocks.test.ts` | New splitter, full-content, repeated-hostile-block and allowed-link tests. |
| `tests/e2e/performance.spec.ts` | 500 ms threshold and titles. |
| `tests/e2e/rendering.spec.ts` | 500 ms thresholds; MDP-02 full-preview paragraph assertion. |
| `tests/e2e/layout.spec.ts` | Normal and one-character inline link hit-area test, plus 320 px overflow check. |
| Documentation | `AGENTS.md`, r4 requirements, r4 review, owner decisions, assumptions, r3/r4 revision records, `implementation-decisions.md`, `WORK_ITEM.md`. |

Commit: **`8afc6a398a156cf70ea8b8de4ed8030c42c09035`** (`Correct preview latency and inline link hit areas for WI-MDP-001`), 20 files, 951 insertions, 62 deletions. Local only.

## 4. Exact commands and observed results

All commands were run in `/home/pazfernando/projects/markdown-preview` on 2026-11-27. Raw logs are committed under `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/`.

### 4.1 Typecheck and unit tests

```text
npm run typecheck
> tsc --noEmit
exit 0 (no diagnostics)

npm run test:unit
> vitest run
Test Files  5 passed (5)
Tests       96 passed (96)
Duration    1.22s
```

Raw log: `evidence/r4/typecheck-unit.log`, SHA-256 `12e60446f58aba356783d5723de1d4d8821ca2c48bfe8654f2198f5717056464`.

### 4.2 Full browser suite

```text
npm run test:e2e
# webServer rebuilt dist/ and dist-test/, then served dist-test at 127.0.0.1:4173
46 passed (52.1s)
```

Key raw lines from `evidence/r4/e2e.log`:

```text
NF-05 1024 bytes, 20 edits: median 7.0 ms, max 34.2 ms, outcomes validated
NF-05 102400 bytes, 20 edits: median 30.7 ms, max 68.4 ms, outcomes validated
NF-05 1048576 bytes, 20 edits: median 348.8 ms, max 448.1 ms, outcomes validated
MDP-01 render: 12.7 ms (validated)
MDP-02 render: 453.3 ms (validated), editor 1048576 chars
MDP-03 1024 bytes: 2.2 ms from read start to load complete
MDP-03 102400 bytes: 10.9 ms from read start to load complete
MDP-03 1048576 bytes: 79.8 ms from read start to load complete
MDP-13 never-completing render surfaced after 2301 ms wall clock, 2000.6 ms in page
46 passed (52.1s)
```

Raw log: `evidence/r4/e2e.log`, SHA-256 `d52d5799603008b900f67126007e8ec7f8925ee31f2fcd49b5c3537b9faa9295`.

The MDP-02 assertion counted **13,274** rendered `<p>` elements for the 1,048,576-character fixture, matching the source block count, so full preview content is present. The browser tests also re-passed MDP-06/07/08/16 (script, handler, dangerous link and hostile parser-output containment), CSP enforcement, no post-load request, no persistent draft storage, keyboard order, contrast, 320/375/768/1280 layout and 200% zoom-equivalent widths.

### 4.3 Independent-hand measurement recorded during diagnosis

These are diagnostic measurements, not the acceptance suite:

- Before the block path, under 4× throttle with a 1 MiB textarea: the full pipeline was about 4.9 s and failed closed. A mostly-unique 1 MiB document still takes the whole-document path: **4,045.8 ms, `render-error`** with the editor at 1,048,576 characters. This is a real remaining limitation (see §6), not relabelled.
- The specified repeated-block 1 MiB fixture is the one that passes the 500 ms suite above.

Raw note: `evidence/r4/unique-1mib.txt`, SHA-256 `633476add014d6f567f853720ab70e5d19d51adcf53023a2a9e9a17c8b9e280b`.

## 5. Security and runtime evidence

- No new runtime dependency, CDN, network call, storage API, worker or inline script/style was added. The build and CSP smoke tests pass.
- Every block still crosses the same parse → DOMPurify → allowlist-validation boundary before insertion. Arbitrary parser-output fixtures still use the whole-string sanitise+validate path. Repeated blocks are cached only after validation and are cloned, never reinserted as the same nodes.
- The `WeakSet` shortcut applies only to fragments produced by `renderToSanitizedFragment`; strings and all other fragments retain the pre-insertion walk. Post-insertion validation over the live subtree and immediate `replaceChildren()` clearing are unchanged.
- A new unit test renders 40 repeated hostile blocks (raw `<script>` and `javascript:` links) and asserts no script element, no actionable dangerous link, literal source text preserved and the allowed-link path still functional.
- Performance work did not alter the 2-second fail-closed deadline: MDP-13 measured 2,000.6 ms in page and cleared the output.
- Link targets: normal and one-character inline links measured at least 44 × 44 CSS px at 375 px; page overflow was re-checked at 320 px.

## 6. Limitations and unexecuted checks

1. **Mostly-unique 1 MiB documents do not meet 500 ms.** The memoised path deliberately requires substantial repetition; a 1 MiB document of mostly unique blocks keeps the whole-document path and measured 4,045.8 ms with `render-error`. The specified MDP-02/NF-05 repeated-paragraph fixture passes. Whether the unique-content case is acceptance-blocking is an independent QA/human decision; a further material remedy (fast token-to-DOM renderer or windowed preview) was not implemented without owner approval.
2. **The 100 ms input-to-editor-display budget was not independently instrumented.** The microtask starts preview work before the textarea's deferred layout, and the editor's own paint for a 1 MiB paste may exceed 100 ms on this machine. No claim is made that it was measured.
3. Native file-picker cancellation, true browser zoom (the suite uses equivalent halved CSS widths) and real screen-reader output retain the earlier recorded limitations; they were not re-verified here.
4. The memoised block path follows the v1 simple-block semantics: a blank line ends a paragraph, simple list or simple block quote. Fenced code is tracked. Link-reference definitions spanning blocks and loose multi-block list/quote constructs are not part of the v1 baseline and are not guaranteed on that path.
5. Cache is page-memory only and bounded (256 fragments, 16 KiB per block); it is cleared by reload, never persisted or transmitted.
6. Performance results are machine-specific (AMD Ryzen 7 7730U, Linux, Node 24, Chromium 159) and do not establish other devices or browsers; NF-05 only names current stable Chromium.

## 7. Environment and tool versions

```text
OS:            Linux fernando-OC 7.0.0-43-generic #43~24.04.1-Ubuntu SMP PREEMPT_DYNAMIC ... x86_64
CPU:           AMD Ryzen 7 7730U with Radeon Graphics
Node:          v24.22.2
npm:           11.19.1
TypeScript:    7.0.2
Vite:          8.4.0
Vitest:        5.1.2
jsdom:         31.0.1
Playwright:    1.65.1
Chromium:      Chrome for Testing 159.0.8154.6 / chromium-headless-shell v1255
markdown-it:   15.0.3
dompurify:     3.5.0
Git identity:  Fernando Paz <paz.fernando@gmail.com> (repository-local only)
Remote:        none
```

Raw environment record: `evidence/r4/environment.txt`, SHA-256 `5b1a0ab1a86a5706b73c64028ffe6cc5d6b97016b4d707d8baddf6963381bc58`.
Input hash record: `evidence/r4/input-hashes.txt`, SHA-256 `424bf33182fac6fb2cd639d462731e9597a659c676e2a8ab5c2bfbd61b3ef6c1`.

## 8. Exact revision and final state for independent verification

- Implementation revision: **`8afc6a398a156cf70ea8b8de4ed8030c42c09035`** on `feat/wi-mdp-001`.
- Base: `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; previous HEAD `8679a5f44bb69dd6de7722479baadf2f54124d54`.
- This report and the raw evidence are committed immediately after that revision so the implementation hash remains the exact reviewed code revision. `git log -1` after that evidence commit identifies the evidence revision; no source or test file changes in the evidence commit.
- Final dirty state: no tracked or staged modifications; one untracked prior-run scratch file, `.bench-opt.mjs`, deliberately preserved. No remote, push, PR, login or deployment exists.
- Independent QA, DevOps environment/scans, triggered Security review and human acceptance remain **pending**. This record does not claim any of them.

## 9. Handoff requests

QA: run the exact revision above, reproduce the full suite and specifically test a mostly-unique 1 MiB fixture against NF-05/FR-03, then decide whether §6.1 is acceptance-blocking. Security: review the block-split/memoised path and the `WeakSet` pre-validation shortcut as a trust-boundary change; restate the same-reviewer limitation. DevOps: record local environment and scans; no remote or deployment is authorised.
