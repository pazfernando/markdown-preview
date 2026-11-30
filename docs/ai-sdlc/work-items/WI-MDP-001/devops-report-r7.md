# WI-MDP-001 — DevOps local environment, build and scans report (r7)

Date: 2026-11-27. Role: `ai-sdlc-devops`. Observed runtime: host `fernando-OC`, model `nan/deepseek-v4-flash` (configured default, no override, no configuration change), Node v24.22.2. No descendant agent was dispatched.

Scope: **bounded local build/scans/environment evidence only** for the HD-MDP-11 256 KiB (262,144-byte) correction. This report is not an independent QA verdict, not a Security verdict, not human acceptance, and not release/deployment authorization. DevOps issues no PASS/FAIL verdict; findings below are observations and gaps for QA, Security and the Human Product Lead. **No performance assumption is made and no known failure is converted into a pass.**

This run is the single bounded recovery of the r7 DevOps task after a provider timeout. Before repeating anything I inspected the work-item tree: `devops-report-r7.md` and `evidence/devops-r7/` were **absent**, while the implementation round's `evidence/r7/` was present and complete. All existing implementation evidence was hashed and re-verified rather than regenerated (§2, §5). No earlier devops output existed to preserve.

## 1. Authority and inputs actually used

Authorized by the handoff: read the product context, work item, requirements r6, its review and the implementation evidence; inspect and hash source/test bytes; reproduce the local build; run local read-only dependency/static/secret scans; run the unit suite as build sanity; write **only** `devops-report-r7.md` and `evidence/devops-r7/`.

Not performed: any Git or GitHub/provider command (no `git status`, `log`, `rev-parse`, `.git` access of any kind); any remote, push, PR, tag, release, hosting, deployment or pipeline run; credential flow or login; dependency installation or upgrade; application/test/config edit; prototype or redesign; DAST or any request carrying document content; external document send. No CI/IaC file was created or changed — none is required for a local-only scope with no hosting authority. Nothing was provisioned or exposed.

Revision identity below comes from the **Implementation/Coordinator handoff** and is not independently re-proved by DevOps, per the team rule that all Git operations route through Implementation. The Git-free content manifest (§5) binds the exact bytes DevOps examined.

## 2. Inputs reviewed and hashes verified on disk

Every hash below was computed with `sha256sum` on disk during this run and matches the value declared at dispatch where one exists.

| Input | SHA-256 verified by DevOps | Declared match |
| --- | --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` | ✔ dispatch |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements.md` (r6) | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` | ✔ dispatch |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r6.md` | `ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33` | ✔ dispatch; verdict PASS |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r6.md` | `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae` | ✔ change record |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r7.md` | `a10b476618b8d7ac3376f7d5041fd480e98f436d8d8a08f09ca9a9db91f41cda` | ✔ dispatch |
| `docs/ai-sdlc/work-items/WI-MDP-001/owner-decisions.md` | `e46b5c6711c3ddc177b30127356136e453cc8b805c692b4b6294cd509f47f880` | ✔ HD-MDP-11 binding |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` | ✔ |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` | ✔ |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` | ✔ |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` | ✔ |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` | ✔ |
| `revisions/requirements-r5-…f74037.md` (r5 bytes) | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` | ✔ equals filename |
| `revisions/requirements-r4-…e0dde.md` (r4 bytes) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` | ✔ equals filename |
| `requirements-change-r5.md` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` | ✔ change record |
| `docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` | `e6227d28a2f418fc1b5612da854cbb93d7f178490bd6532ef7edaa834c5582cf` | see §2.1 |

The product context declares `skills: []` and that emptiness is explicit; no skill was selected, installed or claimed available. The declared requirements reviewer `ai-sdlc-security` and its accepted single-reviewer limitation (the same agent later performs the Security gate) carry forward and are restated here.

### 2.1 One documented drift, explained rather than smoothed over

