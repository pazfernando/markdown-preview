# WI-MDP-001 — independent implementation security review, revision 4 (markdown-preview)

Review date: 2026-11-27. Reviewer role: `ai-sdlc-security`. Observed runtime model for this run: `nan/glm5.3-flash` (the configured default; no model override, no descendant dispatched, no onward delegation).

**Same-reviewer limitation (restated as required):** the same agent (`ai-sdlc-security`) performed the independent requirements reviews through r4 (`requirements-review-r4.md`, PASS, SHA-256 `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d`). This implementation security verdict is therefore **not independent of this reviewer's own earlier requirements advice**. The owner accepted this limitation; it is recorded here and must accompany every downstream reading of this verdict.

## 1. Verdict

**PASS**, binding only to implementation commit `8afc6a398a156cf70ea8b8de4ed8030c42c09035` on `feat/wi-mdp-001` (evidence HEAD `956689b45362cc1f1cfd1b8e7152a89034ecafcb`) and to the byte manifest in §2, **subject to the conditions in §8**. BLOCKER 0 / IMPORTANT 1 (S4-01, disposition belongs to QA and the Human Product Lead) / ADVISORY 3.

PASS is justified because S4-01 is a **performance/availability** deviation already recorded honestly by Implementation (`unique-1mib.txt`, `render-error` at 4,045.8 ms) and dispatched to QA's blocking-disposition judgment, not an unresolved security-control defect: the fail-closed path that S4-01 exercises works exactly as required (this reviewer verified the clearing behaviour independently). If QA or the Human Product Lead classifies the unique-content 1 MiB failure as acceptance-blocking, this review does not override that; the verdict then remains PASS for the security gate only, with S4-01 carried as the recorded product risk. If any future byte in §2's manifest changes, this verdict is void and re-review is required.

## 2. Inputs and verified hashes (computed by this reviewer on disk before analysis)

| Input | Handoff/expected SHA-256 | Verified this run | Match |
| --- | --- | --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` | equal | ✔ |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements.md` (r4) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` | equal | ✔ |
| `requirements-review-r4.md` | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` | equal | ✔ |
| `owner-decisions.md` (HD-MDP-02/06/07) | `0e9de11dd86404110ab448a0169e886392d0503c3c8af55a700bac0a946a8bef` | equal | ✔ |
| `ASSUMPTIONS-FOR-APPROVAL.md` (seal) | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` | equal | ✔ |
| `implementation-decisions.md` | `8ea8d777689bf249c09815c48115e7a0cbc5d5d23a1e131909abb7b4f8f60fb6` | equal | ✔ |
| `implementation-correction-r4.md` | — (recorded in DevOps report) | `3b62224a5bf4e09c4d1b6c34d75d4b3e31cedd2663ef968713c390a356307549` | ✔ matches DevOps |
| `devops-report-r4.md` | — (recorded in delivery-status) | `07a8d148a21d83ecd74a092ab653ad2435d893112e8a0b7ee713807fd61cf021` | ✔ matches Coordinator |
| `WORK_ITEM.md` (current) | `52ce2d36e47eea7a6c396125296fd0a20e07358907b304d6fd1b07b9de574d79` | equal | ✔ (DevOps D-R4-07 drift understood: `input-hashes.txt` pinned the pre-checkpoint `1119ad66…` copy) |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` | equal | ✔ |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` | equal | ✔ |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` | equal | ✔ |

**Source-byte binding:** all 11 `src/*.ts` SHA-256 digests recomputed by this reviewer match DevOps' `source-test-manifest.txt` exactly (`sha256sum -c` reports 50/50 OK, 0 mismatches), so the code this review analysed is byte-identical to the bytes DevOps bound and to the Implementation-supplied commit identity as supplied by handoff. Git-level revision identity (branch/HEAD) remains documentary Coordinator/Implementation evidence; per the operating contract this reviewer ran no Git write/state operation. `git log -1`-class facts above were taken from the handoff records, not independently re-proved.

The product context declares `skills: []`; no skill was loaded. Test fixtures were synthetic-only; no real sensitive data and no external target were touched; no network egress occurred beyond localhost (`127.0.0.1:4173` Playwright webServer) and `npm audit` registry metadata (DevOps scope, re-read only).

