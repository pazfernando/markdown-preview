# WI-MDP-001 — DevOps local environment, build and scans report (r9)

Date: 2026-11-27 (America/Bogota; UTC timestamps inside the logs). Role: `ai-sdlc-devops`.
Observed runtime/model: **`nan/deepseek-v4-flash`** — the configured default, with no model override and
no configuration change. Host `fernando-OC`; Node v24.22.2. No descendant agent was dispatched.

This is **bounded local environment/build/scan evidence** for the HD-MDP-13 revision
(preview 2,000 ms; editor display 500 ms; 256 KiB = 262,144 bytes inclusive; file 1 s;
fail-closed 2 s; 375 × 812 at 4× CPU). It is **not** an independent QA verdict, **not** a Security
verdict, **not** human acceptance and **not** release or deployment authorization. DevOps issues no
PASS/FAIL verdict. The known blocked-thread insertion gap is recorded as a gap and is **not converted
into a pass** anywhere in this report.

## 1. Authority and binding inputs

- Owner instruction **HD-MDP-13** (`owner-decisions.md` SHA-256
  `7f8ac4631fe18527498658c4470a0e43d9fb2ef884bb641a9b1d6f522dc285ca`): live-preview budget
  raised to **2,000 ms only**; input-to-editor display stays **500 ms** (HD-MDP-12); ceiling stays
  **262,144 raw bytes inclusive** (reject at 262,145); file 1 s; fail-closed 2 s; profile unchanged.
- Requirements revision **r8**: `requirements.md` SHA-256
  `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`, re-hashed on disk in this
  run (unchanged). Exact-r8 independent review by the declared reviewer `ai-sdlc-security` is
  **PASS**, `requirements-review-r8.md` SHA-256
  `3e3906979f7d53f96068151c6df6a51b600458b565ec66f66cda9fa98a821da0`, re-hashed unchanged.
