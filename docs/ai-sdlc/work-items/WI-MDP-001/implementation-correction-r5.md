# WI-MDP-001 — implementation correction r5

Date: 2026-11-27. Role: `ai-sdlc-implementation` (OpenCode ACP). Observed runtime model: `nan/deepseek-v4-flash` (the configured default; no model override, no descendant dispatched, no onward delegation).

This is an implementation record. It is not independent QA, a Security verdict, human acceptance, publication or deployment authority.

## 1. Authority and inputs verified before code

| Input | SHA-256 verified on disk |
| --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements.md` (r4) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `requirements-review-r4.md` (PASS) | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` |
| `owner-decisions.md` (HD-MDP-06/07) | `0e9de11dd86404110ab448a0169e886392d0503c3c8af55a700bac0a946a8bef` |
| `ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |

Raw record: `evidence/r5/revisions.txt`. The r4 PASS binds only the r4 requirements hash and does not cover implementation, QA, Security or acceptance. HD-MDP-07 authorises the 500 ms preview target and orders the large-input failure corrected while preserving 1 MiB support, the 100 ms input-display budget, the 1-second file-processing budget, the 2-second fail-closed deadline, the 4x CPU profile, safety protections and accessibility. HD-MDP-02 (static client-side TypeScript + Vite, no framework) and HD-MDP-06 (24 presented assumptions) carry forward; a routine correction inside that architecture needs no repeated approval. A materially different architecture or reduced scope still needs a human decision, and none was implemented.

The context declares `skills: []`; no skill was selected or installed. The declared independent requirements reviewer is `ai-sdlc-security`. Its later Security gate remains non-independent of its own requirements advice; that limitation is restated in this handoff.

## 2. Repository preflight and ownership

- Branch `feat/wi-mdp-001`; HEAD before this correction `956689b45362cc1f1cfd1b8e7152a89034ecafcb`; base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`.
- Required containment re-verified with `git merge-base --is-ancestor`: base `2b78c6f`, implementation revision `8afc6a398a156cf70ea8b8de4ed8030c42c09035` and evidence HEAD `956689b` are all ancestors of the branch HEAD. PASS (see `evidence/r5/revisions.txt`).
- Preserved untouched: `requirements.md` r4, `requirements-review-r4.md`, all earlier reviews and revisions, `ASSUMPTIONS-FOR-APPROVAL.md`, `owner-decisions.md`, `evidence/qa-r4/**`, `evidence/security-r4/**`, `evidence/devops-r4/**`, `security-review-implementation-r4.md`, `devops-report-r4.md`, `delivery-status-r4.md`, the Coordinator's working-tree edit to `WORK_ITEM.md`, and the prior-run scratch file `.bench-opt.mjs`. No sealed report was edited.
- The QA report writer concurrently owned only `qa-report-r4.md`; no test or server execution was authorised there. `qa-report-r4.md` was not on disk when this correction was read, so the commissioned QA evidence under `evidence/qa-r4/` was used directly. Its stated findings were treated as the defect list.
- Independent verification used a private port (`5200`) and a private build directory (`/tmp/opencode/dist-test-r5`), leaving `dist/`, `dist-test/` and port `4173` to QA.
- No remote, push, PR, login, publication or deployment was performed.

## 3. Findings addressed

The three QA findings and two QA "semantic" failures were re-examined against the code and reproduced before changing anything.

### 3.1 F1 — memoised block splitting changed document meaning (corrected)

**Reproduction.** The QA evidence `evidence/qa-r4/qa-run-log-2.txt` shows `EQV wholeDocResolves=true blockPathLateResolves=false`: with 24 repeated filler paragraphs the block path is selected, and a link reference defined in one block did not resolve in another. The same log shows a loose list split into one `<ul>` per item (`EQV listRefDoc`).

**Root cause.** `splitMarkdownBlocks` split at every top-level blank line and the memoised path rendered each block independently. Two constructs are document-scoped in CommonMark and therefore changed meaning:

1. Link reference definitions are collected per document; a reference in one block can use a definition in another.
2. A list remains one list across blank lines between items (a "loose" list) and across a multi-paragraph item.

**Correction (same parser/sanitiser architecture, no new renderer):**

