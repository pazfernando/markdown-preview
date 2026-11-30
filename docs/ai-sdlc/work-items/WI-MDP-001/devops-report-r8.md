# WI-MDP-001 — DevOps local environment, build and scans report (r8)

Date: 2026-11-27. Role: `ai-sdlc-devops`. Observed runtime/model: **`nan/deepseek-v4-flash`** (configured default; no override, no configuration change); host `fernando-OC`; Node v24.22.2. No descendant agent was dispatched.

Scope: **bounded local environment, build and scan evidence only** for the HD-MDP-12 (editor-display 500 ms; preview 500 ms; 256 KiB = 262,144 bytes) test/README revision. This report is **not** an independent QA verdict, **not** a Security verdict, **not** human acceptance and **not** release/deployment authorization. DevOps issues no PASS/FAIL verdict; the items below are observations and gaps for QA, Security and the Human Product Lead. No performance assumption is made and no known failure is converted into a pass.

## 1. Authority, binding and recovery context

- Owner instruction **HD-MDP-12** (`owner-decisions.md` SHA-256 `0986884c1685b775dac85e2c96b35d963f85cc6dd9c94ef9f61053edb3b2b036`): input-to-editor display 100 → **500 ms**; preview remains **500 ms**; retain 256 KiB, 1 s file processing, 2 s fail-closed, 375 × 812 / 4× CPU and all semantics/security/accessibility. Existing architecture only; no prototype or redesign.
- Requirements revision **r7**: `requirements.md` SHA-256 `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`, independently reviewed **PASS** in `requirements-review-r7.md` SHA-256 `3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba`, bound only to that r7 hash. Both re-hashed on disk during this run.
- Implementation evidence read: `implementation-correction-r8.md` SHA-256 `5e040286c1e0009ec934c950854d07289a661085c202399a49035f3ec39dbbd4`; predecessor `devops-report-r7.md` SHA-256 `7406df8882744d0439196792bf62073fe9834d85b17fe13db18dd082c18c8b98`.
- This run is the **single bounded recovery** of the existing authorized r8 DevOps task after a provider timeout. `devops-report-r8.md` and `evidence/devops-r8/` were confirmed absent before writing; nothing from an earlier devops-r8 attempt existed to preserve or duplicate. All existing implementation evidence was **hashed and re-verified**, not regenerated.

Not performed, per the boundaries carried by the handoff: any Git/`.git`/GitHub/provider command; any remote, push, PR, tag, release, hosting or deployment; credential flow or login; dependency installation or upgrade; application/test/config edit; prototype or redesign; DAST or any request carrying document content; external send. No CI/IaC file was created or changed — none is required for a local-only scope with no hosting authority. **No prerequisite was missing and no blocker was hit.**

## 2. Inputs reviewed and hashes verified on disk

Computed with `sha256sum` in this run; every declared value matched.