- Product context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256
  `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; declared `skills: []` —
  no skill was selected, installed or claimed.
- Approved scope `docs/ai-sdlc/scope-2026-11-26.md` SHA-256
  `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60`.
- Architecture and assumptions carried unchanged (HD-MDP-02/06, HD-MDP-11/12/13;
  `ASSUMPTIONS-FOR-APPROVAL.md` `751d2b41…4bf7`). No prototype, redesign, new dependency or
  architecture change exists in this revision.
- Implementation input: `implementation-correction-r9.md` SHA-256
  `d953acf7d79fec5e6cf03ab801176a027bcd2fd1bdb830144c8c53773fd896b4`; its whole evidence directory
  `evidence/r9/` re-verified by `sha256sum -c hashes.txt` — **22/22 entries OK** (the 21 listed
  files in `evidence/r9/`, i.e. all except `hashes.txt` itself, plus `implementation-correction-r9.md`).
- Predecessor comparison: `devops-report-r8.md` SHA-256
  `7c7818aed466e8aa0c70f53810bd2174ea5fce159773b779e2e3b9f1dad9f58f` (preserved, not rewritten).
- `evidence/devops-r9/` was **absent before this run** (absent from the authoritative preflight's
  untracked list and from an on-disk listing). Nothing earlier existed to preserve or duplicate.

Boundaries observed: **no Git or `.git` command executed by DevOps** (Git identity comes from the
handoff and the Implementation preflight); no remote, push, PR, tag, release, hosting or deployment;
no credential flow or login; no dependency installation or upgrade; no application/test/config edit;
no DAST; no request carrying document content; no external send. No CI/IaC file was authored, and
none is required for a local-only scope with no hosting authority.

## 2. Inputs re-hashed in this run

Computed with `sha256sum` from the repository root; every value matched its declared source.

| Input | SHA-256 | Match |
| --- | --- | --- |
| `PRODUCT_CONTEXT.md` | `b17b146a…6b46ff6d` | ✔ dispatch |
| `requirements.md` (r8) | `d71c3f4b…b6ed3245` | ✔ dispatch |
| `requirements-review-r8.md` | `3e390697…98a821da0` | ✔ dispatch |
| `implementation-correction-r9.md` | `d953acf7…7fd896b4` | ✔ dispatch |
| `owner-decisions.md` | `7f8ac463…5dc285ca` | ✔ HD-MDP-13 binding |
| `scope-2026-11-26.md` | `7c42d58d…7f627f60` | ✔ |
| `GLOSSARY.md` | `340e59a2…a7814923` | ✔ |
| `PRODUCT_CONSTRAINTS.md` | `d6bb8963…e4d82580` | ✔ |
| `PROJECT.md` | `ec940cf9…c3242ad1` | ✔ |
| `AGENTS.md` | `39be8930…c10840ba4` | ✔ |
| `ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41…b434bf7` | ✔ |
| `devops-report-r8.md` | `7c7818ae…dad9f58f` | ✔ predecessor |
| `WORK_ITEM.md` | `d600c13b7c52c4a6c0964ca1167329c84fb6fa9860ccafcbd3a48dcfd69d9311` | see §2.1 |

### 2.1 One documented drift, explained rather than smoothed

`implementation-correction-r9.md` §9 records `WORK_ITEM.md` as `b18e5578…9f25` at implementation
time. The current file is `d600c13b…9311`. The difference is the Coordinator's
`r9 developer delivery and independent verification checkpoint` appended after the implementation
evidence — a governance append, not a source change. The implementation source/test manifest still
verifies **36/36 OK** (§5), so source/test identity is intact. Recorded, not rewritten.

## 3. Reviewed revision (handoff identity, not re-proved by DevOps)

| Fact | Value | Source |
| --- | --- | --- |
| Root | `/home/pazfernando/projects/markdown-preview` | handoff; used for every command |
| Branch | `feat/wi-mdp-001` | Implementation/Coordinator handoff |
| Code/test/docs commit | `ae274c5e32c32ad8bbb70a36693d2798876f6553` | handoff + implementation record §3 |
| Evidence HEAD | `d4f95850d50739961d6b879160d4ca5ffec7ea41` | handoff |
| Base | `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` | authoritative preflight |
| Remote | none | preflight (`git remote -v` empty) |

The Git-free manifest in §5 independently binds the exact bytes DevOps examined; Git-level re-proof
must be requested through Implementation's OpenCode ACP route.

## 4. Verified change scope (Git-free)

Comparing the r9 implementation manifest against the r8 manifest line by line
(`tracked-change-diff.txt`):

| File | r8 → r9 |
| --- | --- |
| `src/app.ts` | changed (`WATCHDOG_LEAD_MS` + comments) — **the only `src/` change** |
| `tests/e2e/performance.spec.ts` | changed (2,000 ms assertions; annotation removed) |
| `tests/e2e/rendering.spec.ts` | changed (2,000 ms assertions) |
| `tests/e2e/clipboard.spec.ts` | changed (preview 2,000 ms, display 500 ms) |
| `tests/e2e/resilience.spec.ts` | changed (separate render-start→render-error clock) |
| `README.md` | changed (current targets and gap wording) |
| `AGENTS.md` | now included in the manifest (bytes unchanged; `39be8930…` in both rounds) |

All other `src/` files, `index.html`, `public/`, build config and the dependency manifests are
hash-identical to r8; `package-lock.json` is `c93c4460…94ed5` unchanged. This matches the declared
scope exactly and confirms no sanitizer, allowlist, link-policy, CSP, ceiling or dependency change.

## 5. Build reproduction and deterministic artifact identity

Commands from the repository root:

```text
npm run typecheck     # evidence/devops-r9/typecheck.log
npm run test:unit     # evidence/devops-r9/unit-reproduction.log (build sanity, not QA)
npm run build         # build-1.log
rm -rf dist && npm run build   # build-2.log — independent repeat
```

Results (raw logs in `evidence/devops-r9/`):

- **typecheck exit 0**, clean.
- **unit 6 files / 113 tests passed**, exit 0 (3.70 s).
- **Build 1 and Build 2 exit 0**; 33 modules transformed; 95 ms / 87 ms; three delivery files; no
  sourcemaps; no test-hooks chunk.
- **Build 1 == Build 2 == the Implementation artifact** — byte-identical digests, and the computed
  artifact-set digest equals the implementation's value.

| File | SHA-256 |
| --- | --- |
| `dist/assets/index-cAvYaL3f.js` | `f65cd7ac061bc8f6f2f743ebde228d631881c649ddd2ff37ea39bf931e238c9d` |
| `dist/index.html` | `f45bd233276351cf322ee78f2770d7bcd099a03677798b0d1a2b15bf33bf1048` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` (byte-identical to `public/styles.css`) |