- `src/blocks.ts` now keeps a list run together across blank lines when the next content line is a list item of the same family (unordered markers are one family; ordered items match only on the same `.`/`)` delimiter) or is indented ≥ 2 spaces as a continuation of the current item. Fenced-code handling is unchanged.
- `src/parser.ts` adds `collectReferenceDefinitions`: candidate blocks (blocks that can begin with a definition) are parsed once to collect definitions in document order, first definition wins, and the merged map is passed to every block render through markdown-it's own `env.references`. Non-definition blocks cost one anchored regular expression and no extra parse.
- `src/preview-controller.ts` keys the block cache by a signature of the reference map as well as the block text, so a changed definition cannot reuse a stale fragment.
- Every block still crosses `parseMarkdown`/`renderMarkdown` → `sanitizeToFragment` → `findViolations` before insertion, and the whole combined fragment still crosses the post-insertion validation. No allowlist, link policy, CSP or fail-closed behaviour changed.

**Regression tests (new):**

- `tests/unit/block-equivalence.test.ts` — 7 tests comparing the memoised path with a whole-document parse byte-for-byte: cross-block reference, first-definition-wins, loose unordered list, loose ordered list, multi-paragraph list item, different-marker lists, and a definition block that must not leak as text.
- `tests/unit/blocks.test.ts` — 5 tests for loose-list merging, marker-family separation and indented continuation.
- `tests/e2e/semantics.spec.ts` — 3 browser tests through the real app: cross-block reference resolves to both links, loose unordered list is one `<ul>` with three items, loose ordered list is one `<ol>` with three items.
- `tests/unit/xss.test.ts` — 1 test that unsafe reference destinations (`javascript:`, `data:`) on the memoised path leave no actionable `href` and remain inert (SEC-04 defence on the new path).

### 3.2 F2 — input-to-editor display exceeded 100 ms (app-induced part corrected; native bound measured)

**Reproduction.** QA `evidence/qa-r4/qa-run-log-2.txt`: `DISP 1MiB-probe eventToFrame=439.2` fails `< 100`. The r4 input handler queued a microtask, so a large parse/sanitise ran before the browser could paint the textarea.

**Correction.** `src/app.ts` now schedules an input render after a frame boundary and a task (`requestAnimationFrame` → `setTimeout`) for documents up to `DEFERRED_RENDER_MAX_CHARS = 262_144` characters, so synchronous input bursts are still coalesced but the editor paints first. Above that length the r4 microtask scheduling is kept, because deferring first would consume the whole 500 ms preview budget.

**Measured (NF-05 profile, Chromium 159, 375x812, 4x CPU; `evidence/r5/measurements.json`):**

| Fixture | input → first frame | input → validated |
| --- | --- | --- |
| 1 KiB | 0.1 ms | 12.0 ms |
| 100 KiB repeated | 70.4 ms | 110.4 ms |
| 100 KiB unique | 65.5 ms | 267.4 ms |
| 256 KiB repeated | 193.3 ms | 292.7 ms |
| 1 MiB repeated | 1169.0 ms | 303.8 ms |
| 1 MiB unique (warm) | 1695.1 ms | 1694.7 ms |

**Native bound, stated rather than hidden.** With the application render removed entirely, assigning 1 MiB to the same `<textarea>` and waiting for the next frame took 901.8–1086.8 ms at 4x throttle (median 982.5 ms across runs; 100 KiB 85.3–132.1 ms; 256 KiB 229–317 ms). The textarea's own relayout therefore exceeds the 100 ms display budget for the 1 MiB fixture regardless of application work, and sits at the boundary for 100 KiB. A native `<textarea>` cannot meet NF-05's 100 ms display budget at 1 MiB on this profile; that is an input-surface limit, not remaining application blocking. For 1 KiB and 100 KiB the application no longer adds the blocking that QA measured. No success claim is made for the 1 MiB display budget.

### 3.3 F3 — general (mostly-unique) 1 MiB preview within 500 ms (not achievable in scope; decision requested)

**Measured whole-document pipeline at 4x (two samples, warm; `evidence/r5/measurements.json`):**

