# WI-MDP-001 — implementation correction r10 (HD-MDP-16: failure state 5,000 ms, success preview 2,000 ms)

Date: 2026-11-28 (America/Bogota; UTC evidence timestamps in logs). Role:
`ai-sdlc-implementation`. Observed runtime/model for this run: **`nan/deepseek-v4-flash`** — the
configured default, with no model override and no configuration change. This is developer evidence,
not independent QA, Security, acceptance, publication or deployment.

## 1. Authority and binding inputs

- Owner instruction **HD-MDP-16** (`owner-decisions.md`): "pon a 5 segundos , quiero que ya salgamos
  de ese pantano". The Coordinator's pre-stated interpretation, which this change follows literally:
  raise **only** the fail-closed failure-state deadline from 2,000 ms to **5,000 ms**. Successful
  preview remains **2,000 ms**, editor display **500 ms**, ceiling **262,144 raw bytes inclusive**
  (reject 262,145), file processing **1 s**, and every security, semantic and accessibility
  criterion is unchanged. A result completing after 2,000 ms is **not** newly permitted as a success.
- Requirements revision **r9**: `requirements.md` SHA-256
  `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`, re-hashed on disk before and
  after editing (unchanged). Its exact-r9 independent review by the declared reviewer
  `ai-sdlc-security` is **PASS**, `requirements-review-r9.md` SHA-256
  `85f6a4ad14f46e86239ef65b286bc9cb4fb8814d4cd54ab1f0a26a4f4b8aa81d`, bound only to that r9 hash.
  Change record `requirements-change-r9.md` SHA-256
  `a4daf800a0a3a8b8d2da0cf9e563331ebd8f5f53b1425f1d80daf2b1473e74e7`.
  In r9, FR-20 and MDP-13 carry the 5,000 ms failure-state deadline; FR-03/NF-05/MDP-01/02 keep the
  2,000 ms success budget, and the overlay states the two obligations are measured on separate
  clocks. Earlier overlay wording still containing "fail-closed 2 s" is superseded historical text,
  preserved byte-for-byte and not edited by this implementation step.
- Independent r9 reports read in full: `qa-report-r9.md` SHA-256
  `bb71c3fe046d19028cd91d901e5ece67775659240f61d450b17ef7021131e6e5` (verdict FAIL for the
  blocked-thread deadline F-1, the early success-side rejection F-2, unverified display F-3, and
  mandatory coverage gaps) and `security-review-implementation-r9.md` SHA-256
  `ff42a6f6317667b1403ef64fb1477f8c750f2a29529b9aff67974617f4b6f5bf` (0 BLOCKER, IMPORTANT S9-01
  main-thread fail-closed latency; ADVISORY S9-02 10 ms watchdog lead). Those reports keep their
  original binding and are not reclassified.
- Predecessor implementation evidence: `implementation-correction-r9.md` SHA-256
  `d953acf7d79fec5e6cf03ab801176a027bcd2fd1bdb830144c8c53773fd896b4`;
  `devops-report-r9.md` SHA-256 `fab5a75efea32320bdab22e5147a613e65b02a7806bd93fcc72b412d05a3a32d`.
- Product context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256
  `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; declared skills list is empty
  (`[]`) and **no skill was selected, installed or claimed**; declared reviewer `ai-sdlc-security`.
- Approved scope `docs/ai-sdlc/scope-2026-11-26.md` SHA-256
  `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60`; constraints
  `PRODUCT_CONSTRAINTS.md` SHA-256 `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580`.
- Architecture and the 24 assumption items are carried unchanged (HD-MDP-02/06, HD-MDP-11/12);
  `ASSUMPTIONS-FOR-APPROVAL.md` SHA-256
  `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7`. No prototype, redesign,
  dependency change or sanitizer replacement was made.

The accepted same-reviewer limitation carries forward and is restated at the end.

## 2. Authoritative Git CLI preflight

Raw output: `evidence/r10/git-preflight.txt`.

| Fact | Observed |
| --- | --- |
| `realpath .` / `git rev-parse --show-toplevel` | `/home/pazfernando/projects/markdown-preview` |
| Branch | `feat/wi-mdp-001` |
| HEAD at dispatch | `d4f95850d50739961d6b879160d4ca5ffec7ea41` (expected) |
| Base `main` | `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; `git merge-base --is-ancestor main HEAD` exit 0 |
| Ownership | `pazfernando:pazfernando`, mode 775, on the checkout and `.git` |
| Worktrees | single worktree at this root |
| Remote | none (`git remote -v` empty) |
| Locks / in-progress operations | no index lock; no merge, rebase, cherry-pick |
| Dirty state at dispatch | 3 modified governance docs (`WORK_ITEM.md`, `owner-decisions.md`, `requirements.md` r9 overlay), 30 untracked reviewer/evidence paths, `.bench-opt.mjs`, `.openclaw/`; all preserved, none staged or committed |

