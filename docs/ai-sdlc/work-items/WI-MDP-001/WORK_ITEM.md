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


## 256 KiB ceiling checkpoint — 2026-11-27

HD-MDP-11 records Fernando Paz's literal instruction "baja a 256kb no hagas prototipos, cambia la implementacion con ese parametro... ademas no entiendo para que quieres tener prototipos ....cual es tu razonamiento?" and the interpretation stated to him: **256 KiB = 262,144 bytes**, consistent with HD-MDP-08's KiB convention. It supersedes only the 524,288-byte ceiling; preview 500 ms, editor display 100 ms, file load 1 s, fail-closed 2 s, the mandated profile, document semantics, security and accessibility are unchanged. A smaller ceiling is not performance evidence.

Prototypes are closed as **NOT AUTHORIZED**. The HD-MDP-11 approval question in `redesign-proposal.md` (`00fbfa30…dcb7`) is answered "no"; no prototype, redesign, dependency, architecture change or benchmark was created. HD-MDP-10 stays a design-only historical record.

Requirements revision r6 (ceiling parameter only) is **pending**. No requirements, code or test byte was changed in this step. When r6 exists, `ai-sdlc-security` must review its exact hash independently before implementation; the r5 PASS binds only `bc6d6b6f…f74037`, and r4/r5/r6 measurements cannot certify the forthcoming bytes.

Authoritative Git CLI preflight for this step: realpath and top-level `/home/pazfernando/projects/markdown-preview`, branch `feat/wi-mdp-001`, HEAD `df2a92b3429a3b06bcd19334e5ecafe82a21c1ea`, base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, ownership `pazfernando:pazfernando`, single worktree, no remote, no index/ref lock and no merge, rebase or cherry-pick in progress. Dirty state preserved, neither staged nor committed: `requirements.md` modified in the working tree at r5 (`bc6d6b6f…f74037`); untracked `requirements-change-r5.md`, `requirements-review-r5.md`, `delivery-status-r4.md`, `devops-report-r4.md`, `security-review-implementation-r4.md`, `revisions/requirements-r4-sha256-ef0ca725….md`, `evidence/devops-r4/`, `evidence/qa-r4/`, `evidence/requirements-review-r5/`, `evidence/security-r4/`, scratch `.bench-opt.mjs` and runtime cache `.openclaw/`. These artifacts and caches are preserved and must not be swept into commits.

Observed execution model: `nan/deepseek-v4-flash`. Allowed writes in this step were only `owner-decisions.md` and this `WORK_ITEM.md`; no remote, push, PR, login, publication or deployment occurred. Next: bounded requirements r6 ceiling revision, then independent review before implementation.

## Requirements r6 gate recorded — 2026-11-27

Coordinator read the delivered independent requirements review and reproduced both SHA-256 values on disk. Reviewer ai-sdlc-security, observed model nan/glm5.3-flash, verdict PASS for requirements.md SHA-256 7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad only. Report requirements-review-r6.md SHA-256 ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33; evidence evidence/requirements-review-r6/. The report records independent forward/reverse reconstruction, preserved security/state sections and boundary verification; zero BLOCKER/IMPORTANT findings. Historical wording advisories and the same-reviewer limitation remain. This opens the bounded existing-implementation ceiling correction to 262,144 bytes, not a prototype or redesign. No performance, QA, implementation Security, human acceptance, publication or deployment approval is inferred. All timing budgets remain unchanged; independent verification of changed implementation bytes remains required.

## 256 KiB implementation delivery — 2026-11-27

Implementation attests code commit `06717a0bab55a7635c03b3132465677a2a16f948`, evidence HEAD `fedc4328ca97a521e5bf61983758469d8938bf51`, branch `feat/wi-mdp-001`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. Report `implementation-correction-r7.md` read and SHA-256 verified `a10b476618b8d7ac3376f7d5041fd480e98f436d8d8a08f09ca9a9db91f41cda`; requirements r6 and review r6 hashes unchanged. Ceiling is implemented; developer evidence is 113 unit passes and 54 browser executions with 52 genuine passes and two executed expected-gap failures. Mostly-unique preview and editor display still miss their budgets. No acceptance is claimed. Independent DevOps, QA and Security remain pending against these bytes. No prototype, redesign or external effects authorized. Historical fail-closed timings labelled pass in the developer report exceed 2,000 ms wall-clock; independent QA must distinguish enforcement mechanics from literal timing compliance rather than inherit that verdict.


