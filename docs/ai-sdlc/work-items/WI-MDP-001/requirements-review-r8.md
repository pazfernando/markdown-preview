# Independent requirements review — WI-MDP-001 revision 8

- Reviewer: `ai-sdlc-security`, the declared independent requirements reviewer for product `markdown-preview` (`docs/ai-sdlc/PRODUCT_CONTEXT.md`, `requirements_review.required: true`).
- Date: 2026-11-27 (America/Bogota, UTC-5).
- Observed runtime/model for this run: **`nan/deepseek-v4-flash`**. The agent's configured default (`nan/glm5.3-flash`) was **not** changed; this run used the single-recovery authorization recorded in `owner-decisions.md` HD-MDP-14 ("si" to DeepSeek V4 Flash for the r8 requirements review only).
- Artifact type: **requirements gate only**. This review does not assess implementation bytes, does not certify performance, and is not an acceptance, QA, implementation-Security, publication or release verdict.

## Verdict

**PASS**, binding **only** to `requirements.md` SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` (Draft r8, recomputed by this reviewer directly from disk; the document embeds no self-hash).

Severity: **0 BLOCKER, 0 IMPORTANT, 2 ADVISORY** (N8-01, N8-02) plus 3 traceability notes. Any subsequent edit to `requirements.md` voids this PASS and requires renewed review of the new bytes.

The r7 PASS (`5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`) and the r6 and earlier PASSes **do not transfer** to r8.

## Reviewed inputs (hashed by this reviewer from disk)

| Input | SHA-256 | Result |
| --- | --- | --- |
| `requirements.md` (r8, reviewed artifact) | `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` | matches handoff |
| `revisions/requirements-r7-sha256-5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2.md` (exact predecessor snapshot) | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` | matches handoff |
| `requirements-change-r8.md` (change record) | `a6cc6896c6171171de68e3ffa3c2a280bc8ce87794523c0a39abf0d55ec49b77` | matches handoff |
| `requirements-review-r7.md` (predecessor review) | `3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba` | matches handoff |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` (context declaration) | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` | matches handoff |
| `docs/ai-sdlc/scope-2026-11-26.md` (approved scope) | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` | matches change-record table |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` | matches change-record table |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` | matches |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` | matches |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` | matches |
| `owner-decisions.md` (HD-MDP-13/14 read; current bytes) | `7f8ac4631fe18527498658c4470a0e43d9fb2ef884bb641a9b1d6f522dc285ca` | post-authoring extension, see N8-T1 |
| `WORK_ITEM.md` (current bytes) | `907b2ed9c1b7a9b616f0b7ca24abbaef4acfa013dca52390814f3a027bd5fa33` | post-authoring extension, see N8-T1 |

Shared procedure read: `/home/pazfernando/.openclaw/workspace/shared/ai-sdlc/{PRODUCT_CONTEXT_CONTRACT.md,README.md,PROJECT_EXECUTION.md,VERIFICATION_DELIVERY.md}`, plus role `AGENTS.md`/`SOUL.md`/`USER.md`/`IDENTITY.md` and repository `AGENTS.md`, `docs/ai-sdlc/{PRODUCT_CONTEXT.md,PROJECT.md,GLOSSARY.md,PRODUCT_CONSTRAINTS.md,scope-2026-11-26.md}`.

Context declaration check: `skills` is an **explicit empty list**; no skill was claimed or loaded for this review. The declared reviewer is exactly this agent. The declaration's accepted limitation is restated at the end of this report.

## Recovery context and independence

The earlier r8 review dispatch ended in a provider timeout with **no delivered artifact**. This reviewer independently confirmed `requirements-review-r8.md` was absent before writing (`ls` returned "No such file or directory"), and `evidence/requirements-review-r8/` contained only intermediate verification material from that timed-out attempt (`r7-snapshot-copy.md`, `r8-copy.md`, `r7-reversed-reconstruction.md`, `r8-forward-reconstruction.md`, `change-r8-copy.md`, `diff-actual.diff`, `reconstruction-log.txt`), with no verdict. That material was **re-verified rather than trusted**: its copies hash to `5beb4806…`, `d71c3f4b…` and `a6cc6896…` exactly, and this reviewer's own `diff -u` reproduces its `diff-actual.diff` byte-identically (`57df934f66e7c31697e2d47d05d6d2b9ead9145035769fe77e3e3e17d64a38c2`). Every substantive check below was re-executed in this run; nothing is inherited on assertion.

All checks were executed by this reviewer against files on disk. The change record's claims were not accepted without re-verification. This reviewer performed **no Git or `.git` access** and makes no checkout-state assertion. `branch feat/wi-mdp-001`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, test/docs commit `c384d97dfa014425479f19aa10e9b9e6d87a9156`, evidence HEAD `5d35b1af223cb4ab917be6f94ec5ddfd8c536677` are Coordinator-supplied documentary references only.

## Checks actually executed

1. **Input hash verification.** `sha256sum` over every review-relevant source above. All handoff-declared values reproduce exactly (requirements, change record, r7 snapshot, r7 review, context). No discrepancy.
2. **Preservation before/after, exhaustive.** All **295** rows of the change record's preservation table were re-hashed: **293 reproduce exactly**, 0 missing, and the only 2 mismatches are `WORK_ITEM.md` and `owner-decisions.md`, both modified **after** the r8 write (20:20 vs 20:01) by the HD-MDP-14 record. Neither file is a requirements input; see N8-T1.
3. **Independent forward diff.** `diff -u` between the sealed r7 snapshot and `requirements.md` produced **60 lines / 4 hunks**:
   a. Administrative: r7 table row set to "Independently reviewed PASS", r8 row and status added, "Revision 8 — current authority and bounded delta" overlay inserted (the previous r7 overlay is left byte-identical below it).
   b. **FR-03** (§4): preview `within 500 ms` → `within 2,000 ms` (operative 1).
   c. **NF-05** (§6): `every latest preview completes within FR-03's 500 ms` → `2,000 ms` (operative 2); `input-to-editor-display stays within 500 ms` untouched.
   d. **MDP-01 / MDP-02** (§8): typing preview `within 500 ms` → `within 2,000 ms`; large-paste `latest safe preview meets 500 ms` → `meets 2,000 ms`; `input display meets 500 ms` untouched.
   This is exactly **four operative preview-budget substitutions** and nothing else, matching the change record's operative inventory.
