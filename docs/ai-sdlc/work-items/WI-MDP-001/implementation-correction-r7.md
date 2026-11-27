# WI-MDP-001 — implementation correction r7 (HD-MDP-11: 256 KiB ceiling)

Date: 2026-11-27. Role: `ai-sdlc-implementation`. Observed runtime/model for this run: **`nan/deepseek-v4-flash`** (configured default; no model override, no configuration change). This is developer evidence, not independent QA, Security, acceptance, publication or deployment.

## 1. Authority and binding inputs

- Owner instruction **HD-MDP-11** (`owner-decisions.md`, SHA-256 `e46b5c6711c3ddc177b30127356136e453cc8b805c692b4b6294cd509f47f880` at dispatch): supported loaded-file ceiling **256 KiB = 262,144 bytes inclusive; 262,145 rejected**, raw bytes before decoding including any BOM. Prototypes and redesign are **NOT AUTHORIZED**. All other criteria unchanged: preview 500 ms, input-to-editor display 100 ms, file processing 1 second, fail-closed 2 seconds, 375 × 812 CSS px with 4× CPU throttling, document semantics, security, accessibility.
- Requirements revision **r6**: `requirements.md` SHA-256 `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` (re-hashed on disk before coding).
- Change record **r6**: `requirements-change-r6.md` SHA-256 `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae`.
- Independent requirements review **r6** by declared reviewer `ai-sdlc-security`: **PASS**, `requirements-review-r6.md` SHA-256 `ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33`, bound only to the r6 hash above. Coordinator recorded PASS in `WORK_ITEM.md`; the coding gate is open for this bounded ceiling correction only.
- Product context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` — matches the declared value. Reviewer declaration `ai-sdlc-security`; declared skills list is empty.
- Preserved r5 binding: requirements r5 snapshot `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037`, r5 PASS `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f`. Neither certifies the r6 bytes or this implementation.

No new architecture, dependency, renderer, prototype, benchmark harness, sanitizer change, validation change, timing change or scope extension was introduced.

## 2. Authoritative Git CLI preflight

Recorded raw in `evidence/r7/git-preflight.txt`.

| Fact | Observed |
| --- | --- |
| `realpath .` / `git rev-parse --show-toplevel` | `/home/pazfernando/projects/markdown-preview` |
| Branch | `feat/wi-mdp-001` |
| HEAD at dispatch | `df2a92b3429a3b06bcd19334e5ecafe82a21c1ea` (expected) |
| Base `main` | `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; `git merge-base --is-ancestor main HEAD` exit 0 |
| Ownership | `pazfernando:pazfernando` |
| Worktrees | single worktree at this root |
| Remote | none (`git remote -v` empty) |
| Dirty state at dispatch | 3 modified governance docs (`WORK_ITEM.md`, `owner-decisions.md`, `requirements.md`) plus 17 untracked reviewer/evidence paths, `.bench-opt.mjs` and `.openclaw/`. Preserved; not staged. |

No merge, rebase or cherry-pick was in progress. No remote, push, PR, login, publication, hosting or deployment occurred.

## 3. Change set — code commit `06717a0bab55a7635c03b3132465677a2a16f948`

Commit message: `Reduce the supported document ceiling to 256 KiB per HD-MDP-11 for WI-MDP-001`.

| File | Change |
| --- | --- |
| `src/file-loader.ts` | `MAX_FILE_BYTES` 524,288 → **262,144**; comment cites FR-18 / HD-MDP-11. The existing `>` comparison keeps 262,144 accepted and 262,145 rejected; the defensive post-read re-check uses the same constant. |
| `src/messages.ts` | `tooLarge` exactly `File too large. Maximum: 256 KiB.` |
| `src/app.ts` | Two comments only: recorded 512 KiB relayout/ceiling wording is marked as measured before HD-MDP-11 and the scheduling branch is described as handling typed content above the supported ceiling. `RENDER_TIMEOUT_MS = 2_000` and `DEFERRED_RENDER_MAX_CHARS = 262_144` are unchanged in value. |
| `README.md` | Ceiling description corrected from the stale `1 MiB` to `256 KiB inclusive (262,144 bytes)`; structure row updated. |
| `tests/e2e/helpers.ts` | `CEILING_BYTES` 524,288 → **262,144**; comment cites HD-MDP-11. |
| `tests/e2e/rendering.spec.ts` | MDP-02/MDP-03/MDP-05 titles, boundary comments and the three oversized-file message assertions updated to 256 KiB / 262,144 / 262,145. Assertions and fixtures otherwise unchanged. |
| `tests/e2e/performance.spec.ts` | Ceiling fixture size, test titles and recorded-gap wording updated to 256 KiB / HD-MDP-11. Both `test.fail(...)` annotations are retained because both criteria still fail when executed (§7). |
| `tests/unit/file-loader.test.ts` | Constant assertion, accept/reject boundary, multibyte, BOM and message assertions updated to 262,144 / 262,145 / 256 KiB. |
| `tests/unit/app.test.ts` | Oversized file 524,289 → **262,145** bytes; message 256 KiB. |