No remote, push, PR, tag, login, publication, hosting or deployment was performed.

## 3. Change set — code/test/docs commit `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`

Parent: `d4f95850d50739961d6b879160d4ca5ffec7ea41`. Four files, +254 / -43. Full patch:
`evidence/r10/change-set.patch`.

| File | Change |
| --- | --- |
| `src/app.ts` | Replaced the single `RENDER_TIMEOUT_MS = 2_000` with **`PREVIEW_SUCCESS_DEADLINE_MS = 2_000`** (success criterion) and **`FAILURE_STATE_DEADLINE_MS = 5_000`** (FR-20 failure state). The fail-closed watchdog is now armed at `5_000 - 10 = 4_990` ms; the pre-insertion and post-insertion completion checks continue to compare against the **2,000 ms success deadline**. No timer is armed inside the success budget, so the former 1,990 ms early rejection cannot occur. Comments updated to describe both clocks. |
| `tests/unit/app.test.ts` | Never-completing regression now advances 5,000 ms and asserts the failure state is still pending at 2,000 ms. New deterministic fake-clock regression: a held render released 1,995 ms after render start is `validated`, with the event delta between 1,995 and 2,000 ms and no `render-error`. The final-insertion test is renamed to the 2,000 ms **success** deadline and keeps its fail-closed assertions. |
| `tests/e2e/resilience.spec.ts` | FR-20 assertions moved to the 5,000 ms failure clock: parse throw < 5,000; never-completing between 4,000 and 5,000. New probe: a held render released near 1,995 ms is accepted (`validated`, < 2,000). New probe: a held render released near 2,100 ms is rejected (`validated=false`) and fails closed inside 2,600 ms. The synchronous 2,100 ms insertion probe now asserts failure inside 5,000 ms while remaining rejected as a success, with editor text retained and Retry recovering. |
| `README.md` | Current targets state preview 2,000 ms success, editor display 500 ms, file 1 s, failure state 5 s; the clocks are never substituted, the 5 s budget is not a grace interval, no success-side watchdog fires inside the success budget, and a late blocked-thread result is rejected and surfaced inside 5 s. |

Deliberately **not** changed: `src/preview-controller.ts`, `src/sanitize.ts`, `src/parser.ts`,
`src/validate.ts`, `src/blocks.ts`, `src/file-loader.ts`, `src/hooks.ts`, `src/main.ts`,
`src/messages.ts`, `src/test-hooks.ts`, `index.html`, `public/`, `package.json`,
`package-lock.json`, the dependency tree, the sanitizer allowlist/link policy/CSP, the 262,144-byte
ceiling and every security/accessibility/semantic requirement. `src/app.ts` is the only changed
`src/` file.

No blanket staging was used. Only the four paths above were added explicitly; the pre-existing
modified/untracked Coordinator, reviewer and DevOps artifacts were never staged.

### Design of the two clocks

1. **Success**: after `renderToSanitizedFragment` and again after insertion/validation,
   `performance.now() - startedAt > PREVIEW_SUCCESS_DEADLINE_MS` throws. A result completing after
   2,000 ms is cleared, never displayed. `validated` is emitted only inside 2,000 ms.
2. **Failure**: a watchdog armed at 4,990 ms calls `failRender()` if the render is still pending,
   so a never-completing render surfaces the FR-20 message, clears the preview, retains editor text
   and exposes Retry by 5,000 ms. The 10 ms lead absorbs timer jitter only for this failure clock.
3. **No early rejection**: because the watchdog now belongs exclusively to the failure clock, a
   render released at any point before 2,000 ms is accepted. The window `[1,990 ms, 2,000 ms)` that
   QA r9 F-2 observed as an early rejection is now a valid success window.
4. **Blocked thread**: a synchronous 2,100 ms insertion still blocks the timer and paint, so the
   failure state is committed when control returns (about 2,104 ms). That is inside the 5,000 ms
   failure-state deadline, and the result is still not displayed as a success.

