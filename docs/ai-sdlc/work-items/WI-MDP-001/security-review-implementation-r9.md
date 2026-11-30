# WI-MDP-001 — independent implementation security review, revision 9 (markdown-preview)

Review date: 2026-11-28 (America/Bogota). Reviewer role: `ai-sdlc-security`.
Observed runtime/model for this run: **`nan/deepseek-v4-flash`** (authorized by HD-MDP-15 for this
recovery only; no model override, no configuration change, no descendant agent dispatched, no onward
delegation). Host `fernando-OC`, Linux 7.0.0-43-generic x64, Node v24.22.2.

This report recovers the r9 Security report that was absent although its evidence directory had
already been captured. It reviews the exact r9 bytes from scratch against the supplied evidence and
the checks this reviewer re-executed. It is a **reviewer report, not human acceptance**, not a
publication, merge or deployment authorization, and it does not waive any known gap.

**Same-reviewer limitation (required, unchanged):** the same agent (`ai-sdlc-security`) performed the
independent requirements reviews for this product, including the r8 review
(`requirements-review-r8.md`, PASS, SHA-256
`3e3906979f7d53f96068151c6df6a51b600458b565ec66f66cda9fa98a821da0`). This implementation security
verdict is therefore **not independent of this reviewer's own earlier requirements advice**. The
owner accepted that limitation and it is recorded in `PRODUCT_CONTEXT.md`. This is one reviewer
covering two stages, not two independent opinions, and every downstream reading of this verdict must
carry that limitation.

## 1. Verdict

**FAIL** — bound **only** to implementation commit `ae274c5e32c32ad8bbb70a36693d2798876f6553` on
branch `feat/wi-mdp-001` (evidence HEAD `d4f95850d50739961d6b879160d4ca5ffec7ea41`, as supplied by
Implementation; not re-proved by this reviewer, who ran no Git operation) and to the byte manifests
in §2. Severity: **0 BLOCKER, 1 IMPORTANT (S9-01), 1 new ADVISORY (S9-02)**; carried advisories
S4-03 (NOT CLOSED) and S4-04/S4-02 (PARTIAL).

Why FAIL and not PASS: the shared verification contract requires Security PASS to have **no
unresolved IMPORTANT finding**. S9-01 is a **confirmed, unwaived failure of the literal FR-20 /
SEC-06 fail-closed timing bound (2,000 ms)** on an exercised render path, measured at
**2,103.6–2,104.9 ms**. It is not a hypothesis and it has not been waived by anyone; Implementation
records it as "not a pass" and DevOps D-R9-01 directs QA to report it as a criterion failure.
Converting it to PASS would be exactly the silent relaxation the contract forbids.

Why this is **not** a FAIL of the safety boundary: every substantive security control
(SEC-01 … SEC-08) passed independent hostile review and independent browser probing on the reviewed
bytes, and fail-closed **enforcement** is correct — the unverified subtree is never painted, never
retained and never hidden; the editor text is kept and Retry recovers current text. The single
blocking item is the *latency* of the user-visible failure state when the page's only thread is
occupied, not the disposition of untrusted content. No XSS, secret-exposure, data-egress or
authorization finding exists in this review.

**Disposition does not belong to me.** S9-01 stays open until either (a) the change is made (chunked
or off-main-thread rendering — a material architecture change that HD-MDP-11/13 do **not** authorize
and that this reviewer cannot approve), or (b) the designated Human Solution Architect records a
**dated risk acceptance naming S9-01 and revision `ae274c5…`**, relayed through the Coordinator. A
risk acceptance makes the gate exception visible; it does **not** turn this FAIL into a clean PASS,
and this reviewer neither grants nor recommends a waiver.

## 2. Inputs and verified hashes

All values recomputed by this reviewer with `sha256sum` on disk in this run; log:
`evidence/security-r9/recovery-verification-2026-11-28.txt` §1.