Deliberately **not** changed: parser, sanitizer allowlist, link policy, CSP, pre/post-insertion validation, fail-closed deadline and its insertion re-check, accessibility surface, `index.html`, `package.json`, dependency tree, architecture, `DEFERRED_RENDER_MAX_CHARS`, block memoisation thresholds, and every scenario body unrelated to size. No criterion was relaxed and no fixture was reduced beyond the authorised ceiling.

## 4. Commands and raw results (all executed locally)

Raw logs in `evidence/r7/`; exact commands as run from the repository root.

| # | Command | Result | Log |
| --- | --- | --- | --- |
| 1 | `npm run typecheck` | exit 0, clean | `typecheck.log` |
| 2 | `npm run test:unit` | **113/113 passed**, 6 files, 3.75 s | `unit.log` |
| 3 | `npm run build` | exit 0; `dist/assets/index-Bz451nN2.js` 141.23 kB (gzip 57.47 kB), built in 191 ms | `build.log` |
| 4 | `npm run test:e2e` | **54 test lines: 52 passed, 2 executed failures that match their `test.fail` annotation; 0 unexpected failures, 0 unexpected passes, 0 skipped**; 38.6 s | `e2e.log` |
| 5 | `npx playwright test tests/e2e/performance.spec.ts --reporter=json` | exit 0; 7 tests: 5 passed, 2 `failed` with `expectedStatus: failed` | `e2e-performance.json` |

Executed / pass / fail / expected-gap / skipped counts:

| Suite | Executed | Passed | Failed (unexpected) | Failed as expected (recorded gap) | Skipped |
| --- | --- | --- | --- | --- | --- |
| typecheck | 1 | 1 | 0 | — | 0 |
| unit | 113 | 113 | 0 | 0 | 0 |
| browser (full) | 54 | 52 | 0 | 2 | 0 |

The two expected-gap browser tests are **not** compliance. They were executed, failed against the real 500 ms / 100 ms budgets, and are recorded as gaps in §7. The `test.fail(...)` annotation inverts the result, so if the criterion were met the suite would report an unexpected pass and fail; it cannot silently outlive the defect.

## 5. Measurements at the 256 KiB ceiling

Profile: Chromium 159.0.8154.6 (Playwright `chromium-1255`), clean page, viewport 375 × 812, 4× CPU throttling via CDP, assets loaded, AMD Ryzen 7 7730U. Two independent runs are shown where available.

| Criterion / fixture | Run 1 (full suite) | Run 2 (performance spec) | Budget | Verdict |
| --- | --- | --- | --- | --- |
| NF-05 repeated 256 KiB, 20 paste-shape edits, preview | median 311.5 ms, max 411.1 ms | median 309.2 ms, max 449.9 ms | ≤ 500 ms | **Pass**, thin margin (max 450 ms ≈ 10% headroom) |
| NF-05 repeated 256 KiB, 20 real-keyboard edits, preview | median 95.7 ms, max 130.0 ms | median 99.0 ms, max 119.3 ms | ≤ 500 ms | **Pass** |
| Editor display, repeated 256 KiB paste | median 197.9 ms | median 190.9 ms | ≤ 100 ms | **Fail** |
| Editor display, real-keyboard edit at 256 KiB | median 111.3 ms | median 114.3 ms | ≤ 100 ms | **Fail** (recorded-gap test) |
| Mostly-unique 256 KiB preview | 1269.9 ms (`validated`) | 1593.6 ms (`validated`) | ≤ 500 ms | **Fail** (recorded-gap test); completes within the 2 s fail-closed deadline |
| Mostly-unique 256 KiB completeness/semantics | 2,321 paragraphs, last token present, no truncation | same fixture shape | complete | **Pass** |
| MDP-02 repeated 256 KiB single render | 407.1 ms `validated`, 262,144 chars | — | ≤ 500 ms | **Pass**, thin margin |
| MDP-03 file load 1 KiB / 100 KiB / 256 KiB | 1.5 / 12.4 / 44.3 ms | — | ≤ 1,000 ms | **Pass** |
| FR-20 fail-closed, never-completing render | 2,004.3 ms in page | — | ≤ 2,000 ms | **Pass** (cleared, editor kept) |
| FR-20 fail-closed, slow insertion | 2,106.7 ms in page | — | ≤ 2,000 ms | **Pass** (cleared, not displayed) |
| 1 KiB fixture paste preview / display | 13.1 ms / 4.0 ms | 13.4 ms / 5.2 ms | 500 / 100 ms | **Pass** |
| 100 KiB fixture paste preview | median 123.9 ms, max 188.2 ms | median 116.3 ms, max 182.3 ms | ≤ 500 ms | **Pass** |

Observation reported rather than explained: the mostly-unique 256 KiB fixture measured **slower** than the r6 mostly-unique 512 KiB developer figure (849–1,031 ms). At exactly 262,144 characters the document takes the deferred (post-paint) scheduling branch and the whole-document parse/sanitise path; the r6 figure is a different run on different bytes. The conclusion is robust across two runs: it misses 500 ms by a wide margin. It no longer crosses the 2 s fail-closed boundary at this size in either run.

