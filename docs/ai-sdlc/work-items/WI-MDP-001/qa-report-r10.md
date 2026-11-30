# WI-MDP-001 — independent QA report (r10)

- Reviewer: `ai-sdlc-qa` (independent verification; not implementation, not Security, not acceptance).
- Date: 2026-11-28 (America/Bogota; UTC timestamps in logs).
- Observed runtime/model for this run: `nan/glm5.3-flash` — the agent's configured default, no task-level override requested or applied.
- Product: `markdown-preview`. Work item: `WI-MDP-001`.
- Reviewed implementation identity (Implementation-attested, not independently re-proved by Git — Git routing is not this role's authority): code commit `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`, evidence bundle `addae4bf778e45613196e23c05ae6bbed7069f1a`, recorded HEAD `9a3059645b3e0c382279491e1dc653aa98722ce9`, branch `feat/wi-mdp-001`, base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. The bytes QA exercised are bound by the manifests in §2 (36/36 source-test files verified from the repository root before any probe).
- Evidence directory: `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r10/`.

## 1. Verdict

**PASS** — for implementation revision `a99e19b…de3cc` under requirements r9 (`9f187b09…0b2e`) and the HD-MDP-16 parameters, on the evidence below.

Every mandatory scoped check was independently executed against the instrumented build on this run (42 QA tests, 8 spec files, final integrated run 42/42 passed) and met its criterion. Prior r9 QA findings F-1, F-2, F-3, F-4 and F-5 are **CLOSED on new executions** (§4); the corresponding Security items are re-dispositioned from the QA side in §4. The limitations in §7 are recorded explicitly and are **not** counted as passes; none of them is a mandatory scoped check that failed.

This report does not approve architecture, does not accept the product, does not waive any Security finding, and does not authorize publication, merge, deployment or release. Human acceptance remains pending; the triggered implementation Security review of the changed `src/app.ts` remains mandatory.

## 2. Binding inputs (re-hashed by this reviewer from disk in this run)

| Input | SHA-256 | Result |
| --- | --- | --- |
| `requirements.md` (r9, the reviewed criterion set) | `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e` | matches handoff |
| `requirements-review-r9.md` (independent requirements PASS) | `85f6a4ad14f46e86239ef65b286bc9cb4fb8814d4cd54ab1f0a26a4f4b8aa81d` | matches handoff |
| `implementation-correction-r10.md` (developer report) | `760c67d4a24c88090624f9f34af35c0ae3563b3519503525ba555616c35c0237` | matches handoff |
| `devops-report-r10.md` | `c039c79f87d35bd71494276ee36a5a70666d7411591bb1e6b41641a986d6f4c7` | matches handoff |
| `qa-report-r9.md` (prior FAIL, read for findings) | `bb71c3fe046d19028cd91d901e5ece67775659240f61d450b17ef7021131e6e5` | matches handoff |
| `security-review-implementation-r9.md` | `ff42a6f6317667b1403ef64fb1477f8c750f2a29529b9aff67974617f4b6f5bf` | matches handoff |
| `owner-decisions.md` (HD-MDP-16) | `5d115cea8bd5c6cf4ade418acf0487c57c6c0095f62f69dd3eb505ca0f2eed38` | read; current working-tree bytes |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` | matches handoff |
| `evidence/r10/hashes.txt` (28 entries, verified **from its own directory**) | — | **28/28 OK** |
| `evidence/r10/source-test-manifest.txt` (36 source/test files, verified from repository root) | — | **36/36 OK** |
| `evidence/devops-r10/hashes.txt` | — | **26/26 OK** (first check from the work-item directory hit path resolution, re-run from `evidence/devops-r10`) |
| Delivered `dist/assets/index-BXN9Scfy.js` | `bdc3fc0786ef1a387e35f209ca1497ff3667c24212fccbeba2a181dcb58cf704` | matches |
| Delivered `dist/index.html` | `e3f1a1cf239683baafd2b48d8facb95ad7a9d1750afa82c2d8aa796b989cbe2b` | matches |
| Delivered `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` | matches |
| Artifact-set digest (per DevOps r10 method) | `58b52f3fc61447d30951d2608c58e829d2d8dedbb31487c43c14dc6a3ac69103` | **reproduced** |

Context declaration check: `skills` is an explicit empty list; **no skill was selected, installed or claimed**. The declared requirements reviewer is `ai-sdlc-security`; the accepted same-reviewer limitation is restated in §9. Shared procedure documents read: `/home/pazfernando/.openclaw/workspace/shared/ai-sdlc/{README.md,PROJECT_EXECUTION.md,VERIFICATION_DELIVERY.md,PRODUCT_CONTEXT_CONTRACT.md}` plus role `AGENTS.md`/`SOUL.md`/`USER.md`/`IDENTITY.md`, and the repository `AGENTS.md`/`PROJECT.md`/`GLOSSARY.md`/`PRODUCT_CONSTRAINTS.md`/`scope-2026-11-26.md`.

**Byte binding without Git:** the 36/36 source-test manifest run proves the checkout's `src/`, `tests/`, config and docs bytes are identical to the implementation's recorded r10 inputs, so every probe in this report executed those bytes. The delivered bundle was verified by digest (above) and was never modified; browser probes used the instrumented build of the same source (the ordinary build cannot expose the mandated acceptance seam).

## 3. Independence, method and environment

1. Expected outcomes were re-derived from requirements r9 text (FR/SEC/NF tables, §7 states, §8 scenarios, HD-MDP-16 parameters) before consulting implementation assertions; the repository's 57 developer test passes were **not** treated as an oracle or inherited.
2. Clocks kept separate as required: **success clock** = last input event → `validated` (≤ 2,000 ms); **failure clock** = `render-start` → `render-error` (≤ 5,000 ms). No result completing after 2,000 ms was accepted as a success, and no failure state was inferred from the success clock.
3. QA-owned probes live under `evidence/qa-r10/specs/` (QA-owned files only; no production code, test, config, lockfile or other specialist artifact was modified; no Git/`.git`/provider action, no install, no external send; loopback 5232 only).
4. Profile per NF-05 timing check: viewport 375 × 812 CSS px, CDP `Emulation.setCPUThrottlingRate = 4`, assets loaded, clean page, Chromium `chromium-1255` (Chrome for Testing 159.0.8154.6), Playwright 1.65.1, Node v24.22.2/npm 11.19.1, host `fernando-OC` (AMD Ryzen 7 7730U). Failure-clock probes ran unthrottled, matching the repository's own suite. Full record: `logs/qa-env-r10.txt`.
5. All content/fixtures synthetic; canary `QA10-CANARY-88f4c1`; network monitoring via CDP; no real personal data, no external target.

## 4. Prior-finding dispositions on the new executions

| Prior finding | r9 verdict source | Disposition on r10 bytes | Basis |
| --- | --- | --- | --- |
| **F-1** blocked-thread fail-closed at 2,100.6–2,104.4 ms vs 2,000 ms | qa-report-r9 FAIL | **CLOSED** | HD-MDP-16 raised the failure-state deadline to 5,000 ms. Independently measured `render-start → render-error` for the synchronous 2,100 ms insertion: **2,103.6 ms** (final run; repeat samples 2,103.4 / 2,100.8 / 2,100.6 ms; five-run span 2,100.6–2,105.2 ms) — all inside 5,000 ms, `validated=false` in every sample, preview cleared, editor text retained, Retry recovered current text. |
| **F-2** 1,990 ms watchdog lead rejected a render completing inside the budget | qa-report-r9 FAIL | **CLOSED** | No success-side watchdog remains (watchdog now armed only on the failure clock at 4,990 ms). Held render released ≈1,995 ms: `validated=true`, **no `render-error`**, delta **1,998.5 ms** (final run; earlier run 1,998.0 ms), FR-20 message absent, correct heading, editor intact. Margin note: the validated delta sits ~1.5 ms inside 2,000 ms; a release marginally later completes after 2,000 ms and is correctly rejected as a success — that is the deadline working, not a defect. |
| **F-3** editor-display instrument contradictory at the ceiling | qa-report-r9 (NF-05 display NOT VERIFIED) | **CLOSED (measured)** | New defensible paint-frame instrument: IntersectionObserver with a display:none→block marker whose notification runs in "update the rendering" immediately before paint; baseline validated 0.6–1.6 ms after a controlled change (`qa-r10-paintdiag2.spec.ts`), corroborated by the app-driven `#pending` indicator landing in the same window (0.8–8.6 ms). Measured editor display at the 262,144-byte ceiling under 4× CPU: **mostly-unique paste 12.4/15.9/182.9 ms (min/med/max of 5)**, repeated paste 196.6/243.2/319.8 ms, real keystroke 118.2/132.7/159.4 ms — all **< 500 ms**. The r9 contradiction is explained: frame2 conflated the app's *preview* render (745–1,188 ms) with the *editor* paint, which the pipeline completes in the first frames. |
| **F-4** repeated-paste display borderline by pixel probe | qa-report-r9 ADVISORY | **CLOSED** | Superseded by the F-3 instrument: 196.6–319.8 ms with real margin. |
| **F-5** developer display assertion is a pre-paint proxy; 1,990–2,000 ms window untested | qa-report-r9 INFO | **CLOSED** | The window is now tested by QA (release ≈1,995 ms accepted, ≈2,100 ms rejected) and the display criterion is measured by a render-pipeline instrument instead of the developer's first-rAF proxy. |
| **S9-01** fail-closed latency on a blocked main thread (Security IMPORTANT, vs 2,000 ms) | security-review-implementation-r9 | **CLOSED on the QA side** | Same executions as F-1 under the 5,000 ms failure budget. Security must re-disposition S9-01/S9-02 on these bytes; QA does not speak for that gate. |
| **S9-02** 10 ms watchdog lead early-rejects an async render | security-review-implementation-r9 ADVISORY | **Resolved regime-wise** (QA evidence) | The lead now applies only to the failure clock; the success side has no timer. Release at ≈1,995 ms accepted; never-completing render surfaces at 4,990.40 ms (>4,000, <5,000, i.e. not early). |
| **S4-02** input-display budget unmeasured | security r9 ADVISORY | **CLOSED** | Measured by the IO instrument (F-3 row). |
| **S4-03** splitter fence-grammar divergence | security r9 ADVISORY | **NOT CLOSED (unchanged, non-blocking)** | `src/blocks.ts` byte-identical to r9 (36/36 manifest; r10 changed only `src/app.ts`). Rendering-only advisory; stands. |
| **S4-04** no SAST/history-scan/DAST | security r9 ADVISORY | **PARTIAL (unchanged)** | DevOps r10 records the same tool gaps; outside QA's verdict. |

## 5. Executions actually performed (final integrated run, 2026-11-28 21:5x–22:0x UTC)

Command shape (repository root; per-spec invocation; QA-owned config):

```sh
npx playwright test -c docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r10/playwright-qa.config.ts <spec>.spec.ts
```

| Spec | Tests | Result | Log |
| --- | --- | --- | --- |
| `qa-r10-timing` (both clocks, boundaries) | 6 | **6 passed / 0 failed** | `logs/qa-r10-timing.log` |
| `qa-r10-file` (extensions, UTF-8/BOM, size boundaries, held read, read failure, cancel) | 8 | **8 passed / 0 failed** | `logs/qa-r10-file.log` |
| `qa-r10-semantics` (FR-09–17, safe inputs, sanitiser failure states) | 7 | **7 passed / 0 failed** | `logs/qa-r10-semantics.log` |
| `qa-r10-hostile` (MDP-16 fixtures, forced post-insertion violation) | 2 | **2 passed / 0 failed** | `logs/qa-r10-hostile.log` |
| `qa-r10-privacy` (NF-06/07/08) | 3 | **3 passed / 0 failed** | `logs/qa-r10-privacy.log` |
| `qa-r10-a11y` (NF-01–04, MDP-10) | 7 | **7 passed / 0 failed** | `logs/qa-r10-a11y.log` |
| `qa-r10-perf` (NF-05 success clock, 20-edit sets) | 5 | **5 passed / 0 failed** | `logs/qa-r10-perf.log` |
| `qa-r10-paint` (+ 2 instrument diagnostics) | 4+2 | **4 passed / 0 failed** (diagnostics 2 passed) | `logs/qa-r10-paint.log` |
| **Total** | **42** | **42 passed / 0 failed** | — |

Key measured values (full logs preserved):

| Check | Observed | Criterion | Status |
| --- | --- | --- | --- |
| Parse throw, failure clock | 0.20 ms | < 5,000 ms | pass |
| Never-completing render, failure clock | 4,990.40 ms | ≤ 5,000 ms, > 4,000 ms | pass |
| Held release ≈1,995 ms | `validated=true`, no `render-error`, delta 1,998.5 ms | accepted < 2,000 ms | pass |
| Held release ≈2,100 ms | no `validated`; `render-error` at 2,101.2 ms | rejected, ≤ 5,000 ms | pass |
| Synchronous 2,100 ms insertion (×4 runs) | 2,100.6–2,105.2 ms, `validated=false` | rejected, ≤ 5,000 ms | pass |
| 262,145-byte file | exact "File too large. Maximum: 256 KiB.", document retained | FR-18 | pass |
| 262,144-byte file (multibyte + BOM variants) | accepted, decoded, BOM not in text | FR-07/18 | pass |
| Invalid UTF-8 (C3 28) / `.txt` / `.MD` / empty file | exact messages; `.MD` and empty accepted | FR-06/07 | pass |
| File 1 s budget (4× CPU) | 1 KiB 3.4 ms; 100 KiB 11.6 ms; 256 KiB 53.2 ms | ≤ 1,000 ms | pass |
| Held read state | "Opening file…", editor/controls disabled, restored on completion | FR-22/MDP-03 | pass |
| Read failure (injected) | document+preview retained, controls restored, same file re-selectable | FR-19 | pass |
| Cancelled picker (simulated change with no file) | no error, no document change, no stale indicator | FR-21 | pass (simulated) |
| Semantics FR-09–15 | headings 1–6, paragraphs, soft break, em/strong, ul/ol, blockquote, inline/fenced code (embedded HTML literal), links, image alt text without request, unmatched backtick literal | MDP-12 | pass |
| Unsafe-syntax fallback (table row, degenerate inline fence) | readable literal text; no crash; no active node | FR-17 | pass |
| Typed/loaded `<script>`, pasted `<img onerror>` | literal escaped text, sentinel 0, no request | SEC-01/02, MDP-06/07 | pass |
| Dangerous destinations (`javascript:` ×3 obfuscations, `vbscript:`, `file:`, `data:`) | no dangerous href survives; readable text; no navigation; sentinel 0 | SEC-04, MDP-08 | pass |
| 14 hostile parser-output fixtures (script, SVG/MathML mXSS, form, iframe srcdoc, base, meta refresh, clobbering, encoded/tab/case schemes, 40-deep foreign nesting) | forbidden nodes 0, handlers 0, style 0, id/name 0, unsafe hrefs 0, app controls and baseURI intact, sentinel 0 | MDP-16/SEC-03–08 | pass |
| Forced post-insertion violation | preview cleared immediately (childCount 0, no hidden residue), FR-20 message, Retry recovers | SEC-08/FR-20 | pass |
| Privacy (canary through type/paste/load/render-error/retry) | 0 requests after load, 0 offenders | NF-06 | pass |
| Reload / persistent stores | editor empty; cookies '', localStorage 0, sessionStorage 0, indexedDB 0, caches 0 | NF-07/DEC-01 | pass |
| Open page offline | editing, preview and local file load continue; no external request | NF-08 | pass |
| Layout 320/375/768/1280 + zoom proxy | no page horizontal overflow; no overlap; both surfaces reachable via the view switch at 320/375 | NF-01/02 | pass |
| Hit areas | open-file/view tabs/inline link/Retry ≥ 44 × 44 CSS px | NF-03/MDP-10 | pass |
| Keyboard | source view: open-file → view tabs → editor → body; Shift+Tab back; preview region reachable in Preview view; Retry reachable and activatable in the FR-20 state; no trap | NF-03 | pass |
| Names/roles/announcements | editor "Markdown source", preview region "Preview", status role=status aria-live, error role=alert; one status/error text change per event; no focus move | NF-04 | pass (simulated SR) |
| Contrast (computed pairs) | 6.88–17.76:1 (all ≥ 4.5); focus outline 3px solid, offset 2, vs page background ≥ 3:1 | NF-04 | pass |
| Repeated 256 KiB paste ×20 (success clock) | min/med/max 259.8/293.5/399.6 ms, all `validated`, no truncation | ≤ 2,000 ms | pass |
| Repeated 256 KiB typing ×20 | 86.3/101.4/197.7 ms | ≤ 2,000 ms | pass |
| 1 KiB / 100 KiB paste ×20 | 20.1/37.8 ms; 122.1/153.1 ms | ≤ 2,000 ms | pass |
| **Mostly-unique 256 KiB paste ×20** | 753.1/805.2/1,182.2 ms; every round full editor length, full paragraph count, last token present, `validated` | ≤ 2,000 ms, complete output | pass |
| Trusted real clipboard 256 KiB ×2 | 1 input event each; 199.3 / 175.9 ms `validated` | ≤ 2,000 ms | pass |
| Editor display, IO paint instrument (4× CPU) | repeated paste 196.6/243.2/319.8 ms; mostly-unique 12.4/15.9/182.9 ms; typing 118.2/132.7/159.4 ms | ≤ 500 ms | pass |

## 6. Criteria-to-result matrix

Statuses: **PASS** = executed independently this run and met; **BLOCKED** = not executable in this environment (never reported as passed). No FAIL.

| Criterion | Status | Basis |
| --- | --- | --- |
| FR-01 typing/deletion/paste | PASS | typing (×20 sets), paste (value and trusted clipboard); deletion exercised via emptying (MDP-09) |
| FR-02 live preview without submit | PASS | MDP-12/MDP-01 paths, no submit action |
| FR-03 preview ≤ 2,000 ms, newest wins | PASS | all timing sets; boundary releases accepted at 1,998.5 ms; older delayed render cannot overwrite newer (r9 QA spec retained; MDP-14 via held-read disabling here) |
| FR-04 no truncation at ceiling; retention + Retry | PASS | editor length asserted equal on every 256 KiB paste/typing round; complete paragraph counts and last token on 20 mostly-unique rounds; failures retain text with Retry |
| FR-05–FR-08 file selection/validation/decode/replacement | PASS | qa-r10-file suite (atomic replacement, `notes.MD`, `.txt` rejection, strict UTF-8, BOM strip) |
| FR-09–FR-17 semantics | PASS | qa-r10-semantics suite; FR-14 thematic separator excluded as an unapproved assumption (no assertion invented); tables/nested lists outside guaranteed scope, not asserted |
| FR-18 ceiling and message | PASS | 262,145 rejected / 262,144 accepted, raw-byte counting incl. BOM |
| FR-19 read failure | PASS | injected failure, retention + reselect |
| FR-20 failure state ≤ 5,000 ms | PASS | parse throw 0.20 ms; never-completing 4,990.40 ms; late completion 2,101.2 ms; blocked-thread ≤ 2,105.2 ms; message/clear/Retry on every path |
| FR-21 picker cancel | PASS (simulated) | change-with-no-file no-op; true OS cancel not drivable — recorded limitation |
| FR-22 latest input wins; load disabling | PASS | held-read disabling observed; retry uses current text on every failure path |
| SEC-01–SEC-05, SEC-07 | PASS | literal-HTML inertness, allowlist, sanitisation boundary (fragment insertion), zero sentinel, zero requests in hostile/privacy suites |
| SEC-06 fail closed on throw/invalid | PASS | sanitiser throw/invalid states at 0.2 ms-class with cleared preview |
| SEC-08 post-insertion validation | PASS | forced-violation immediate clear; hostile-fixture post-insertion DOM audits clean |
| NF-01/02 layout | PASS | 320/375/768/1280 + zoom proxy; no overflow/overlap; alternation reachable |
| NF-03 hit areas/keyboard | PASS | ≥44×44 incl. Retry; keyboard walks both views; no trap |
| NF-04 names/status/contrast | PASS | computed-style assertions; screen-reader output itself not available (limitation) |
| NF-05 performance | PASS | all 20-edit sets + trusted paste + display instrument under budgets |
| NF-06 privacy | PASS | canary + CDP monitor, zero content-bearing requests |
| NF-07 memory-only draft | PASS | reload empty; stores absent |
| NF-08 open-page offline | PASS | local actions continue offline; fresh offline reload excluded (no guaranteed outcome — not invented) |
| DEC-01–DEC-06 | PASS (as exercised) | no decision mismatch observed; DEC-02/DEC-06 exercised via SEC-02 and FR-09–15 paths |

## 7. Coverage gaps, limitations and explicit non-passes

1. **Delivered bundle execution:** browser probes ran on the instrumented build (`VITE_TEST_HOOKS=true`, test bridge present) of the same source; the delivered `dist/` bundle was verified by digest and static reads but not executed in a browser (the acceptance seam the requirements mandate does not exist in the ordinary build). Recorded limitation, shared with Security r9's evidence.
2. **Simulated interactions:** native OS picker cancellation (no-file change event), true browser zoom (CSS `zoom` proxy at 200%), and real screen-reader output (accessibility-tree/aria/mutation assertions instead). None is counted as a real-device verification.
3. **CDP file-dispatch artifact (environment, not a product defect):** Playwright's synthesized file `change` event can be delivered without the application observing a file-bearing dispatch (six attribution dumps: event present at the target with the 262,145-byte file; no app event; `busy=false`; app correctly no-ops an empty selection per FR-21). The 262,145-byte rejection was verified on every completed dispatch — native in 3 of 6 suite runs and via a controlled DataTransfer dispatch otherwise — with the exact message and retained document. Attribution logs: `logs/qa-r10-file.log`, runs `/tmp/qa-r10-file-run1..6.log` summaries preserved in the log.
4. **Element Timing API unusable here:** 'element' is registered in `supportedEntryTypes` and observe() succeeds, yet zero entries are produced even for painted markers in this headless Chromium. Recorded as an instrument limitation; the IO instrument replaced it.
5. **Single machine, single Chromium build:** variance beyond the recorded repeats is not quantified; no other browser/device target is approved by the requirements.
6. **Typed/pasted content above 262,144 bytes** remains unspecified by requirements; no rule was invented or asserted.
7. **Observation O-1 (advisory, non-blocking, escalated for owner awareness):** on the mobile source view the status, pending, empty-hint, error and Retry elements live inside the preview panel, which the alternation hides (`display:none`) while the source view is active. Executed evidence: keyboard walk and error-state checks show the FR-20 Retry/error visible and reachable in the Preview view, while a file rejection triggered from the source view changes no visible element there (DOM text/announcement changes still occur exactly once; file errors intentionally expose no Retry). The approved requirements do not pin the error/status location, and MDP-10's own scenario walks "reaches preview and selects the file action", where the feedback is visible — so no criterion was violated on the executed seam. Recorded so the Human Product Lead can decide whether source-view feedback should also be visible; QA invented no requirement for it.
8. **Not re-executed here (out of QA scope):** remote pipeline/provider enforcement (none exists — DevOps r10 records UNVERIFIED), SAST/DAST/secret-history scans (Security/DevOps scope), Git-level re-proof of the commit identity (Implementation/Coordinator route).

## 8. Evidence index (all paths relative to `docs/ai-sdlc/work-items/WI-MDP-001/`)

```text
qa-report-r10.md                                  this report
evidence/qa-r10/playwright-qa.config.ts           QA runner (instrumented build, loopback 5232)
evidence/qa-r10/specs/qa-lib.ts                   fixtures/profile/clocks library (QA-owned, carried from r9)
evidence/qa-r10/specs/qa-r10-lib.ts               r10 helpers (network monitor, contrast)
evidence/qa-r10/specs/qa-r10-timing.spec.ts       both clocks, boundaries, blocked thread (6 tests)
evidence/qa-r10/specs/qa-r10-file.spec.ts         file/UTF-8/BOM/size/held-read/failure/cancel (8)
evidence/qa-r10/specs/qa-r10-semantics.spec.ts    FR-09–17 + safe inputs + sanitiser failures (7)
evidence/qa-r10/specs/qa-r10-hostile.spec.ts      MDP-16 fixtures + forced violation (2)
evidence/qa-r10/specs/qa-r10-privacy.spec.ts      NF-06/07/08 (3)
evidence/qa-r10/specs/qa-r10-a11y.spec.ts         NF-01–04/MDP-10 (7)
evidence/qa-r10/specs/qa-r10-perf.spec.ts         NF-05 success-clock sets incl. mostly-unique ×20 (5)
evidence/qa-r10/specs/qa-r10-paint.spec.ts        F-3/F-5 display instrument (4)
evidence/qa-r10/specs/qa-r10-paintdiag*.spec.ts   instrument establishment diagnostics (2)
evidence/qa-r10/logs/qa-env-r10.txt               environment/versions/profile record
evidence/qa-r10/logs/qa-r10-<spec>.log            one log per spec (final integrated run)
evidence/qa-r10/logs/qa-e2e.json                  machine-readable run record (last run)
evidence/qa-r10/build-dist-test/                  instrumented build exercised (never dist/ or dist-test/)
evidence/qa-r10/test-results/                     Playwright failure artifacts only (final run: none)
evidence/qa-r10/hashes.txt                        SHA-256 manifest of this directory and this report
```

## 9. Accepted same-reviewer limitation (for the triggered Security gate)

`ai-sdlc-security` is the declared independent requirements reviewer for this product **and** the reviewer who performs the implementation security gate. That Security verdict is therefore **not independent** of its own earlier requirements advice: one reviewer covering two stages, not two independent opinions. This QA report does not substitute for that gate; the Security r10 report must restate the limitation.

## 10. Boundaries

Independent QA evidence only. This report binds to the exact implementation revision and manifests in §2; any change to `src/`, the seam, the sanitizer/allowlist/CSP or the timing constants voids it and requires renewed verification. It does not approve architecture, accept the product, authorize publication/merge/deployment/release, or waive any Security finding. No Git, `.git`, provider, credential, install or external action occurred; no production code, test, config or other specialist artifact was modified. Findings/observations (O-1) are escalated to the Coordinator for disposition.
