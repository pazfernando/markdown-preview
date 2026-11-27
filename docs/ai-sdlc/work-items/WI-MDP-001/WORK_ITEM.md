# Work Item: WI-MDP-001 — Markdown editor with live preview

- Product: markdown-preview
- Flow / capability: Markdown editing, live preview, `.md` file loading, safe rendering (mobile-first)
- Status: Requirements r4 independently reviewed PASS; correction locally committed with residual large-input failure; DevOps checks commissioned; independent QA/Security pending. NOT VERIFIED; human acceptance pending.
- Human Product Lead: Fernando Paz
- Request and approved scope reference: `/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/scope-2026-11-26.md` (literal scope decision, 2026-11-26)
- Sources and revisions:
  - `docs/ai-sdlc/scope-2026-11-26.md` — approved scope statement (draft-status source; it is the only product-rules source and it is not an independent standard)
  - No external functional guide was supplied for this product. Rendering semantics are intended to follow CommonMark; that selection is a **proposal**, not an approval, and is recorded in the reviewer/architecture proposal.

## Goal and boundaries
- Desired outcome: on a phone-sized screen, a person can type or paste Markdown, open a local `.md` file, and see correctly rendered output update as they edit, without a script in that content ever running in the page.
- In scope: editor surface; live preview update; local `.md` file loading; Markdown-to-HTML rendering with sanitisation; mobile-first layout and interaction; safe handling of malformed, oversized or non-UTF-8 input; accessible and keyboard-usable basics.
- Exclusions:
  - Accounts, authentication, server-side storage, sharing or collaboration
  - Backend services of any kind; the page performs no network request with user content
  - Publication, hosting, domain, TLS, analytics, deployment
  - Export to PDF or download of rendered output (undecided, see scope open items)
  - Real-time multi-user editing, comments, version history
  - Rich-text/WYSIWYG editing

## Requirements — ai-sdlc-requirements
- Document: `docs/ai-sdlc/work-items/WI-MDP-001/requirements.md` — **revision 2**, SHA-256 `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229`, status Draft r2, not reviewed. Verified on disk by the Coordinator.
- Revision 1 preserved byte-identical: `revisions/requirements-r1-md5-cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58.md`, re-hashed to `cc755d95…` — the reviewed artifact is untouched.
- Revision 2 folds: C1–C6 from the independent review, and HD-MDP-01's five functional decisions. It introduces **DEC-06** as the sole remaining product question (Markdown syntax/conformance baseline).
- Provenance: **44 ids — 13 SOURCED / 30 DESIGN ASSUMPTION / 1 UNRESOLVED**. The sourced count rose because the owner's decisions now have a citation rather than because new rules were invented.
- Scenarios: 17 total; MDP-03/06/07/10/16/17 changed.
- Status: DELEGATED for independent re-review 2026-11-26, pinned to the r2 hash above; output `requirements-review-r2.md`.

## Independent domain review
- Reviewer: **`ai-sdlc-security`**, declared by the Human Product Lead on 2026-11-26 (option A of the proposal document). Context: `docs/ai-sdlc/PRODUCT_CONTEXT.md`.
- Accepted limitation, part of the decision rather than a later discovery: the same agent later performs the security gate on the implementation, so that verdict is not independent of its own requirements advice. Final security evidence must state this.
- Verdict: **CONDITIONAL** (2026-11-26) — 4 IMPORTANT, 3 ADVISORY, 0 BLOCKER. Evidence: `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review.md`, SHA-256 `441928a68d4b7d17b62ac5916fa83d32e9b603917a829e13de1ec329f2d162fb`, verified on disk. Reviewed requirements hash `cc755d95…`; reviewer recorded the work-item hash `0f412cba…` independently.
  - Q1 provenance sound: the 5 SOURCED ids map to the literal scope text; 5/33/5 counts consistent; pending decisions labelled rather than assumed.
  - Q2 most likely bypass named: fail-closed wired only to pre-insertion failures, so a post-insertion mutation/parse-context divergence had no mandated clear; SEC-03's removal list was not allowlist-complete.
  - Q3 14 of 17 scenarios executable; MDP-13/14/16 presuppose failure/delay/substitution seams no requirement defined; coverage gaps for NF-03/04/05 assertions.
  - Q5 six corrections C1–C6 required before PASS; the corrected revision needs its own review.
  - Reviewer could not verify: nothing executed (document-only), no Git revision existed at review time, agent-availability evidence accepted as declared.
