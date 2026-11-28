# WI-MDP-001 — implementation correction r8 (HD-MDP-12: editor display 500 ms)

Date: 2026-11-27. Role: `ai-sdlc-implementation`. Observed runtime/model for this run: **`nan/deepseek-v4-flash`** (configured default; no model override, no configuration change). This is developer evidence, not independent QA, Security, acceptance, publication or deployment.

## 1. Authority and binding inputs

- Owner instruction **HD-MDP-12** (`owner-decisions.md`, SHA-256 `0986884c1685b775dac85e2c96b35d963f85cc6dd9c94ef9f61053edb3b2b036`): input-to-editor display changes from 100 ms to **500 ms**; preview remains **500 ms**. Retain **256 KiB = 262,144 raw bytes inclusive**, 1 s file processing, 2 s fail-closed, 375 × 812 with 4× CPU throttling, and all semantics/security/accessibility. Existing architecture only; no prototype, redesign, dependency, alternative renderer or architecture change. Mostly-unique preview failure is not waived.
- Requirements revision **r7**: `requirements.md` SHA-256 `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` (re-hashed on disk before editing; matches the reviewed artifact).
- Independent requirements review **r7** by declared reviewer `ai-sdlc-security`: **PASS**, `requirements-review-r7.md` SHA-256 `3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba`, bound only to the r7 hash above. Re-hashed on disk and reproduced.
- Product context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` — matches the declared value. Reviewer declaration `ai-sdlc-security`; declared skills list is empty.
- Approved scope `docs/ai-sdlc/scope-2026-11-26.md` SHA-256 `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60`.
- Predecessor reports read: `implementation-correction-r7.md` SHA-256 `a10b476618b8d7ac3376f7d5041fd480e98f436d8d8a08f09ca9a9db91f41cda`; `devops-report-r7.md` SHA-256 `7406df8882744d0439196792bf62073fe9834d85b17fe13db18dd082c18c8b98`.

No new architecture, dependency, renderer, prototype, benchmark harness, sanitizer change, validation change or scope extension was introduced. `src/` is byte-identical to r7 (see `evidence/r8/source-test-manifest.txt` and `preservation.txt`).

## 2. Authoritative Git CLI preflight

Raw output: `evidence/r8/git-preflight.txt`.

| Fact | Observed |
| --- | --- |
| `realpath .` / `git rev-parse --show-toplevel` | `/home/pazfernando/projects/markdown-preview` |
| Branch | `feat/wi-mdp-001` |
| HEAD at dispatch | `fedc4328ca97a521e5bf61983758469d8938bf51` (expected) |
| Base `main` | `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; `git merge-base --is-ancestor main HEAD` exit 0 |
| Ownership | `pazfernando:pazfernando` |
| Worktrees | single worktree at this root |
| Remote | none (`git remote -v` empty) |
| Locks / in-progress operations | none |
| Dirty state at dispatch | 3 modified governance docs (`WORK_ITEM.md`, `owner-decisions.md`, `requirements.md`), 22 untracked reviewer/evidence paths, `.bench-opt.mjs` and `.openclaw/`. All preserved; none staged or committed. |

No merge, rebase or cherry-pick was in progress. No remote, push, PR, login, publication, hosting or deployment occurred.

## 3. Change set — code commit `c384d97dfa014425479f19aa10e9b9e6d87a9156`

Commit message: `Align WI-MDP-001 editor-display tests to the HD-MDP-12 500 ms budget`. Parent: `fedc4328ca97a521e5bf61983758469d8938bf51`.

| File | Change |
| --- | --- |
| `tests/e2e/performance.spec.ts` | 1 KiB test title and display assertion 100 → **500 ms**; added explicit display `< 500 ms` assertions to the 100 KiB paste, 256 KiB paste and 256 KiB typing tests (closes the D-R7-03 paste-display assertion gap); the separate typing-display test now asserts **500 ms** and its stale `test.fail` annotation was **removed because it genuinely passes**; the mostly-unique preview `test.fail` is **retained** because it still fails; header/comment wording aligned to r8. |
| `tests/e2e/helpers.ts` | Added `measureTrustedPaste()`: real clipboard write + Ctrl+V, measuring the browser's own input event to first frame and to preview terminal. It reports the input-event count so synthetic and trusted paths are distinguishable. |
| `tests/e2e/clipboard.spec.ts` | New bounded browser test: real trusted 256 KiB clipboard paste must validate, keep all 262,144 characters, display within 500 ms, preview within 500 ms and render the expected paragraph count. |
| `README.md` | Records the current 500 ms preview/editor-display, 1 s file and 2 s fail-closed targets and states the mostly-unique 256 KiB preview limitation is not waived. |

