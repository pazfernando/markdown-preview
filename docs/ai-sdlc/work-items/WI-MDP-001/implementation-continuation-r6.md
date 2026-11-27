# WI-MDP-001 — implementation continuation r6

Date: 2026-11-27. Role: `ai-sdlc-implementation`, configured OpenCode ACP route. Observed runtime model: **`nan/deepseek-v4-flash`** (configured default; no override, no delegation).

This is an implementation continuation record, not independent QA, a Security verdict, human acceptance, publication or deployment. It resumes browser verification of the committed r6 correction after two runtime aborts. It changes no production code and no criteria. Test-only setup defects were corrected where a trusted fixture `fill()` would otherwise stall; those corrections do not weaken any assertion.

## 1. Binding and preflight (actual Git CLI)

```text
root:          /home/pazfernando/projects/markdown-preview
git top-level: /home/pazfernando/projects/markdown-preview
branch:        feat/wi-mdp-001
HEAD:          9e7df266d8328287162bf7ad7c70e284de8d4257  (r6 evidence commit)
code revision: 7509f8c8ef1d8a06ea52d220cbfd625b61e6f443  (r6 code commit)
base main:     2b78c6f2d96534cdeaca564bbf269f8f6cc18def
remote:        none
identity:      Fernando Paz <paz.fernando@gmail.com> (repository-local)
index lock:    none; no concurrent Git writer observed
ancestry:      base, code 7509f8c and HEAD 9e7df26 are ancestors of HEAD
```

Preserved unstaged: Coordinator edits to `WORK_ITEM.md`, `owner-decisions.md`, `requirements.md`; sealed reviews, revisions, `evidence/qa-r4|security-r4|devops-r4|requirements-review-r5`; `.bench-opt.mjs`, `.openclaw/`. No blanket staging, no runtime cache committed.

Inputs re-hashed: `PRODUCT_CONTEXT.md` `b17b146a…36b4ff6d`; AGENTS `39be8930…0840ba4`; requirements r5 `bc6d6b6f…f74037`; review r5 PASS `f83401b1…7dae7f`; `implementation-correction-r6.md` `99bc793f…551be45`. Owner authority stays HD-MDP-08: 512 KiB = 524,288 bytes, with the unchanged budgets preview 500 ms, editor display 100 ms, file load 1 s, fail-closed 2 s, and all security requirements.

## 2. Execution setup

Private bounded runner: test bundle rebuilt to `/tmp/opencode/dist-test-r6`, served on `127.0.0.1:5210`; repository port 4173 was not used; no repository build artifact committed. Each command had a shell bound; each spec file ran separately.

```text
npm run typecheck                                   exit 0
npx vitest run                                      6 files, 113/113 passed, 3.71 s
VITE_TEST_HOOKS=true vite build --outDir /tmp/...   exit 0
npx playwright test -c /tmp/opencode/cont-r6/pw.cont.r6.config.ts <spec>
```

Raw logs are copied to `evidence/r6/continuation/`.

## 3. Browser results — 54/54 executed

| Suite | Executed | Passed | Failed (unexpected) | Failed as expected-gap | Skipped |
| --- | --- | --- | --- | --- | --- |
| layout (MDP-10) | 14 | 14 | 0 | 0 | 0 |
| performance (NF-05) | 7 | 4 | 1 | 2 | 0 |
| rendering (MDP-01–05, 09, 12, 15) | 11 | 11 | 0 | 0 | 0 |
| resilience (MDP-11, 13, 14, 17) | 9 | 9 | 0 | 0 | 0 |
| security (MDP-06, 07, 08, 16) | 5 | 5 | 0 | 0 | 0 |
| semantics | 3 | 3 | 0 | 0 | 0 |
| smoke (build, CSP, NF-06) | 5 | 5 | 0 | 0 | 0 |
| **Total** | **54** | **51** | **1** | **2** | **0** |

Playwright counts expected failures as “passed” in its summary; they are separated here and are **not** compliance. The unexpected failure is real.

### 3.1 Performance detail

| # | Test | Result | Observed |
| --- | --- | --- | --- |
| 1 | 20 paste edits, 1 KiB + display ≤ 100 ms | PASS | preview median 12.7 ms, max 51.3 ms; display median 2.7 ms |
| 2 | 20 paste edits, 100 KiB | PASS | median 117.3 ms, max 180.0 ms; display median 75.2 ms |
| 3 | 20 paste edits, 512 KiB repeated | PASS | median 187.5 ms, max 244.1 ms; display median 629.0 ms |
| 4 | 20 typing edits, 512 KiB repeated | PASS | median 210.9 ms, max 351.0 ms; display median 241.1 ms |
| 5 | mostly-unique 512 KiB completeness/semantics | **FAIL** | `render-error`: the render exceeded the 2 s fail-closed deadline and was cleared. In the earlier bounded run the same fixture passed at 1,812.4 ms. |
| 6 | mostly-unique 512 KiB ≤ 500 ms (`test.fail`) | FAILED (expected gap) | budget missed by a wide margin |
| 7 | 512 KiB typing display ≤ 100 ms (`test.fail`) | FAILED (expected gap) | native textarea floor |