- Follow-up: revision 2 commissioned 2026-11-26, folding C1–C6 plus HD-MDP-01/HD-MDP-02. Its hash must be reviewed independently before this gate is considered passed.

### Revision 2 review — PASS (2026-11-26)
- Evidence: `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r2.md`, SHA-256 `2cc5a75a2d9ead4e813dc07a2195f1261cedc22b707ee4f54797ab2e42a8e1ad` (189 lines), verified on disk.
- Verdict: **PASS**, binding only to requirements SHA-256 `6add860f…ed55229`. Conditions recorded on the verdict:
  1. **DEC-06 remains open** — the Markdown syntax/conformance baseline is the owner's decision and must be settled before construction.
  2. Any further edit to `requirements.md` voids this PASS and requires renewed review of the new hash.
  3. The single-reviewer limitation must be restated in later security evidence: the same agent reviewed these requirements and will judge the implementation.
- Closure: **C1–C6 all CLOSED**, re-assessed rather than re-accepted. Regression walk found no weakening, deletion or downward re-labelling; SEC-01/04/05/07 byte-identical, SEC-02/03/06/08 strengthened, all five r1 SOURCED rows byte-identical. Reviewer independently recounted 44 ids = 13 SOURCED / 30 DESIGN ASSUMPTION / 1 UNRESOLVED and 14 changed rows plus 6 changed scenarios, matching the author's claim.
- Severity: 0 BLOCKER, 0 IMPORTANT, 1 ADVISORY (N2-01: FR-03/04 still call the 1 MiB ceiling "proposed" although HD-MDP-01 approved it; label only, value identical) and 1 traceability note (N2-02).
- Coordinator decision: **do not edit r2 to fix an advisory label**, because any edit voids the PASS. N2-01 rides into the next revision, which DEC-06 will force anyway.

### Revision 3 (2026-11-26) — DEC-06 decided, under review
- Document: `requirements.md`, SHA-256 `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f`, status Draft r3.
- Snapshots preserved byte-identical: r1 `cc755d95…`, r2 `6add860f…` (the revision that passed). Both re-hashed by the Coordinator from disk.
- DEC-06 **DECIDED** by HD-MDP-04: finite v1 feature list plus explicit exclusions (tables, nested lists). No CommonMark version or conformance level is claimed.
- Honesty treatment: the standalone thematic separator stays a labelled DESIGN ASSUMPTION because the owner did not name it; FR-16/17 fallback behaviour and fixture-level detail likewise remain assumptions.
- N2-01 advisory corrected: the 1 MiB ceiling is no longer described as "proposed"; the value is unchanged.
- Provenance recounted: **44 ids — 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED**. The sourced increase must be justified by the owner's decision rather than by relabelling; the reviewer is asked to verify exactly that.
- Status: independent re-review commissioned 2026-11-26 against the r3 hash; output `requirements-review-r3.md`.