| Stage | unique 1 MiB | repeat 1 MiB (whole path) |
| --- | --- | --- |
| markdown-it parse | 331.7 / 334.9 ms | 440.8 / 564.0 ms |
| DOMPurify sanitise | 1044.6 / 919.2 ms | 1090.8 / 1121.5 ms |
| pre-insertion validate | 160.3 / 145.2 ms | 110.0 / 191.0 ms |
| insertion | 103.4 / 66.9 ms | 88.3 / 116.1 ms |
| post-insertion validate | 146.0 / 127.8 ms | 82.6 / 100.2 ms |
| **total** | **1802.3 / 1603.1 ms** | **1826.0 / 2107.0 ms** |

The mostly-unique 1 MiB app render measured 2,182.8 ms cold in `evidence/r5/measurements.json` and 1,694.7 ms warm. QA measured 4,436–4,523 ms ending in `render-error` (`evidence/qa-r4/qa-run-log-2.txt`); the difference is cold-start/JIT and machine load. Because the 2-second fail-closed deadline sits inside this range, the same 1 MiB unique paste sometimes validates and sometimes fails closed — never silently wrong, but not a satisfied requirement.

**Why this is not a routine optimisation.** DOMPurify's sanitisation alone (919–1045 ms) is already about twice the 500 ms budget, and the parser adds 332–335 ms. The measured per-block path is worse for mostly-unique content (4,204–4,311 ms versus 1,603–1,802 ms whole), so the memoisation cannot be extended to make it faster; it only helps repetition. The serialisation → DOMPurify HTML parse → DOM insertion path processes 36,662 elements for 1 MiB unique content; reducing that per-edit work is a renderer/DOM-strategy change, not a configuration tweak. The only currently passing 1 MiB case is the specified repeated-paragraph fixture, where the block cache reduces the app render to 287–304 ms.

**Alternatives, with the measured basis for each (none implemented):**

1. **Accept the limitation for v1 (recommended).** Keep the current architecture; the repeated-paragraph 1 MiB fixtures pass, and a mostly-unique 1 MiB document is documented as not meeting FR-03. This is honest but leaves FR-03 unmet for general 1 MiB content.
2. **Windowed/virtualised preview.** Render only the visible region plus overscan. The measured per-element costs (sanitise ~1.0 s, validate ~0.16 s, insert ~0.1 s for 36,662 elements) show that a visible window would be milliseconds, but the DOM would no longer contain the whole document, affecting find-in-page, selection, accessibility tree and "output matching the latest edit". Material architecture and fidelity trade-off; needs owner approval and its own QA/Security.
3. **Incremental content-addressed block rendering across edits.** Cache every block, not only repeated ones. The first 1 MiB paste still costs the whole pipeline (1.6–2.2 s measured), but subsequent small edits would re-render one block. It does not meet the first-render budget; it could be combined with option 2.
4. **Off-main-thread parse/sanitise in a Worker.** Could stop the editor from blocking, but the preview wall-clock is still bounded by the same CPU work, DOMPurify needs a DOM, and the current CSP sets `worker-src 'none'`. CSP and security review required; not measured here.
5. **Direct token-to-DOM rendering plus a DOM allowlist pass instead of serialising to HTML and re-parsing it in DOMPurify.** Removes one full HTML parse and one serialisation. Sanitisation is 919–1045 ms of the measured total, so this alone is not shown to reach 500 ms; it is a security-critical pipeline change requiring a prototype and review.
6. **Change the target or the ceiling.** Reducing the 1 MiB ceiling or lowering the criterion is explicitly prohibited by HD-MDP-07 and is not proposed.

**Recommendation.** Option 1 for v1 unless the Human Product Lead requires 500 ms for arbitrary 1 MiB content; in that case option 2 (possibly combined with 3) is the credible path. This report requests that architecture decision rather than making it.

### 3.4 Two QA "semantic" failures are oracle contradictions, not product defects

- `raw-html-escaped-as-text` expects the output to contain `<img` **and** not contain `<img`. The observed HTML `&lt;img src=x onerror=alert(1)&gt;` is the required SEC-02 behaviour; the assertion pair cannot pass for any safe output.
- `dangerous-link-schemes-neutralised` requires an `<a ` element, while SEC-04 permits neutralising an unsafe destination and preserving readable link text. The observed output keeps the source as literal text with no anchor and no navigation. Requiring an anchor would be a weaker, not a stronger, expectation.

