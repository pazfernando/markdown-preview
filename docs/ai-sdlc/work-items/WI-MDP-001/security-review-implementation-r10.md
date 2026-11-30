# WI-MDP-001 — independent implementation security review, revision 10 (markdown-preview)

- Review date: 2026-11-28 (America/Bogota). Reviewer role: `ai-sdlc-security`.
- Observed runtime/model for this run: **`nan/glm5.3-flash`** (configured default; no model
  override, no configuration change, no descendant agent dispatched, no onward delegation).
- Host `fernando-OC`, Linux 7.0.0-43-generic x64, Node v24.22.2.
- Reviewed revision: implementation-attested code commit
  `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc` on branch `feat/wi-mdp-001`, base `main`
  `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, evidence commit
  `addae4bf778e45613196e23c05ae6bbed7069f1a`, recorded HEAD
  `9a3059645b3e0c382279491e1dc653aa98722ce9` (documentary facts supplied through the Coordinator;
  this reviewer executes no Git operation). Byte binding is instead established on disk by the
  36/36 source/test manifest reproduction in §2.
- This report is reviewer evidence, not human acceptance, not a publication/merge/deployment
  authorization, and it waives nothing.

**Same-reviewer limitation (required, unchanged):** the same agent (`ai-sdlc-security`) performed
the independent requirements reviews for this product, including the r9 review
(`requirements-review-r9.md`, PASS, SHA-256
`85f6a4ad14f46e86239ef65b286bc9cb4fb8814d4cd54ab1f0a26a4f4b8aa81d`). This implementation security
verdict is therefore **not independent of this reviewer's own earlier requirements advice**. The
owner accepted that limitation and it is recorded in `PRODUCT_CONTEXT.md`. One reviewer covering two
stages is not two independent opinions.

## 1. Verdict

**PASS** — bound **only** to implementation commit `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc` on
branch `feat/wi-mdp-001` (evidence commit `addae4bf…f1a`, recorded HEAD `9a305964…2ce9`, as supplied
through the Coordinator; not re-proved by Git, which this reviewer does not operate) and to the
byte manifests in §2. Severity on the r10 bytes: **0 BLOCKER, 0 IMPORTANT, 2 ADVISORY (S10-01,
S10-02)**; prior dispositions in §8.

Why PASS: all mandatory scoped security review/checks for this trigger were completed on the exact
r10 bytes — input/manifest hash verification, changed-bytes review, independent hostile browser
probes (14 parser-output fixtures + typed/file probes), reviewer-executed two-clock probes, the
SEC-08 immediate-clear seam, prototype-pollution probe, delivered-bundle static checks, and an
independent secret regex re-run — with zero executing node, zero unsafe destination, zero clobbering
attribute, zero egress and fail-closed behavior preserved on both clocks. No unresolved BLOCKER or
IMPORTANT finding exists. The known tooling coverage gaps (no SAST, no DAST, no history scan, no
CI/host) remain explicit advisories, unchanged from r9, and are not silently promoted to clean
results. Failure of the NF-05 display instrument and QA's coverage list are QA-scope items, not
security findings, and are not claimed here either way.

## 2. Inputs and verified hashes

All recomputed by this reviewer with `sha256sum` on disk in this run.

| Input | Handoff SHA-256 | Verified |
| --- | --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146a…6b46ff6d` | equal ✔ |
| `requirements.md` (r9) | `9f187b09…ab0b2e` | equal ✔ |
| `requirements-review-r9.md` (PASS, r9 only) | `85f6a4ad…4b8aa81d` | equal ✔ |
| `implementation-correction-r10.md` | `760c67d4…c0237` | equal ✔ |
| `devops-report-r10.md` | `c039c79f…d6f4c7` | equal ✔ |
| `evidence/r10/hashes.txt` (from that directory) | declared | **28/28 OK, exit 0** ✔ |
| `evidence/r10/source-test-manifest.txt` (36 entries, from repo root) | declared | **36/36 OK, exit 0** ✔ |

Artifact set (delivered bundle, recomputed now):