### Revision 3 review — PASS (2026-11-26)
- Evidence: `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r3.md`, SHA-256 `21e2f3d1fdebce61085f8aa82ddb57fc21ed2563a70542b6f212f7dd8f4eff6d`, verified on disk by the Coordinator.
- Verdict: **PASS** for the requirements gate, binding only to requirements SHA-256 `0f411c15…f57f`. Severity: 0 BLOCKER, 0 IMPORTANT, 1 ADVISORY (N3-01, wording precision). N2-01 closed.
- Reviewer verified independently: DEC-06 reproduces the owner's eight named features and two exclusions with no standard, version or conformance claim; the thematic separator is declared unapproved in all six places it appears; no regression outside DEC-06/N2-01 (SEC-01–08 and NF-01–08 byte-identical); provenance recountered as 44 = 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED, with the 13→20 jump explained item by item (+6 named features, +1 decision).
- **Conditions carried on the PASS:**
  1. The verdict binds only that hash; any edit voids it.
  2. **The 24 DESIGN ASSUMPTION items still require the Human Product Lead's approval before construction.** This is the live gate, not a formality.
  3. The single-reviewer limitation must be restated in later security evidence.
  4. N3-01 is advisory and does not block.
- Not covered: implementation, QA, deployment, publication, human acceptance, library selection. Nothing was executed.
- Assumption groups awaiting the owner, from §9: **FR-03/04, 06–08, 14, 16–17, 19–22** (timing, paste, decoding, replacement, feedback, concurrency, thematic separator, empty-state and malformed-syntax fallback); **SEC-03–08** (the enforceable safety mechanisms — allowlist, fail-closed, URL normalisation, no automatic fetch, post-insertion validation); **NF-02–06, NF-08** (numeric usability/performance targets, privacy detail, open-page connectivity).

## Human architecture decision
- Owner: Fernando Paz, 2026-11-26. **APPROVED** — static client-side TypeScript + Vite, no framework; editing and preview in the browser; local `.md` reading without uploading content; parser raw HTML disabled plus sanitisation plus CSP; dependencies bundled with no CDN; mobile-first with editor/preview alternation and desktop panels; renderer, XSS, mobile and accessibility tests mandatory. Concrete libraries remain to be selected through the team process. Evidence: `owner-decisions.md`, HD-MDP-02. Approval is not QA, Security verdict or release clearance.
- Functional decisions approved in the same session: `owner-decisions.md`, HD-MDP-01 (raw HTML escaped as text; 1 MiB ceiling; no persistence; no export; no offline guarantee).

## Human decision record
- **HD-MDP-01 (2026-11-26)** — Functional: raw HTML escaped and shown as text; 1 MiB per file; no draft persistence; no export; no offline guarantee.
- **HD-MDP-02 (2026-11-26)** — Architecture: static client-side TypeScript + Vite without framework, as described above.
- These decisions post-date the requirements revision currently under review (`cc755d95…`). They are therefore **not** part of the reviewed artifact; a revision that incorporates them requires its own review.

## Implementation
- Change reference: **local commit `2b78c6f`** — documentation baseline (12 files); **local commit `1e55ad9`** — requirements r3 plus its independent PASS. Both verified on disk; no remote exists.
- Application code: NOT STARTED. Gated on owner approval of the 24 design assumptions and a subsequent reviewed revision.
- Precondition satisfied: local Git authorised (HD-MDP-03) and identity approved (HD-MDP-05).

## Independent verification
- Reviewer: none
- Tests actually executed: none

## Delivery and security
- Pipeline / infrastructure / scans: NOT STARTED (no hosting authorized)
- Security trigger: **applies by design.** Rendered Markdown is an untrusted-input-to-DOM path; XSS containment is the dominant risk of this product and needs independent verification, not a self-assessment.

## Human acceptance
- Decision: PENDING
- Owner, date, evidence and rationale: —

## Open decisions awaiting the Human Product Lead
1. ~~Independent reviewer~~ — DECIDED 2026-11-26: `ai-sdlc-security` (option A), limitation recorded above.
2. ~~Architecture~~ — APPROVED 2026-11-26: option 1 (HD-MDP-02). Concrete libraries still to be selected through the team process.
3. ~~Five functional items~~ — APPROVED 2026-11-26 (HD-MDP-01). They must now be folded into a requirements revision and re-reviewed.
4. ~~Repository~~ — **AUTHORISED 2026-11-26 (HD-MDP-03): local Git only.** Base branch `main`, task branch for this work item. No remote, publisher, hosting or deployment. Implementation performs initialisation and reports the commit.