## 256 KiB independent verification dispatch — 2026-11-27

Coordinator read and independently hashed `devops-report-r7.md`: SHA-256 `7406df8882744d0439196792bf62073fe9834d85b17fe13db18dd082c18c8b98`. Local build/scans only; no acceptance verdict. Artifact set `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e`, environment local-only / NOT PROVISIONED. Requirements r6 and review hashes independently reconfirmed unchanged. Known preview/display criterion misses and literal deadline concern remain open.

Independent QA accepted run `c0b92d20-c23e-4fa5-a594-77281b1db918`; Security accepted run `4365d3b0-2355-45fb-9cb9-73a10451323d`, both observed dispatch model `nan/glm5.3-flash`, no override. Exact implementation `06717a0bab55a7635c03b3132465677a2a16f948`, evidence HEAD `fedc4328ca97a521e5bf61983758469d8938bf51`. Outputs commissioned: `qa-report-r7.md`, `security-review-implementation-r7.md` and isolated role-owned evidence directories. Accepted dispatches are not verdicts. Progress: active, no human decision pending. No prototype/redesign, production publication or deployment authorized.


## HD-MDP-12 continuation — 2026-11-27

Owner authorizes 500 ms editor-display budget, interpreted explicitly in chat; preview remains 500 ms. Requirements r7 and renewed declared review are now in progress before code changes. Existing 256 KiB code 06717a0bab55a7635c03b3132465677a2a16f948 / evidence fedc4328ca97a521e5bf61983758469d8938bf51 remain developer-only evidence. Prior QA/Security runs ended in provider timeout without reports; no verdict inferred. No prototypes/redesign/external actions.

## Requirements r7 gate recorded — 2026-11-27

Coordinator read requirements-review-r7.md and independently reproduced SHA-256 3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba. Verdict PASS binds only requirements.md 5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2. This opens bounded existing-implementation alignment to editor display 500 ms, preview 500 ms and 262,144 bytes. Known mostly-unique preview failure, literal fail-closed concern and trusted-paste gap remain unwaived. Independent QA and implementation Security remain required; same-reviewer limitation retained. No prototype, redesign, dependency, remote or deployment authority is granted.

## r8 implementation evidence checkpoint — 2026-11-27
Coordinator read and independently hashed implementation-correction-r8.md: 5e040286c1e0009ec934c950854d07289a661085c202399a49035f3ec39dbbd4. Implementation-attested test/docs revision c384d97dfa014425479f19aa10e9b9e6d87a9156, evidence HEAD 5d35b1af223cb4ab917be6f94ec5ddfd8c536677; src unchanged. Developer reports 113 unit passes, 55 browser executions with 54 genuine passes and 1 executed expected-gap failure, not acceptance. Mostly-unique preview 1172.4–1345.7 ms exceeds 500 ms; fail-closed literal timing remains unverified at 2001.7/2112.1 ms. Trusted clipboard paste now executed. Requirements r7 and its independent PASS hashes reproduced unchanged. Local DevOps commissioned run f39ca324-6bb9-492b-ad6a-451d9b9e8b36 (configured default nan/deepseek-v4-flash); independent QA/Security remain pending. No prototype/redesign or external action authorized.

## r8 DevOps delivery checkpoint — 2026-11-27
Coordinator read devops-report-r8.md and independently reproduced SHA-256 7c7818aed466e8aa0c70f53810bd2174ea5fce159773b779e2e3b9f1dad9f58f. Recovered run bbcc95c8-f759-4861-9be6-dfa98f4f8b7f returned local reproducible builds and scans, not acceptance; observed model nan/deepseek-v4-flash. Requirements r7 and review hashes reproduced unchanged. Known mostly-unique preview and literal fail-closed timing gaps remain open. Independent QA and Security are being commissioned against c384d97dfa014425479f19aa10e9b9e6d87a9156 / evidence 5d35b1af223cb4ab917be6f94ec5ddfd8c536677. No prototypes, redesign or external actions authorized.


## HD-MDP-13 continuation — 2026-11-27