## 3. Scope, actors, assets and trust boundaries

- **Actors:** one local person (editor/owner of their own documents). No accounts, no multi-tenancy, no backend. The dominant hostile actor is the **document itself**: untrusted typed/pasted/loaded Markdown (and, via the acceptance seam, untrusted simulated parser output).
- **Assets:** the page's DOM and application controls, the browser origin, the local files the person selects, and (privacy) the document text/filename, which must never leave the device.
- **Trust boundaries crossed by the r4 change:** (1) untrusted document → parser → **sanitiser** → **pre-insertion validator** → live DOM → **post-insertion validator**; (2) the new block-splitter sits *inside* boundary (1) as a pure source-to-source transformation; (3) the new memoisation cache and `WeakSet` marker create a **state boundary between renders**: a cache hit or a marked fragment must never let unverified content reach the DOM, and a cached fragment must never be the live inserted node.

## 4. DevOps scan evidence consumed (read, hashed, not re-executed except as noted)

`devops-report-r4.md` (hash in §2) and its evidence directory: dependency audit 0 vulnerabilities (128 deps; `dompurify@3.5.0`, `markdown-it@15.0.3` runtime, bundled, no CDN); regex secret scan clean (6/6 patterns, working tree only, no history scan); dangerous-API inventory (2 `innerHTML`, both reviewed below); CSP meta verified without `unsafe-inline`/`unsafe-eval`; reproducible deterministic local build (artifact set digest `8a38c188…`); no SAST engine available — **this is an explicit coverage gap, not a clean SAST result**. Missing checks per DevOps §9 remain open (no history secret scan, no SBOM, no DAST, no fresh-`npm-ci` reproduction). Scan absence of findings does not by itself support PASS; the design analysis and executed tests below carry the verdict.

## 5. Design analysis of the r4 trust-boundary change

### 5.1 Block splitting (`src/blocks.ts`)

The splitter cuts only at top-level blank lines and tracks fenced code so blank lines inside a fence stay in one block. Analysis and hostile fixtures:

- **Semantic divergence risk.** The splitter's fence grammar is its own (opening `^(`{3,}|~{3,})`, closing by same marker with nothing else). CommonMark permits an opening fence of ≥3 backticks closed only by an **equal or longer** backtick fence, and a `~~~` fence is closed only by `~~~`. A `~~~` line cannot close a ```` ``` ```` fence. If the splitter closed a ```` ``` ```` fence on `~~~`, blank lines after it would split content the parser treats as one code block, changing render output. **Fixture executed (independent):** a `~~~` line inside a ```` ``` ```` fence does not close it; no `line2`-bearing non-fence block is produced; render stays inert. No security impact either way — a divergence can only change *which text is inside a code block*, and every block, however split, crosses the full sanitise/validate boundary. Splitting can relocate literal text; it cannot create an active node.
- **Unterminated fence.** Everything after an unterminated fence stays one block; a fixture with `<script>`/link markers inside it rendered with zero active nodes, no `h1`/`a[href]`/`li`, literal fallback preserved (FR-17). No split-amplification DoS: one unterminated fence actually *reduces* block count.
- The splitter is allocation-bounded and linear in input length; a fixture of 600 unique 50-byte blocks plus larger cases completed normally. No path in `blocks.ts` executes, fetches, or stores state.

**Conclusion:** the splitter introduces no new trust boundary and cannot weaken SEC-01–05; it only changes cache granularity.

### 5.2 Memoised sanitised-fragment cache (`src/preview-controller.ts`)