Deliberately **not** changed: every `src/` file, parser, sanitizer allowlist, link policy, CSP, pre/post-insertion validation, fail-closed deadline and insertion re-check, accessibility surface, `index.html`, `package.json`, `package-lock.json`, dependency tree, architecture, `DEFERRED_RENDER_MAX_CHARS`, block-memoisation thresholds, and every scenario body unrelated to the timing budget. No criterion was weakened and no fixture was reduced.

## 4. Commands and raw results (all executed locally)

Raw logs in `evidence/r8/`; exact commands as run from the repository root.

| # | Command | Result | Log |
| --- | --- | --- | --- |
| 1 | `npm run typecheck` | exit 0, clean | `typecheck.log` |
| 2 | `npm run test:unit` | **113/113 passed**, 6 files, 3.69 s | `unit.log` |
| 3 | `npm run build` | exit 0; `dist/assets/index-Bz451nN2.js` 141.23 kB (gzip 57.47 kB), built in 156 ms | `build.log` |
| 4 | `npx playwright test tests/e2e/performance.spec.ts tests/e2e/clipboard.spec.ts` | 8 tests: 7 genuine passes, 1 executed expected-gap failure; 0 unexpected | focused run (transcript; also rerun in full) |
| 5 | `npx playwright test --reporter=list,json` | **55 test lines: 54 genuine passes, 1 executed expected-gap failure (mostly-unique preview), 0 unexpected failures, 0 unexpected passes, 0 skipped**; 37.3 s | `e2e.log`, `e2e.json` |

Executed / pass / fail / expected-gap / skipped counts:

| Suite | Executed | Genuine passes | Unexpected failures | Executed expected-gap failures | Skipped |
| --- | --- | --- | --- | --- | --- |
| typecheck | 1 | 1 | 0 | — | 0 |
| unit | 113 | 113 | 0 | 0 | 0 |
| browser (full) | 55 | 54 | 0 | 1 | 0 |

The single expected-gap browser test is **not** compliance. It was executed, failed against the real 500 ms preview budget, and is recorded as a gap in §7. The `test.fail(...)` annotation inverts the result, so if the criterion were met the suite would report an unexpected pass and fail; it cannot silently outlive the defect.

The previously masked typing-display test is now a normal test and passed at 500 ms in both the focused and full runs. No expected-failure annotation was removed while a criterion still failed.

## 5. Measurements at the 256 KiB ceiling

Profile: Chromium 159.0.8154.6 (Playwright `chromium-1255`), clean page, viewport 375 × 812, 4× CPU throttling via CDP, assets loaded, AMD Ryzen 7 7730U. Two independent runs are shown where available.

