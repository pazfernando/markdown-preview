# Independent requirements review — r9 — WI-MDP-001 (markdown-preview)

Reviewer: ai-sdlc-security (the agent declared in `docs/ai-sdlc/PRODUCT_CONTEXT.md`).
Date: 2026-11-28. Review type: document-only independent requirements review of Draft r9.
Observed runtime model: `nan/glm5.3-flash` (session-reported model identity; configured default; no override applied).
Role-applicable skills: none — the product context explicitly declares `skills: []`; none was substituted or claimed.

## 1. Verdict

**PASS** — binding **only** to `requirements.md` SHA-256
`9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`.

Severity of this review: **0 BLOCKER, 0 IMPORTANT, 0 ADVISORY findings newly raised**. Carried, unwaived
QA/Security and coverage items are restated in §6 and are not requirements-gate failures; they bind to
implementation revisions, not to this r9 hash.

Any further edit to `requirements.md` voids this PASS and requires renewed independent review of the new hash.

## 2. Scope of this review

Authorized root: `/home/pazfernando/projects/markdown-preview` (documentary review only; no Git, `.git`,
provider, code/test edit, install or external action). Work item:
`docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` SHA-256
`8241c836ab99a18580fff6eee6f73b2529eda5cbd9f8d0ac55157fea2a7dd147`. Approved scope source:
`docs/ai-sdlc/scope-2026-11-26.md`. Product context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256
`b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` (verified on disk). Glossary
`docs/ai-sdlc/GLOSSARY.md`, constraints `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md`, repository `AGENTS.md`,
shared `README.md` / `PROJECT_EXECUTION.md` / `VERIFICATION_DELIVERY.md` /
`PRODUCT_CONTEXT_CONTRACT.md` all read before acting. Skills availability: context declares `[]`; nothing installed
was borrowed.

Reviewed inputs, all SHA-256-verified on disk by this reviewer before and during the review:

| File | SHA-256 | Equal to handoff |
| --- | --- | --- |
| `requirements.md` (r9, the reviewed artifact) | `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e` | ✔ |
| `requirements-change-r9.md` | `a4daf800a0a3a8b8d2da0cf9e563331ebd8f5f53b1425f1d80daf2b1473e74e7` | ✔ |
| `revisions/requirements-r8-sha256-d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245.md` | `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` | ✔ (r8 snapshot byte-identical to r8 by filename-embedded hash) |
| `WORK_ITEM.md` | `8241c836ab99a18580fff6eee6f73b2529eda5cbd9f8d0ac55157fea2a7dd147` | ✔ |
| `owner-decisions.md` | `5d115cea8bd5c6cf4ade418acf0487c57c6c0095f62f69dd3eb505ca0f2eed38` | ✔ |
| `qa-report-r9.md` (final) | `bb71c3fe046d19028cd91d901e5ece67775659240f61d450b17ef7021131e6e5` | ✔ |
| `security-review-implementation-r9.md` | `ff42a6f6317667b1403ef64fb1477f8c750f2a29529b9aff67974617f4b6f5bf` | ✔ |
| `PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` | ✔ |

Not covered: implementation, QA, DevOps, deployment, publication, human acceptance, library selection. Nothing was
executed against the application; this review is documentary plus filesystem/hash verification and the reversible-diff
reproduction in §4.

## 3. What changed in r9 and whether it is authorized

HD-MDP-16 (in `owner-decisions.md`, read directly) records Fernando Paz's literal instruction and the Coordinator's
explicit interpretation: increase **only** the fail-closed failure-state deadline from 2,000 to 5,000 ms. I verified:

1. **Exactly two operative substitutions exist.** My own byte-level diff of the r8 snapshot against r9 (independent of
   the change record's embedded diff) produces exactly: (a) the administrative revision-table/status/overlay block, and
   (b) two requirement lines — FR-20 "within 2 seconds" → "within 5 seconds" and MDP-13 "by 2 seconds" → "by
   5 seconds". Each substitution appears exactly once (`within 5 seconds`: 1 occurrence; `by 5 seconds`: 1 occurrence).
   No other FR/SEC/NF/MDP line changed. Sections 1–11 are otherwise byte-identical (verified by full diff, not sampling).
2. **Separation of clocks is preserved and made explicit.** The r9 overlay states that successful preview remains due
   within 2,000 ms of the last input event (FR-03/NF-05/MDP-01/02) while failure-state surfacing is due within 5,000 ms
   on its own render-start → failure-state clock (FR-20/SEC-06/08, MDP-13), and that the longer budget is not a grace
   interval, delayed-success permission or safety bypass. This is exactly the clock separation QA r9 requires. No
   success after 2,000 ms is newly authorized. Immediate clearing of detected violations is unchanged ("Immediate
   clearing is not delayed to five seconds").
3. **Unchanged parameters confirmed byte-level:** editor display 500 ms; ceiling 262,144 raw bytes inclusive with
   rejection at 262,145 bytes and raw-byte/BOM counting; file processing 1 s; mostly-unique/repeated fixtures,
   typing/input/paste and 20-edit coverage; Chromium clean profile, 375 × 812, 4× CPU throttling. No prototype,
   redesign, dependency/sanitizer replacement, code/test edit, Git/provider action, install, delegation or model
   override is authorized by the r9 draft — matches HD-MDP-16's boundaries.
4. **No weakening, deletion or downward re-labelling.** All SEC-01–08, FR-09–18, NF-01–08 and DEC-01–06 bodies are
   byte-identical to r8 except the two substitutions. Provenance counts (44 ids = 20 SOURCED / 24 DESIGN ASSUMPTION /
   0 UNRESOLVED) are unchanged and the overlay adds no new approved rule; HD-MDP-16 is cited as SOURCED authority for
   the single parameter it owns. Failure output is not counted as successful preview; "Preview unavailable. Your text
   is kept." and Retry remain FR-20 obligations.
5. **No historical recertification and no invented remedy.** The overlay explicitly states that final QA r9's early
   watchdog rejection (~1,995 ms release), the display-measurement gap and mandatory coverage gaps remain unwaived;
   that S9-01 and all QA/Security findings remain point-in-time evidence; and that no new acceptance rule, proxy,
   tolerance or implementation remedy is created. Nothing in r9 recertifies any earlier measurement or report.

The two substitutions are the minimum faithful encoding of HD-MDP-16. No extra parameter moved.

## 4. Independent reversible-diff reproduction (executed)

Reproduced in a scratch directory outside the checkout (`mktemp -d`), never applying `patch` to sealed documents:

- Extracted the embedded fenced diff verbatim from `requirements-change-r9.md` (UTF-8, final newline included);
  SHA-256 of the extracted patch: `4340ed825b3e573ce122b5e03d603971079dcb1a41267d97d85eb2f171facdfd` — equal to the
  change record's embedded-diff hash.
- Copied the r8 snapshot as `requirements.md`; hash confirmed `d71c3f4b…3245` before patching.
- Forward: `patch --batch -p0 -i delta.patch` → result SHA-256
  `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e` — equal to the delivered r9 artifact.
- Reverse: started from the delivered r9 `requirements.md` (hash confirmed), applied `patch --batch -R -p0 -i delta.patch`
  → result SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`, and `cmp` confirmed
  byte-identity with the r8 snapshot.

Both directions executed successfully and compared byte-for-byte. The diff is exactly reversible and the r8 snapshot
preserves the exact r8 bytes.

## 5. Preservation verification (executed)

The change record's preservation table lists 412 pre-existing regular files (excluding `requirements.md` itself,
`.git`, `node_modules`, runtime `.openclaw`, symlinks and nonregular files). I recomputed SHA-256 for all 412 from the
repository root and compared each to the recorded hash: **412 OK, 0 mismatch, 0 missing.** All source, tests, historical
reports, Coordinator files, snapshots and evidence are preserved unchanged; only `requirements.md` was modified (plus the
new snapshot and change record). No Git metadata was read by this review.

## 6. Carried findings — restated, not reclassified, not waived

These belong to the implementation revision (`ae274c5e32c32ad8bbb70a36693d2798876f6553`) and future verification, not to
this r9 requirements hash:

- **QA r9 (final, FAIL, `bb71c3fe…1e6e5`):** F-1 literal FR-20 fail-closed budget on the synchronous blocked-thread seam
  (2,100.6–2,104.4 ms) — HD-MDP-16 now sets that failure-state deadline at 5,000 ms, so future verification must measure
  against the new value on the failure-state clock; this does not retroactively alter the recorded FAIL. F-2 success-side
  early watchdog rejection of a render released at ≈1,995 ms (watchdog armed at 1,990 ms) — remains unwaived; the r9
  overlay itself restates it. Editor-display measurement and mandatory coverage gaps (FR-19 not executed, editor-usable-
  while-pending and load-disabling probes partial) remain unwaived and unresolved.
- **Security r9 (`ff42a6f6…f5bf`, FAIL, S9-01 IMPORTANT, S9-02 ADVISORY):** S9-01 and S9-02 remain point-in-time evidence
  at revision `ae274c5…`; the parameter change does not reclassify them. S9-01's disposition belongs to the designated
  Human Solution Architect; no disposition is made here.
- QA must measure preview success and failure-state clocks separately (input → validated; render-start → render-error),
  with no success-side early rejection, against the exact implementation/environment identities and this r9 hash.
- The 24 DESIGN ASSUMPTION items remain owner-approved only under the recorded approval overlay; no label changed in r9.

## 7. Same-reviewer limitation

The declared requirements reviewer for this product is `ai-sdlc-security`, per the Human Product Lead's 2026-11-26
selection (option A) and the product context. The same agent later performs the triggered implementation security gate.
That later verdict is **not independent of this reviewer's own earlier requirements advice**; it is one reviewer covering
two stages, not two independent opinions. This is an owner-accepted decision, restated here as every security verdict
must restate it.

## 8. Reviewer limitations and unexecuted checks

- Document-only review: no application code, build or test was executed; no Git/provider operation was performed; no
  checkout-state assertion is made. Implementation references (branch `feat/wi-mdp-001`, code `ae274c5e…6553`, evidence
  HEAD `d4f95850…ea41`) are accepted as supplied, per the handoff's "no new Git assertions".
- This verdict binds only the r9 requirements hash. It is not QA, not implementation Security, not acceptance and not
  release authorization. Renewed independent QA and triggered implementation Security, and human acceptance, remain
  mandatory and pending.
- The scratch reproduction directory was created outside the checkout and contains only review-owned copies and patch
  artifacts; no repository byte other than this report and its evidence directory was written by this review.

## 9. Manifest

Machine-verified evidence lives in `evidence/requirements-review-r9/` next to this report: `presets.txt` (expected hashes of every review input), `inputs-hashes.txt` (all handoff inputs re-hashed on disk), `diff-r8-r9.txt` (this reviewer's own byte diff of r8 snapshot vs r9), `patch-verify.txt` (forward/reverse patch reproduction transcript with the 412/412 preservation pass), `preservation-verify.txt` (412/412 OK summary), `verify-manifest.sh` (reproducible verification script), `manifest.txt` (expected hashes of all report and evidence files) and `manifest-verify.txt` (this reviewer's recomputation over the manifest — 10/10 OK), all reproduced by `verify-manifest.sh`. The r9 report's own SHA-256 is recorded in `manifest.txt` after the report was read back from disk.