No code was changed to satisfy those two assertions, because doing so would weaken SEC-02/SEC-04. QA may wish to correct the oracle. The genuine semantic divergences were the block-path cases in §3.1, which are now fixed.

## 4. Exact commands and observed results

All commands ran in `/home/pazfernando/projects/markdown-preview` on 2026-11-27. Raw evidence is under `evidence/r5/`.

### 4.1 Typecheck and unit tests

```text
npm run typecheck
> tsc --noEmit
exit 0 (no diagnostics)

npx vitest run
Test Files  6 passed (6)
Tests       110 passed (110)
```

### 4.2 Full browser suite on the final tree

```text
npx playwright test -c docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/playwright.r5.config.ts
# private build: /tmp/opencode/dist-test-r5, private origin: http://127.0.0.1:5200
49 passed (51.8s)
exit 0
```

Key lines from `evidence/r5/e2e.log`:

```text
NF-05 1024 bytes, 20 edits: median 14.2 ms, max 36.1 ms, outcomes validated
NF-05 102400 bytes, 20 edits: median 114.1 ms, max 169.6 ms, outcomes validated
NF-05 1048576 bytes, 20 edits: median 343.6 ms, max 451.3 ms, outcomes validated
MDP-01 render: 15.4 ms (validated)
MDP-02 render: 439.1 ms (validated), editor 1048576 chars
MDP-03 1024 bytes: 7.6 ms from read start to load complete
MDP-03 102400 bytes: 9.2 ms from read start to load complete
MDP-03 1048576 bytes: 72.7 ms from read start to load complete
MDP-13 never-completing render surfaced after 2301 ms wall clock, 2001.3 ms in page
✓ tests/e2e/semantics.spec.ts:14:3 › a reference defined in one block resolves in another block
✓ tests/e2e/semantics.spec.ts:35:3 › a loose unordered list stays one list
✓ tests/e2e/semantics.spec.ts:48:3 › a loose ordered list stays one list
49 passed (51.8s)
```

The performance test covers the specified repeated-paragraph 1 MiB fixture; it does not cover the mostly-unique 1 MiB case in §3.3.

### 4.3 Measurement harness

`evidence/r5/measure-r5.mjs` against `VITE_TEST_HOOKS=true npx vite --port 5188`; output `evidence/r5/measurements.json`. It records the cold unique 1 MiB render, the native textarea frame latency, the whole-document pipeline breakdown, the per-block comparison and the app timings quoted in §3.2–3.3.

### 4.4 Observation at the 2-second boundary (pre-existing, not changed here)

The app's explicit budget check runs after `renderToSanitizedFragment` and before insertion, and the 2-second watchdog timer cannot fire while the synchronous insertion/validation is running. A cold unique 1 MiB render therefore completed and was displayed at 2,182.8 ms in one run without invoking the fail-closed path, while other runs exceeded the pre-insertion check and failed closed. FR-20's "no completion within 2 seconds" is not consistently enforced for the final insertion stage. This behaviour predates r5 and was not changed: tightening it would make the large-document path fail closed more often, which is a product decision, not a routine fix. It is recorded for QA and Security.

## 5. Security and runtime evidence

- No new runtime dependency, CDN, network call, storage API, worker, inline script or inline style was added. The CSP smoke tests still pass.
- Sanitisation before insertion, the explicit allowlist, the decoded-destination link policy, post-insertion validation and immediate clearing are unchanged. The new parser environment only supplies link-reference definitions to markdown-it; DOMPurify and `findViolations` still run on every block and on the live subtree.
- The new SEC-04 regression renders unsafe reference destinations on the memoised path and asserts no actionable `href` and no forbidden element.
- The block cache is page-memory only, bounded (256 fragments, 16 KiB source per block) and keyed by the definition signature; nothing is persisted or transmitted.
- Performance work did not alter the 2-second fail-closed seam; MDP-13 still measured about 2,003 ms in page and cleared the output.
- The scheduling change affects only when render work starts, not what is parsed, sanitised or validated.

## 6. Limitations and unexecuted checks