| Delivered file | SHA-256 (recomputed) |
| --- | --- |
| `dist/assets/index-BXN9Scfy.js` | `bdc3fc0786ef1a387e35f209ca1497ff3667c24212fccbeba2a181dcb58cf704` |
| `dist/index.html` | `e3f1a1cf239683baafd2b48d8facb95ad7a9d1750afa82c2d8aa796b989cbe2b` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |

Artifact-set digest `58b52f3fc61447d30951d2608c58e829d2d8dedbb31487c43c14dc6a3ac69103` confirmed via
`evidence/r10/artifact-set-digest.txt`. Delivered bundle static checks executed now:
`__mdpTest` occurrences 0 in JS and HTML; `fetch`/`XMLHttpRequest`/`sendBeacon`/`WebSocket`/
`EventSource`/`localStorage`/`sessionStorage`/`indexedDB` tokens: 0 matches. No egress surface.

Context declaration: `skills` is an explicit empty list; no skill was selected, installed or
claimed. Declared reviewer `ai-sdlc-security`. Test data synthetic only; loopback only; no install,
credential flow, external send, Git/provider action.

## 3. The r10 change, as reviewed

Four files changed (+254/−43): `src/app.ts`, `README.md`, `tests/unit/app.test.ts`,
`tests/e2e/resilience.spec.ts`. `src/app.ts` is the only changed `src/` file (verified by the
36/36 manifest reproducing against disk, plus `evidence/r10/change-set.txt`/`.patch`).

Security-relevant change in `src/app.ts`:

1. The single `RENDER_TIMEOUT_MS = 2_000` became two constants: `PREVIEW_SUCCESS_DEADLINE_MS =
   2_000` (success clock) and `FAILURE_STATE_DEADLINE_MS = 5_000` (FR-20 failure clock). The
   watchdog is armed at `5_000 − 10 = 4_990` ms and belongs **only** to the failure clock.
2. The success deadline is re-checked after the render returns and again after insertion by
   comparing elapsed time against `PREVIEW_SUCCESS_DEADLINE_MS`; a result completing after 2,000 ms
   throws → `failRender()` (cleared subtree, editor retained, Retry). No timer is armed inside the
   success budget, so the r9 [1,990, 2,000) ms early-rejection window is gone by construction.
3. Synchronous 2,100 ms insertion still blocks the thread; the failure state commits when control
   returns (≈2,104 ms), inside the 5,000 ms failure budget, and the result is never displayed.

Deliberately unchanged (manifest-bound): `sanitize.ts`, `validate.ts`, `preview-controller.ts`,
`parser.ts`, `blocks.ts`, `file-loader.ts`, `hooks.ts`, `main.ts`, `messages.ts`, `test-hooks.ts`,
`index.html` (CSP), dependencies/lockfile, 262,144-byte ceiling, allowlist/link policy.

## 4. Actors, assets, trust boundaries, abuse paths

Unchanged from r9 in substance; re-examined on the r10 bytes:

- **Actors:** one local person editing their own documents; the hostile actor is the **document**
  (typed, pasted, file-loaded, and arbitrary simulated parser output through the test-only
  acceptance seam) and anyone who can hand the person a `.md` file.
- **Assets:** the live DOM, the browser origin, locally selected files, document-text privacy
  (nothing leaves the device; nothing persists).
- **Trust boundaries:** (1) document → parser → sanitiser → pre-insertion validator → live DOM →
  post-insertion validator; (2) block splitter as a pure step inside (1); (3) memoised cache state
  between renders; (4) the test-only acceptance seam and test-build/ordinary-build separation;
  (5) the **changed timing boundary** — the watchdog moved to the failure clock at 4,990 ms and the
  success deadline is now a post-hoc elapsed-time comparison rather than a timer.
- **Abuse paths re-examined on r10:** script/handler injection via all four input paths; mXSS
  through SVG/MathML; URI-scheme obfuscation; DOM clobbering; `<base>`/`<meta refresh>`; `iframe
  srcdoc`/`<template>`/`<noscript>`; forms/auto-request; cache poisoning and clone mutation;
  post-insertion mutation; prototype pollution; main-thread exhaustion against the new 5,000 ms
  failure budget; new r10-specific path: a render held past 2,000 ms then released — the late
  subtree must be cleared, never painted, and never shown as a success.