## 6. Boundary, security and accessibility evidence

- MDP-05 executed and passed: 262,145 bytes rejected with the exact 256 KiB message and no document replacement; 262,144 accepted and replacing; multibyte boundary (two-byte `é` + ASCII padding to exact byte counts, bytes not characters); BOM counted in raw bytes and stripped after acceptance; 262,145-byte multibyte and BOM variants rejected while the previously accepted document is retained.
- Unit file-loader coverage passed for the same boundaries including `loadMarkdownFile` reject-before-read and the post-read defence.
- Security suite (MDP-06/07/08/16) passed: script and handler input remain inert literal text, `javascript:` destinations are not actionable, hostile parser output is sanitised, a forced post-insertion violation clears output. No sanitizer, allowlist, CSP or validation change was made.
- Accessibility/layout suite (MDP-10) passed: 320/375/768/1280 px and 200% zoom have no page overflow, 44 × 44 hit areas including Retry, contrast 4.5:1 / 3:1, keyboard order without a trap.
- Smoke suite passed: ordinary build has no test bridge, inline script or inline style; strict CSP without `unsafe-inline`/`unsafe-eval`; no network/storage/beacon API; no request after load.
- Resilience passed: read failure and retry, parse/sanitise failure, never-completing render, slow insertion, stale-render prevention, load-state disabling, reload/privacy, cancelled picker.

## 7. Remaining gaps and limitations (stated, not hidden)

1. **Input-to-editor display at the ceiling fails 100 ms.** Paste median ≈ 191–198 ms and keyboard-edit median ≈ 111–114 ms at 256 KiB under the mandated profile. This is dominated by native `<textarea>` relayout and is recorded by the `test.fail` gap test. It is a criterion miss, not a pass.
2. **Mostly-unique 256 KiB preview fails 500 ms** at 1,270–1,594 ms. It is previewable (validated) and within the 2 s fail-closed deadline, but it does not meet FR-03/NF-05. Also a recorded gap, not a pass.
3. **Trusted clipboard paste remains uncharacterised.** Paste-shaped tests set the editor value and dispatch one input event; that is synthetic fixture setup, not proof of a real clipboard paste. Real keyboard typing tests are trusted input. A real 256 KiB clipboard paste was not measured. The r6 observation that `locator.fill()` / trusted `insertText` did not complete at 512 KiB is historical and is why no `fill()` setup is used.
4. **Typed/pasted content above the supported ceiling is still unspecified** (inherited from r5/r6). No rejection policy was invented; the code path that supports it is unchanged apart from comments.
5. **Single-machine, single-Chromium, single-run evidence.** Timing variance is unquantified beyond the two runs above; the repeated 256 KiB preview has only ~10% headroom at its observed maximum.
6. **Native picker cancellation, true browser zoom and real screen-reader output** retain their earlier limitations; cancellation is simulated.
7. This report does **not** claim independent QA, Security, human acceptance, publication or deployment. The declared reviewer's accepted same-reviewer limitation carries forward: its later implementation verdict is not independent of its own requirements advice.

## 8. Preservation

- Governance/reviewer artifacts were read and hashed on disk; this run wrote only the nine code/test/README files above, this report and `evidence/r7/`. `requirements.md`, `requirements-change-r6.md`, `requirements-review-r6.md`, `owner-decisions.md`, `WORK_ITEM.md`, `ASSUMPTIONS-FOR-APPROVAL.md`, `redesign-proposal.md` and all prior reports/evidence were not edited.
- Staging was explicit per file; no blanket `git add`. `.bench-opt.mjs`, `.openclaw/`, `dist/`, `dist-test/` and the pre-existing dirty governance/evidence paths were never staged.
- Observed post-run SHA-256 of the sealed/preserved inputs (each matching its declared pre-run value where one exists) and the full source/test manifest are in `evidence/r7/preservation.txt` and `evidence/r7/source-test-manifest.txt`.

## 9. Environment

`evidence/r7/environment.txt`: Linux `fernando-OC` x86_64, AMD Ryzen 7 7730U (8C/16T); Node v24.22.2; npm 11.19.1; TypeScript 7.0.2; Vitest 5.1.2; Playwright 1.65.1; Chromium 159.0.8154.6 (`chromium-1255`); baseline commit `06717a0bab55a7635c03b3132465677a2a16f948` on `feat/wi-mdp-001`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; runtime model `nan/deepseek-v4-flash`.

## 10. Reproduction

```sh
cd /home/pazfernando/projects/markdown-preview
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
# optional accounting view:
npx playwright test tests/e2e/performance.spec.ts --reporter=json
```

Raw outputs: `evidence/r7/typecheck.log`, `unit.log`, `build.log`, `e2e.log`, `e2e-performance.json`.

## 11. Handoff

Changed code is local commit `06717a0bab55a7635c03b3132465677a2a16f948`; this report and `evidence/r7/` are carried by a separate evidence commit. Independent DevOps environment/scans, independent QA against the exact revision (including a real trusted paste and the 100 ms display measurement), and triggered Security on the changed bytes remain pending. No acceptance is claimed.
