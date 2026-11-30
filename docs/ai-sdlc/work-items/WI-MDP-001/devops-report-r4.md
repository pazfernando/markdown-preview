# WI-MDP-001 — DevOps local environment and scan report (r4)

Date: 2026-11-27. Role: `ai-sdlc-devops`. Observed runtime model: `nan/deepseek-v4-flash` (from the runtime context of this run; no model override was set by DevOps). No descendant agent was dispatched.

This report records local build reproduction, environment and scan evidence for the r4 correction. It is **not** an independent QA verdict, not a Security verdict, not human acceptance, and not a release or deployment authorization. DevOps issues no PASS/FAIL verdict; the findings below are observations and gaps for QA, Security and the Human Product Lead.

## 1. Scope and authority actually used

Authorized: read the product context/work item and implementation evidence, inspect and hash source/test files, reproduce the local build, run local read-only scans, run the local unit suite as build sanity, write `devops-report-r4.md` and `evidence/devops-r4/`.

Not performed: any Git or GitHub/provider command (including `git status`, `git log`, `git rev-parse`); any remote, push, PR, tag, release, hosting, deployment, pipeline run, credential flow, login, dependency installation or upgrade, application/source edit, or external document send. No CI or IaC file was created or changed, because none is required for this local-only scope. No environment was provisioned or exposed.

Git revision identity below is **taken from the Coordinator/Implementation handoff and the implementation record**. DevOps did not independently verify it through Git, per the team routing rule; the content manifest in §5 is the independent, Git-free binding of the bytes that DevOps actually examined.

## 2. Inputs reviewed and verified

| Input | SHA-256, verified on disk by DevOps |
| --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `requirements.md` (r4) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `requirements-review-r4.md` | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` |
| `owner-decisions.md` (HD-MDP-02/06/07) | `0e9de11dd86404110ab448a0169e886392d0503c3c8af55a700bac0a946a8bef` |
| `ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |
| `implementation-decisions.md` | `8ea8d777689bf249c09815c48115e7a0cbc5d5d23a1e131909abb7b4f8f60fb6` |
| `implementation-correction-r4.md` | `3b62224a5bf4e09c4d1b6c34d75d4b3e31cedd2663ef968713c390a356307549` |
| `WORK_ITEM.md` (current) | `52ce2d36e47eea7a6c396125296fd0a20e07358907b304d6fd1b07b9de574d79` |

All hashes above match the handoff values where the handoff supplies one. The context declares `skills: []`; no skill was selected, installed or claimed available. The declared requirements reviewer `ai-sdlc-security` and its accepted single-reviewer limitation (it will also perform the later Security gate) carry forward and are restated here.

### 2.1 One recorded-hash mismatch, explained rather than smoothed over

`evidence/r4/input-hashes.txt` records `WORK_ITEM.md` as `1119ad66…`. Re-verifying that list with `sha256sum -c` reports 7 OK and 1 FAILED, for `WORK_ITEM.md` only. The current document is `52ce2d36…`, modified 2026-11-27 10:55:44, after the implementation evidence was written (10:53). This is post-handoff **document** drift (the correction checkpoint was appended), not source drift: every `src/`, `tests/`, `public/` and configuration file keeps a modification time at or before 10:48 and is bound by the manifest in §5. The mismatch is preserved in `evidence-crosscheck.txt`; it must not be read as "all input hashes verified".

## 3. Reviewed revision

| Fact | Value | Source |
| --- | --- | --- |
| Product | markdown-preview | PRODUCT_CONTEXT.md |
| Root | `/home/pazfernando/projects/markdown-preview` | handoff; real path used for all commands |
| Branch | `feat/wi-mdp-001` | Coordinator/Implementation handoff |
| Implementation commit | `8afc6a398a156cf70ea8b8de4ed8030c42c09035` | implementation record §8 |
| Evidence HEAD | `956689b45362cc1f1cfd1b8e7152a89034ecafcb` | Coordinator handoff |
| Base | `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` | implementation record |
| Remote | none (0 entries) | implementation record |

DevOps did not execute Git. If Git-level revision identity must be re-proved, Coordinator must request it through Implementation's OpenCode ACP route.