| Criterion / fixture | Focused run | Full suite | Budget | Verdict |
| --- | --- | --- | --- | --- |
| Real trusted clipboard paste, 256 KiB: input display | 53.7 ms | 55.5 ms | ≤ 500 ms | **Pass** |
| Real trusted clipboard paste, 256 KiB: preview | 208.9 ms | 235.2 ms | ≤ 500 ms | **Pass** |
| Real trusted clipboard paste, 100 KiB: display / preview | 22.2 / 104.3 ms | — | ≤ 500 ms | **Pass** |
| Real trusted clipboard paste, 1 KiB: display / preview | 4.6 / 43.9 ms | — | ≤ 500 ms | **Pass** |
| NF-05 repeated 256 KiB, 20 paste-shape edits: preview median / max | 314.1 / 424.3 ms | 299.6 / 384.3 ms | ≤ 500 ms | **Pass**, thin margin (~15%) |
| NF-05 repeated 256 KiB, 20 paste-shape edits: display median | 207.8 ms | 187.1 ms | ≤ 500 ms | **Pass** |
| NF-05 repeated 256 KiB, 20 real-keyboard edits: preview median / max | 94.7 / 121.9 ms | 99.8 / 140.9 ms | ≤ 500 ms | **Pass** |
| NF-05 repeated 256 KiB, 20 real-keyboard edits: display median | 111.7 ms | 116.4 ms | ≤ 500 ms | **Pass** |
| Single typed edit at 256 KiB: display | 826 ms test, measurement asserted < 500 | same test in full suite | ≤ 500 ms | **Pass** |
| NF-05 1 KiB, 20 paste edits: preview max / display median | 38.2 / 4.1 ms | 38.8 / 5.6 ms | 500 ms | **Pass** |
| NF-05 100 KiB, 20 paste edits: preview max / display median | 201.8 / 76.1 ms | 180.9 / 71.9 ms | 500 ms | **Pass** |
| Mostly-unique 256 KiB preview | 1,345.7 ms (`validated`) | 1,172.4 ms (`validated`) | ≤ 500 ms | **Fail** (recorded-gap test) |
| Mostly-unique 256 KiB completeness/semantics | 2,321 paragraphs, last token present | same fixture shape | complete | **Pass** |
| MDP-02 repeated 256 KiB single render | — | 383.3 ms `validated`, 262,144 chars | ≤ 500 ms | **Pass**, thin margin |
| MDP-03 file load 1 KiB / 100 KiB / 256 KiB | — | 2.1 / 9.7 / 40.8 ms | ≤ 1,000 ms | **Pass** |
| FR-20 fail-closed, never-completing render | — | 2,001.7 ms in page (2,296 ms wall) | ≤ 2,000 ms | **Literal gap** (§7.3) |
| FR-20 fail-closed, injected slow insertion | — | 2,112.1 ms in page (2,119 ms wall) | ≤ 2,000 ms | **Literal gap** (§7.3) |

## 6. Bottleneck investigation (bounded, existing architecture only)

Raw profile summary: `evidence/r8/cpu-profile-summary.json`; reading: `evidence/r8/bottleneck-analysis.txt`.

A CPU profile of the failing mostly-unique 256 KiB render (1,274.3 ms, `validated`, 2,321 paragraphs) attributes the largest self-time bucket to **DOMPurify's per-node sanitisation walk: 415.5 ms / 29.9%** of 1,388.9 ms sampled. HTML parsing (`parseFromString`) is 36.4 ms / 2.6%; the rest is DOMPurify/bundle helpers, DOM insertion, cloning and GC. This matches the r6 512 KiB microbenchmark (parse 321.8 ms vs sanitise 519.5–582.7 ms) scaled to the 256 KiB ceiling.

Conclusion: the remaining miss is inherent to whole-document DOMPurify sanitisation. Closing it would require changing the sanitiser or moving to a token-to-DOM/incremental renderer — both explicitly outside HD-MDP-11/12. That option was **stopped** rather than improvised, per the authorization boundary. Routine micro-optimisations (for example skipping the block split on the whole-document path) are on the order of a few milliseconds and cannot close a ~2.5× gap. No `src/` change was made.

## 7. Remaining gaps and limitations (stated, not hidden)

1. **Mostly-unique 256 KiB preview fails 500 ms** at 1,172.4–1,345.7 ms. It is validated, complete (2,321 paragraphs, no truncation) and within the 2 s fail-closed path, but it does not meet FR-03/NF-05. It remains a `test.fail` recorded gap and is **not waived**.
2. **Real trusted paste is now verified at the ceiling.** The r7 gap D-R7-10 is resolved: clipboard write + Ctrl+V at 256 KiB produced one browser input event, display 52.1–55.5 ms and preview 208.3–235.2 ms. The earlier r6 stall belonged to CDP `Input.insertText` / `locator.fill()`, which expanded one insertion into thousands of input events; it was not a clipboard-paste limitation. The synthetic 20-edit tests remain synthetic fixture placement and are labelled as such.
3. **Fail-closed literal timing exceeds 2,000 ms in page**: 2,001.7 ms (never-completing render) and 2,112.1 ms (injected 2,100 ms insertion). The watchdog fires on the 2,000 ms timer and the post-insertion re-check rejects the late result, so the mechanism works; literal "within 2 seconds" is **not demonstrated**. No timing semantic was changed to force the number down.
4. **Thin headroom on the repeated 256 KiB paste path**: max 424.3 ms focused / 384.3 ms full against 500 ms. Single machine, single Chromium, two runs; variance is not otherwise quantified.
5. **Typed/pasted content above the supported ceiling remains unspecified** (inherited from r5–r7). No rejection policy was invented.
6. **Single-machine, single-Chromium evidence.** Native picker cancellation, true browser zoom and real screen-reader output retain their earlier limitations; cancellation is simulated.