4. **Section-level identity (§1–§11).** Python section split and byte comparison of r7 vs r8: sections **1, 2, 3, 5, 7, 9, 10, 11 are byte-identical**; only §4, §6 and §8 differ, solely at the four lines above. Independent of the hunk-level diff, this proves no other requirement text changed.
5. **Reverse reconstruction.** Applying the change record's embedded diff with `patch --ignore-whitespace` to a copy of the r7 snapshot yields bytes byte-identical (`cmp`) to `requirements.md`, SHA-256 `d71c3f4b…ed3245`. Applying `patch -R` to a copy of `requirements.md` yields bytes byte-identical to the sealed r7 snapshot, SHA-256 `5beb4806…5f245e2`. The delta is **exactly reversible in both directions**; the embedded diff differs from the reviewer's own only in whitespace representation of empty context/deleted lines.
6. **Budget-occurrence audit** (`grep`/count, r7 → r8): `2,000 ms` 0 → 5 (FR-03, NF-05, MDP-01, MDP-02, r8 overlay); `500 ms` 12 → 10 (four preview assertions replaced; two references added inside the r8 overlay only); `100 ms` 5 → 5 (all occurrences are historical r4–r7 overlay narrative, none operative); `1 second` 6 → 7 and `2 seconds` 5 → 7 (+overlay prose; FR-20 fail-closed `2 seconds` and MDP-13 unchanged); `262,144` 7 → 8 and `262,145` 4 → 5 (+overlay prose; FR-18 inclusive ceiling and rejection boundary unchanged); `375 × 812` and `4× CPU` each +1 overlay prose with operative profile lines unchanged.
7. **Preserved budget verification.** Read on disk at r8: FR-03 preview **2,000 ms** (only preview budget); NF-05 preview **2,000 ms**, editor display **500 ms**, file processing **1 second**; FR-18 **262,144 bytes inclusive** before decoding, reject larger with "File too large. Maximum: 256 KiB."; FR-20 fail-closed **2 seconds**; MDP-02 editor **500 ms** / preview **2,000 ms** with both repeated-paragraph and mostly-unique-block 262,144-byte fixtures retained; MDP-03 picker-return to replacement ≤1 s across 1 KiB/100 KiB/256 KiB.
8. **Security/accessibility/semantics preservation.** §5 SEC-01–08 byte-identical (spot-read SEC-01, SEC-06, SEC-08: zero attacker execution, fail-closed to FR-20 with immediate clearing, no retained violating subtree, no relaxation of SEC-01/05). §7 state table, §10 DEC-01–06, §11 blocking questions byte-identical. §9 provenance byte-identical: **44 ids = 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED**; no relabelling, and the overlay attributes only the timing parameter to HD-MDP-13.
9. **Authority reconciliation.** `owner-decisions.md` HD-MDP-13 records the literal "aumenta a 2 segundos" with the contextual interpretation stated to the owner before execution: preview 500 ms → 2,000 ms **only**; editor display 500 ms, ceiling 262,144 raw bytes, file processing 1 s, fail-closed 2 s, viewport 375 × 812 / 4× CPU and all semantics/security/accessibility unchanged; disjoint "equal budgets waive neither"; no prototype, redesign, sanitizer replacement or deployment. HD-MDP-14 authorizes this review run only, with criteria and independence retained. The r8 overlay reproduces these limits faithfully, including "no grace interval, tolerance, late completion, timeout extension or safety bypass".
10. **Weakening scan.** No requirement deleted, downgraded or relabelled; no new exemption; no architectural, dependency or acceptance change; no historical result declared retroactively PASS; the known mostly-unique-preview failure, literal fail-closed timing concern and trusted-paste gap are explicitly **not waived**.