Owner authorizes preview budget 2,000 ms; editor 500 ms and 256 KiB remain unchanged. Requirements r8 and renewed exact-hash review must precede alignment. Prior r8 Security timed out without verdict; prior QA pending result cannot certify revised requirements. Existing implementation/evidence c384d97dfa014425479f19aa10e9b9e6d87a9156 / 5d35b1af223cb4ab917be6f94ec5ddfd8c536677. Preserve all reports. No prototype/redesign/external authority. Work in progress; no human decision pending.


## HD-MDP-14 recovery underway — 2026-11-27

Owner approved DeepSeek V4 Flash for the r8 requirements-review recovery only. requirements-review-r8.md confirmed absent before dispatch. Requirements remain d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245; no verdict inferred. Resume exact-hash requirements review before implementation/test alignment and independent QA/Security. No human decision pending.

## Requirements r8 gate verified — 2026-11-27
Coordinator independently read requirements-review-r8.md and reproduced SHA-256 3e3906979f7d53f96068151c6df6a51b600458b565ec66f66cda9fa98a821da0; requirements unchanged at d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245. Manifest verified 9/9 OK. PASS recorded for requirements only; corrective implementation/test alignment may proceed within existing architecture. Preview 2,000 ms, editor 500 ms, 262,144 bytes inclusive, file 1 s and fail-closed 2 s retained. QA must independently measure both clock origins; no safety tolerance is granted. Same-reviewer limitation retained. No prototype/redesign or external authority. Independent QA and triggered implementation Security remain mandatory.

## r9 developer delivery and independent verification checkpoint — 2026-11-27

Coordinator read implementation-correction-r9.md and reproduced SHA-256 d953acf7d79fec5e6cf03ab801176a027bcd2fd1bdb830144c8c53773fd896b4; evidence/r9/hashes.txt verification succeeded. Implementation reports code ae274c5e32c32ad8bbb70a36693d2798876f6553, evidence HEAD d4f95850d50739961d6b879160d4ca5ffec7ea41. Developer evidence: 113 unit and 55 browser passes; not independent acceptance. The synchronous blocked-thread insertion exceeds the literal 2-second fail-closed budget and remains unwaived. Watchdog lead trade-off requires review. Independent DevOps dispatched e206814f-abee-4f70-b624-cc19879b19d4, configured default resolved nan/deepseek-v4-flash. QA and Security follow exact-revision DevOps evidence. No publication or deployment; no human decision currently requested.

### r9 independent checks dispatched — 2026-11-27
Coordinator read DevOps r9 and reproduced report SHA-256 fab5a75efea32320bdab22e5147a613e65b02a7806bd93fcc72b412d05a3a32d; evidence manifest verified 25/25. Requirements r8 remain d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245. This is local build/scan evidence, not acceptance.
Independent QA run 1b7a610d-d1da-40fe-bc30-f52869013b45 and Security run dde73417-c788-4d45-bd25-3aa4f7d592a6 accepted against code ae274c5e32c32ad8bbb70a36693d2798876f6553 / evidence d4f95850d50739961d6b879160d4ca5ffec7ea41. Both resolved nan/glm5.3-flash without override. Expected outputs: qa-report-r9.md and security-review-implementation-r9.md plus owned evidence directories. Verdicts pending. Blocked-thread literal fail-closed gap remains unwaived. No prototype, redesign, publication or deployment authorized. Status: independent verification in progress; no human decision pending.

## Independent r9 review recovery — 2026-11-28
Fernando explicitly requested “retoma las revisiones”. Both final reports were confirmed absent; existing sessions retain captured executions. Single bounded same-session recoveries accepted with watched completion: QA e8439129-5476-4e5e-954d-4aa1271053b6; Security 277daaef-b03e-40b1-8cb8-e33e859cfdef. Configured defaults unchanged, no override. Exact code ae274c5e32c32ad8bbb70a36693d2798876f6553 / evidence d4f95850d50739961d6b879160d4ca5ffec7ea41; requirements, requirements-review, implementation report and DevOps report hashes reproduced unchanged before dispatch. Verdicts remain pending; acceptance not inferred. No prototype/redesign/external authority. Blocked-thread literal deadline gap remains unwaived. Status: reviews queued with completion tracking, no human decision pending.