## 5. DevOps scan evidence consumed, and its gaps

Read and hash-verified (`devops-report-r10.md` `c039c79f…`, evidence/r10 manifest 28/28 OK; not
re-executed by me except the secret regex, re-run independently in §7): `npm audit` (full and prod
tree) 0 vulnerabilities; runtime deps `dompurify@3.5.0`, `markdown-it@15.0.3`, bundled, no CDN;
CycloneDX SBOM; regex secret scan 0 matches; dangerous-API inventory bounded; CSP meta without
`unsafe-inline`/`unsafe-eval` (re-read in `index.html` now).

**Explicit gaps, not clean results:** no SAST engine, no secret-history scan, no DAST, no SBOM
signing/licence policy, offline audit freshness limited, no CI/IaC/pipeline, meta-only CSP (no
`frame-ancestors`), no fresh `npm ci` reproducibility proof. Delivery promotion remains UNVERIFIED
(local-only, no remote).

## 6. Developer-side executions consumed (not my own results)

`implementation-correction-r10.md` §4–§8: typecheck clean; 114/114 unit; 57/57 browser; focused
resilience 11/11 ×3 + JSON; performance/clipboard 8/8; build digests identical pre/post commit.
Developer evidence only; I do not restate any of it as my own verdict. My own executions follow.

## 7. What I executed in this run (actual commands and results)

Full outputs in `evidence/security-r10/` (`review-executions.txt`, `probe-run1.log/.json`,
`fragments-probe.json`, `build-digests.txt`, `environment.txt`).

| # | Command | Result |
| --- | --- | --- |
| 1 | `sha256sum` over the five handoff inputs | all equal (§2) |
| 2 | `sha256sum -c evidence/r10/hashes.txt` (from that directory) | **28/28 OK**, exit 0 |
| 3 | `sha256sum -c evidence/r10/source-test-manifest.txt` (from repo root) | **36/36 OK**, exit 0 |
| 4 | `sha256sum dist/index.html dist/styles.css dist/assets/index-BXN9Scfy.js` | match §2 exactly |
| 5 | `grep -c __mdpTest` on delivered JS/HTML | 0 and 0 |
| 6 | `grep -oE 'fetch\|XMLHttpRequest\|sendBeacon\|WebSocket\|EventSource\|localStorage\|sessionStorage\|indexedDB'` on delivered JS/HTML | no matches |
| 7 | `npm run typecheck` | exit 0, clean |
| 8 | `npm run test:unit` | **114/114 passed**, 6 files, 3.71 s |
| 9 | bounded regex secret scan (src, tests, index.html, configs, package.json) | 0 matches (exit 1) |
| 10 | `VITE_TEST_HOOKS=true npx vite build --outDir <reviewer-owned evidence path> --emptyOutDir` | built `index-2_1e8uD1.js` 143.27 kB (gzip 58.30 kB) + `test-hooks-B8EhuJZ6.js` 0.30 kB; digests in `build-digests.txt` |
| 11 | `node evidence/security-r10/hostile-probes-r10.mjs` (loopback 4711, own build) | 14 hostile fixtures: sentinel never set; badTags/onAttr/badHrefs/clobbers all 0; typed/file probes OK; network after assets 0; pageerrors none; **two-clock probes all OK** (below); SEC-08 clear OK; prototype pollution absent |
| 12 | `node /tmp/sec-r10-fragments.mjs` (preserved as `fragments-capture.mjs`, loopback 4712) | per-revision sanitized residue captured for 13 fixtures; `sentinel` false in every row; `baseURI` unchanged; no `render-error` |
| 13 | `sha256sum` over all evidence files | recorded in `sec-files.txt` and the §12 manifest |

Reviewer-executed two-clock results (my own measurements, not developer counts; Chromium
159.0.8154.6, viewport 375×812, loopback 4711):