## Current correction checkpoint — 2026-11-27

HD-MDP-07 records the literal instruction to use 500 ms, correct rendering failures and complete independent verification. Older sections above are historical and are not current gate status.

Requirements revision 4 is now the reviewed correction target: `requirements.md` SHA-256 `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde`, independently reviewed **PASS** by the declared `ai-sdlc-security` in `requirements-review-r4.md` SHA-256 `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d`. The verdict binds only that r4 hash and restates the same-reviewer limitation for the later security gate. HD-MDP-02/06 carry forward; no new architecture approval is claimed.

Implementation correction is local commit `8afc6a398a156cf70ea8b8de4ed8030c42c09035` on `feat/wi-mdp-001`, based on the previous HEAD `8679a5f44bb69dd6de7722479baadf2f54124d54` and base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. No remote, push, PR, login or deployment was performed. The exact commands, raw evidence and remaining limitation are recorded in `implementation-correction-r4.md`; the product decisions are updated in `implementation-decisions.md`.

Developer-executed evidence for that commit: `npm run typecheck` clean; `npm run test:unit` **96/96 passed** (5 files); `npm run test:e2e` **46/46 passed**. NF-05 under the mandated 375×812, 4× CPU profile: 1 KiB max **34.2 ms**, 100 KiB max **68.4 ms**, 1 MiB max **448.1 ms**, all outcomes `validated`; MDP-02 measured **453.3 ms** with the editor at 1,048,576 characters and 13,274 rendered paragraphs. MDP-03 read-to-replacement: 2.2 ms / 10.9 ms / 79.8 ms for 1 KiB / 100 KiB / 1 MiB. MDP-13's never-completing render still fails closed at 2,000.6 ms in page. Inline links now measure at least 44×44 CSS px for normal and one-character links. These are local implementation results, not independent QA or Security verdicts.

**Remaining limitation, stated rather than hidden:** the block-memoised path fixes the specified repeated-paragraph fixtures, but a 1 MiB document made of mostly unique blocks keeps the whole-document parse/sanitise path and measured **4,046 ms with `render-error`** under the same profile. It is not claimed to meet 500 ms. The 100 ms input-to-editor-display budget was not independently instrumented; native picker cancellation, true browser zoom and real screen-reader output retain their earlier limitations. Independent QA should test a unique-content 1 MiB fixture and decide whether this limitation is acceptance-blocking.

Pending: DevOps local environment/scans, independent QA and triggered Security against exact revision `8afc6a3`, and human acceptance. Security's accepted same-reviewer limitation remains explicit. Publication and deployment are not completed or implied. Historical preflight and prior-run records remain preserved above.

## Correction delivery checkpoint — 2026-11-27
- Implementation code revision `8afc6a398a156cf70ea8b8de4ed8030c42c09035`; evidence HEAD `956689b45362cc1f1cfd1b8e7152a89034ecafcb`, branch `feat/wi-mdp-001`, supplied by Implementation ACP. No Coordinator Git execution.
- Report `implementation-correction-r4.md` SHA-256 `3b62224a5bf4e09c4d1b6c34d75d4b3e31cedd2663ef968713c390a356307549`, read on disk. r4 requirements/review hashes independently rechecked unchanged.
- Developer reports 96 unit and 46 browser tests passing on repetitive fixtures; this is not independent verification. Unique-content 1 MiB diagnostic remains `render-error` at 4045.8 ms. The 100 ms input display budget remains unmeasured. No general-performance success claim is warranted.
- DevOps commissioned: run `5e6ba504-6f1f-40be-8732-768f45050815`, default resolved model `nan/deepseek-v4-flash`; expected `devops-report-r4.md`. Accepted dispatch is not completion. QA and Security will receive exact revision and scan evidence; no publication or deployment authorized.


## r5 correction and material decision gate — 2026-11-27