## Findings

### BLOCKER: none.
### IMPORTANT: none.

### ADVISORY

- **N8-01 — superseded preview wording survives in historical overlays.** The preserved r4–r7 overlays still contain "preview 500 ms" (e.g. "All other criteria remain unchanged: preview 500 ms …", "The preview budget remains 500 ms …") because historical narrative is deliberately preserved byte-identical, exactly as N7-01 described for the earlier 100 ms wording. The r8 overlay states that it "supersedes historical preview-500-ms wording" and the r8 overlay's closing paragraph declares all r1–r7 gate statements historical. Operative tables (§4, §6, §8) are unambiguous at 2,000 ms. Labelling-only risk in evidently historical text. **Disposition: no action; no byte change to the reviewed hash.** Any future revision should keep historical sections explicitly labelled.
- **N8-02 — equal preview and fail-closed budgets create a narrow interpretation boundary.** FR-03's 2,000 ms runs from the last input event; FR-20 fails closed when "rendering produces no completion within 2 seconds". With equal values, a render that completes between those two clock origins can be inside FR-20's window while outside FR-03's. The overlay addresses the substantive risk ("equal preview and fail-closed budgets waive neither"; failure output is not a successful preview; no tolerance), and safety is unaffected because fail-closed never depends on the relaxed budget. **Disposition: ADVISORY, carried to independent QA** — QA must measure and report both clocks separately and must not treat a 2,000 ms preview completion as automatic fail-closed compliance or vice versa. No requirement text change proposed; changing it would void this hash for a wording preference the owner has not requested.

### Traceability notes (non-blocking)