| Probe | Observed | Criterion |
| --- | --- | --- |
| Held render released ≈1,993 ms | `validated=true`, `failed=false`, render-start→validated **1,992.7 ms**, preview populated, no error | accepted < 2,000 ms (no early rejection) |
| Held render released ≈2,100 ms | `validated=false`, `failed=true`, render-start→failure **2,100.2 ms**, preview emptied, editor kept | rejected; failure < 5,000 ms |
| Retry after the late failure | Retry renders current editor text | recovery OK |
| Never-completing render | at 2,100 ms still pending (no `render-error`, no `validated`); failure at **4,990.2 ms** < 5,000 ms, preview empty, editor kept | both clock observations correct |
| Synchronous 2,100 ms insertion | `validated=false`, render-start→failure **2,100.6 ms**, preview empty, editor kept, Retry visible | rejected; failure < 5,000 ms |
| Forced post-insertion violation | violation event, error shown, subtree cleared immediately, editor retained | SEC-08 OK |
| `[__proto__]` reference label | `Object.prototype` not polluted | OK |

Provenance caveat, stated plainly: browser probes ran against my own instrumented `dist-test`-style
build (test bridge present) built from the manifest-bound source, not against the delivered bundle;
the delivered bundle was checked statically (#5–#6) and its digests match the developer build. This
is the same limitation recorded at r9.

## 8. Findings and prior-finding dispositions

### S10-01 — ADVISORY — a main-thread block longer than ~4,990 ms would still breach the 5,000 ms failure-state budget

- **Evidence:** `src/app.ts` (watchdog armed at 4,990 ms; the post-insertion success-deadline check
  runs only after the synchronous insertion returns). A synchronous insertion blocking the single
  thread for more than ~4,990 ms cannot commit the failure state before the block ends.
- **Confirmed vs hypothesis:** the mechanism is confirmed by construction (a timer cannot fire while
  the thread is busy), but its production reachability is **not demonstrated**: the worst measured
  successful synchronous render at the 262,144-byte ceiling is ~1.16 s and the 2,100 ms block exists
  only as a test seam; slower hardware is untested.
- **Impact:** availability/robustness only. Even in that case the unverified subtree is never
  painted, never retained and never hidden; the failure state surfaces immediately when control
  returns, the editor text is kept and Retry recovers. No content-safety consequence.
- **Mitigation:** none inside the authorized scope (chunked/off-main-thread rendering is a material
  architecture change not authorized by HD-MDP-11/13). If a production document ever blocks beyond
  the budget, this becomes an IMPORTANT finding.
- **Retest criteria:** an instrumented seam whose block exceeds 4,990 ms must still surface FR-20
  within 5,000 ms of render-start on its own clock, or the Human Solution Architect records a dated
  acceptance naming this advisory and the exact revision.

### S10-02 — ADVISORY — carried tooling-coverage gaps (unchanged from r9)

No SAST engine, no secret-history scan, no DAST, no SBOM signing/licence policy, offline audit
freshness limited, no CI/IaC/pipeline and no hosted CSP headers (`frame-ancestors` untestable,
meta-only CSP). This is a coverage gap, not a clean scan; nothing was installed or invented. DevOps
r10 records the same gaps.

### Prior findings — re-review status at r10

| ID | Prior severity | Status | Basis |
| --- | --- | --- | --- |
| S9-01 (fail-closed latency exceeded the literal 2,000 ms FR-20 bound on the blocked-thread seam) | IMPORTANT | **CLOSED (current criteria)** | The failure-state deadline is now 5,000 ms by reviewed requirements r9 / HD-MDP-16, and I measured render-start→failure **2,100.6 ms** independently on the same seam — inside the budget. Enforcement unchanged: `validated=false`, preview emptied, editor kept, Retry recovers. The success criterion remains 2,000 ms and still rejects that result (measured), so the budget change was not converted into a success-side relaxation. Residual: a block beyond ~4,990 ms would still breach the budget (S10-01). |
| S9-02 (10 ms watchdog lead rejected compliant async renders in [1,990, 2,000) ms) | ADVISORY | **CLOSED** | The lead now applies only to the failure clock at 4,990 ms; no timer is armed inside the success budget and the deadline is re-checked post-hoc. Measured: a render released at **1,993 ms** was `validated` at 1,992.7 ms with no `render-error`. A never-completing render commits at 4,990.2 ms < 5,000 ms. |
| S4-03 (splitter fence-grammar divergence from CommonMark) | ADVISORY | **NOT CLOSED** | `src/blocks.ts` byte-identical per the 36/36 manifest; impact remains rendering-only, never safety. |
| S4-04 (no SAST / history secret scan / SBOM / DAST) | ADVISORY | **PARTIAL** | Superseded by S10-02 in effect: SBOM and audits exist; SAST, history scan and DAST remain absent. Kept visible as a gap. |
| S4-02 (input-display budget unmeasured) | ADVISORY | **PARTIAL** | Unchanged: the display instrument question is QA-scope (QA r9 F-3) and remains open; Security does not re-time it. |

No previous finding was closed by editing evidence or by restating a developer claim as my own; all
dispositions above rest on my own executions or manifest-verified byte identity.

## 9. Unexecuted checks (explicitly not passed)

SAST; secret-history scan; DAST; SBOM signing/licence policy; fresh `npm ci` reproducibility;
cross-platform determinism; native file-picker cancellation; real browser zoom; screen-reader
output; hosting-time CSP headers (`frame-ancestors` — no host exists); execution of the **delivered**
bundle in a browser (probes used the reviewer's instrumented build); Git-level re-proof of
branch/commit/ownership (outside this role's authority — Git operations route through
Implementation's coding runtime). Independent QA for these bytes is pending at the time of writing;
no QA verdict is restated or implied here. Delivery promotion remains UNVERIFIED (no remote, CI,
environment or deployment exists).

## 10. Conditions and boundaries

1. Binds only to commit `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc` and the byte manifests in §2.
   Any change to `src/`, the dependency lock, sanitizer allowlist/link policy, CSP, the acceptance
   seam or either timing constant voids this review.
2. FAIL/BLOCKED are gate results, not acceptance decisions; human acceptance is separate.
3. Findings remain unwaived; risk acceptance belongs to the designated Human Solution Architect
   through the Coordinator. This reviewer grants no waiver.
4. The same-reviewer limitation applies to every downstream use of this report.
5. No regulatory compliance, certification, hosting or publication claim is made.
6. Cleanup: no browser, server or background process was left running (both probe servers close
   themselves and exit); reviewer-owned build under `evidence/security-r10/build-dist-test/` is
   retained as evidence; `/tmp/sec-r10-*` scratch files remain outside the repository. No source,
   test, config, lockfile or other specialist artifact was modified.

## 11. Evidence paths

- This report: `docs/ai-sdlc/work-items/WI-MDP-001/security-review-implementation-r10.md`
- Evidence directory: `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r10/`
  - `hostile-probes-r10.mjs` — run-1 probe script (fixtures, clocks, SEC-08, pollution)
  - `fragments-capture.mjs` — run-2 per-revision residue capture script
  - `probe-run1.log` / `probe-run1.json` — run-1 results (15 OK rows, clock values)
  - `fragments-probe.json` — per-revision sanitized residue
  - `hostile-probes.txt` — interpretation narrative
  - `review-executions.txt` — typecheck/unit/secret-scan capture
  - `build-digests.txt` — reviewer-owned instrumented build digests
  - `build-dist-test/` — that build, retained as evidence
  - `environment.txt` — host/OS/node/browser/ports/UTC time
  - `sec-files.txt` — SHA-256 of the files above at capture time
  - `manifest-r10-security.txt` — authoritative manifest of this report and every file above

## 12. Report and evidence manifest (SHA-256)

Filled and verified after writing; see `evidence/security-r10/manifest-r10-security.txt` for the
authoritative `sha256sum` lines (this report plus every evidence file). That manifest ends with a
comment line recording the digest of its own listed lines, so the manifest can be checked again
without a self-reference cycle.