Coordinator read `implementation-correction-r5.md` on disk: SHA-256 `54d16327b5e9617e2522236f7cfab96d68741b6c307174e50237838a46ea01b8`. Implementation supplied code revision `b1ec11a7ff65cd3d335115661087ca403a5a5d33`, evidence revision `3f0615b8b9f59c9f76eb690b4a8caeef0d735945`, branch `feat/wi-mdp-001`, unchanged base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. Coordinator did not execute Git. Requirements r4 hash rechecked unchanged (`ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde`).

Implementation reports reference-definition and loose-list semantic corrections, clean typecheck, 110 unit and 49 browser tests passing. These remain developer evidence, not independent r5 verification. General unique-content 1 MiB still misses 500 ms (warm 1603–1803 ms pipeline; cold 2183 ms). Native textarea first-frame diagnostic at 1 MiB is 902–1087 ms without application rendering, exceeding 100 ms. The report also identifies a pre-existing final-insertion gap in enforcement of the 2-second deadline; this must be corrected and independently retested, not implicitly accepted as a performance trade-off.

Material human decision needed: authorize a design proposal for windowed/incremental editor and preview (including document semantics, find, selection, accessibility, cold load and safety), or explicitly revise/except the performance criteria. No changed architecture, reduced ceiling, relaxed requirement or risk exception is approved by this checkpoint. Recommendation: evaluate redesigned rendering/input rather than accept known noncompliance; prototype feasibility is not a guaranteed 500 ms result. Exact architecture/contracts must be approved before construction. Renewed independent QA and Security for r5 remain pending; prior Security evidence does not certify changed bytes. No acceptance, publication or deployment.


## 512 KiB scope revision checkpoint — 2026-11-27

HD-MDP-08 supersedes only the old size ceiling: maximum 524,288 bytes. Requirements revision and renewed independent review are pending; no performance success is implied. Existing r4/r5 results retain their original bindings and cannot certify the forthcoming bytes. Preserve Coordinator work-item edits and all historical evidence. Preflight returned branch feat/wi-mdp-001, HEAD 3f0615b8b9f59c9f76eb690b4a8caeef0d735945, base 2b78c6f2d96534cdeaca564bbf269f8f6cc18def from filesystem inspection only, not authoritative CLI attestation. Implementation must verify git CLI state before coding. Runtime cache .openclaw/tmp and scratch .bench-opt.mjs must not be swept into commits.

### Requirements r5 review delivery blocker

Requirements r5 exists at SHA-256 `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037`; change record `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377`. Review run `eed28f13-d809-4c77-bd16-9da669c723d2` and bounded retry `53cf9e67-a24e-4b1b-9ef0-06c9cd0c36f6` produced no requirements-review-r5.md. Coordinator rechecked the expected path after the retry: absent. The reviewer reports successful input/diff verification but no delivered verdict artifact; no PASS is recorded. Configured default and dispatch-resolved model: `nan/glm5.3-flash`; retry session history independently shows provider `nan`, model `glm5.3-flash`, with a length-limited response before failure. No model override was applied. Per the gate-handoff retry limit, dependent coding is paused pending Fernando's model selection for recovery. Recommendation: explicitly select `nan/deepseek-v4-flash` for this recovery, with no silent fallback. This is a review-runtime delivery blocker, not evidence that 512 KiB performance passed or failed. No publication or deployment.


### Requirements r5 reviewer recovery authorized

HD-MDP-09 records Fernando's explicit approval for the single recovery attempt with ai-sdlc-security using nan/deepseek-v4-flash. The requirements hash remains bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037. No delivered review verdict exists yet; dependent coding remains gated.

### Requirements r5 gate delivered — 2026-11-27
Coordinator read and independently hashed requirements-review-r5.md: f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f. Reviewer ai-sdlc-security returned PASS bound only to requirements bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037, rechecked unchanged. Recovery evidence files exist. Authorized single-recovery model nan/deepseek-v4-flash was observed. Zero blocking findings; N5-01/N5-02 advisory wording and historical hash notes remain visible. The earlier missing-report blocker is resolved. No performance or implementation certification is implied. Continue HD-MDP-08 local correction on the existing branch, followed by renewed DevOps/QA/Security evidence. Same-reviewer limitation remains; no external publication/deployment authority.