- **N8-T1 — documentary binding values are authoring-time.** The r8 overlay cites `WORK_ITEM.md` `ab75a71a…e681e7` and `owner-decisions.md` `5ef3ecc9…6a0c6d`. Both files were extended after the r8 write with HD-MDP-14 (this review's authorization) and now hash to `907b2ed9…d5fa33` and `7f8ac463…c285ca`. This is expected record evolution, not evidence of tampering or a stale requirements file; `requirements.md` and every other preserved document reproduces unchanged (check 2). No seal was rewritten.
- **N8-T2 — timing relaxation is a criterion change, not a fix (carried N7-02).** The preview budget was raised by explicit owner decision HD-MDP-13; it is not a performance result. Developer reports that mostly-unique 262,144-byte preview measured 1,172.4–1,345.7 ms and that fail-closed fired at 2,001.7/2,112.1 ms are **developer evidence only** and are not certified by this review. Independent QA must measure the new criteria against the exact implementation and environment.
- **N8-T3 — predecessor advisories remain open, not closed.** N5-01/N5-02 (wording and historical-hash notes), N6 advisories, N7-01 and the standing note that typed/pasted over-ceiling behaviour remains unspecified with no invented rule are **carried unchanged**. This review does not claim them closed.
- Residual uncertainty that blocks nothing: this is document-only. No build, browser, benchmark, network or implementation check was performed; the superseded typed over-ceiling question remains an owner/open-item question rather than a defect introduced by r8.

## Conditions carried on this PASS

1. This verdict binds only to `requirements.md` SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`; any edit voids it and requires renewed exact-hash review.
2. The 20 SOURCED / 24 DESIGN ASSUMPTION split is unchanged from r7; the 24 design assumptions still require the Human Product Lead's approval before construction, as recorded at r3 and never rescinded. This PASS is a requirements-gate verdict, not assumption approval.
3. Renewed independent QA and the triggered implementation Security review must assess the corrected implementation bytes against **this** criterion set. Earlier implementation/evidence (`c384d97d…`, `5d35b1af…`) and any prior QA/Security run that ended without a delivered report establish no verdict for r8.
4. The known mostly-unique-preview failure, the literal fail-closed timing concern (including N8-02's two-clock measurement) and the trusted-paste evidence gap remain open and unwaived; no performance, implementation QA, Security, publication, deployment or human-acceptance approval is granted or implied.
5. Prototypes, redesign, new architecture, dependencies and alternative renderers remain unauthorized (HD-MDP-11); nothing in r8 or this report grants them.

## Accepted same-reviewer limitation

Restated because it is part of the product's reviewer decision, not a later discovery: `ai-sdlc-security` reviews these requirements **and** will later perform the security gate on the implementation. That later verdict is therefore **not independent** of this reviewer's earlier requirements advice. It is one reviewer covering two stages, not two independent opinions, and final implementation security evidence must say so.

## Boundaries of this report

Requirements gate only. It does not approve architecture beyond HD-MDP-02 as carried forward, does not declare regulatory compliance, does not fix production code, does not edit requirements, owner decisions, the work item or other specialists' evidence, and grants no remote, publication, hosting, deployment, external-send or human-acceptance authority. No onward delegation and no installation occurred.

## Execution facts

- Commands actually executed by this reviewer, from the work-item directory (all read-only except the two owned write targets): `sha256sum` over every input and over all 295 preservation-table rows (python3 hashlib loop); `diff -u` (r7 snapshot → `requirements.md`, 60 lines / 4 hunks); `patch --ignore-whitespace` forward onto a `/tmp` copy plus `cmp`; `patch -R` reverse onto a `/tmp` copy plus `cmp`; python3 section split/byte-compare of §1–§11; `grep`/token-count budget audit; `sed` reads of `owner-decisions.md` HD-MDP-13/14, `requirements-review-r7.md`, and the v8 overlay/revision table.
- Observed results are recorded above; no command failed, and no check was skipped.
- Evidence directory: `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/` — pre-existing verified copies `r7-snapshot-copy.md` (`5beb4806…5f245e2`), `r8-copy.md` and `r8-forward-reconstruction.md` (`d71c3f4b…ed3245`), `r7-reversed-reconstruction.md` (`5beb4806…5f245e2`), `change-r8-copy.md` (`a6cc6896…b49b77`), `diff-actual.diff` (`57df934f…4a38c2`), `reconstruction-log.txt`; added by this run: `review-execution-r8.txt` (re-executed command log and outputs) and `hashes.txt` (final manifest including this report's own hash, written after the report).
- Runtime/model observed at execution: `nan/deepseek-v4-flash` (HD-MDP-14 recovery authorization). Configured default `nan/glm5.3-flash` left unchanged. No model override was applied outside that recorded authorization, and no configuration change was made.
- Writes made by this reviewer: only `requirements-review-r8.md` and `evidence/requirements-review-r8/` inside the work item. No source, code, test, `WORK_ITEM.md`, `owner-decisions.md`, requirements, change record or other reviewer artifact was modified; no Git, `.git`, provider or external action was performed.