| Input | SHA-256 verified | Declared match |
| --- | --- | --- |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` | ✔ dispatch |
| `requirements.md` (r7) | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` | ✔ dispatch |
| `requirements-review-r7.md` (PASS) | `3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba` | ✔ dispatch |
| `implementation-correction-r8.md` | `5e040286c1e0009ec934c950854d07289a661085c202399a49035f3ec39dbbd4` | ✔ dispatch |
| `owner-decisions.md` | `0986884c1685b775dac85e2c96b35d963f85cc6dd9c94ef9f61053edb3b2b036` | ✔ HD-MDP-12 binding |
| `scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` | ✔ |
| `GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` | ✔ |
| `PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` | ✔ |
| `PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` | ✔ |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` | ✔ |
| `devops-report-r7.md` | `7406df8882744d0439196792bf62073fe9834d85b17fe13db18dd082c18c8b98` | ✔ predecessor |
| `WORK_ITEM.md` | `bb29b2fe2d91dee907818d2318c55106cd0a579cdbc3331a50f50425c3ab4c3f` | see §2.1 |

The product context declares `skills: []` explicitly; no skill was selected, installed or claimed. The declared requirements reviewer `ai-sdlc-security` and its accepted same-reviewer limitation (the same agent later performs the Security gate, so that verdict is not independent of its own requirements advice) carry forward and are restated here.

### 2.1 One documented drift, explained rather than smoothed

`implementation-correction-r8.md` §9 records `WORK_ITEM.md` on disk as `ef6989ce…` at implementation time. The current file is `bb29b2fe…`. The difference is a Coordinator append (the `r8 implementation evidence checkpoint`) written **after** the implementation evidence, not a source change. The r8 implementation source/test manifest still verifies **35/35 OK** (§5), so source/test identity is intact; only the governance document moved. Recorded here rather than rewritten.

## 3. Reviewed revision (handoff identity, not re-proved by DevOps)

| Fact | Value | Source |
| --- | --- | --- |
| Root | `/home/pazfernando/projects/markdown-preview` | handoff; path used for every command |
| Branch | `feat/wi-mdp-001` | Implementation/Coordinator handoff |
| Implementation (test/README) commit | `c384d97dfa014425479f19aa10e9b9e6d87a9156` | handoff + implementation record §3 |
| Evidence HEAD | `5d35b1af223cb4ab917be6f94ec5ddfd8c536677` | handoff |
| Base | `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` | handoff |
| Remote | none | predecessor preflight (DevOps executed no Git) |

DevOps executed **no Git or `.git` command**; Git-level re-proof must be requested through Implementation's OpenCode ACP route. The Git-free manifest in §5 independently binds the exact bytes DevOps examined.

## 4. Verified change scope (Git-free)

Comparing the r8 implementation manifest against the predecessor r7 manifest byte-for-byte:

- **All 11 `src/*.ts` files are hash-identical to r7** — parser, sanitiser, allowlist, link policy, CSP, pre/post-insertion validation, fail-closed deadline and accessibility surface are unchanged, matching the declared scope.
- Changed: `README.md`, `tests/e2e/helpers.ts`, `tests/e2e/performance.spec.ts`.
- New: `tests/e2e/clipboard.spec.ts`.
- Everything else (build config, dependency manifests, other tests) is unchanged.

The change is exactly the declared test/README alignment: 100 → 500 ms display assertions, explicit display assertions added to the 100 KiB / 256 KiB paste and 256 KiB typing tests (closing the r7 paste-display coverage gap), a real trusted-clipboard test added, and the mostly-unique preview `test.fail` retained because it still misses.

## 5. Build reproduction and deterministic artifact identity

Commands from the repository root (`npm run build` = `tsc --noEmit` then `vite build`):

```text
npm run typecheck   # log: evidence/devops-r8/typecheck.log
npm run test:unit   # log: unit-reproduction.log
npm run build       # build 1 — build-1.log
npm run build       # build 2 — independent repeat — build-2.log
```

Results (raw logs in `evidence/devops-r8/`):

- **typecheck exit 0**, clean (0.35 s).
- **unit 6 files / 113 tests passed**, exit 0 (3.65 s) — build sanity only, not independent QA.
- **Both builds exit 0**; 33 modules transformed; built in 88 ms and 90 ms; only three delivery files; no sourcemaps; no test-hooks chunk.
- **Build 1 == Build 2 == pre-existing `dist/` left by the Implementation e2e webServer** — content-deterministic on this host/toolchain.

Artifact identity (product version `0.1.0`):

| File | SHA-256 |
| --- | --- |
| `dist/assets/index-Bz451nN2.js` | `94ed0d7fe51018c650c07746ab98ffe98d786c04bcf4f2dbf1fd59c093b9aac1` |
| `dist/index.html` | `764d00e9cb9d0b9ea17d7227dca95b93419ffd65f9d20f66dbb39c57759ab828` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` (byte-identical to `public/styles.css`) |

- **Artifact set digest**: `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` — SHA-256 over the sorted per-file digest lines (`artifact-set-lines.txt`).
- **The artifact set is byte-identical to the r7 artifact set** (`d34e0bc1…`), consistent with `src/` being unchanged and no dependency change; only tests/README changed.
- Bundle 141,235 bytes (141.23 kB, gzip 57.47 kB).
- Environment identity: **local-only, NOT PROVISIONED** — Linux Mint 22.3 / kernel `7.0.0-43-generic` x86_64, AMD Ryzen 7 7730U (16 threads); Node v24.22.2; npm 11.19.1; TypeScript 7.0.2; Vite 8.4.0; Vitest 5.1.2; Playwright 1.65.1; Chromium 159.0.8154.6 (`chromium-1255`).

Limits: reproduced against the existing lockfile-consistent `node_modules`; **no fresh `npm ci` install was executed** (installation outside this task's authority). `npm ci --dry-run` exits 0 and the lockfile carries 128/128 `integrity` entries (lockfileVersion 3). Determinism is **not** claimed across platforms, Node/npm versions or dependency resolutions; a clean-machine CI run remains unproven.

## 6. Local scans (executed)

### 6.1 Dependency vulnerabilities — executed

| Check | Result |
| --- | --- |
| `npm audit --json` | exit 0; **0** vulnerabilities (info/low/moderate/high/critical all 0) across 128 packages |
| `npm audit --omit=dev --json` | exit 0; identical 0-vulnerability report |
| `npm ls --all` | exit 0; only normal `UNMET OPTIONAL DEPENDENCY` entries (69, for other platforms/peers); no missing/invalid/extraneous |
| `npm ci --dry-run` | exit 0 (no install performed) |
| Lockfile integrity | 128/128 packages carry `integrity`; lockfileVersion 3 |

Registry metadata only; **no document content** transmitted. Runtime dependencies and licences unchanged from r7: `markdown-it@15.0.3` (MIT), `dompurify@3.5.0` (MPL-2.0 OR Apache-2.0), plus MIT/BSD transitives. Both runtime packages are bundled at build time; no CDN. **No licence-compliance policy, SBOM attestation or reachability analysis was produced** — this is a registry-advisory audit, not a full SCA gate.

### 6.2 Secret patterns — executed (regex-only)

Scope: `src`, `tests`, `public`, `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`, `playwright.config.ts`, `README.md`, `AGENTS.md`, `docs/ai-sdlc`, excluding `node_modules`, `dist`, `dist-test`, `test-results` and evidence directories. Patterns: AWS access-key ID (`AKIA`/`ASIA`), GitHub tokens (`ghp_`/`gho_`/`ghs_`/`ghu_`, `github_pat_`), Slack tokens, PEM private-key header, Google API key, generic `password|passwd|api_key|access_token|auth_token|client_secret|private_key = "<8+ chars>"`. Matched values were never printed.

Result: patterns 1–5 (AWS, GitHub, Slack, PEM, Google) returned **0 matches**. Pattern 6 (generic assignment) returned **2** matches, both in prior DevOps reports (`devops-report-r7.md:131`, `devops-report-r4.md:119`) where the *pattern list itself* is prose — inspected and confirmed **not credentials**. No hit in `src`, `tests`, `public`, configuration or the current work-item documents.

Limits: working tree only. `gitleaks` and any Git-history scan are unavailable (tool absent); no entropy detection or third-party baseline. **A clean working-tree result does not prove absence of secrets in history.**

### 6.3 Static security / SAST — partial (no SAST engine installed)

Present-tool check: `semgrep`, `trivy`, `osv-scanner`, `gitleaks`, `eslint`, `shellcheck`, `hadolint`, `syft`, `cosign` — **all NOT INSTALLED** (installing is outside authority). Bounded substitutes executed as **evidence, not a SAST pass**:

- **Dangerous-API inventory** over `src` + `public`: `innerHTML` **2** occurrences only — `src/preview-controller.ts:170` (detached staging `div`) and `:204` (test helper serialising a clone). Zero `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function`, `createContextualFragment`, `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, `localStorage`, `sessionStorage`, `indexedDB`, `window.open`, `location.assign/replace`, `document.cookie`, `postMessage(`.
- **Type suppression / residue**: 0 `as any`, `: any`, `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error`, `console.*`, `debugger`, TODO/FIXME/XXX/HACK in `src`; 0 skipped/focused tests. `tsc --noEmit` clean under `strict`.
- Boundary presence is unchanged by this correction (`src/` byte-identical): allowlist tag/attribute sets, `FORBID_TAGS`/`FORBID_ATTR`, href policy (absolute http(s) or same-document fragment), `rel`/`referrerpolicy` enforcement, post-insertion violation check with immediate clear. **Security must still judge these mechanisms independently; DevOps does not.**

Evidence: `static-api-inventory.txt`.

### 6.4 Built-artifact checks — executed

- CSP `<meta http-equiv="Content-Security-Policy">` present in `dist/index.html`: `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'none'; font-src 'none'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; worker-src 'none'; manifest-src 'none'; form-action 'none'; base-uri 'none'` — **no** `unsafe-inline`, **no** `unsafe-eval` in the policy (the single textual occurrence of those words is the source comment above the tag).
- 0 inline `<script>` blocks without `src`, one external module script, 0 inline `style=` attributes, 0 sourcemaps, 3 files only, 0 external `http(s)` URLs in `index.html`.
- Production bundle: 0 `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, `localStorage`, `sessionStorage`, `indexedDB`, `eval(`, `new Function`; 0 `__mdpTest`/`test-hooks` markers (test bridge confined to `dist-test`, not a delivery artifact). `innerHTML` appears 5 times inside bundled libraries/app output (expected DOM manipulation).
- Only `http://www.w3.org/…` namespace constants appear as URL strings; the exact 256 KiB rejection string is present.

Evidence: `artifact-checks.txt`.

## 7. Test evidence: reproduced vs. not reproduced

- **Reproduced (build sanity only):** `npm run test:unit` → 6 files / 113 tests passed, exit 0. Not independent QA.
- **Not reproduced:** `npm run test:e2e` — QA owns it. The implementation's raw `evidence/r8/e2e.log` and `e2e.json` were re-read and cross-checked instead.
- **Accounting verified from `e2e.json`:** 55 test entries = **54 expected/passed (genuine passes) + 1 expected/failed (executed expected-gap failure)**; 0 unexpected failures, 0 unexpected passes, 0 skipped. Playwright's summary line reads `55 passed` because the single `test.fail` gap test **passed by failing as expected** — that is the expected-failure inversion, **not** 55 genuine passes and **not** compliance. The earlier `expected`/`failed` status is explicitly not a pass.
- The single gap is the mostly-unique 256 KiB preview test; its `test.fail` annotation would turn into a suite failure if the criterion were met, so it cannot silently outlive the defect.
- The r7 paste-display coverage gap (D-R7-03) is **closed by the changed test bytes**: the 100 KiB paste, 256 KiB paste and 256 KiB typing tests now each assert display `< 500 ms`, and the previously masked single-typing display test is a normal passing test at 500 ms.
- Trusted clipboard paste is now executed: `clipboard.spec.ts` reports 1 real input event, display 55.5 ms, preview 235.2 ms, `validated`, 262,144 characters.

These are developer executions, not QA.

## 8. Observed measurements at the 256 KiB ceiling (re-read from implementation run)

Profile: Chromium 159.0.8154.6, 375 × 812, 4× CPU throttling, clean page, assets loaded. Single-machine developer measurements.

| Criterion / fixture | Observed | Budget | Observation |
| --- | --- | --- | --- |
| Trusted clipboard paste 256 KiB: display / preview | 55.5 / 235.2 ms | ≤ 500 ms | within budget |
| NF-05 repeated 256 KiB paste (20 edits): preview median / max | 299.6 / 384.3 ms | ≤ 500 ms | within budget, thin margin (~23% on max) |
| NF-05 repeated 256 KiB paste: display median | 187.1 ms | ≤ 500 ms | within budget |
| NF-05 repeated 256 KiB typing (20 edits): preview median / max; display median | 99.8 / 140.9 ms; 116.4 ms | ≤ 500 ms | within budget |
| NF-05 100 KiB paste: preview max / display median | 180.9 / 71.9 ms | ≤ 500 ms | within budget |
| NF-05 1 KiB paste: preview max / display median | 38.8 / 5.6 ms | ≤ 500 ms | within budget |
| Mostly-unique 256 KiB preview | **1,172.4 ms** (`validated`) | ≤ 500 ms | **misses by >2×** (recorded-gap test) |
| Mostly-unique 256 KiB completeness | 2,321 paragraphs, complete | semantics | complete |
| MDP-02 single 256 KiB render | 383.3 ms | ≤ 500 ms | thin margin |
| MDP-03 file load 1 KiB / 100 KiB / 256 KiB | 2.1 / 9.7 / 40.8 ms | ≤ 1,000 ms | within budget |
| Fail-closed, never-completing render | **2,001.7 ms in page** (2,296 ms wall) | ≤ 2,000 ms | **literal overshoot** (§9) |
| Fail-closed, injected slow insertion | **2,112.1 ms in page** (2,119 ms wall) | ≤ 2,000 ms | **literal overshoot** (§9) |

DevOps does **not** inherit a "pass" label for the two fail-closed rows: the deadline mechanism fires and the post-insertion re-check clears output, but literal "within 2 seconds" is not demonstrated by these samples.

## 9. Findings and gaps (observations, not acceptance verdicts)

| ID | Observation | Evidence | Consequence / owner |
| --- | --- | --- | --- |
| D-R8-01 | **Mostly-unique 256 KiB preview misses FR-03/NF-05**: 1,172.4 ms against 500 ms. Validated, complete and within the fail-closed path, but the criterion is missed. | `evidence/r8/e2e.log:67–69`; §8 | Open acceptance risk, **not a pass**. QA must reproduce on the exact bytes; Human Product Lead decides. |
| D-R8-02 | **Fail-closed literal timing exceeds 2,000 ms in page**: 2,001.7 ms (never-completing) and 2,112.1 ms (slow insertion). The mechanism works; literal ≤ 2 s is not demonstrated. | `e2e.log:90,92`; §8 | QA must distinguish "deadline fired / output cleared" from "surfaced within 2,000 ms". |
| D-R8-03 | **Display coverage gap (r7 D-R7-03) is closed** by the changed test bytes: display `< 500 ms` now asserted on 1 KiB, 100 KiB and 256 KiB paste plus 256 KiB typing; masked single-typing test now normal. | `tracked-change-diff.txt`; §7 | Coverage observation only; developers' executions, QA re-verifies. |
| D-R8-04 | Thin headroom on the repeated 256 KiB paste preview: max 384.3 ms (23% under 500 ms), MDP-02 383.3 ms; single machine, one run each. Variance unquantified. | §8 | A QA second run is warranted. |
| D-R8-05 | Fixture arithmetic clarification: `repeatParagraphs(262144)` = 3,318 full 79-byte paragraphs + a 22-byte truncated tail → **3,319 split segments, 2 distinct strings** (r7 recorded "3,318 blocks, 1 distinct"). Eligibility unaffected: repeated path memoisation-eligible; mostly-unique = 2,321 segments, 2,321 distinct, **not** eligible. | `fixture-recompute.txt` | Documentation precision only; no measurement or criterion change. |
| D-R8-06 | No SAST engine, secret-history scanner, container/IaC scanner, SBOM or licence-policy tool installed; no DAST possible (no authorized externally reachable target; external targets prohibited). | `environment.txt`, §6 | Coverage gap, explicitly **not** a clean SAST result. Security review remains mandatory and independent. |
| D-R8-07 | CSP is meta-only; `frame-ancestors` and response-header hardening need a host. | §6.4 | Hosting-time requirement; no hosting authorized. |
| D-R8-08 | Build reproducibility proven only from the existing `node_modules`; no fresh `npm ci`, no cross-platform determinism. Artifact identity is a digest only — no signature/attestation/pipeline provenance. | §5 | Bounded local-only claim; needs strengthening before real delivery. |
| D-R8-09 | `WORK_ITEM.md` on disk is `bb29b2fe…`, while the implementation report recorded `ef6989ce…`; the difference is a Coordinator append after implementation evidence. Source/test manifest still 35/35. | §2.1 | Documentation drift only; Coordinator should record the current hash when sealing r8. |

DevOps raises no BLOCKER/IMPORTANT severity of its own — that vocabulary belongs to Security. D-R8-01 and D-R8-02 are the material product-level issues QA and the Human Product Lead must dispose of; **neither is waived**.

## 10. Missing checks (explicit)

1. Independent QA execution of unit, browser, security and performance suites against `c384d97` — not performed here.
2. Independent repeat of the mostly-unique 256 KiB preview and fail-closed literal timing.
3. SAST (Semgrep/CodeQL-class), secret scanning with Git history and entropy, container/IaC scanning, SBOM, licence policy, DAST (D-R8-06).
4. Fresh-environment `npm ci` build and cross-platform determinism (D-R8-08).
5. Server-delivered CSP headers, TLS, hosting, monitoring — inapplicable without an authorized deployment.
6. Git-level revision verification — routed to Implementation, not performed by DevOps.
7. Any performance conclusion beyond the samples in §8 — none is drawn.

## 11. Cleanup, rollback and deployment state

- `dist/` was rebuilt twice and ends byte-identical to the implementation artifact; no tracked source/test byte changed (manifest 35/35 OK).
- `dist-test/`, `test-results/`, `.bench-opt.mjs`, `.openclaw/` and `node_modules/` were **not** touched or deleted (mtimes still predate this run, see `preservation.txt`); `package-lock.json` unmodified (`c93c4460…`).
- No server, browser or background process was started or left running (process check clean).
- Rollback: nothing to roll back; deleting `dist/` and re-running `npm run build` is sufficient.
- **Deployment: none. Environment: NOT PROVISIONED (local build only). Remote pipeline: none. CI/IaC changes: none required, none made. No artifact published, signed or promoted.**

## 12. Handoff

**To QA** — verify exactly the bytes bound by `evidence/r8/source-test-manifest.txt` (35/35 re-verified here) at code `c384d97`, evidence HEAD `5d35b1af…`. The suite's own webServer runs on loopback `127.0.0.1:4173`. Priority checks: (a) mostly-unique 256 KiB preview against FR-03/NF-05 (D-R8-01); (b) whether fail-closed values are "deadline fired" or literal ≤ 2 s (D-R8-02); (c) re-run the new trusted-clipboard test and the newly asserted display budgets; (d) thin-margin repeat run (D-R8-04). Note Playwright's `55 passed` is 54 genuine + 1 expected-gap inversion (§7).

**To Security** — use `evidence/devops-r8/`: 0 dependency advisories (128 deps, registry metadata only), clean regex secret scan with two documentation false positives, **no SAST engine**, CSP meta-only with no `unsafe-inline`/`unsafe-eval`, no network/storage/eval APIs in `src` or the bundle, test bridge absent from `dist`, `src/` byte-identical to the previously reviewed r7 source. Restate the accepted same-reviewer limitation.

**To Coordinator** — record this report path/hash, the current `WORK_ITEM.md` hash (`bb29b2fe…`), reviewed implementation code `c384d97dfa014425479f19aa10e9b9e6d87a9156`, artifact set digest `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` (identical to r7), and environment identity `local-only / NOT PROVISIONED`. This report supplies **no** acceptance, release or deployment approval and no performance pass.

## 13. Evidence index

All under `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/`; per-file digests in `hashes.txt` (excluding itself).

```text
environment.txt                 host, toolchain, observed model, git-free note
dist-preexisting-digests.txt    artifact left by the implementation round
dist-digests-build1.txt         per-file digests, build 1
dist-digests-build2.txt         per-file digests, build 2
artifact-set-lines.txt          sorted per-file digest lines
artifact-set-digest.txt         artifact set digest (d34e0bc1…)
typecheck.log                   standalone tsc --noEmit
unit-reproduction.log           unit suite sanity run (6 files / 113 tests)
build-1.log / build-2.log       two production builds
dependency-audit.json           npm audit, full tree
dependency-audit-prod.json      npm audit, --omit=dev
dependency-inventory.txt        npm ls --all
lockfile-consistency.txt        npm ci --dry-run
secret-scan.txt                 regex-only secret scan (values never printed)
static-api-inventory.txt        dangerous-API and residue inventory
artifact-checks.txt             CSP, inline assets, bundle tokens, test bridge
fixture-recompute.txt           262,144/262,145 fixture arithmetic
manifest-verify.txt             r8 source/test manifest re-verify
preservation-src.txt            src/ identity vs r7 and file-level change set
preservation.txt                manifest re-verify, drift, scratch preservation, process check
```