## 4. Commands and raw results (executed locally)

Raw logs in `evidence/r10/`; commands run from the repository root. The full browser run was run
before the code commit on the identical working tree, then the build was repeated after the commit.

| # | Command | Result | Log |
| --- | --- | --- | --- |
| 1 | `npm run typecheck` | exit 0, clean | `typecheck.log` |
| 2 | `npm run test:unit` | **114/114 passed**, 6 files, 3.67 s | `unit.log` |
| 3 | `npm run build` | exit 0; `dist/assets/index-BXN9Scfy.js` 141.24 kB (gzip 57.47 kB) | `build.log` |
| 4 | `PLAYWRIGHT_JSON_OUTPUT_NAME=... npx playwright test --reporter=list,json` | **57 passed, 0 failed, 0 skipped, 0 flaky**; 44.7 s; `e2e.json` reports `expected:57, unexpected:0, flaky:0, skipped:0` | `e2e.log`, `e2e.json`, `e2e-summary.txt` |
| 5 | `npx playwright test tests/e2e/resilience.spec.ts --reporter=list` ×3 | **11/11 passed** each run | `resilience-repeat-1..3.log` |
| 6 | `npx playwright test tests/e2e/resilience.spec.ts --reporter=json` | **11/11 passed**; JSON summary `expected:11, unexpected:0, flaky:0, skipped:0` | `resilience.json`, `resilience-json-summary.txt` |
| 7 | `npx playwright test tests/e2e/performance.spec.ts tests/e2e/clipboard.spec.ts --reporter=list` | **8/8 passed** | `performance-repeat.log` |
| 8 | `npm run build` after commit `a99e19b` | exit 0; digests identical to the pre-commit build | `build-after-commit.log`, `dist-digests-after-commit.txt` |

Executed / pass / fail / expected-gap / skipped counts:

| Suite | Executed | Passed | Failed | Expected-gap | Skipped | Flaky |
| --- | --- | --- | --- | --- | --- | --- |
| typecheck | 1 | 1 | 0 | — | 0 | 0 |
| unit | 114 | 114 | 0 | 0 | 0 | 0 |
| browser (full) | 57 | 57 | 0 | 0 | 0 | 0 |
| resilience focused ×3 | 11 each | 11 each | 0 | 0 | 0 | 0 |
| resilience JSON run | 11 | 11 | 0 | 0 | 0 | 0 |
| performance + clipboard | 8 | 8 | 0 | 0 | 0 | 0 |

No expected-failure annotation remains, and no failure is masked as expected. The r9
"blocked-thread gap" row became a genuine passing **failure-state** assertion under HD-MDP-16; it
was not relabelled as preview success, and the 2,000 ms success deadline still rejects that result.

## 5. Two-clock measurements

Full table with all four runs: `evidence/r10/measurements.md`. Profile: Chromium 159.0.8154.6,
clean page, 375 x 812, 4x CPU for NF-05; failure probes unthrottled.

| Probe | Full | Rep 1 | Rep 2 | Rep 3 | JSON | Budget | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Parse throw, render-start -> failure | 0.3 | 0.3 | 0.4 | 0.3 | 0.4 ms | < 5,000 ms | pass (immediate) |
| Never-completing, render-start -> failure | 4,990.5 | 4,990.4 | 4,990.3 | 4,990.4 | 4,990.3 ms | < 5,000 ms | pass |
| Held release ≈1,995 ms, render-start -> validated | 1,993.6 | 1,992.9 | 1,992.9 | 1,992.7 | 1,993.2 ms | accepted, < 2,000 ms | pass (no early rejection) |
| Held release ≈2,100 ms, render-start -> failure | 2,100.5 | 2,100.8 | 2,100.6 | 2,100.7 | 2,100.6 ms | rejected, < 5,000 ms | pass |
| Sync 2,100 ms insertion, render-start -> failure | 2,103.7 | 2,104.4 | 2,103.8 | 2,104.9 | 2,104.0 ms | rejected, < 5,000 ms | pass |

State assertions that accompanied every pass: late and blocked-thread results had
`validated=false`, an empty preview, retained editor text, the FR-20 message, and a visible Retry
that recovered the current text. The held-1,995 ms result had `validated=true`, no `render-error`,
hidden error box, the expected heading and intact editor text.