| Input | Handoff SHA-256 | Verified | Match |
| --- | --- | --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146a…6b46ff6d` | equal | ✔ |
| `requirements.md` (r8) | `d71c3f4b…b6ed3245` | equal | ✔ |
| `requirements-review-r8.md` (PASS, r8 only) | `3e390697…98a821da0` | equal | ✔ |
| `implementation-correction-r9.md` | `d953acf7…7fd896b4` | equal | ✔ |
| `devops-report-r9.md` | `fab5a75e…5a3a32d` | equal | ✔ |
| `ASSUMPTIONS-FOR-APPROVAL.md` (approved seal) | `751d2b41…4b434bf7` | equal | ✔ |
| `evidence/r9/hashes.txt` (22 entries incl. the implementation report) | declared | **22/22 OK** | ✔ |
| `evidence/r9/source-test-manifest.txt` | declared | **36/36 OK** | ✔ |
| `evidence/devops-r9/hashes.txt` | declared | **25/25 OK** | ✔ |
| Delivered artifact set (3 files) | `b76b7a36…09688450` | **reproduced** | ✔ |

The artifact-set digest and each of the three file digests were recomputed now and match
`implementation-correction-r9.md` §8, `evidence/r9/dist-digests.txt` and all three lines of
`evidence/devops-r9/artifact-set-lines.txt`:

| Delivered file | SHA-256 |
| --- | --- |
| `dist/assets/index-cAvYaL3f.js` | `f65cd7ac061bc8f6f2f743ebde228d631881c649ddd2ff37ea39bf931e238c9d` |
| `dist/index.html` | `f45bd233276351cf322ee78f2770d7bcd099a03677798b0d1a2b15bf33bf1048` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |

Revision identity: branch `feat/wi-mdp-001`, code commit `ae274c5e32c32ad8bbb70a36693d2798876f6553`,
parent `5d35b1af…`, evidence commit `d4f95850…`, no remote. These are **documentary** facts supplied
by Implementation (`evidence/r9/git-preflight.txt`); this reviewer executed no Git command and does
not re-prove them. Source/test identity is instead proved on disk by the 36/36 manifest run, so the
bytes analysed here are the bytes bound to that commit.

Scope notes: approved architecture carried unchanged (HD-MDP-02/06, HD-MDP-11/12/13); declared
skills list is empty (`[]`) and no skill was claimed; test data synthetic only; no external target,
no network egress beyond loopback, no installation, no credential flow, no external send.

## 3. The r9 change, as reviewed

Six files changed (+82/−45). In `src/` exactly one file changed:

| File | Change | Security relevance |
| --- | --- | --- |
| `src/app.ts` | `WATCHDOG_LEAD_MS = 10`; watchdog armed at `RENDER_TIMEOUT_MS − 10` | Timing of the fail-closed decision; no data-path change |
| `tests/e2e/*` (4 files), `README.md` | preview assertions 500→2,000 ms; display stays 500 ms; resilience 2,000 ms own clock | Test/governance only; not in delivered artifact |
| unchanged | `sanitize.ts`, `validate.ts`, `preview-controller.ts`, `parser.ts`, `blocks.ts`, `file-loader.ts`, `hooks.ts`, `test-hooks.ts`, `main.ts`, `messages.ts`, `index.html`, deps/lock | The whole safety boundary, CSP and dependency tree |

`evidence/r9/src-r8-vs-r9.txt` states `CHANGED src/app.ts` and `UNCHANGED` for the other ten, and the
36/36 source/test manifest run makes that comparison binding on the current bytes. The delivered
bundle has **no** test bridge (`__mdpTest` count 0) and **no** `fetch`/`XMLHttpRequest`/`sendBeacon`/
`WebSocket`/`EventSource`/`localStorage`/`sessionStorage`/`indexedDB` token, re-checked now.

## 4. Actors, assets, trust boundaries, abuse paths

- **Actors:** one local person editing their own documents; no accounts, no multi-tenancy, no
  backend. The hostile actor is the **document** (typed, pasted, file-loaded, and — through the
  acceptance seam — arbitrary simulated parser output) and anyone who can hand the person a `.md`
  file.
- **Assets:** the page DOM and its controls, the browser origin, the files the person selects, and
  the **privacy of document text and filename** (must never leave the device). Nothing persists.
- **Trust boundaries:** (1) document → parser → **sanitiser** → **pre-insertion validator** → live
  DOM → **post-insertion validator**; (2) the block splitter inside (1) as a pure source-to-source
  step; (3) memoised cache state between renders (cache hit must never bypass validation and a
  cached fragment must never be the live node); (4) the **test-only acceptance seam** and the
  test-build/ordinary-build separation; (5) the **new r9 timing boundary** — the watchdog decision
  point moved 10 ms earlier.
- **Abuse paths examined on these bytes:** script/handler injection via typed text, paste, file load
  and simulated parser output; mXSS through SVG/MathML integration points; URI-scheme obfuscation
  (entity, tab, control-space, case, `data:`, `vbscript:`, `file:`); DOM clobbering of application
  control ids/names; `<base>`/`<meta refresh>` navigation; `iframe srcdoc`, `<template>`,
  `<noscript>`; form submission and auto-request; cache poisoning and clone-mutation across renders;
  post-insertion mutation; prototype pollution through Markdown reference labels; secret leakage in
  source/history; main-thread exhaustion against the fail-closed deadline; test-bridge leakage into
  the delivered bundle.

## 5. DevOps scan evidence consumed, and its gaps

Read and hash-verified (`devops-report-r9.md` `fab5a75e…`, `evidence/devops-r9/` 25/25 OK; not
re-executed by me except the secret regex, which I re-ran independently):

- `npm audit` (full tree, 128 deps) and `npm audit --omit=dev`: **0 vulnerabilities** at every
  severity; runtime deps `dompurify@3.5.0` and `markdown-it@15.0.3`, bundled, no CDN.
- CycloneDX 1.5 SBOM, 82 components (new at r9).
- Regex secret scan, working tree: 0 matches in source/config/tests (my independent re-run: 0
  matches; 3 documented false positives in prose docs were DevOps's).
- Static dangerous-API inventory: two `innerHTML` occurrences, both bounded (detached staging node;
  test serialiser).
- CSP meta verified without `unsafe-inline`/`unsafe-eval`; re-read in `index.html` now.
- **Explicit gaps, not clean results:** no SAST engine, no secret-**history** scan, no DAST, no
  container/IaC scanner, no SBOM signing or licence policy, no fresh `npm ci` (build reproducibility
  only from existing `node_modules`), CSP is meta-only so `frame-ancestors` cannot be expressed, and
  there is no CI/IaC/pipeline at all. None of these were installed or invented by me.

## 6. Developer-side executions consumed (not my own results)

Separately, `implementation-correction-r9.md` §4–§8 and DevOps' re-read supply the developer-side
executions: typecheck, 113/113 unit, 55/55 browser tests (0 expected-gap, 0 unexpected), build, and
the timing table. I re-executed only what is listed in §7; I did **not** re-run the e2e suite or any
timing measurement, so the timing figures in §8 are developer measurements re-read by DevOps, not my
own.

## 7. What I executed in this run (actual commands and results)

Full log with outputs: `evidence/security-r9/recovery-verification-2026-11-28.txt`.

| # | Command | Result |
| --- | --- | --- |
| 1 | `sha256sum` over the six handoff inputs | all equal (§2) |
| 2 | `sha256sum -c evidence/r9/hashes.txt` | 22/22 OK |
| 3 | `sha256sum -c evidence/r9/source-test-manifest.txt` | 36/36 OK, exit 0 |
| 4 | `sha256sum -c evidence/devops-r9/hashes.txt` | 25/25 OK |
| 5 | `sha256sum dist/index.html dist/styles.css dist/assets/index-cAvYaL3f.js` | match §2 exactly |
| 6 | `sha256sum evidence/devops-r9/artifact-set-lines.txt` | `b76b7a36…09688450`, matches |
| 7 | `npm run typecheck` | exit 0, no diagnostics |
| 8 | `npm run test:unit` | **113/113 passed**, 6 files, 3.72 s — includes the 2,120 ms
fail-closed **enforcement** test |
| 9 | bounded regex secret scan (9 file globs) | 0 matches |
| 10 | `grep -c '__mdpTest' dist/…` | 0 in JS and HTML |
| 11 | `grep -o` for network/storage APIs in bundle | no matches |
| 12 | `cat evidence/r9/src-r8-vs-r9.txt` | only `src/app.ts` changed |
| 13 | direct read of `app.ts`, `preview-controller.ts`, `sanitize.ts`, `validate.ts`, `index.html`, `file-loader.ts` | boundary as described in §4 |

Browser probing captured earlier in this same recovery attempt (2026-11-28 14:25–14:27, preserved
byte-for-byte, not rewritten; digests in §12) — **reviewer-executed**, not developer restatement:

- **14 hostile parser-output fixtures** injected through the real acceptance seam
  (`hooks.substituteParserOutput`) in real Chromium (chromium-1255, Chrome for Testing 159.0.8154.6),
  viewport 375×812, isolated `127.0.0.1:4199` server over this reviewer's own `dist-test` build:
  script/`onerror`, SVG mXSS, `xlink:href="javascript:"`, MathML `mglyph` mXSS, style mutation,
  five obfuscated `javascript:` variants, `data:` (plain + base64), `vbscript:`/`file:`, DOM
  clobbering, `body onload` + media/`details` handlers, `iframe srcdoc` + `template`/`noscript`,
  `<base>`/`meta refresh`, forms, 40-layer nested foreign tags.
  Result: sentinel never set in any row; forbidden tags/attributes/unsafe hrefs/clobbering
  attributes all 0; committed residues are sanitised only (e.g. `javascript:` anchors reduced to
  attribute-less text anchors; `id`/`name` stripped; script-bearing constructs emptied). Logs:
  `fragments-probe.json`, `hostile-probes.txt`, `hostile-probe-run1.json`.
- **Typed/pasted literal HTML** (script, `img onerror`, `JAVASCRIPT:` link, `svg onload`) →
  literal escaped text only, preview holds no active node, sentinel 0.
- **Hostile `.md` via the real file input** → no forbidden construct, no sentinel, no request.
- **Network monitor**: 0 requests after the initial assets, 0 to any payload host; no page errors.
- **Prototype pollution**: `[__proto__]: …` reference label normalises to `__PROTO__` (own
  property); `Object.prototype` not mutated; cache keying cannot be aliased. Log:
  `proto-pollution-probe.txt`.

Provenance caveat stated plainly: these browser probes ran against `dist-test`
(`npm run build:test`, test bridge present) built from the reviewed source, not against the
delivered bundle. The delivered bundle was checked statically (§7 #10–#11) and its digests match.
That is a known limitation of this evidence set, not a claim that the delivery artifact was executed.

## 8. Findings

### S9-01 — IMPORTANT — fail-closed latency is not achievable when rendering occupies the main thread

- **Evidence:** `evidence/r9/failclosed-repeat.log` and `measurements-raw.txt` (Implementation),
  `devops-report-r9.md` D-R9-01, `src/app.ts` (timer armed at `RENDER_TIMEOUT_MS − 10`; the
  post-insertion deadline check runs only after the synchronous insertion returns). Measured
  **2,103.6 / 2,103.6 / 2,104.0 ms** on repeats and **2,104.9 ms** in the full run, against a
  2,000 ms bound (FR-20, SEC-06).
- **Affected boundary:** the fail-closed decision boundary (document → render → DOM), specifically
  its *timing*, not its *outcome*.
- **Confirmed vs hypothesis:** **confirmed** that a render stage which blocks the single thread for
  2,100 ms cannot present the FR-20 state before the block ends — a timer cannot fire while the
  thread is busy. **Not demonstrated** that a production document at the 262,144-byte ceiling can
  block that long: the worst *successful* synchronous render measured at the ceiling is 1,156.6 /
  1,169.2 ms (mostly-unique), and the 2,100 ms busy-wait exists only as a test seam. Slower hardware
  than the recorded profile is untested, so the production reachability remains an unquantified
  hypothesis.
- **Impact:** a user whose render overruns sees the "Preview unavailable. Your text is kept." state
  late (≈2.1 s instead of 2.0 s) and the page stays unresponsive for the duration of the block. No
  unverified content is shown, retained or hidden: the subtree is inserted and cleared in the same
  task, so nothing is painted, and the editor text is preserved. Security consequence is therefore
  availability/robustness, not content safety.
- **Minimal mitigation:** none available inside the authorized scope. The remedy is chunked or
  off-main-thread rendering (Worker/incremental commit) — a material architecture change explicitly
  not authorized by HD-MDP-11/13. The alternative is a dated human risk acceptance.
- **Retest criteria:** under the NF-05 profile, a render path that blocks the thread beyond 2,000 ms
  must nevertheless present the FR-20 message, cleared preview and Retry by 2,000 ms (e.g. an
  instrumented seam whose block is observable), **or** the Human Solution Architect records a dated
  acceptance naming S9-01 and the exact revision. Literal compliance must be shown on its own
  render-start → render-error clock, never inferred from the preview clock.
- **Residual risk:** bounded by the 262,144-byte ceiling and by measured render times well inside the
  budget on the recorded profile; unquantified on slower devices and not waived.

### S9-02 — ADVISORY — the 10 ms watchdog lead can reject a compliant asynchronous render early

- **Evidence:** `src/app.ts:39,163–168`; `evidence/r9/measurements-raw.txt` and `failclosed-repeat.log`
  (async "never completes" seam commits at **1,990.4–1,990.5 ms** because the timer is armed at
  1,990 ms, not 2,000 ms); DevOps D-R9-02.
- **Affected boundary:** fail-closed decision timing for any *pending asynchronous* render stage.
- **Impact:** a legitimate asynchronous render still pending at 1,990 ms would be failed even though
  the criterion allows until 2,000 ms. Today the product has no production asynchronous render path
  (only test seams), so there is no live impact; the failure direction is safe (preview cleared,
  editor kept, Retry shown), not unsafe.
- **Mitigation if a future async stage is introduced:** re-derive the lead from the actual timer
  jitter distribution and assert that a render completing at 1,999 ms is accepted, or commit the
  failure state at the deadline from a separate clock.
- **Retest criteria:** with an async stage that resolves at 1,995 ms, the render must succeed (not be
  failed early); the fail-closed state for a never-completing async render must still appear no later
  than 2,000 ms. This advisory becomes a finding if any async rendering path is added.

### Prior findings — re-review status at r9

| ID | Prior severity | Status | Basis |
| --- | --- | --- | --- |
| S4-01 (mostly-unique 1 MiB preview 4,045.8 ms → fail-closed) | IMPORTANT | **CLOSED** (current criteria) | The 1 MiB ceiling no longer exists (HD-MDP-11 → 262,144 bytes); at 262,144 the mostly-unique preview measured 1,156.6 / 1,169.2 ms against the 2,000 ms budget with complete semantic output. Developer measurement re-read by DevOps; I did not re-time it. Not closed as a general performance proof. |
| S4-02 (input-display budget unmeasured) | ADVISORY | **PARTIAL** | Display is now measured (medians 55.9–203.3 ms against 500 ms), but DevOps D-R9-03 shows the 1.0 ms mostly-unique single-paste sample is not comparable to the 186–203 ms 20-edit medians; the metric's validity is QA's call. No independent timing run by me. |
| S4-03 (splitter fence-grammar divergence from CommonMark) | ADVISORY | **NOT CLOSED** | `src/blocks.ts` byte-identical; impact still rendering-only, never safety. Non-blocking. |
| S4-04 (no SAST / history secret scan / SBOM / DAST) | ADVISORY | **PARTIAL** | SBOM (82 components) and prod-tree audit now exist; SAST, history scan and DAST still absent. Remains a coverage gap, not a clean scan. |

No previous finding was closed by editing evidence or by restating a developer claim as my own.

## 9. Unexecuted checks (explicitly not passed)

Independent e2e/timing re-execution of FR-03/FR-20/NF-05; SAST; secret-history scan; DAST; fresh
`npm ci` reproducibility; cross-platform determinism; native file-picker cancellation; real browser
zoom; screen-reader output; hosting-time CSP headers (`frame-ancestors` — no host exists); execution
of the **delivered** bundle in a browser (probes used `dist-test`); and Git-level re-proof of
branch/commit/ownership (outside this role's authority — Git operations route through Implementation's
coding runtime). Independent QA for these bytes is also absent at the time of writing, so no QA
verdict is restated or implied here.

## 10. Conditions and boundaries of this verdict

1. Binds only to `ae274c5e32c32ad8bbb70a36693d2798876f6553` and the byte manifests in §2. Any change
   to `src/`, the dependency lock, the sanitizer allowlist/link policy, the CSP, the acceptance seam
   or the watchdog constants voids this review and requires a new one.
2. **FAIL is a gate result, not an acceptance decision.** It does not authorize or forbid release;
   human acceptance is separate and pending.
3. S9-01 is unwaived. Its disposition belongs to the designated Human Solution Architect (owner,
   date, rationale, exact finding and revision) and must reach me through the Coordinator. A recorded
   acceptance does not convert this FAIL into a clean PASS.
4. The same-reviewer limitation in the preamble applies to every downstream use of this report.
5. `N8-01`/`N8-02` and the r8 traceability notes are requirements-side advisories outside this
   implementation review and are not re-litigated here.
6. No regulatory compliance, certification, hosting or publication claim is made.

## 11. Evidence paths

- This report: `docs/ai-sdlc/work-items/WI-MDP-001/security-review-implementation-r9.md`
- Evidence directory: `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/`
  - `recovery-verification-2026-11-28.txt` — commands/results of this run
  - `build-verify.txt`, `dist-checks.txt` — reproduced build, typecheck, unit, artifact and secret scan
  - `hostile-probes.mjs`, `hostile-probe-run1.json`, `hostile-probes.txt` — 14 hostile fixtures + typed/file/network probes
  - `fragments-probe.mjs`, `fragments-probe.json` — per-revision sanitised residue capture
  - `proto-pollution-probe.txt` — reference-label prototype-pollution probe
  - `manifest-verify.txt` — input/manifest verification from the earlier capture
  - `manifest-r9-security.txt` — SHA-256 manifest of this report and every file above

## 12. Report and evidence manifest (SHA-256)

Filled and verified after writing; see `evidence/security-r9/manifest-r9-security.txt` for the
authoritative `sha256sum` lines (this report plus every evidence file). That manifest ends with a
comment line recording the digest of its own listed lines, so the manifest can be checked again
without a self-reference cycle.