`evidence/r7/preservation.txt` recorded `WORK_ITEM.md` as `6e5824ef…` during the implementation round. The current file is `e6227d28…`. The difference is a Coordinator append (`256 KiB implementation delivery` checkpoint) written **after** implementation evidence, not a source change.

Machine-checked: all 34 files in `evidence/r7/source-test-manifest.txt` still hash to their recorded values (`sha256sum -c` → 34/34 OK, exit 0), and no file under `src/`, `tests/`, `public/` or the build configs has an mtime later than the implementation round. Source/test identity is intact; only the governance document moved. `requirements.md`, `requirements-change-r6.md`, `requirements-review-r6.md` and `owner-decisions.md` all match their declared r6/r7 values exactly.

## 3. Reviewed revision

| Fact | Value | Source |
| --- | --- | --- |
| Product | markdown-preview | PRODUCT_CONTEXT.md |
| Root | `/home/pazfernando/projects/markdown-preview` | handoff; path used for every command |
| Branch | `feat/wi-mdp-001` | Implementation/Coordinator handoff |
| Implementation code commit | `06717a0bab55a7635c03b3132465677a2a16f948` | handoff + implementation record §3 |
| Evidence HEAD | `fedc4328ca97a521e5bf61983758469d8938bf51` | handoff |
| Base | `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` | handoff |
| Remote | none (0 entries per implementation preflight) | `evidence/r7/git-preflight.txt` |
| Working tree | pre-existing dirty governance/review files preserved; single worktree | `evidence/r7/git-preflight.txt` §C |

DevOps executed no Git. Git-level re-proof of `06717a0` must be requested through Implementation's OpenCode ACP route if the Coordinator needs it; the manifest in §5 is the independent, Git-free binding of the reviewed bytes.

## 4. Build reproduction and artifact identity

Commands, in `/home/pazfernando/projects/markdown-preview` (`npm run build` = `tsc --noEmit` then `vite build`):

```text
npm run build   # build 1 — log: evidence/devops-r7/build-1.log
npm run build   # build 2 — independent repeat — log: build-2.log
npm run typecheck
```

Results (raw logs in `evidence/devops-r7/`):

- Both builds and the standalone typecheck **exit 0**; `33 modules transformed`; built in 218 ms and 113 ms; total wall time 0.89 s for build 1.
- Build 1 == build 2 == the pre-existing `dist/` left by the Implementation e2e webServer: **content-deterministic on this host/toolchain**.
- Three delivery files only; no sourcemaps; no test-hooks chunk.

Artifact identity (product version `0.1.0`):