## r6 delivery checkpoint — 2026-11-27

Implementation returned code `7509f8c8ef1d8a06ea52d220cbfd625b61e6f443` and evidence HEAD `9e7df266d8328287162bf7ad7c70e284de8d4257`. Coordinator read and independently hashed `implementation-correction-r6.md`: `99bc793f01f4daac01328a6b05e7b1d45113d28e2dcf0ae4e58d2e356551be45`. The 512 KiB ceiling is implemented; developer checks: 113 unit tests passed, browser suite only 17/54 completed. No independent verification or acceptance is established for these bytes. Mostly-unique 512 KiB preview measured 849–1031 ms and editor display exceeds 100 ms; reducing the ceiling did not satisfy existing budgets. Trusted-paste evidence remains unresolved; synthetic fixture insertion is not real clipboard proof. Full browser coverage, DevOps and independent QA/Security remain pending. Material renderer/editor architecture changes require Fernando's decision before implementation. No remote publication or deployment authorized or performed.

## Browser continuation result — 2026-11-27

Implementation continuation report independently read and hashed: `implementation-continuation-r6.md`, SHA-256 `e6b3fe1e82f6d3883bab13949901fc8df2a146fdf2da9a95a0bc668fa068bfd5`. Implementation reports evidence HEAD `b95237c40fc108e656cb7260a9321529c0bd8643`, code `7509f8c8ef1d8a06ea52d220cbfd625b61e6f443`. All 54 browser tests accounted for: 51 pass, 1 unexpected failure, 2 expected-gap failures (not compliance), 0 skipped. Mostly-unique 512 KiB intermittently fails closed above 2 seconds and misses 500 ms; editor misses 100 ms. File-byte boundaries and file loading pass developer checks. Independent verification remains pending, not certified by these results. Material rendering/editor change requires owner approval; no architecture change, publication or deployment approved.


## Redesign proposal authorization checkpoint — 2026-11-27

HD-MDP-10 records Fernando Paz's literal **“yes”** to preparing an editor/live-preview redesign proposal and **“no”** to construction. The design-only proposal is `docs/ai-sdlc/work-items/WI-MDP-001/redesign-proposal.md`, SHA-256 `00fbfa308dcb95445c1bacc90a0e16a903bf29628c592ca430cd643714dcb7`, read back from disk. It is not an approved architecture and no prototype was built.

Prepared against unchanged criteria: maximum 524,288 bytes; preview 500 ms; editor display 100 ms; file load 1 s; fail-closed 2 s; 375 × 812 with 4× CPU throttling. The proposal records measured r6 facts separately from unproven feasibility, compares three options, recommends a bounded Option 1 prototype, states a hard stop, and proposes a future prototype/QA/Security acceptance sequence. DOMPurify replacement is not asserted as approved; any token-to-DOM runtime change remains behind an independent Security gate.

Observed runtime model for this preparation: `nan/deepseek-v4-flash`. Git CLI preflight: root `/home/pazfernando/projects/markdown-preview`, branch `feat/wi-mdp-001`, HEAD `b95237c40fc108e656cb7260a9321529c0bd8643`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, no remote; r6 code revision `7509f8c8ef1d8a06ea52d220cbfd625b61e6f443` exists. No production code/test change, dependency, prototype, broad test rerun, remote, push, PR, login or deployment occurred. Existing Coordinator records, requirements r5 (`bc6d6b6f…f74037`) and untracked evidence were preserved; `requirements.md` remains untouched.

Pending: Fernando's exact answer to the HD-MDP-11 approval question in the proposal. Until then, dependent redesign construction remains paused. The current implementation remains NOT VERIFIED for r6 bytes, and independent QA/Security and human acceptance remain pending.