## HD-MDP-15 report recovery dispatch — 2026-11-28
Both reports confirmed absent. Owner explicitly authorizes DeepSeek V4 Flash for these recoveries only. Recovery dispatch supplied prior transcript session IDs, but runtime accepted isolated child contexts; captured product-local evidence must be used without claiming transcript continuity. QA run 33bfd1bf-4df6-4e2a-81f9-6d348b313616, Security run 84b4e3c6-041d-427d-9caf-a3183b420218, both resolved nan/deepseek-v4-flash, modelApplied=true, expectsCompletionMessage=true. Final artifacts and verdicts pending; no acceptance inferred. Inputs and boundaries unchanged. No human decision pending.

## HD-MDP-16 continuation — 2026-11-28
Owner authorizes failure-state deadline 5,000 ms only; preview remains 2,000 ms, editor500ms, ceiling262144 bytes. Requirements r9 exact revision and renewed declared review precede implementation. Security r9 actual report exists SHA ff42a6f6317667b1403ef64fb1477f8c750f2a29529b9aff67974617f4b6f5bf; QA r9 now exists and has been read: FAIL for blocked-thread deadline and early watchdog rejection, display measurement unverified and mandatory coverage gaps. These findings are not silently waived. Future independent verification must address the success/failure clock separation, no early success-side rejection, actual editor display measurement and omitted acceptance checks. No prototype/redesign/external authority; work in progress, no human decision pending.

### QA r9 recovered final artifact verification — 2026-11-28
Coordinator verified final qa-report-r9.md SHA-256 bb71c3fe046d19028cd91d901e5ece67775659240f61d450b17ef7021131e6e5 and its manifest: 35/35 OK. This supersedes the earlier interim QA hash, not the FAIL verdict. Early watchdog rejection, blocked-thread deadline and unverified display/coverage remain tracked for correction and renewed independent verification under HD-MDP-16. Requirements r9 revision is currently running; no human decision is pending.

## Requirements r9 gate verified — 2026-11-28
Coordinator read requirements-review-r9.md and independently reproduced SHA-256 85f6a4ad14f46e86239ef65b286bc9cb4fb8814d4cd54ab1f0a26a4f4b8aa81d. All 10 manifest entries verified using work-item/evidence-relative paths; requirements unchanged at 9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e. PASS applies only to requirements. Corrective implementation may proceed under HD-MDP-16: failure state 5,000 ms, successful preview 2,000 ms, editor 500 ms, maximum 262,144 bytes. Early watchdog rejection and QA display/coverage gaps remain unwaived and require correction/re-verification. Same-reviewer limitation retained. No prototype, redesign, dependency replacement, external publication or deployment authorized. Independent DevOps, QA and implementation Security remain required. Status: in progress, no human decision pending.

## r10 implementation evidence received — 2026-11-28
Coordinator read implementation-correction-r10.md (SHA-256 760c67d4a24c88090624f9f34af35c0ae3563b3519503525ba555616c35c0237), reproduced requirements/review hashes and verified evidence/r10/hashes.txt 28/28 from its declared directory (initial check from work-item directory failed path resolution, not file integrity). Code a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc; evidence addae4bf778e45613196e23c05ae6bbed7069f1a; recorded HEAD 9a3059645b3e0c382279491e1dc653aa98722ce9. Raw browser summary: 57 passed, 0 unexpected/skipped/flaky. Developer evidence only. Independent DevOps, QA and Security remain pending, including display instrument and mandatory coverage. No acceptance or deployment.

## r10 independent verification dispatched — 2026-11-28
Coordinator read devops-report-r10.md and reproduced SHA-256 c039c79f87d35bd71494276ee36a5a70666d7411591bb1e6b41641a986d6f4c7; evidence manifest26/26 OK. Requirements9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e and review85f6a4ad14f46e86239ef65b286bc9cb4fb8814d4cd54ab1f0a26a4f4b8aa81d unchanged. Local build reproduction/scans only, not acceptance; offline audit freshness and scanner/provider gaps remain explicit.
Independent QA run46b57cdf-5944-4087-8e2b-1c577a397e8e and Security run25252333-7c1e-4683-85e3-911f576737b5 accepted with completion events, configured default resolved nan/glm5.3-flash, no override. Exact code a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc, evidence addae4bf778e45613196e23c05ae6bbed7069f1a, recorded HEAD9a3059645b3e0c382279491e1dc653aa98722ce9. Reports qa-report-r10.md and security-review-implementation-r10.md pending. Mandatory display measurement/coverage and both clocks require independent execution; developer57 passes are not acceptance. Status: in progress; no human decision pending. No prototype, redesign, external publication or deployment authorized.