- **Artifact set digest**: `b76b7a36b6f408f2ea32668bb3010199728e059965ba8087f16977d709688450`
  (SHA-256 over the sorted per-file digest lines; `artifact-set-lines.txt` → `artifact-set-digest.txt`).
  It differs from r8's `d34e0bc1…` only because `src/app.ts` changed, as expected.
- Bundle 141.22 kB (gzip 57.46 kB), version `0.1.0`.

**Environment identity: local-only, NOT PROVISIONED** — Linux Mint 22.3, kernel `7.0.0-43-generic`
x86_64, AMD Ryzen 7 7730U (16 threads); Node v24.22.2; npm 11.19.1; TypeScript 7.0.2; Vite 8.4.0;
Vitest 5.1.2; Playwright 1.65.1; Chromium `chromium-1255` (Chrome for Testing 159.0.8154.6).

Limits: reproduced against the existing lockfile-consistent `node_modules`; **no fresh `npm ci`
install was executed** (installation is outside this task's authority). `npm ci --dry-run` exits 0;
the lockfile has 128/128 `integrity` entries at lockfileVersion 3. Determinism is **not** claimed
across platforms, Node/npm versions or dependency resolutions; a clean-machine CI build remains
unproven.

## 6. Local scans (executed)

### 6.1 Dependency vulnerabilities — executed

| Check | Result |
| --- | --- |
| `npm audit --json` | exit 0; **0** vulnerabilities (info/low/moderate/high/critical all 0), 128 dependencies |
| `npm audit --omit=dev --json` | exit 0; identical 0-vulnerability report |
| `npm ls --all` | exit 0; only `UNMET OPTIONAL DEPENDENCY` entries for other platforms/peers |
| `npm ci --dry-run` | exit 0 (no install performed) |
| `npm sbom --sbom-format=cyclonedx` | exit 0; CycloneDX 1.5, 82 components (`sbom-cyclonedx.json`) |

Runtime licences (`runtime-licences.txt`): `markdown-it@15.0.3` MIT, `dompurify@3.5.0`
MPL-2.0 OR Apache-2.0, plus MIT/BSD/PSF transitives (`linkify-it`, `mdurl`, `entities`,
`punycode.js`, `uc.micro`, `argparse`, `@types/trusted-types`). Both runtime packages are bundled at
build time; no CDN. Registry/installed-tree metadata only; **no document content** transmitted.
**No licence-compliance policy or reachability analysis was performed** — this is a dependency
advisory audit plus a generated SBOM, not a full SCA gate.

### 6.2 Secret patterns — executed (regex-only, working tree)

Scope: `src`, `tests`, `public`, `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`,
`playwright.config.ts`, `README.md`, `AGENTS.md`, `docs/ai-sdlc` — excluding `node_modules`, `dist`,
`dist-test`, `test-results` and `evidence`.

AWS access-key ID, GitHub tokens, Slack tokens, PEM private-key header and Google API key:
**0 matches each**. Generic `password|api_key|access_token|client_secret|private_key = "<8+ chars>"`:
**3 matches**, all inside prior DevOps reports (`devops-report-r7.md:131`, `devops-report-r8.md:114`,
`devops-report-r4.md:119`) where the *pattern list itself* is prose — inspected and confirmed **not
credentials**. No hit in `src`, `tests`, `public`, configuration or current work-item documents.

Limits: working tree only. `gitleaks` and any Git-history scan are unavailable (tool absent); no
entropy detection or third-party baseline. **A clean working-tree result does not prove absence of
secrets in history.**

### 6.3 Static security / SAST — NOT AVAILABLE (explicit gap)

Present-tool check (`tool-inventory.txt`): `semgrep`, `trivy`, `osv-scanner`, `gitleaks`, `eslint`,
`shellcheck`, `hadolint`, `syft`, `cosign`, `grype`, `snyk`, `bearer`, `codeql` — **all NOT
INSTALLED**. Installing is outside this task's authority, so none was installed and no SAST pass is
claimed.

Bounded substitutes executed as **evidence, not a SAST result** (`static-api-inventory.txt`):

- Dangerous-API inventory over `src` + `public`: `innerHTML` **2** occurrences only
  (`src/preview-controller.ts:170` detached staging `div`; `:204` test helper serialising a clone).
  Zero `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function`,
  `createContextualFragment`, `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`,
  `localStorage`, `sessionStorage`, `indexedDB`, `window.open`, `location.assign/replace`,
  `document.cookie`, `postMessage(`.
- Residue: 0 `as any`, `: any`, `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error`, `console.*`,
  `debugger`, TODO/FIXME/XXX/HACK in `src`; 0 skipped/focused tests. `tsc --noEmit` clean under
  `strict`.
- Boundary mechanisms exist in source and are unchanged byte-for-byte from r8 (allowlist tag/
  attribute sets, `FORBID_TAGS`/`FORBID_ATTR`, href policy, `rel`/`referrerpolicy`, post-insertion
  validator, immediate clear). **Security must judge these mechanisms independently; DevOps does not.**

### 6.4 Built-artifact checks — executed

- CSP meta present in `dist/index.html`:
  `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'none'; font-src 'none';
  connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none';
  worker-src 'none'; manifest-src 'none'; form-action 'none'; base-uri 'none'`.
  The policy contains **0** `unsafe-inline`/`unsafe-eval`; the single textual occurrence of those
  words in the file is the source comment above the tag.
- 1 external module script, **0** inline script blocks, 0 inline `style=` attributes, 0 external
  `http(s)` URLs in the HTML, 0 sourcemaps, exactly 3 files.
- Production bundle: 0 `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`,
  `localStorage`, `sessionStorage`, `indexedDB`, `eval(`, `new Function`; 0 `__mdpTest` /
  `test-hooks` / `VITE_TEST_HOOKS` markers (the test bridge stays in `dist-test`, not a delivery
  artifact); `innerHTML` appears 5 times inside bundled library/app output (expected DOM work).
- Ceiling literals in the bundle are `>262144` (strict) in the file path and
  `<=262144` for the deferred-render branch: **262,144 accepted, 262,145 rejected**.
- Only `http://www.w3.org/…` namespace constants appear as URL strings.

Evidence: `artifact-checks.txt`.

## 7. Test evidence: reproduced vs. not reproduced

- **Reproduced (build sanity only):** `npm run test:unit` → 6 files / 113 tests passed, exit 0. This
  includes `fails closed when final insertion completes after the 2 second deadline` (~2,121 ms),
  which asserts **enforcement** (no display, preview cleared, editor kept, Retry shown) and asserts
  **no timing value**. Its name alone must not be read as literal ≤ 2 s compliance.
- **Not reproduced:** `npm run test:e2e` — QA owns independent browser execution. The implementation
  logs were re-read and cross-checked instead.
- **Accounting verified independently** from `evidence/r9/e2e.json`: **55 test entries, 55
  `expected`, 0 unexpected, 0 skipped, 0 flaky, all result statuses `passed`**. No `test.fail`
  annotation remains. The r8 gap test is now a normal passing test because the criterion genuinely
  passed at the raised 2,000 ms budget — confirmed by the measurement in §8, not by the budget change
  alone.
- **Separate clocks verified by reading the tests, not by running them:** preview assertions use
  `inputToTerminal` (input event → `validated`); the fail-closed assertions use
  `renderStartToFailure` (`render-start` → `render-error`). The preview clock is never substituted
  for the fail-closed clock. The blocked-thread test
  (`tests/e2e/resilience.spec.ts:120`) asserts `validated === false`, empty preview, retained editor
  text and a visible Retry — and **no timing assertion**; it logs the 2,10x ms value as a
  blocked-thread gap.

These are developer executions plus DevOps re-reading, not QA.

## 8. Observed measurements at the 256 KiB ceiling (implementation evidence, re-read)

Profile: Chromium 159.0.8154.6, clean page, 375 × 812, 4× CPU, assets loaded. Single-machine
developer measurements; DevOps did not re-run the browser suite.

| Criterion / fixture | Observed | Budget | Observation |
| --- | --- | --- | --- |
| Trusted clipboard paste 256 KiB: display / preview | 55.9–57.6 / 213.6–214.5 ms | 500 / 2,000 ms | within budget |
| Repeated 256 KiB, 20 paste edits: preview median / max | 294.2–330.6 / 404.5–468.5 ms | ≤ 2,000 ms | within budget |
| Repeated 256 KiB, 20 paste edits: display median | 186.5–203.3 ms | ≤ 500 ms | within budget |
| Repeated 256 KiB, 20 keyboard edits: preview median / max | 95.4–100.1 / 122.2–169.2 ms | ≤ 2,000 ms | within budget |
| Repeated 256 KiB, 20 keyboard edits: display median | 111.0–117.0 ms | ≤ 500 ms | within budget |
| 100 KiB / 1 KiB paste: preview max; display median | 171.4–182.7 / 40.6–53.9 ms; 4.0–73.4 ms | 2,000 / 500 ms | within budget |
| Mostly-unique 256 KiB preview | 1,156.6 / 1,169.2 ms (`validated`) | ≤ 2,000 ms | within budget (now genuine) |
| Mostly-unique 256 KiB completeness | 2,321 paragraphs, last token present | semantics | complete |
| MDP-02 single 256 KiB render | 396.9 ms | ≤ 2,000 ms | within budget |
| MDP-03 file load 1 KiB / 100 KiB / 256 KiB | 6.0 / 9.4 / 43.4 ms | ≤ 1,000 ms | within budget |
| Fail-closed, parse failure | 0.4 ms (render-start clock) | ≤ 2,000 ms | within budget |
| Fail-closed, never-completing render | 1,990.4–1,990.5 ms | ≤ 2,000 ms | within budget on the async seam |
| Fail-closed, synchronous insertion busy-waits 2,100 ms | **2,103.6–2,104.9 ms** | ≤ 2,000 ms | **blocked-thread gap — NOT a pass** |

DevOps does **not** relabel the last row. Enforcement is correct (no `validated`, preview cleared,
editor kept, Retry recovers), but the literal 2-second surfacing is not demonstrated on that seam.

## 9. Watchdog lead and the two clocks — static review

`src/app.ts` (the only changed source file) arms the fail-closed watchdog at
`RENDER_TIMEOUT_MS - WATCHDOG_LEAD_MS` = **1,990 ms**, while all post-render deadline checks still
compare against the unmodified **2,000 ms** (`app.ts:168,172,204`). Consequences, as read from source
and cross-checked against the logs:

1. **Synchronous production path:** a render that blocks the thread cannot be preempted by the timer;
   the watchdog runs only after control returns, and the post-insertion re-check rejects anything past
   2,000 ms. A synchronous render completing inside 2,000 ms is therefore **not** rejected early by
   the 10 ms lead. This is the ordinary product path.
2. **Async seams (tests only today):** a pending async wait at 1,990 ms is failed 10 ms before the
   literal 2,000 ms deadline. `renderNeverCompletes` and `holdRenderAtRevision` are test hooks; no
   production code path awaits asynchronously inside `renderCurrent`. There is therefore no observed
   product-level early failure, but the mechanism would reject a legitimate async render completing
   between 1,990 and 2,000 ms. QA should record this as an accepted-or-not trade-off explicitly
   rather than infer compliance from the 1,990.4 ms figure.
3. **Post-watchdog cleanup:** when the watchdog fires it sets `record.done`, calls `failRender()`
   (clears preview, records `render-error`, sets `active = null`); the resumed render then throws on
   the deadline check, records a `failed` event, and skips the guarded second `failRender()` because
   `active` is already `null`. No duplicate clear or stale insertion was found by reading the code.
4. **Blocked-thread seam:** the 2,100 ms synchronous insertion occupies the only thread, so neither
   timer nor paint can run; the earliest commit is ~2,104 ms. Fixing it requires moving rendering/
   insertion off the main thread or chunking — a material architecture change **not authorized** by
   HD-MDP-11/13. This row stays an **unwaived gap** for QA and the Human Product Lead.

## 10. Findings and gaps (observations, not acceptance verdicts)

| ID | Observation | Evidence | Consequence / owner |
| --- | --- | --- | --- |
| D-R9-01 | **Blocked-thread synchronous insertion exceeds the 2,000 ms fail-closed budget** (2,103.6–2,104.9 ms in page; 3 repeats). Enforcement works; literal timing does not. | `evidence/r9/failclosed-repeat.log`; §8; §9.4 | Unwaived product gap. QA must report it as a failure of the literal criterion (not a pass); Human Product Lead decides disposition. |
| D-R9-02 | **Watchdog 10 ms lead**: async waits pending at 1,990 ms are failed early vs the literal 2,000 ms; no production async path exists today. | `src/app.ts:28,39,168`; §9 | Bounded trade-off; QA should state whether it is acceptable for FR-20. |
| D-R9-03 | **Display metric sensitivity**: the mostly-unique single-paste test reports `editor display 1.0 ms` (asserted `< 500`), while the same helper reports **186.5–203.3 ms** median display for the 20-edit 256 KiB paste. `measurePaste` timestamps the `input` event *after* `editor.value = value` and measures to the next `requestAnimationFrame`, on an otherwise idle page — so it can record before the textarea relayout/paint is observable. | `evidence/r9/performance-repeat.log:51`; `tests/e2e/helpers.ts:275`; §8 | Measurement-validity gap for QA: the 1.0 ms sample is not comparable to the 186 ms sample and should not be quoted as display compliance on its own. No test byte change made here. |
| D-R9-04 | **e2e accounting is clean**: 55/55 expected and passed, no `test.fail` left; the r8 gap genuinely passes at 2,000 ms. | `evidence/r9/e2e.json`; §7 | Supports the claim that the annotation was removed because the criterion passed; QA still re-runs. |
| D-R9-05 | **No SAST engine, secret-history scanner, container/IaC scanner, SBOM signer or licence-policy tool** was available; none installed. No DAST target exists (loopback only; external targets prohibited). | `tool-inventory.txt`; §6.3 | Explicit coverage gap — **not** a clean SAST result. Security review remains mandatory and independent. |
| D-R9-06 | **CSP is meta-only**; `frame-ancestors` and response-header hardening require a host. | §6.4 | Hosting-time requirement; no hosting authorized. |
| D-R9-07 | **Build reproducibility only from the existing `node_modules`**; two builds and the implementation build agree byte-for-byte, but no fresh `npm ci`, no cross-platform proof, no signature/attestation or pipeline provenance. | §5 | Bounded local-only claim; strengthen before real delivery. |
| D-R9-08 | **No pipeline or IaC exists or was authored.** Repository has no `.github/`, no Terraform, no Dockerfile, no deploy manifest. Provider-side protection, artifact promotion and the enforced manual production approval are **UNVERIFIED** (cannot exist without hosting authority). | `ls`/`find`; §11 | Delivery controls are authored-none / observed-none; not a gap DevOps may close within this scope. |
| D-R9-09 | **Unit test naming**: `fails closed when final insertion completes after the 2 second deadline` passes in ~2,121 ms but asserts enforcement only. | `tests/unit/app.test.ts:215`; §7 | Naming caution for QA; not a compliance claim. |
| D-R9-10 | **`WORK_ITEM.md` drift** `b18e5578…` → `d600c13b…` is a Coordinator append after implementation evidence; manifest still 36/36. | §2.1 | Documentation only; Coordinator should record the current hash when sealing r9. |

DevOps raises no BLOCKER/IMPORTANT severity of its own — that vocabulary belongs to Security. D-R9-01
is the material product-level issue; **it is not waived** and must not be reported as PASS.

## 11. Delivery-promotion evidence (authored vs. observed)

Per `PROJECT_EXECUTION.md` repository/delivery strategy, reported honestly for this local-only state:

| Control | Status |
| --- | --- |
| Trunk-based workflow, short-lived `feat/wi-mdp-001` | Branch exists locally; no remote, so no protected `main` or PR review enforcement is observable. |
| Pre-merge lint/unit/static checks | Unit/typecheck run locally; **no CI job exists** and none is authorized. |
| Build once from the exact revision, immutable digest | Certified locally: digest `b76b7a36…` reproduced twice from the same tree. No registry, no immutability guarantee. |
| Test environment deployment identity | **NOT PROVISIONED.** No hosting, no environment, no deploy target. |
| QA / Security evidence bound to the candidate | **Pending** for `ae274c5`; no verdict exists. |
| Promotion without rebuild | **Not applicable / UNVERIFIED** — no pipeline. |
| Enforced manual production approval | **Not implemented and not implementable** without a provider/environment. No approval is claimed. |
| Post-deploy health checks, rollback to known-good digest | Only local rollback (rebuild) exists; no deployed candidate. |
| Negative gate checks (failed evidence, stale approval, digest mismatch, concurrent candidate) | **Not executable** without a pipeline; recorded as UNVERIFIED, not passed. |

No remote, environment, paid resource, release or deployment was created; nothing was published,
signed or promoted.

## 12. Cleanup, rollback and state

- `dist/` was rebuilt (twice; ends byte-identical to the Implementation artifact). No tracked
  source/test/config byte changed — manifest re-verified **36/36 OK** after the scans.
- `dist-test/`, `test-results/`, `node_modules/`, `.openclaw/` and `.bench-opt.mjs` were not modified
  (mtimes predate this run, see `preservation.txt`); `package-lock.json` unchanged.
- No server, browser or background process was started or left running; no listener on 4173/5173.
- Rollback: nothing to roll back; deleting `dist/` and re-running `npm run build` reproduces the
  artifact.
- **Deployment: none. Environment: NOT PROVISIONED. Remote pipeline: none. CI/IaC: none required,
  none authored.**

## 13. Handoff

**To QA** — verify exactly the bytes bound by `evidence/r9/source-test-manifest.txt` (36/36
re-verified here) at code `ae274c5e32c32ad8bbb70a36693d2798876f6553`, evidence HEAD
`d4f95850d50739961d6b879160d4ca5ffec7ea41`. The suite's webServer is loopback `127.0.0.1:4173`
(local only). Priority checks: (a) the blocked-thread insertion row as a **failure of the literal
2 s criterion** (D-R9-01); (b) the 1,990 ms async-seam lead trade-off (D-R9-02); (c) validity of the
display metric, especially the 1.0 ms mostly-unique sample vs the 186 ms median (D-R9-03); (d) a
repeat of the mostly-unique preview against 2,000 ms and the 500 ms display budget on the real trusted
paste path.

**To Security** — use `evidence/devops-r9/`: 0 dependency advisories (128 deps; advisory metadata
only), CycloneDX SBOM generated, regex secret scan clean (3 documentation false positives), **no SAST
engine**, CSP meta-only with no `unsafe-inline`/`unsafe-eval`, no network/storage/eval APIs in `src`
or the bundle, test bridge absent from `dist`, and `src/` changed only in `app.ts` (watchdog constant
plus comments). Restate the accepted same-reviewer limitation.

**To Coordinator** — record this report path/hash, reviewed code `ae274c5e…`, artifact set digest
`b76b7a36…`, environment `local-only / NOT PROVISIONED`, and current `WORK_ITEM.md`
(`d600c13b…`). This report supplies **no** acceptance, release or deployment approval and **no**
performance pass; D-R9-01 remains an open, unwaived gap.

## 14. Accepted same-reviewer limitation

`ai-sdlc-security` reviewed the requirements for this product and will later perform the security
gate on the implementation. That later verdict is **not independent** of its own earlier requirements
advice. This is one reviewer covering two stages, not two independent opinions, and final security
evidence must say so.

## 15. Evidence index

All under `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/`; per-file digests in `hashes.txt`
(excluding itself).

```text
environment.txt             host, toolchain, browser, observed model, NOT PROVISIONED
tool-inventory.txt          security/scan tool availability (all SAST-class tools absent)
typecheck.log               npm run typecheck (exit 0)
unit-reproduction.log       unit suite sanity run (6 files / 113 tests)
build-1.log                 production build 1
build-2.log                 production build 2 (independent rebuild after rm -rf dist)
dist-digests-build1.txt     per-file digests, build 1
dist-digests-build2.txt     per-file digests, build 2
artifact-set-lines.txt      sorted per-file digest lines
artifact-set-digest.txt     artifact set digest (b76b7a36…)
dependency-audit.json       npm audit, full tree (0 vulnerabilities)
dependency-audit-prod.json  npm audit, --omit=dev (0 vulnerabilities)
dependency-audit.err        empty stderr from the audit runs
dependency-inventory.txt    npm ls --all
sbom-cyclonedx.json         CycloneDX 1.5 SBOM (82 components)
sbom.err                    empty stderr from the SBOM command
runtime-licences.txt        runtime dependency licence inventory
lockfile-consistency.txt    npm ci --dry-run and 128/128 integrity
secret-scan.txt             regex-only secret scan (values never printed)
static-api-inventory.txt    dangerous-API and residue inventory
artifact-checks.txt         CSP, inline assets, bundle tokens, test bridge, ceiling literals
manifest-verify.txt         r9 source/test manifest re-verify (36/36 OK)
tracked-change-diff.txt     r8 vs r9 manifest comparison (Git-free change set)
preservation.txt            sealed-input hashes and untouched-directory mtimes
hashes.txt                  per-file digests of this directory plus the report (excluding itself)
```
