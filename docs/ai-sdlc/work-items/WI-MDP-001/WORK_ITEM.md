# Work Item: WI-MDP-001 — Markdown editor with live preview

- Product: markdown-preview
- Flow / capability: Markdown editing, live preview, `.md` file loading, safe rendering (mobile-first)
- Status: Draft — requirements not yet reviewed; reviewer undeclared; no repository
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

## Human architecture decision
- Owner: Fernando Paz, 2026-11-26. **APPROVED** — static client-side TypeScript + Vite, no framework; editing and preview in the browser; local `.md` reading without uploading content; parser raw HTML disabled plus sanitisation plus CSP; dependencies bundled with no CDN; mobile-first with editor/preview alternation and desktop panels; renderer, XSS, mobile and accessibility tests mandatory. Concrete libraries remain to be selected through the team process. Evidence: `owner-decisions.md`, HD-MDP-02. Approval is not QA, Security verdict or release clearance.
- Functional decisions approved in the same session: `owner-decisions.md`, HD-MDP-01 (raw HTML escaped as text; 1 MiB ceiling; no persistence; no export; no offline guarantee).

## Human decision record
- **HD-MDP-01 (2026-11-26)** — Functional: raw HTML escaped and shown as text; 1 MiB per file; no draft persistence; no export; no offline guarantee.
- **HD-MDP-02 (2026-11-26)** — Architecture: static client-side TypeScript + Vite without framework, as described above.
- These decisions post-date the requirements revision currently under review (`cc755d95…`). They are therefore **not** part of the reviewed artifact; a revision that incorporates them requires its own review.

## Implementation
- Change reference: NOT STARTED
- Precondition satisfied: local Git authorised (HD-MDP-03). Implementation initialises the local repository and reports the commit; application code still waits on the requirements gate.
- Still blocking construction: requirements revision 2 (folding HD-MDP-01/HD-MDP-02 plus the reviewer's corrections) and its independent review verdict.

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