## 4. Build reproduction and artifact identity

Commands, in `/home/pazfernando/projects/markdown-preview`:

```text
rm -rf dist && npm run build   # build 1
rm -rf dist && npm run build   # build 2 (independent repeat)
```

`npm run build` = `npm run typecheck` (`tsc --noEmit`, `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`) followed by `vite build`.

Results:

- Build 1 and build 2 both exit 0; `✓ 33 modules transformed`; `✓ built in 93ms` and `91ms`.
- Build 1 == build 2 == the pre-existing `dist/` produced by the Implementation e2e webServer: **content-deterministic on this host/toolchain**.
- Only three delivery files; no sourcemaps; no test-hooks chunk.

Artifact identity (product version `0.1.0`):

| File | SHA-256 |
| --- | --- |
| `dist/index.html` | `16e8c9a29b269d3b57faee9a69e8ec832357d9535dd8c9468ac130671d641e75` |
| `dist/assets/index-CnzLGAYA.js` | `2aa8560ec354c4ed6e187637b9443c733ad04009151830823e10c02eb09de4f5` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |

- **Artifact set digest**: `8a38c188a2844ba35302db91c462bfad757c97532ae918009aa64859de446197` (SHA-256 over the sorted per-file digest lines).
- Environment identity for that build: `local-only, not provisioned` (Linux Mint 22.3, kernel 7.0.0-43-generic x86_64, AMD Ryzen 7 7730U; Node v24.22.2; npm 11.19.1; TypeScript 7.0.2; Vite 8.4.0).
- Evidence: `reproducibility.txt` (`b14e9235…`), `build-1.log` (`2063f622…`), `build-2.log` (`d4869a86…`), `dist-digests-build1.txt` and `dist-digests-build2.txt` (both `8a38c188…`), `environment.txt` (`62832835…`).

Limits: reproduced against the existing lockfile-consistent `node_modules`. A fresh `npm ci` was not executed because dependency installation is outside this task's authority; `npm ci --dry-run` exited 0 and the lockfile carries 128 `integrity`/`resolved` entries (lockfileVersion 3, 129 package entries). Determinism is not claimed across platforms.

## 5. Git-free binding manifest for QA and Security