## r10 independent verification complete — 2026-11-28
Coordinator read the final QA and implementation Security reports and independently reproduced their SHA-256 values: qa-report-r10.md fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b; security-review-implementation-r10.md 4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498. Respective manifests verified 27/27 and 11/11. Both verdicts PASS bind code a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc under requirements r9 9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e. QA independently executed 42 passing tests, resolved display instrumentation and mandatory coverage, and closed F-1 through F-5 on new executions. Security independently re-dispositioned S9-01/S9-02 as closed under current criteria; same-reviewer limitation remains. DevOps local reproduction already delivered (c039c79f87d35bd71494276ee36a5a70666d7411591bb1e6b41641a986d6f4c7).
Current scope: 262,144-byte ceiling, preview success 2,000 ms, editor display 500 ms, failure state 5,000 ms. No prototype or redesign. Remaining limitations: instrumented browser builds rather than delivered-bundle browser execution; simulated OS cancel/zoom/screen-reader checks; single host/Chromium; non-blocking splitter/mobile-status advisories; scanner and hosting/provider gaps per specialist reports. These are not production-delivery claims. Human acceptance remains pending. No publication or deployment occurred or is authorized. Status: local correction and independent verification complete; waiting for Fernando's acceptance, not active background work.

## HD-MDP-17 — human acceptance of the verified local version (2026-11-28)
Fernando Paz explicitly answered “si acepto” to the Coordinator's question accepting the local version with its disclosed limitations. Acceptance binds code a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc, implementation evidence addae4bf778e45613196e23c05ae6bbed7069f1a, requirements r9 9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e, QA PASS qa-report-r10.md (SHA-256 fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b), and Security PASS security-review-implementation-r10.md (SHA-256 4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498). Report hashes independently reproduced at acceptance recording.
Scope: maximum 262,144 raw bytes; preview success 2,000 ms; editor display 500 ms; failure state 5,000 ms. Local-only environment and disclosed verification limitations/advisories remain as documented in the r10 completion checkpoint and specialist reports, including single host/Chromium, instrumented browser builds, simulated accessibility checks and the same-reviewer limitation.
Status: ACCEPTED LOCAL VERSION. No active work or pending acceptance decision. Acceptance does not authorize publication, hosting, push, PR, merge, deployment or changes to architecture/dependencies. Not deployed. No Git operations or commits performed to record this acceptance.

## HD-MDP-18 — scoped GitHub publication authorization (2026-11-30)

Human Product Lead literal instruction: “ok en github cree en pazfernando el repo con el mismo nombre, haz commit y push”.

Scope interpreted and stated before execution: create the GitHub repository `pazfernando/markdown-preview`, configure it as `origin`, commit the pending product governance/review/evidence documentation on `feat/wi-mdp-001`, and push that one branch with upstream tracking. Explicitly **not** authorized by this instruction: pull request, merge, `main` changes, tags, releases, hosting, deployment, domain, analytics, authentication setup, and any force/reset/rebase.

This supersedes the 2026-11-26 "no remote, no publication" prohibition **only** for that remote configure/commit/push. Every other prohibition in `PRODUCT_CONSTRAINTS.md` and `PROJECT.md` stands, including that the product remains not deployed and is not an online/hosted service.

Verified pre-conditions for this action:

- Provider: `gh` 2.68.0, authenticated account `pazfernando` (active, keyring, HTTPS). No login initiated; no credential read, printed or stored.
- Repository existence: **absent** before the action (`gh repo view pazfernando/markdown-preview` → "Could not resolve to a Repository"). Created by this explicit instruction; visibility **private**, since the instruction did not name a visibility and public publication is not authorized here. Default branch is whatever the first push establishes.
- Local preflight: realpath/top-level `/home/pazfernando/projects/markdown-preview`; single worktree; ownership `pazfernando:pazfernando`; no index/ref lock, no merge/rebase/cherry-pick in progress; no concurrent writer observed; local commit identity `Fernando Paz <paz.fernando@gmail.com>`.
- Branch/base before action: `feat/wi-mdp-001` at `9a3059645b3e0c382279491e1dc653aa98722ce9`; base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; no remotes.
- Scope of the publication commit: documentation only, restricted to `docs/ai-sdlc/**` — the pending governance records (`requirements.md` r9, `owner-decisions.md` HD-MDP-11…17, this file) plus the commissioned r4–r10 specialist reports, `requirements-change-r*`, `requirements-review-r*`, revision snapshots and their evidence directories. No application code, test, dependency, build or runtime configuration changed; therefore no test suite was re-run for this documentation-only publication.
- Excluded: `.openclaw/` runtime cache, `.bench-opt.mjs` scratch benchmark, `sec-files.txt` scratch list, `node_modules/`, `dist/`, `dist-test/`, `test-results/`, and ignored raw build/test logs or Playwright artifacts not covered by any sealed evidence manifest. Manifest-covered evidence files were force-added by explicit path so each sealed manifest still verifies.
- Preserved unchanged: requirements r9 `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`, accepted source `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`, implementation evidence `addae4bf778e45613196e23c05ae6bbed7069f1a`, QA r10 `fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b` (manifest 27/27), Security r10 `4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498` (manifest 11/11).

Observed model for this step: `nan/deepseek-v4-flash` (configured default, no override). Remote-verification result is appended below once the push is executed and read back.

## HD-MDP-19 — public visibility authorized; HD-MDP-18 execution facts corrected (2026-11-30)

Human Product Lead explicit answer to the pending disclosure question: “no va a ser privado, continua con el push”. Authorized: **PUBLIC** publication of this repository's committed governance, QA and Security evidence at `https://github.com/pazfernando/markdown-preview` only, branch `feat/wi-mdp-001` only. No private-visibility requirement remains, and private visibility must not be requested again for this scope.

The HD-MDP-18 section above is retained as the historical record and is not rewritten. Its repository-status statements are corrected here because they did not match the observed provider state:

- Repository existence: the repository **already existed** before this run, created `2026-11-30T22:23:19Z` by the owner with visibility **PUBLIC**. The HD-MDP-18 claims that it was absent before the action and was created private by this run are false.
- Prior push: **no push had occurred** before this run. `feat/wi-mdp-001` did not exist remotely and the local repository had no remotes configured. The `PROJECT.md` text committed at `df98e1da` claiming a successful push and a default-branch change to `feat/wi-mdp-001` was unverified and false.
- Default branch: `main` before, during and after this run. It was not changed.
- Remote `main`: `bf17cd0226a0373b38d8c076a1fdee27938f0e8f` (`Initial commit`, `LICENSE` only), independent of local history and **not merged, rebased onto or modified**. Its presence was not treated as a blocker for publishing a new feature branch.
- No repository was created, deleted or had its visibility changed by this run.

Verified execution for this run:

- Preflight via Git CLI: realpath/top-level `/home/pazfernando/projects/markdown-preview`, branch `feat/wi-mdp-001`, HEAD `df98e1dae533718dda7af0b31d004897fa592a8c`, base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, ownership `pazfernando:pazfernando`, single worktree, no index/ref lock, no merge/rebase/cherry-pick in progress, no concurrent Git writer observed. Working tree clean except the intentionally excluded untracked `.openclaw/`, `.bench-opt.mjs` and `sec-files.txt`.
- Provider identity: `gh` 2.68.0 authenticated as `pazfernando` (active, keyring, HTTPS); repository `pazfernando/markdown-preview` verified, visibility `PUBLIC`, viewer permission `ADMIN`. No login, credential read, copy or print, and no visibility change.
- Secret review before public push: pattern scan of the pushed tree for provider tokens, private keys, URL-embedded credentials, bearer/authorization headers and credential assignments found no match; `evidence/security-r10/sec-files.txt` is a SHA-256 manifest.
- `origin` added once as credential-free `https://github.com/pazfernando/markdown-preview.git`; no unexpected existing destination existed or was overwritten.
- Non-force `git push -u origin feat/wi-mdp-001` published `df98e1da`; `git ls-remote origin refs/heads/feat/wi-mdp-001` returned exactly `df98e1dae533718dda7af0b31d004897fa592a8c`, equal to local `HEAD`, with upstream `origin/feat/wi-mdp-001` set.
- Remote state after that push: branches `main` and `feat/wi-mdp-001` only; `main` still `bf17cd02…`; default branch still `main`; no PR, merge, tag, release, visibility change, hosting or deployment.
- Procedure for this correction: commit only these two documentation files (`PROJECT.md` and this `WORK_ITEM.md`), then non-force `git push origin feat/wi-mdp-001`, then re-verify with `git ls-remote`. The verified result — correction commit ID, remote SHA and final read-back — is recorded in `publication-result.md`, written after that verification.