- **Ordering is safe:** a fragment enters the cache only through `sanitizeAndValidate` (DOMPurify allowlist sanitize → `findViolations` must be empty). A cache hit therefore returns content that already crossed the full pre-insertion boundary; it is never a bypass of it.
- **Clone-not-reuse:** `renderBlock` returns `cached.cloneNode(true)`; the cached fragment itself is never inserted. The live inserted subtree is a fresh copy. **Fixtures executed:** mutating the inserted copy (injecting `javascript:` anchor) does not propagate to the next document's render from cache; the second render is inert. Cache poisoning through post-insertion mutation is not possible on the observed path.
- **Boundedness:** cache capped at 256 entries, each ≤16 KiB source (`BLOCK_CACHE_LIMIT` / `MAX_CACHED_BLOCK_LENGTH`); eviction deletes the oldest key. Worst retained content ≈4 MiB of DOM fragments — page-memory only, cleared on reload (NF-07: no persistence APIs exist in the bundle; DevOps artifact check confirms 0 `localStorage`/`indexedDB` tokens). **Fixtures executed:** 600 unique blocks and 300 unique hostile blocks render inert with no unbounded growth signal; a 16 KiB/16 KiB+1 boundary case is inert.
- **Selection gate:** memoised path requires ≥16 blocks and ≤50% unique. The specified MDP-02 fixture (13,274 blocks, 2 unique per DevOps' independent recompute) is eligible; a mostly-unique document keeps the whole-document path. Cache *key* is the raw block text — no hash-collision class is introduced (Map on exact strings).
- **Cache fill as a DoS vector:** an attacker-supplied document can pre-fill the cache with hostile-but-sanitised blocks, evicting useful entries; impact is limited to slightly slower subsequent renders of *that page session* (the cache is per-page-memory). No cross-document or cross-origin state exists. **Not a finding.**

### 5.3 `WeakSet` pre-validation shortcut

- `insertAndValidate` skips the pre-insertion `findViolations` walk only when `content` is a `DocumentFragment` **and** that exact object is in `preValidatedFragments`. Strings always take the walk (fixture: string with `<script>` → violations, subtree cleared). The marker is added only inside `renderToSanitizedFragment` after validation.
- **Crucially, the post-insertion walk over the live DOM is unconditional** (`findViolations(target)` after `replaceChildren`, plus forced-violation hook). The shortcut therefore removes only a redundant pre-check, not the SEC-08 backstop. **Fixtures executed:** post-insertion mutation after a memoised render is detected by `findViolations`; a forced post-insertion violation on a memoised 30-block document clears the output immediately (`replaceChildren()` — removal, not hiding); forced sanitiser-invalid fails closed with an empty target.
- **Object-identity spoofing:** the WeakSet is module-private; no export returns a marked-but-unvalidated fragment. The substituted-parser-output seam path also validates before marking. I found no reachable path that inserts a never-validated fragment while skipping the pre-walk, and the post-walk remains as defence in depth. **No bypass found.**

### 5.4 Sanitiser/validator boundary and href policy (unchanged but re-checked)

- DOMPurify allowlist (`ALLOWED_TAGS` 19 benign elements; attributes `href`/`rel`/`referrerpolicy` on `a` only; `FORBID_TAGS`/`FORBID_ATTR` including `id`/`name`/`style`/`src`; `ALLOW_ARIA_ATTR`/`ALLOW_DATA_ATTR`/`ALLOW_UNKNOWN_PROTOCOLS` false; `SANITIZE_DOM` true; `RETURN_DOM_FRAGMENT` so output is never serialised back to HTML on the normal path).
- `isSafeHref` runs on the DOM-decoded value after stripping all control/space characters, requires an explicit `[a-z][a-z0-9+.-]*:` match, whitelists only `http`/`https`, then re-checks `new URL(...).protocol` on the *uncompacted* value; `#fragment` allowed. **22-case independent edge suite executed** (NUL-embedded `javascript`, tab/newline/vtab/formfeed obfuscation, `&#58;`, `&colon;`, base64 `data:`, `blob:`, `mailto:`, `ftp:`, scheme-relative `//host`, mixed case): all unsafe cases rejected, allowed cases preserved. The control-class strip set covers C0/C1, NBSP and common Unicode spaces.
- Both `innerHTML` occurrences are bounded: line 143 builds a **detached staging** `div` whose children are moved into a fragment and then validated; line 177 is the test-only serialiser. Neither inserts unvalidated markup into the live DOM.
- CSP (`default-src 'none'`, `script-src 'self'`, `style-src 'self'`, `img-src 'none'`, `connect-src 'none'`, `form-action 'none'`, `base-uri 'none'`, no `unsafe-inline`/`unsafe-eval`) is defence in depth behind the sanitiser and blocks any residual document-driven request or inline execution. Limitation: meta-delivered CSP cannot express `frame-ancestors` (DevOps D-R4-05; hosting-time only, no hosting authorised).

### 5.5 Fail-closed, concurrency and DoS posture (`src/app.ts`, `file-loader.ts`)

- 2-second watchdog plus synchronous elapsed check; on any parse/sanitise/validate failure or timeout the preview is cleared (`replaceChildren()`), editor text retained, FR-20 message + Retry shown. Independently re-executed e2e: the 10-test security/smoke subset passed (§6), and the implementation log records MDP-13 never-completing at 2,000.6 ms in-page, cleared.
- Latest-revision generation guard: older renders cannot overwrite newer output; file reads disable editor/selection and restore after completion (recorded e2e MDP-14; code path read and consistent).
- File handling: suffix check, byte-size check before decode, defensive re-check of actual read length, strict UTF-8 (`fatal: true`) with one BOM stripped, atomic replacement only on success; cancellations and failures preserve the current document. No filename or content leaves the page (NF-06 canary checks re-verified in the e2e subset).
- **Resource-exhaustion (DoS) assessment:** the only untrusted-input-proportional allocations are the document string, block array, cache (bounded, §5.2) and per-render fragments. A hostile 1 MiB document cannot grow the cache unboundedly, cannot trigger network egress (CSP + no fetch APIs), and cannot disable the page: worst observed outcome is the fail-closed render error at ~4 s (S4-01), after which the editor remains usable and Retry works. Memory-only drafts limit exposure of any retained state. No DoS finding beyond S4-01's availability aspect.

## 6. Commands actually executed by this reviewer (results as observed)

1. `npm run test:unit` — 5 files / **96 tests passed**, exit 0, ~1.24 s (independent reproduction of Implementation's and DevOps' unit claim).
2. **New independent hostile-fixture suite** (written for this review, not copied from the repository suites; 35 tests): fence-marker confusion (`~~~` vs ```` ``` ````), unterminated-fence literal fallback, 40× repeated hostile blocks through the memoised path (script/handler/`javascript:`/DOM-clobbering all inert, literal text preserved), cache-poisoning and clone-mutation cross-document cases, post-insertion mutation detection, forced post-insertion violation clearing on a memoised document, forced sanitiser-invalid fail-closed, 22-case `isSafeHref` edge matrix, 16 KiB cache-boundary, 600-unique-block and 300-unique-hostile-block boundedness, string-vs-fragment pre-validation distinction. **35/35 passed.** Evidence: `evidence/security-r4/security-r4-hostile.test.ts`, `vitest.security-r4.config.ts`, `hostile-suite-run.log`, `hostile-suite-hashes.txt`, `evidence-index.txt`.
3. `npx playwright test tests/e2e/security.spec.ts tests/e2e/smoke.spec.ts` — **10/10 passed** (4.0 s): MDP-06/07/08/16 inertness in real Chromium, CSP meta without unsafe-inline/unsafe-eval, CSP blocks an injected inline script, no post-load requests, canaries never transmitted.
4. `sha256sum` over all §2 inputs, all 11 `src/*.ts` (vs DevOps manifest, 50/50 OK) and the new evidence files.
5. Temporary review runner files were created inside the working tree only while the suite executed and were removed afterwards; the working tree ends in its pre-review state (pre-existing `WORK_ITEM.md` modification, `.bench-opt.mjs`, `.openclaw/`, and the untracked DevOps/QA/security evidence), with **no application, QA or DevOps file touched**. No Git command beyond nothing (no Git invocation was made by this reviewer at all; revision facts are documentary).

Runtime observed: Linux 7.0.0-43-generic x86_64, Node v24.22.2, Vitest 5.1.2, jsdom 31.0.1, Playwright 1.65.1, Chromium (Chrome for Testing 159-class per implementation record; the e2e webServer used the repository's configured browser). Machine: the same host as DevOps/Implementation (AMD Ryzen 7 7730U) — timing observations inherit that single-machine limitation.

## 7. Findings

Severity per contract. Evidence references are to the exact revision under review.

**S4-01 — IMPORTANT (availability/acceptance risk, not a security-control failure).** FR-03 requires *any* supported document up to 1 MiB to preview within 500 ms; a mostly-unique 1 MiB document takes the whole-document path and measured **4,045.8 ms**, ending in the fail-closed `render-error`. The specified repeated-paragraph fixture passes (max 448.1 ms; ~10% margin — variance unquantified, single machine). Evidence: `evidence/r4/unique-1mib.txt` (`633476ad…`), implementation record §6.1, DevOps D-R4-01/D-R4-03. Impact: a user with a large unique document gets "Preview unavailable" for content FR-03 says must render; fail-closed behaviour itself is correct and safe (independently verified). Mitigation: owner-gated architecture remedy (windowed rendering or a faster token-to-DOM path) or an explicit Human Product Lead acceptance decision; **no criterion weakening is authorised**. Retest criteria: a mostly-unique 1 MiB fixture renders safely within the applicable limit under NF-05, or the Human Solution Architect records a dated risk acceptance naming this finding and revision. This reviewer does not and cannot accept the risk.

**S4-02 — ADVISORY (unmeasured budget).** NF-05's 100 ms input-to-editor-display budget was not instrumented by anyone. Missing check, explicitly not claimed as met; QA must instrument or the gap must be recorded as unverified.

**S4-03 — ADVISORY (semantic divergence headroom).** The splitter's fence grammar can diverge from CommonMark on exotic cases (e.g. longer closing fences, `~~~`-opened fences interleaved with ```` ``` ````). Verified impact today: none on safety (every block is sanitised) and none on the specified fixtures; only potential rendering differences on inputs outside the v1 baseline. If the owner ever ratifies a CommonMark conformance claim (currently explicitly not approved), this must be re-derived; otherwise keep the splitter comment-bound to the v1 simple-block assumptions.

**S4-04 — ADVISORY (coverage).** No SAST engine, no secret-history scan, no SBOM/DAST executed (environment lacked the tools; installation outside authority). The dangerous-API inventory and clean audit are evidence of limited scope, not a full scan pass. Remains open for DevOps/Coordinator.

Carried context: requirements advisory N4-01 (historical wording in §1/§3/§11 superseded by the r4 overlay) remains non-blocking and outside this implementation's scope.

Unexecuted checks, explicitly not passed: native file-picker cancellation, real browser zoom (suite uses equivalent widths), screen-reader output, fresh-`npm-ci` build, cross-platform determinism, hosting-time CSP headers (`frame-ancestors`), DAST. None were claimable within this scope.

## 8. Conditions on this PASS

1. Binds only to the byte manifest in §2 and commit `8afc6a398a156cf70ea8b8de4ed8030c42c09035` with evidence HEAD `956689b45362cc1f1cfd1b8e7152a89034ecafcb`. Any source, dependency-lock, CSP or seam byte change voids this verdict.
2. **Not** an acceptance, publication, merge or deployment authorization. No remote/push/hosting exists; none was performed or authorised by this review.
3. S4-01 stays open until QA's blocking-disposition decision and the Human Product Lead/Solution Architect's recorded disposition. This verdict does not dispose of it and does not weaken any requirement.
4. S4-02 must be either measured or recorded as an unverified gap before any acceptance claim.
5. Same-reviewer limitation (§ preamble) travels with every downstream use of this verdict.
6. The instrumented acceptance seam remains test-build-only (`VITE_TEST_HOOKS`); the ordinary build contains no test bridge (re-verified in the smoke e2e subset). Any change to that separation requires re-review.

## 9. What this verdict does NOT cover

QA acceptance of performance/a11y criteria; the achievability of 500 ms on other devices/browsers; human acceptance; hosting/deployment; regulatory compliance or certification; Git-level revision re-proof (Coordinator route); secret absence in Git history; future revisions. Evidence written this run: `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/` only. No WORK_ITEM.md, app, QA, DevOps or other reviewer artifact was modified.