`evidence/devops-r4/source-test-manifest.txt` (`0f7ffc00…`) records SHA-256 for 50 files: 11 `src/*.ts`, `public/styles.css`, `index.html`, 13 unit/e2e test files including helpers, six build/test/dependency files (`package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `playwright.config.ts`, `.gitignore`), the repository-level documents, the work-item documents reviewed here, and the five raw `evidence/r4` logs.

The manifest was re-verified against disk immediately after generation: `sha256sum -c` → 50/50 OK, exit 0. It binds content, not Git objects; a subsequent QA or Security run can prove it examined the same bytes without invoking Git. Selected source hashes for quick reference:

```text
c2086efa…  src/app.ts              687df071…  src/blocks.ts
07ce3a04…  src/preview-controller.ts  75129b20…  src/sanitize.ts
20f8a2e9…  src/validate.ts         b2db762e…  src/parser.ts
dd1f15ea…  tests/e2e/performance.spec.ts
e3227650…  tests/e2e/rendering.spec.ts
```

If any of these bytes change, this report and the implementation evidence no longer describe the artifact and affected verification must be rerun.

## 6. Local scans

### 6.1 Dependency vulnerabilities — executed

| Check | Command | Result |
| --- | --- | --- |
| Full advisory audit | `npm audit --json` | exit 0; **0** vulnerabilities (info 0, low 0, moderate 0, high 0, critical 0) across 128 deps (9 runtime/transitive non-dev, 119 dev, 50 optional) |
| Production scope | `npm audit --omit=dev --json` | exit 0; identical report, 0 vulnerabilities (npm reported the full tree metadata; no prod-only difference) |
| Tree integrity | `npm ls --all` | exit 0; only `UNMET OPTIONAL DEPENDENCY` entries for other platforms/optional peers (e.g. `@typescript/typescript-*`), which is normal and not an invalid tree |
| Lockfile consistency | `npm ci --dry-run` | exit 0, "up to date" |

Registry metadata only; no user document content was transmitted. Tooling/version: npm 11.19.1, audit report format v2. Evidence: `dependency-audit.json`, `dependency-audit-prod.json` (byte-identical, `b4a2a855…`), `dependency-audit-summary.txt` (`96ba2ec7…`), `dependency-inventory.txt` (`2382ffd4…`), `runtime-dependency-versions.txt` (`4b6eb9a5…`).

Runtime dependencies: `markdown-it@15.0.3` (MIT), `dompurify@3.5.0` (MPL-2.0 OR Apache-2.0). Both are bundled at build time; no CDN.

Limits: this is a registry-advisory audit, not a full SCA policy gate. No license-compliance policy, SBOM attestation or reachability analysis was produced. Scan reflects installed versions, not a fresh resolution.

### 6.2 Secret patterns — executed (regex-only)

Scope: `src`, `tests`, `public`, `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`, `playwright.config.ts`, `README.md`, `AGENTS.md`, `docs/ai-sdlc`; excluding `node_modules`, `dist`, `dist-test`, `test-results`. Patterns: AWS access-key ID, GitHub token, Slack token, PEM private-key header, Google API key, generic `password|api_key|access_token|auth_token|client_secret = "<8+ chars>"`. Result: **6/6 clean, 0 findings**; values were never printed. Evidence: `secret-scan.txt` (`c8a02172…`).

Limits: regex scan of the working tree only. `gitleaks` is not installed and no Git history was scanned; entropy-based detection and third-party secret baselines were not used. A clean result does not prove absence of secrets in history.

### 6.3 Static security / SAST — partial (no SAST engine available)

`semgrep`, `trivy`, `osv-scanner`, `eslint` are not installed; installing them is outside authority. Bounded substitutes were executed and are evidence, not a SAST pass:

- **Dangerous-API inventory** over `src` + `public`: `innerHTML` **2** occurrences only — `src/preview-controller.ts:143` (detached staging `div` that is immediately emptied into a `DocumentFragment`, used only when `insertAndValidate` receives a string) and `:177` (test helper that serialises a clone). Zero occurrences of `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function`, string-timer, `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, `localStorage`, `sessionStorage`, `indexedDB`, `window.open`, `location.assign/replace`, `createContextualFragment`.
- **Type suppression**: no `as any`, `: any`, `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error` in `src`; no skipped/focused tests or suppressions in `tests`. `tsc --noEmit` is clean under `strict`.
- **Debug residue**: no `console.log/debug/warn`, `debugger`, TODO/FIXME/XXX/HACK in `src` or `public`.
- Code reading confirms the sanitise/validate boundary is still present: allowlist tags/attributes, explicit `FORBID_TAGS`/`FORBID_ATTR` lists, href policy restricted to absolute http(s) or same-document fragments, `rel="noopener noreferrer"`/`referrerpolicy="no-referrer"` enforced, post-insertion `findViolations` with immediate `replaceChildren()` clearing on violation. Security must still judge the block-memoised path and the `WeakSet` pre-validation shortcut; DevOps does not.
- Evidence: `static-api-inventory.txt` (`60df517a…`).

### 6.4 Built-artifact checks — executed

- CSP meta present, `default-src 'none'`, `script-src 'self'`, `style-src 'self'`, `connect-src 'none'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'`; **no** `unsafe-inline` / `unsafe-eval` in the policy (the two string hits in `dist/index.html` are the source comment, line 7).
- 0 inline `<script>` blocks, 0 inline `style=` attributes, 0 sourcemaps, 3 files only.
- 0 production-bundle occurrences of `__mdpTest`/test-hooks markers; the test bridge exists only in `dist-test` (separate `test-hooks-*.js` chunk), which is not a delivery artifact.
- Bundle contains **0** `fetch(`/`XMLHttpRequest`/`sendBeacon`/`WebSocket`/`localStorage`/`indexedDB`/`eval(`/`new Function` tokens. The only `http(s)` strings are markdown-it/DOMPurify URL-normalisation and XHTML/SVG/MathML namespace constants (`http://www.w3.org/…`, `http://${e.url}` inside link normalisation), not runtime requests.
- Evidence: `artifact-checks.txt` (`c89df574…`).

Limit: CSP is delivered as a `<meta http-equiv>` policy because no host or headers exist. `frame-ancestors` cannot be expressed via meta; a future hosting decision must add response headers. That is a deployment-time requirement, not something DevOps can validate now, and hosting is not authorized.

## 7. Test evidence: what DevOps reproduced and what it did not

- DevOps re-ran `npm run test:unit` as a build sanity check: **5 files / 96 tests passed**, exit 0, 1.32 s (`unit-reproduction.log`, `a6eac589…`). This is a reproduction of the implementation's claim, **not** independent QA evidence; QA must run its own suite.
- DevOps did **not** re-run `npm run test:e2e`. QA owns that. The implementation raw log was re-read, its PASS lines counted (46) and its summary line checked (`46 passed (52.1s)`).

Independent cross-checks of the implementation evidence (no Git):

1. All five raw `evidence/r4` files match the digests quoted in `implementation-correction-r4.md`.
2. The `input-hashes.txt` mismatch is isolated to `WORK_ITEM.md` and explained in §2.1.
3. Recomputing the fixture in Node from `tests/e2e/helpers.ts` semantics: paragraph length 79 bytes, 1,048,576-byte fixture → **13,274 blocks, only 2 unique**, so the memoised path is selected (`13,274 ≥ 16` and `2×2 ≤ 13,274`). This reproduces the 13,274-paragraph assertion and shows the passing 1 MiB fixture is almost entirely one repeated block.
4. Thresholds in source are `toBeLessThan(500)` with CDP 4× CPU throttling at 375×812 and 20 edits, matching NF-05/FR-03 as amended by HD-MDP-07.
5. The known failure is preserved verbatim: unique-block 1 MiB → `elapsed 4045.8 ms, outcome "render-error"`, editor 1,048,576 chars.

Evidence: `fixture-recompute.txt` (`1a69296c…`), `evidence-crosscheck.txt` (`338abcb3…`).

## 8. Findings and gaps (observations, not acceptance verdicts)

| ID | Observation | Evidence | Consequence / owner |
| --- | --- | --- | --- |
| D-R4-01 | A mostly-unique 1 MiB document measured **4,045.8 ms** and failed closed with `render-error` under the NF-05 profile. FR-03 states any supported document up to 1 MiB must show output within 500 ms; MDP-02's specified fixture is "made of repeated paragraphs", which is the case that passes. | `unique-1mib.txt`; §7.3 | **Open acceptance risk.** Not a pass. QA must test a unique-content 1 MiB fixture and decide whether it is acceptance-blocking; Human Product Lead decides. DevOps does not convert it to a pass. |
| D-R4-02 | NF-05's "input-to-editor-display within 100 ms" was **not instrumented**. | implementation §6.2 | Missing check; cannot be claimed as met. |
| D-R4-03 | The passing 1 MiB repeated-paragraph result peaked at **448.1 ms** against a 500 ms ceiling (~10% margin), single run, this machine only; medians 348.8 ms. | `evidence/r4/e2e.log` | Thin margin; timing variance across runs/hardware is unquantified. |
| D-R4-04 | No SAST engine, secret-history scanner, container/IaC scanner or SBOM tool installed; no DAST possible (no authorized runnable target, and external targets are prohibited). | §6.2–6.3 | Coverage gap, explicitly not a clean SAST result. Security review remains mandatory and independent of this report. |
| D-R4-05 | CSP exists only as a meta element; `frame-ancestors` is not expressible there. | §6.4 | Hosting-time header requirement; no hosting authorized, so nothing to remediate now. |
| D-R4-06 | Build reproducibility proven only from the existing `node_modules`; fresh `npm ci` not run. | §4 | Reproducibility claim is bounded; a CI/clean-machine run remains unproven. |
| D-R4-07 | `input-hashes.txt` `WORK_ITEM.md` entry is stale after the 10:55 document update. | §2.1 | Documentation drift only; source/test bytes bound by the manifest. Coordinator should record the current WORK_ITEM hash when sealing this round. |
| D-R4-08 | Artifact identity is a digest only; no signature/attestation, no pipeline provenance. | §4 | Acceptable for local-only scope; would need strengthening before any real delivery. |

DevOps raises no BLOCKER/IMPORTANT severity of its own — that vocabulary belongs to Security. D-R4-01 is the material product-level risk that QA and the Human Product Lead must dispose of.

## 9. Missing checks (explicit)

1. Independent QA execution of unit, browser, security and performance suites against `8afc6a3` — not performed here.
2. Unique-content 1 MiB performance measurement beyond the developer's single diagnostic; repeat runs, variance, and other hardware/browsers.
3. The 100 ms input-to-editor-display budget.
4. SAST (Semgrep/CodeQL-class), secret scanning with history and entropy, container/IaC scanning, SBOM generation, license policy, DAST.
5. Fresh-environment `npm ci` build and cross-platform determinism.
6. Server-delivered CSP headers, TLS, hosting, monitoring — none applicable without an authorized deployment.
7. Git-level revision verification — routed to Implementation, not performed by DevOps.

## 10. Cleanup, rollback and deployment state

- `dist/` was rebuilt twice from source and ends byte-identical to the pre-existing artifact; no tracked file changed. `dist-test/`, `test-results/` and `.bench-opt.mjs` were preserved untouched.
- No server, browser or background process was started or left running; `ps` check clean. Temporary `/tmp` scan files are not referenced by any product artifact.
- `node_modules/` and `package-lock.json` unmodified (mtimes predate this task).
- Rollback: nothing to roll back. Deleting `dist/` and rebuilding is sufficient if desired.
- **Deployment: none. Environment: NOT PROVISIONED (local build only). Remote pipeline: none. CI/IaC changes: none required, none made.**

## 11. Handoff

**To QA** — verify the exact bytes bound by `source-test-manifest.txt`, at commit `8afc6a3` as supplied. Local environment for the suite: `npm run test:e2e` starts its own webServer (`npm run build && npm run build:test && npm run preview:test`) on loopback `127.0.0.1:4173`, which rebuilds `dist/` and `dist-test/`; the test build contains the acceptance seam, the production build does not. Priority checks: a mostly-unique 1 MiB fixture against FR-03/NF-05, the 100 ms editor-display budget, and confirmation that the 500 ms repeated-fixture result reproduces on a second run. Note D-R4-01 remains an open failure, not a pass.

**To Security** — use `evidence/devops-r4/` (paths/hashes in `artifact-set-digest.txt`): 0 dependency advisories, clean regex secret scan, no SAST engine, CSP meta-only. Design areas needing judgment: block splitting/memoised fragments, the `WeakSet` pre-validation shortcut, and the href/allowlist boundary. Restate the accepted same-reviewer limitation.

**To Coordinator** — record this report's path and hash, the current `WORK_ITEM.md` hash (`52ce2d36…`), the reviewed implementation commit `8afc6a3` and the artifact set digest `8a38c188…`. This report supplies no acceptance, release or deployment approval.

## 12. Evidence index

All under `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/`; full list with hashes in `artifact-set-digest.txt` (not self-hashed; every listed file's digest is included there). Principal files:

```text
environment.txt                 62832835…
build-1.log                     2063f622…
build-2.log                     d4869a86…
dist-digests-build1.txt         8a38c188…
dist-digests-build2.txt         8a38c188…
reproducibility.txt             b14e9235…
artifact-checks.txt             c89df574…
dependency-audit.json           b4a2a855…
dependency-audit-prod.json      b4a2a855…
dependency-audit-summary.txt    96ba2ec7…
dependency-inventory.txt        2382ffd4…
runtime-dependency-versions.txt 4b6eb9a5…
secret-scan.txt                 c8a02172…
static-api-inventory.txt        60df517a…
source-test-manifest.txt        0f7ffc00…
fixture-recompute.txt           1a69296c…
evidence-crosscheck.txt         338abcb3…
unit-reproduction.log           a6eac589…
cleanup.txt                     95c2d58f…
```

Report SHA-256 is returned with the handoff (a file cannot contain its own digest).