## 8. Boundary, security and accessibility evidence

`src/` is byte-identical to r7, so the sanitizer, allowlist, link policy, CSP, pre/post-insertion validation and fail-closed deadline are unchanged. The unchanged suites all passed in the full run:

- MDP-05 size boundaries (262,145 rejected, 262,144 accepted, multibyte and BOM variants).
- MDP-06/07/08/16 script/handler/dangerous-link/hostile-parser-output containment and forced post-insertion clearing.
- MDP-10 layout at 320/375/768/1280 and 200% zoom, 44 × 44 hit areas including Retry, contrast, keyboard order.
- Smoke: ordinary build has no test bridge, inline script or inline style; strict CSP without `unsafe-inline`/`unsafe-eval`; no network/storage/beacon API; no request after load.
- Resilience: read failure/retry, parse/sanitise failure, never-completing render, slow insertion, stale-render prevention, load-state disabling, reload/privacy, cancelled picker.

These are developer executions, not independent Security or QA verdicts.

## 9. Preservation

- Sealed/reviewed inputs were read and hashed only; see `evidence/r8/preservation.txt`. Reproduced values: `requirements.md` `5beb4806…5f245e2`, `requirements-review-r7.md` `3dbfc499…b681ccba`, `PRODUCT_CONTEXT.md` `b17b146a…4ff6d`, `scope-2026-11-26.md` `7c42d58d…f627f60`, `owner-decisions.md` `0986884c…3b2b036`, `redesign-proposal.md` `00fbfa30…dcb7`, `ASSUMPTIONS-FOR-APPROVAL.md` `751d2b41…34bf7`.
- `WORK_ITEM.md` on disk is `ef6989ceea1137c09caf377b05a9997e8327349af036aaa92dabbf1978dd1a99`; the r7 requirement overlay cites `b81a2e30…` because the Coordinator appended the r7 gate checkpoint after that revision was written. This is documentation drift, recorded rather than smoothed over; no sealed artifact was rewritten.
- Staging was explicit per file; no blanket `git add`. `.bench-opt.mjs`, `.openclaw/`, `dist/`, `dist-test/` and the pre-existing dirty governance/evidence paths were never staged. Scratch probe/profile scripts used for evidence were removed.
- Source/test manifest (35 files): `evidence/r8/source-test-manifest.txt`.

## 10. Environment and cleanup

`evidence/r8/environment.txt`: Linux `fernando-OC` x86_64, AMD Ryzen 7 7730U (8C/16T); Node v24.22.2; npm 11.19.1; TypeScript 7.0.2; Vite 8.4.0; Vitest 5.1.2; Playwright 1.65.1; Chromium 159.0.8154.6 (`chromium-1255`); base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; runtime model `nan/deepseek-v4-flash`.

Cleanup: the scratch preview servers used for the focused and probe runs were stopped; no browser, server or background process was left running (verified by process check). Scratch files `.r8-clipboard-probe.mjs` and `.r8-profile.mjs` were deleted. `dist/` was rebuilt; `node_modules/` and `package-lock.json` were not modified. No deployment, environment provisioning, remote or external send occurred.

## 11. Reproduction

```sh
cd /home/pazfernando/projects/markdown-preview
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
# focused timing view:
npx playwright test tests/e2e/performance.spec.ts tests/e2e/clipboard.spec.ts --reporter=list
```

Raw outputs: `evidence/r8/typecheck.log`, `unit.log`, `build.log`, `e2e.log`, `e2e.json`, `trusted-paste-probe.log`, `cpu-profile-summary.json`.

## 12. Handoff

Changed code is local commit `c384d97dfa014425479f19aa10e9b9e6d87a9156`; this report and `evidence/r8/` are carried by a separate evidence commit. Independent DevOps environment/scans, independent QA against the exact revision (including the new trusted-paste test and the literal fail-closed distinction), and triggered Security on the changed bytes (tests and README only; `src/` unchanged) remain pending.

Two known misses are explicitly open, not waived:

1. Mostly-unique 256 KiB preview exceeds 500 ms by >2×.
2. Literal fail-closed surfacing measures 2,001.7 ms and 2,112.1 ms in page.

No acceptance, publication or deployment is claimed. The declared reviewer's accepted same-reviewer limitation carries forward: its later implementation Security verdict is not independent of its own requirements advice.