1. **General (mostly-unique) 1 MiB does not meet 500 ms.** Measured 1,603–2,183 ms warm/cold on this profile, with QA observing 4.4 s and `render-error`. Not claimed to pass; architecture decision requested in §3.3. The specified repeated-paragraph 1 MiB fixture does pass, but with limited margin: max 451.3 ms against the 500 ms budget in this run.
2. **The 1 MiB input-to-editor display budget is not met, and is bounded by the native textarea** (901.8–1,086.8 ms to the next frame with no app render). The application-induced blocking is removed for documents up to 256 KiB; for 1 KiB and 100 KiB the measured display is within or at the 100 ms boundary.
3. **The 2-second fail-closed deadline is not consistently enforced across insertion** (§4.4).
4. Native file-picker cancellation, true browser zoom (the suite uses equivalent halved CSS widths) and real screen-reader output retain the earlier recorded limitations; not re-verified here.
5. Results are machine-specific (AMD Ryzen 7 7730U, Linux Mint 22.3, Node 24, Chromium 159) and do not establish other devices or browsers; NF-05 names only current stable Chromium.
6. Independent QA, independent Security review of these changed bytes, DevOps re-run and human acceptance remain **pending**. The same-reviewer limitation for the Security gate remains explicit.

## 7. Environment and tool versions

```text
OS:            Linux fernando-OC 7.0.0-43-generic #43~24.04.1-Ubuntu SMP ... x86_64
CPU:           AMD Ryzen 7 7730U with Radeon Graphics
Node:          v24.22.2
npm:           11.19.1
TypeScript:    7.0.2
Vite:          8.4.0
Vitest:        5.1.2
Playwright:    1.65.1
Chromium:      159.0.8154.6 (chromium-headless-shell v1255)
markdown-it:   15.0.3
dompurify:     3.5.0
Git identity:  Fernando Paz <paz.fernando@gmail.com> (repository-local only)
Remote:        none
```

Raw environment record: `evidence/r5/environment.txt`.

## 8. Changed paths and exact revision

Source and tests:

| File | Change |
| --- | --- |
| `src/blocks.ts` | Loose-list / multi-paragraph-item continuation across blank lines; definition-candidate helper. |
| `src/parser.ts` | Document-scoped reference collection and `renderMarkdown` with `env.references`; signature helper. |
| `src/preview-controller.ts` | Block cache keyed by block and reference signature; blocks rendered with the document's definitions. |
| `src/app.ts` | Post-paint render scheduling up to 262,144 characters; microtask retained above that. |
| `tests/unit/blocks.test.ts` | Loose-list and continuation regressions. |
| `tests/unit/block-equivalence.test.ts` | New memoised-vs-whole-document equivalence suite. |
| `tests/unit/xss.test.ts` | Unsafe reference destination on the memoised path. |
| `tests/unit/app.test.ts` | Input-task deferral regression. |
| `tests/e2e/semantics.spec.ts` | Cross-block references and loose lists through the app. |

Report and evidence: this file plus `evidence/r5/` (`environment.txt`, `revisions.txt`, `measure-r5.mjs`, `measurements.json`, `playwright.r5.config.ts`, `e2e.log`).

- Implementation revision: **`b1ec11a7ff65cd3d335115661087ca403a5a5d33`** on `feat/wi-mdp-001` (local only), commit message "Preserve document semantics on the memoised path and unblock the editor paint for WI-MDP-001". This report and `evidence/r5/` are committed immediately after it, so the reviewed code revision is exactly that commit and the evidence commit contains no source or test change.
- Base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; prior HEAD `956689b45362cc1f1cfd1b8e7152a89034ecafcb`.
- No remote, push, PR, login, publication or deployment exists.

## 9. Handoff requests

- **QA (must re-run on the exact revision):** re-check the memoised path against reference definitions and loose lists, re-run the 1 MiB unique fixture and the 100 ms display probe, and treat §3.3 and §6.1–6.4 as the open performance position rather than a pass.
- **Security (must re-review the changed bytes):** the new `env.references` path, the list-merging splitter and the scheduling change on the untrusted-content-to-DOM boundary; restate the accepted same-reviewer limitation.
- **DevOps:** no remote or deployment is authorised; a local environment/scan re-run is sufficient if the Coordinator wants it.
- **Human Product Lead:** decide §3.3 — accept the documented general-1-MiB limitation, or approve a material architecture change (windowed/incremental rendering) with its fidelity trade-off. No such change was implemented.