Success-side budgets were re-exercised unchanged (`performance-repeat.log`): trusted 256 KiB paste
display 52.7 ms / preview 215.2 ms; 256 KiB repeated paste preview max 415.7 ms; typing preview max
120.1 ms; mostly-unique preview 1,163.8 ms, all `< 2,000 ms`. The mostly-unique editor-display value
remains the repository's first-frame proxy and is **not** claimed as a visible-display pass (QA F-3).

## 6. Boundary, security and accessibility preservation

The unchanged suites all passed in the full 57-test run:

- MDP-05 size boundaries: 262,145 bytes rejected, 262,144 accepted, with multibyte UTF-8 and BOM.
- MDP-06/07/08/16: typed and file-loaded script, `onerror` handler, `javascript:` link and simulated
  hostile parser output stay inert; zero sentinel execution; forced post-insertion violation clears
  the output immediately.
- Smoke: ordinary build has no test bridge, no inline script or style, strict CSP without
  `unsafe-inline`/`unsafe-eval`, no network/storage/beacon API, no request after load.
- MDP-10: 320/375/768/1280 layout, 44 x 44 hit areas including Retry, accessible names, contrast,
  keyboard order without a trap.
- MDP-11/14/17: cancelled picker, stale-render prevention, load-state disabling, privacy/reload and
  connectivity.

These are developer executions, not independent QA or Security verdicts. `src/app.ts` is the only
changed source file; the sanitizer, allowlist, link policy, CSP, pre/post-insertion validation and
immediate-clearing path are byte-identical to r9.

## 7. Build identity

`npm run build` at `a99e19b` produced three delivery files; digests are identical before and after
the commit (`dist-digests.txt`, `dist-digests-after-commit.txt`):

| File | SHA-256 |
| --- | --- |
| `dist/assets/index-BXN9Scfy.js` | `bdc3fc0786ef1a387e35f209ca1497ff3667c24212fccbeba2a181dcb58cf704` |
| `dist/index.html` | `e3f1a1cf239683baafd2b48d8facb95ad7a9d1750afa82c2d8aa796b989cbe2b` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |

Artifact set digest: `58b52f3fc61447d30951d2608c58e829d2d8dedbb31487c43c14dc6a3ac69103`
(`artifact-set-digest.txt`). It differs from r9's `b76b7a36...` because `src/app.ts` changed. The
build is local-only; no CI, remote pipeline, publication, signing or deployment exists.

## 8. Preservation

`evidence/r10/preservation.txt` records the readback. Reproduced unchanged: `requirements.md`
`9f187b09...0b2e`; `requirements-review-r9.md` `85f6a4ad...a81d`; `requirements-change-r9.md`
`a4daf800...74e7`; `qa-report-r9.md` `bb71c3fe...e6e5`; `security-review-implementation-r9.md`
`ff42a6f6...f5bf`; `implementation-correction-r9.md` `d953acf7...96b4`; `devops-report-r9.md`
`fab5a75e...a32d`; `PRODUCT_CONTEXT.md` `b17b146a...bff6d`; `GLOSSARY.md` `340e59a2...4923`;
`PRODUCT_CONSTRAINTS.md` `d6bb8963...2580`; `PROJECT.md` `ec940cf9...2ad1`; `AGENTS.md`
`39be8930...0ba4`; `ASSUMPTIONS-FOR-APPROVAL.md` `751d2b41...4bf7`; `package-lock.json`
`c93c4460...ed5`.

`owner-decisions.md` and `WORK_ITEM.md` are Coordinator-owned working-tree files; they were read, not
edited, and not staged. All earlier reports, revisions and evidence directories were left intact.

## 9. Cleanup

- No temporary probe spec, script or benchmark file was added to `tests/`; the new probes live in
  `tests/e2e/resilience.spec.ts` and `tests/unit/app.test.ts`.
- `.bench-opt.mjs`, `.openclaw/`, `dist/`, `dist-test/`, `test-results/`, `node_modules/` and the
  pre-existing dirty governance/evidence paths were not staged, deleted or rewritten.
- No browser, preview server or background process was left running (`cleanup.txt`: none).
- `package-lock.json` and `node_modules/` were not modified by this step.
- No deployment, environment provisioning, remote, external send or provider action occurred.

## 10. Reproduction

```sh
cd /home/pazfernando/projects/markdown-preview
npm run typecheck
npm run test:unit
npm run build
npx playwright test --reporter=list
# focused clocks:
npx playwright test tests/e2e/resilience.spec.ts --reporter=list
npx playwright test tests/e2e/performance.spec.ts tests/e2e/clipboard.spec.ts --reporter=list
```