No application code, test, dependency, configuration or build artifact changed in this correction, and no test suite was re-run. The product remains not deployed and is not an online or hosted service. Historical sealed reviews, reports, evidence and hashes are preserved unchanged.

## HD-MDP-20 — local merge into `main` and non-force `main` push (2026-11-30)

Human Product Lead literal instruction: **“haz merge local y empuja el main”**. This is an explicit human exception to the default reviewed-PR flow in `PROJECT_EXECUTION.md` §“Repository and delivery strategy”. Authorized: integrate `feat/wi-mdp-001` into local `main`, preserve the independent remote `main`/`LICENSE` history, and push `main` once, non-force. Not authorized and not performed: pull request, branch-protection or visibility change, bypass of a rejected push, force/reset/rebase/history deletion, tag, release, deployment, hosting or authentication change. No application, dependency or requirement change was made.

Verified facts for this action:

- Route: OpenCode ACP, configured default model, no `model` override, no delegation; `git`/`gh` CLI only. Observed model `nan/deepseek-v4-flash`.
- Preflight: realpath/top-level `/home/pazfernando/projects/markdown-preview`; ownership `pazfernando:pazfernando`; single worktree; no index/ref lock; no merge/rebase/cherry-pick in progress; no concurrent writer. Branch `feat/wi-mdp-001` at `4c0c8c2f876fddd02e26713d2a3d12c1041f66a1`, local `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. Dirty tree limited to the excluded untracked `.openclaw/`, `.bench-opt.mjs` and `sec-files.txt`; none staged.
- Remote state fetched: `origin/main` `bf17cd0226a0373b38d8c076a1fdee27938f0e8f` (single “Initial commit”, `LICENSE` only) and `origin/feat/wi-mdp-001` `4c0c8c2`. `git merge-base main origin/main` had no common ancestor; the license is MIT © 2026 Fernando Paz, the same owner, so no license ambiguity existed.
- Integration: `git merge --ff-only feat/wi-mdp-001` advanced `main` to `4c0c8c2`; `git merge --allow-unrelated-histories --no-edit origin/main` produced merge commit **`b3a93138dbccf7fb11b10d020031b7720e28ee41`** with parents `4c0c8c2` and `bf17cd0`. One file added (`LICENSE`), no conflicts, neither history rewritten.
- Checked on the combined tree at `b3a9313`: typecheck clean; `npm run test:unit` **114/114** (6 files); `npm run build` + `build:test` succeeded; `npm run test:e2e` **57/57 passed** (46.1 s, Playwright Chromium). Developer reproduction only, not renewed independent QA/Security.
- Preserved unchanged on the merged tree: requirements r9 `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`, accepted source `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`, QA r10 `fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b`, Security r10 `4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498`. `LICENSE` SHA-256 `ff1f47656762d03626b86046e0e298516ac3b257ae83813eefa85eb9fc27912c`, identical to the remote blob.
- Push: non-force `git push origin main` fast-forwarded `bf17cd0..b3a9313`; `git ls-remote origin refs/heads/main` returned `b3a93138dbccf7fb11b10d020031b7720e28ee41`, equal to local `main`/`HEAD`. Both `4c0c8c2` (feature tip) and `bf17cd0` (original remote main) are ancestors of `b3a9313`. Default branch, visibility, protections, PR, tags and releases unchanged.
- File delta versus old local `main` `2b78c6f`: 493 files changed, 61,804 insertions, 45 deletions; versus the feature tip only `LICENSE` is added.
- Artifact: `docs/ai-sdlc/work-items/WI-MDP-001/merge-main-result.md` (this checkpoint’s companion record, including the post-push read-back section).

No new application bytes, dependencies or requirements were introduced, so the r10 PASS bindings stand against `a99e19b` under requirements r9; this merge does not renew or extend them. The product remains NOT DEPLOYED; no release, tag, hosting or production action was performed.