Test 5 is the material new observation: the mostly-unique 512 KiB document sits across the 2-second fail-closed boundary. It is therefore not only slower than 500 ms; it is **not reliably previewable at all**, because some runs are cleared by the fail-closed contract. That is correct fail-closed behaviour, and simultaneously a failure of FR-03/MDP-02 for that content.

### 3.2 Other observed values

- MDP-02 512 KiB repeated paste: 266.5 ms, editor 524,288 chars, validated.
- MDP-03 file load: 1 KiB 2.1 ms, 100 KiB 11.2 ms, **512 KiB 53.7 ms** (≤ 1 s).
- MDP-03 BOM and MDP-05 raw-byte boundaries (524,288 accepted / 524,289 rejected, multibyte, BOM): PASS.
- MDP-13 final-insertion overrun: fail-closed surfaced at **2,106.4 ms in page**, no `validated` event, preview cleared, Retry recovered.
- Resilience never-completing render: fail-closed at 2,003.6 ms in page.
- Layout/accessibility: 14/14, including 44 px hit areas, 200% zoom equivalents, contrast/focus and keyboard order.
- Security: 5/5, including inert script/handler input, unsafe-link neutralisation, hostile parser output and immediate post-insertion clearing.
- Semantics: 3/3 cross-block reference and loose-list regressions.

## 4. Test-harness corrections (tests only, no criteria changed)

Two performance tests placed the 512 KiB fixture with `locator.fill()`, which uses the trusted `Input.insertText` path shown in r6 not to complete at that size. Both now set the fixture value and dispatch one input event, then wait for the validated state; the measured edit remains real keyboard input. `npm run typecheck` passes after the change, and the final full performance run used it. This is a setup fix only; no assertion, fixture size or budget was altered.

## 5. Requirement position

| Criterion | Position |
| --- | --- |
| 512 KiB = 524,288 bytes, exact message, raw-byte/BOM/multibyte counting | Implemented; unit and browser verified |
| Repeated-paragraph 512 KiB preview ≤ 500 ms | Passes in developer runs (max 351.0 ms typing, 244.1 ms paste) |
| Mostly-unique 512 KiB preview ≤ 500 ms | **Not met**: 1,812.4 ms when it completes; sometimes exceeds 2 s and fails closed |
| Editor display ≤ 100 ms at 512 KiB | **Not met**: native textarea floor 379.5–536.0 ms |
| File load ≤ 1 s at 512 KiB | **Met**: 53.7 ms |
| Fail-closed 2 s across final insertion | Implemented; unit and browser verified (2,106.4 ms) |
| Security/semantics/accessibility | Browser suites pass; independent Security review of `7509f8c` still required |

These remain developer results. Independent QA/DevOps/Security and human acceptance are pending.

## 6. Architecture decision (proposal only; not approved, not implemented)

The 500 ms mostly-unique and 100 ms editor-display budgets cannot be met with the current renderer and a plain `<textarea>` under the mandated profile; the mostly-unique document also intermittently crosses the 2 s fail-closed deadline.

1. **Token-to-DOM renderer with the existing independent allowlist validator** and post-insertion validation, raw HTML still disabled, CSP unchanged, DOMPurify retained as a test oracle. Measured basis: sanitise 519.5–660.9 ms dominates; a parse+validate floor of 160.2 ms is the only measured evidence a sub-500 ms path is physically possible. Security-critical; requires a prototype, equivalence/abuse tests and independent Security review. It would also need to be fast enough to stay clear of the 2 s deadline, not merely under 500 ms. Does not fix the editor-display floor.
2. **Windowed/virtualised surfaces** (preview and/or editor). Material fidelity trade-offs: find-in-page, selection, accessibility tree, “output matching the latest edit”. Needs owner approval and its own QA/Security; the only route to a sub-100 ms display at 512 KiB.

Recommendation: time-box option 1 under Security review against the exact mostly-unique 512 KiB fixture, with a hard stop if it cannot demonstrate a stable sub-500 ms result with margin below 2 s; otherwise escalate option 2 and obtain an explicit owner decision for the display budget or editor surface. Do not reduce the ceiling, fixtures or budgets as a substitute.

## 7. Remaining gaps

- Mostly-unique 512 KiB: both the 500 ms budget and reliable preview completion fail; independently reproducible.
- 100 ms editor display at 512 KiB: blocked by the native textarea floor.
- Real clipboard paste at 512 KiB: still not characterised; the trusted `insertText` path did not complete.
- Unthrottled comparison: not executed.
- Independent DevOps, QA and Security for `7509f8c`; human acceptance.
- `README.md` still states the old 1 MiB ceiling (outside authorized file scope).

## 8. Cleanup and handoff

Own test/preview processes are stopped before returning; ports 4173/5199/5210 verified free. No remote, push, PR, login, deployment or external send. No production or architecture change. Independent reviews follow; no acceptance is claimed.