Raw outputs: `evidence/r10/typecheck.log`, `unit.log`, `build.log`, `e2e.log`,
`resilience-repeat-*.log`, `resilience.json`, `performance-repeat.log`, `build-after-commit.log`,
`dist-digests*.txt`, `measurements.md`.

## 11. Remaining gaps and exact handoff

This report does **not** claim acceptance, verification or a security verdict for these bytes.

1. **Display instrument (QA F-3/F-5), unresolved.** The repository's editor-display metric is the
   first `requestAnimationFrame` callback, which is pre-paint; QA's pixel probes are screenshot-
   contaminated upper bounds. NF-05's visible input-to-editor-display budget for the mostly-unique
   256 KiB paste remains **NOT VERIFIED**, and the required 20-edit mostly-unique case is not
   independently exercised. A paint-timestamp instrument (for example `PerformanceObserver` element
   or paint timing without screenshot round-trips) is needed; r10 neither builds nor claims one.
2. **Independent coverage gaps carried from QA r9 §9.** File boundary/UTF-8, semantics, XSS
   sentinel/resource monitoring, accessibility/layout, privacy/reload/connectivity and the forced
   post-insertion-violation seam were executed by the developer suite in r10 but not independently
   by QA.
3. **Single machine, single Chromium.** Four failure-clock runs and one full suite on
   `fernando-OC`; variance beyond that is not quantified.
4. **Simulated or limited:** native picker cancellation, true browser zoom and real screen-reader
   output keep their earlier limitations. Typed/pasted content above 262,144 bytes remains
   unspecified; no rule was invented.
5. **Security changed bytes.** `src/app.ts` changed the fail-closed timing path. S9-01's blocked-
   thread surfacing now lands at about 2,104 ms inside the 5,000 ms failure budget, and S9-02's
   early lead no longer applies to success; nonetheless the blocked-thread behavior, immediate
   clearing and no-early-rejection properties need independent Security re-review. The accepted
   same-reviewer limitation applies.
6. **Delivery promotion is UNVERIFIED.** No remote, CI, environment or deployment exists; DevOps r9
   recorded the same.

**Exact handoff.** Bind code commit `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc` and the
evidence bundle commit `addae4bf778e45613196e23c05ae6bbed7069f1a` (this report plus
`evidence/r10/`, with the SHA-256 list in `evidence/r10/hashes.txt` and commit ids in
`evidence/r10/commits.txt`).

- **DevOps (independent):** reproduce the local build and scans from the exact commit, confirm the
  artifact-set digest `58b52f3f...69103`, record environment identity as local-only /
  NOT PROVISIONED, and leave remote delivery controls UNVERIFIED. No provisioning, publication or
  deployment.
- **QA (independent):** measure the **success clock** (input -> `validated`, < 2,000 ms) and the
  **failure clock** (`render-start` -> `render-error`, < 5,000 ms) separately. Required regressions:
  held render released near 1,995 ms accepted; held render released near 2,100 ms rejected inside
  5,000 ms; never-completing render at about 4,990 ms; synchronous 2,100 ms insertion rejected and
  surfaced inside 5,000 ms; Retry and editor-text preservation on each failure path. Audit that no
  result completing after 2,000 ms is presented as a success. Independently resolve the F-3 display
  instrument gap and execute the r9 §9 coverage list. Do not inherit this report's passes.
- **Security (independent, triggered by changed `src/app.ts`):** review the two-clock fail-closed
  path, confirm immediate clearing and zero-execution boundaries are unchanged, re-assess S9-01 and
  S9-02 against the new 5,000 ms failure budget, and restate the same-reviewer limitation. Risk
  acceptance, if any, belongs to the designated Human Solution Architect.

No human acceptance is claimed. Publication, merge, deployment and external effects remain
unauthorized.

## Accepted same-reviewer limitation

`ai-sdlc-security` reviewed the requirements for this product and will later perform the security
gate on the implementation. That later verdict is **not independent** of its own earlier requirements
advice. This is one reviewer covering two stages, not two independent opinions, and final security
evidence must say so.

## Boundaries of this report

Local implementation evidence only. It does not approve architecture beyond the carried HD-MDP-02/06
and HD-MDP-11/12 decisions, does not waive any known gap, does not declare acceptance, and grants no
remote, push, PR, publication, hosting, deployment or external-send authority.