| File | SHA-256 |
| --- | --- |
| `dist/assets/index-Bz451nN2.js` | `94ed0d7fe51018c650c07746ab98ffe98d786c04bcf4f2dbf1fd59c093b9aac1` |
| `dist/index.html` | `764d00e9cb9d0b9ea17d7227dca95b93419ffd65f9d20f66dbb39c57759ab828` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` (byte-identical to `public/styles.css`) |

- **Artifact set digest**: `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` (SHA-256 over the sorted per-file digest lines; the identical line list is `artifact-set-lines.txt`).
- Bundle 141,235 bytes (141.23 kB, gzip 57.47 kB).
- Environment identity: **local-only, not provisioned** — Linux Mint 22.3 / kernel `7.0.0-43-generic` x86_64, AMD Ryzen 7 7730U (8C/16T); Node v24.22.2; npm 11.19.1; TypeScript 7.0.2; Vite 8.4.0; Vitest 5.1.2; Playwright 1.65.1; Chromium 159.0.8154.6 (`chromium-1255`).
- Evidence: `environment.txt`, `build-1.log`, `build-2.log`, `dist-preexisting-digests.txt`, `dist-digests-build1.txt`, `dist-digests-build2.txt`, `artifact-set-digest.txt`, `artifact-set-lines.txt`.

Limits: reproduced against the existing lockfile-consistent `node_modules`. A fresh `npm ci` install was **not** executed (installation is outside this task's authority); `npm ci --dry-run` exits 0 and the lockfile carries 128/128 `integrity` entries (lockfileVersion 3, 128 package entries). Determinism is **not** claimed across platforms, Node/npm versions or dependency resolutions; a clean-machine CI run remains unproven.

## 5. Git-free binding manifest for QA and Security

`evidence/r7/source-test-manifest.txt` (implementation round, re-verified here) records SHA-256 for 34 files: 11 `src/*.ts`, `public/styles.css`, `index.html`, 13 unit/e2e test files including helpers, six build/test/dependency files (`package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `playwright.config.ts`, `README.md`). Re-run from the **repository root** (paths are repo-relative):

```text
sha256sum -c docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/source-test-manifest.txt
→ 34/34 OK, exit 0
```

Selected source hashes relevant to this correction:

```text
c3814505…  src/file-loader.ts     e5c29cce…  src/messages.ts
88d1d2b0…  src/app.ts             2767aecf…  tests/e2e/performance.spec.ts
aa264192…  tests/e2e/rendering.spec.ts   d661c327…  tests/unit/file-loader.test.ts
890a187d…  tests/unit/app.test.ts
```

Static confirmation of the authorised parameter (read, not executed by DevOps as a change): `src/file-loader.ts:8 MAX_FILE_BYTES = 262_144`, strict `>` test at `:37` and a defensive post-read re-check at `:82`; `src/messages.ts:8 tooLarge: 'File too large. Maximum: 256 KiB.'`; the built bundle contains the same message string. `src/app.ts` retains `RENDER_TIMEOUT_MS = 2_000` and `DEFERRED_RENDER_MAX_CHARS = 262_144`, unchanged in value.

## 6. Local scans (executed)

### 6.1 Dependency vulnerabilities — executed

| Check | Command | Result |
| --- | --- | --- |
| Full advisory audit | `npm audit --json` | exit 0; **0** vulnerabilities (info 0, low 0, moderate 0, high 0, critical 0) across 128 deps; audit report v2 |
| Production scope | `npm audit --omit=dev --json` | exit 0; identical 0-vulnerability report |
| Tree integrity | `npm ls --all` | exit 0; only normal `UNMET OPTIONAL DEPENDENCY` entries for other platforms/peers |
| Lockfile consistency | `npm ci --dry-run` | exit 0, "up to date in 274ms" (no install performed) |
| Integrity coverage | lockfile inspection | 128/128 packages carry `integrity`; lockfileVersion 3 |

Registry metadata only; **no document content** was transmitted. Evidence: `dependency-audit.json`, `dependency-audit-prod.json`, `dependency-inventory.txt`, `lockfile-consistency.txt`, `dependency-licenses.txt`.

Runtime dependencies and licences: `markdown-it@15.0.3` (MIT), `dompurify@3.5.0` (MPL-2.0 OR Apache-2.0), plus transitives `linkify-it` (MIT), `mdurl` (MIT), `punycode.js` (MIT), `uc.micro` (MIT), `entities` (BSD-2-Clause). Both runtime packages are bundled at build time; no CDN. **No licence-compliance policy, SBOM attestation or reachability analysis was produced**; this is a registry-advisory audit, not a full SCA gate.

### 6.2 Secret patterns — executed (regex-only)

Scope: `src`, `tests`, `public`, `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`, `playwright.config.ts`, `README.md`, `AGENTS.md`, `docs/ai-sdlc` — excluding `node_modules`, `dist`, `dist-test`, `test-results`, and prior evidence directories. Patterns: AWS access-key ID (`AKIA`/`ASIA`), GitHub tokens (`ghp_`/`gho_`/`ghs_`/`ghu_`, `github_pat_`), Slack tokens, PEM private-key header, Google API key, generic `password|passwd|api_key|access_token|auth_token|client_secret|private_key = "<8+ chars>"`. Matched values were never printed.

Result: patterns 0–6 (AWS, GitHub, Slack, PEM, Google) returned **0 matches**. Pattern 7 (generic assignment) returned exactly **1** match, in `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r4.md:119` — the earlier report *describing the same pattern list* (the line contains the word `generic` used as prose), not a credential. No hit in `src`, `tests`, `public`, configuration or the current work-item documents.

Limits: working tree only. `gitleaks` and any Git-history scan are unavailable (tool absent); no entropy-based detection or third-party baseline was used. **A clean working-tree result does not prove absence of secrets in history.**

### 6.3 Static security / SAST — partial (no SAST engine installed)

Present-tool check: `semgrep`, `trivy`, `osv-scanner`, `gitleaks`, `eslint`, `shellcheck`, `hadolint`, `syft`, `cosign` — **all NOT INSTALLED**. Installing them is outside authority. Bounded substitutes were executed and are evidence, **not a SAST pass**:

- **Dangerous-API inventory** over `src` + `public`: `innerHTML` **2** occurrences only — `src/preview-controller.ts:170` (detached staging `div` emptied into a `DocumentFragment`) and `:204` (test helper serialising a clone). Zero `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function`, `createContextualFragment`, `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, `localStorage`, `sessionStorage`, `indexedDB`, `window.open`, `location.assign/replace`, `document.cookie`, `postMessage(`.
- **Type suppression / residue**: 0 `as any`, `: any`, `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error`, `console.log/debug/warn/error`, `debugger`, TODO/FIXME/XXX/HACK in `src`; 0 skipped/focused tests in `tests`. `tsc --noEmit` clean under `strict`.
- Boundary presence is unchanged by this correction: allowlist tag/attribute sets, `FORBID_TAGS`/`FORBID_ATTR`, href policy (absolute http(s) or same-document fragment), `rel`/`referrerpolicy` enforcement, post-insertion violation check with immediate clear. **Security must still judge these mechanisms and the memoised/`WeakSet` paths; DevOps does not.**

Evidence: `static-api-inventory.txt`.

### 6.4 Built-artifact checks — executed

- CSP `<meta http-equiv="Content-Security-Policy">` present in `dist/index.html`: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'none'; font-src 'none'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; worker-src 'none'; manifest-src 'none'; form-action 'none'; base-uri 'none'` — **no** `unsafe-inline`, **no** `unsafe-eval` in the policy (the single textual occurrence of those words is the source comment above the tag).
- 0 inline `<script>` blocks without `src`, 0 inline `style=` attributes, 0 sourcemaps, 3 files only, **no** external `http(s)` URL in `index.html`.
- Production bundle: 0 occurrences of `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, `localStorage`, `sessionStorage`, `indexedDB`, `eval(`, `new Function`; 0 `__mdpTest`/`test-hooks` markers (the test bridge is confined to `dist-test`, which is not a delivery artifact). `innerHTML` appears 5 times inside the bundled libraries/app output; that is expected DOM manipulation, not a new code path.
- Only `http://www.w3.org/…` namespace constants appear as URL strings ("http://$" is a template fragment), consistent with no runtime fetch.
- The exact 256 KiB rejection string is present in the bundle.

Evidence: `artifact-checks.txt`, `bundle-urls.txt`. Limit: CSP is delivered as a `<meta>` policy because no host or response headers exist; `frame-ancestors` cannot be expressed there and would be required at hosting time. Hosting is not authorized.

## 7. Test evidence: reproduced vs. not reproduced

- **Reproduced (build sanity only):** `npm run test:unit` → **6 files / 113 tests passed**, exit 0, 3.73 s (`unit-reproduction.log`). This matches the developer claim. It is **not** independent QA evidence; QA must run its own suite.
- **Not reproduced:** `npm run test:e2e`. QA owns that. The implementation's raw `evidence/r7/e2e.log` was re-read and cross-checked instead.

Cross-checks of the implementation round (no Git):

1. All nine `evidence/r7/` files match the digests in `evidence/r7/hashes.txt` (`sha256sum -c` → 9/9 OK), and the report hash matches the dispatch value.
2. `unit.log` summary: 113/113; `e2e.log` summary line: `54 passed (38.6s)`.
3. **The `54 passed` line is Playwright's expected-failure inversion, not 54 genuine passes.** `e2e.log` lines 72–73 show `✘` for the two `test.fail` gap tests, and `e2e-performance.json` records all 7 performance tests with `status: expected`, of which 2 have `expectedStatus: failed`. Accounting: **52 genuine passes + 2 executed expected-gap failures + 0 unexpected failures/passes/skips** — consistent with the handoff.
4. Fixture arithmetic recomputed independently from `tests/e2e/helpers.ts` (`fixture-recompute.txt`): paragraph literal 79 bytes; repeated `262,144`-byte fixture = 3,318 blocks, **1 distinct** (memoisation eligible); mostly-unique `262,144`-byte fixture = **2,321 blocks, 2,321 distinct**, so `unique * 2 (4,642) ≤ blocks (2,321)` is false and the block-memoised path is not selected (`src/preview-controller.ts:37` `MIN_BLOCKS_FOR_MEMOISED_RENDER = 16`, selection rule at `:102–104`); the log's `2321 paragraphs` matches. The 262,145 boundary fixture is exactly one byte larger.
5. Logged measurements quoted by the developer report were checked line-by-line and are reproduced faithfully in §8–§9 — including the failures.

## 8. Observed measurements at the 256 KiB ceiling (from the implementation run, re-read)

Profile: Chromium 159.0.8154.6, 375 × 812, 4× CPU throttling, clean page, assets loaded. These are **single-machine developer measurements**, not QA verification.

| Criterion / fixture | Observed | Budget | Verdict by criterion |
| --- | --- | --- | --- |
| Repeated 256 KiB paste, preview (median) | 311.5 ms (max 411.1) | ≤ 500 ms | Meets budget, thin margin |
| Repeated 256 KiB typing, preview | median 95.7 ms (max 130.0) | ≤ 500 ms | Meets budget |
| MDP-02 single 256 KiB paste render | 407.1 ms | ≤ 500 ms | Meets budget, thin margin |
| Editor display, repeated 256 KiB **paste** | median **197.9 ms** | ≤ 100 ms | **Misses budget** |
| Editor display, 256 KiB **typing** | median **111.3 ms** | ≤ 100 ms | **Misses budget** (recorded-gap test) |
| Mostly-unique 256 KiB preview | **1,269.9 ms** (full suite) / **1,593.6 ms** (perf spec) | ≤ 500 ms | **Misses budget by a wide margin** (recorded-gap test) |
| Mostly-unique 256 KiB completeness | 2,321 paragraphs, last token present | complete | Meets semantics |
| File load 1 KiB / 100 KiB / 256 KiB | 1.5 / 12.4 / 44.3 ms | ≤ 1,000 ms | Meets budget |
| Fail-closed, never-completing render | 2,004.3 ms **in page** (2,296 ms wall clock) | ≤ 2,000 ms | **Literal value exceeds 2,000 ms** — see D-R7-03 |
| Fail-closed, slow insertion | 2,106.7 ms **in page** (2,115 ms wall clock) | ≤ 2,000 ms | **Literal value exceeds 2,000 ms** — see D-R7-03 |

Observation retained from the developer: the mostly-unique 256 KiB fixture measures **slower** than the r6 mostly-unique 512 KiB figure (849–1,031 ms) on a different run and different bytes; at exactly 262,144 characters the document takes the deferred scheduling branch and the whole-document parse/sanitise path. Whatever the cause, the sampled result misses 500 ms by >2× and that is the fact that matters.

## 9. Findings and gaps (observations, not acceptance verdicts)

| ID | Observation | Evidence | Consequence / owner |
| --- | --- | --- | --- |
| D-R7-01 | **Mostly-unique 256 KiB preview fails FR-03/NF-05**: 1,269.9–1,593.6 ms against 500 ms. It is previewable and within the fail-closed path, but the criterion is missed. | `e2e.log:70`, `e2e-performance.json`, §8 | Open acceptance risk, **not a pass**. QA must reproduce on the exact bytes; Human Product Lead decides. |
| D-R7-02 | **Input-to-editor display at the ceiling misses 100 ms** in both exercised shapes: paste median 197.9 ms, typing median 111.3 ms. | `e2e.log:66,68` | Criterion miss, **not a pass**. |
| D-R7-03 | **Coverage gap in the suite, separate from the miss:** the 256 KiB paste test asserts only `preview < 500`; the 197.9 ms paste display value is logged but **never asserted against 100 ms**. Only the *typing* display path is covered, and only by a `test.fail` gap test. A future regression that leaves paste display above 100 ms would not fail the suite if the gap test still expected failure. | `tests/e2e/performance.spec.ts` lines 141–155 vs 219–230 | QA should add an explicit paste-display assertion (QA owns test artifacts); DevOps does not edit tests. |
| D-R7-04 | **Fail-closed literal timing:** in-page surfacing measured 2,004.3 ms and 2,106.7 ms against a 2,000 ms budget. The mechanism fires on the deadline timer and the post-insertion re-check clears output, but the sampled end-to-end values exceed 2,000 ms. The developer labels both "Pass (cleared)". | `e2e.log:93,95`; `implementation-correction-r7.md` §5 | DevOps does **not** inherit that label: as measured, literal ≤ 2 s is not demonstrated. QA must distinguish "the deadline fired and cleared" from "surfaced within 2,000 ms". |
| D-R7-05 | Repeated 256 KiB preview max 411.1 ms (18% headroom) and MDP-02 407.1 ms (19% headroom), single machine, two runs. Timing variance across runs/hardware is unquantified. | §8 | Thin margin; a QA second run is warranted. |
| D-R7-06 | No SAST engine, secret-history scanner, container/IaC scanner, SBOM or licence-policy tool installed; no DAST possible (no authorized runnable externally reachable target; external targets prohibited). | `environment.txt`, §6 | Coverage gap, explicitly **not** a clean SAST result. Security review remains mandatory and independent. |
| D-R7-07 | CSP is meta-only; `frame-ancestors` and response-header hardening need a host. | §6.4 | Hosting-time requirement; no hosting authorized. |
| D-R7-08 | Build reproducibility proven only from the existing `node_modules`; no fresh `npm ci`, no cross-platform determinism. | §4 | Bounded reproducibility claim; CI/clean-machine remains unproven. |
| D-R7-09 | Artifact identity is a digest only: no signature, attestation or pipeline provenance. | §4 | Acceptable for local-only scope; needs strengthening before real delivery. |
| D-R7-10 | Trusted clipboard paste at 256 KiB remains uncharacterised; paste-shaped tests set the editor value and dispatch one input event, which is synthetic fixture setup, not a real clipboard paste. | implementation §7.3; §7 here | QA should attempt a trusted paste or explicitly record the limitation. |
| D-R7-11 | `WORK_ITEM.md` hash on disk (`e6227d28…`) differs from `evidence/r7/preservation.txt` (`6e5824ef…`) because the Coordinator appended a checkpoint after implementation evidence. Source/test bytes unaffected (manifest 34/34). | §2.1, `preservation.txt` | Documentation drift only; Coordinator should record the current hash when sealing r7. |

DevOps raises no BLOCKER/IMPORTANT severity of its own — that vocabulary belongs to Security. D-R7-01 to D-R7-04 are the material product-level issues QA and the Human Product Lead must dispose of.

## 10. Missing checks (explicit)

1. Independent QA execution of unit, browser, security and performance suites against `06717a0` — not performed here.
2. Repeat/independent measurement of the mostly-unique 256 KiB preview and of the 100 ms display path, including the paste-display assertion gap (D-R7-03).
3. Trusted clipboard paste at the ceiling (D-R7-10).
4. SAST (Semgrep/CodeQL-class), secret scanning with Git history and entropy, container/IaC scanning, SBOM generation, licence policy, DAST (D-R7-06).
5. Fresh-environment `npm ci` build and cross-platform determinism (D-R7-08).
6. Server-delivered CSP headers, TLS, hosting, monitoring — inapplicable without an authorized deployment.
7. Git-level revision verification — routed to Implementation, not performed by DevOps.
8. Any performance conclusion beyond the samples in §8 — no such conclusion is drawn.

## 11. Cleanup, rollback and deployment state

- `dist/` was rebuilt twice and ends byte-identical to the artifact the Implementation e2e webServer produced; no tracked source/test byte changed (manifest 34/34).
- `dist-test/`, `test-results/`, `.bench-opt.mjs` and `.openclaw/` were **not** touched or deleted; their mtimes still predate this run (see `preservation.txt`).
- `node_modules/` and `package-lock.json` unmodified (lockfile hash `c93c4460…` equals the manifest value).
- No server, browser or background process was started or left running (process check clean). Only `/tmp` scratch (scan script and a manifest-check output) was created, referenced nowhere in product artifacts.
- Rollback: nothing to roll back. Deleting `dist/` and re-running `npm run build` is sufficient.
- **Deployment: none. Environment: NOT PROVISIONED (local build only). Remote pipeline: none. CI/IaC changes: none required, none made.**

## 12. Handoff

**To QA** — verify exactly the bytes bound by `evidence/r7/source-test-manifest.txt` (34/34 re-verified here) at code `06717a0`, evidence HEAD `fedc4328…`. Local suite environment: `npm run test:e2e` starts its own webServer (`npm run build && npm run build:test && npm run preview:test`) on loopback `127.0.0.1:4173`. Priority checks: (a) mostly-unique 256 KiB preview against FR-03/NF-05; (b) input-to-editor display at the ceiling for **both** paste and typing, noting D-R7-03; (c) whether the fail-closed values are "deadline fired" or literal ≤ 2 s compliance (D-R7-04); (d) trusted paste (D-R7-10). D-R7-01/D-R7-02 remain open criterion misses — not passes.

**To Security** — use `evidence/devops-r7/`: 0 dependency advisories (128 deps, registry metadata only), clean regex secret scan with one documentation false positive, no SAST engine, CSP meta-only with no `unsafe-inline`/`unsafe-eval`, no network/storage/eval APIs in `src` or the bundle, test bridge absent from `dist`. Design areas still needing independent judgment: block splitting/memoised fragments, the `WeakSet` pre-validation shortcut, and the href/allowlist boundary. Restate the accepted same-reviewer limitation.

**To Coordinator** — record this report path/hash, the current `WORK_ITEM.md` hash (`e6227d28…`), reviewed implementation code `06717a0bab55a7635c03b3132465677a2a16f948`, artifact set digest `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e`, and environment identity `local-only / NOT PROVISIONED`. This report supplies **no** acceptance, release or deployment approval, and no performance pass.

## 13. Evidence index

All under `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/`; per-file digests are listed in `hashes.txt` (which excludes itself). Principal files:

```text
environment.txt                 toolchain, CPU, tool availability
build-1.log / build-2.log       two independent production builds
dist-preexisting-digests.txt    artifact left by the implementation round
dist-digests-build1.txt         per-file digests, build 1
dist-digests-build2.txt         per-file digests, build 2
artifact-set-digest.txt         artifact set digest
artifact-set-lines.txt          the exact hashed line list
typecheck.log                   standalone tsc --noEmit
unit-reproduction.log           unit suite sanity run (6 files / 113 tests)
dependency-audit.json           npm audit, full tree
dependency-audit-prod.json      npm audit, --omit=dev
dependency-inventory.txt        npm ls --all
lockfile-consistency.txt        npm ci --dry-run
dependency-licenses.txt         runtime licences + integrity coverage
secret-scan.txt                 regex-only secret scan (values never printed)
static-api-inventory.txt        dangerous-API and residue inventory
artifact-checks.txt             CSP, inline assets, bundle tokens, test bridge
bundle-urls.txt                 external-reference characterization
fixture-recompute.txt           262,144/262,145 fixture arithmetic
preservation.txt                manifest re-verify, drift, scratch preservation
```
