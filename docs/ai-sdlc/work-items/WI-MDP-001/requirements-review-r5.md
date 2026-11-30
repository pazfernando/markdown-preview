# WI-MDP-001 — requirements review, revision 5 (markdown-preview)

Review date: 2026-11-27. Reviewer: `ai-sdlc-security`, the agent declared as independent requirements reviewer in `docs/ai-sdlc/PRODUCT_CONTEXT.md` (SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`) since 2026-11-26. Runtime model observed for this run: **`nan/deepseek-v4-flash`** (session runtime reports this identity). HD-MDP-09 explicitly authorised this model for this single recovery attempt; the agent's configured default stays `nan/glm5.3-flash` (recorded in PRODUCT_CONTEXT availability evidence), and no model override or substitution was made by this reviewer. No descendant agent was dispatched.

This is a bounded re-review of revision 5, checking whether the single authorised HD-MDP-08 correction (maximum supported size 1 MiB → 512 KiB = 524,288 bytes, HD-MDP-08 superseding HD-MDP-01/06/07) was incorporated exactly, honestly and without any other change. It does not import the r4 PASS: every question below was answered against the r5 bytes on their verified hash, with the r4→r5 delta reconstructed independently in both directions before any verdict was awarded. Nothing outside local document/hash auditing was executed: no build, no test, no runtime measurement, no network call, no Git or `.git` operation.

Recovery context: two earlier attempts at this same r5 review (`eed28f13-d809-4c77-bd16-9da669c723d2`, bounded retry `53cf9e67-a24e-4b1b-9ef0-06c9cd0c36f6`) produced no delivered artifact; WORK_ITEM.md records that delivery blocker and the HD-MDP-09 authorisation. Their checks are not treated as verdict authority here; every claim below was re-executed against the current bytes. This review is the first delivered r5 verdict.

## 1. Verdict

**PASS**, binding only to requirements SHA-256 `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037`, under the conditions in §8.

Severity: **BLOCKER 0 / IMPORTANT 0 / ADVISORY 2 (N5-01, N5-02) / traceability note 1 (T5-01)**. No prior blocking finding is carried open; two prior advisory wording items remain open and non-blocking (§7).

## 2. Inputs and verified hashes

All hashes computed by this reviewer with `sha256sum` over files on disk at `/home/pazfernando/projects/markdown-preview` before analysis began.

| File | Expected (handoff / record) | Verified this run | Match |
| --- | --- | --- | --- |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements.md` (r5 under review) | `bc6d6b6f…f74037` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` | ✔ |
| `requirements-change-r5.md` (change record) | `02addeab…98f377` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` | ✔ |
| `revisions/requirements-r4-sha256-ef0ca725…md` (exact r4 bytes) | `ef0ca725…be0929e0dde` | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` | ✔ |
| `requirements-review-r4.md` (the r4 PASS report) | `04478940…f446e213524d` | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` | ✔ |
| `ASSUMPTIONS-FOR-APPROVAL.md` (HD-MDP-06 approval artifact) | `751d2b41…b68434bf7` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` | ✔ |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146a…36b4ff6d` | equal | ✔ |
| `AGENTS.md` | `39be8930…0840ba4` | equal | ✔ |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9…c3242ad1` | equal | ✔ |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2…0a7814923` | equal | ✔ |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963…e4d82580` | equal | ✔ |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d…f7f627f60` | equal | ✔ |
| `owner-decisions.md` (current) | r5 cites `a3606657…`; change record cites `a3606657…` | `0fc27d1306787076bd8048ef8ca43b19518e95c18eceefbd96826817aa845bb0` | delta explained, §6 |
| `WORK_ITEM.md` (current) | change record cites `513ce2df…` | `0ddf258cb021dbfb534330b3a2531235c7d94874837b0aec0f7c1903b0b0d657` | delta explained, §6 |
| Historical snapshots r1 / r2 / r3, `requirements-r3-to-r4.patch`, `requirements-r4-delta.md` | `cc755d95…` / `6add860f…` / `0f411c15…` / `6c6cbdf2…` / `fcc4f559…` | all equal | ✔ |

Evidence copies in `evidence/requirements-review-r5/` were compared with `cmp`: `r5-copy.md` is byte-identical to `requirements.md`, `r4-copy.md` to the r4 snapshot, `change-r5-copy.md` to the change record. The two stored diffs differ only in their header path lines; their bodies are byte-identical.

## 3. Review plan (fixed before answering)

1. **Q1 — Exact reconstruction:** apply the change record's own unified diff forward to the r4 snapshot and reverse to an r5 copy; both results must be byte-exact, not sampled.
2. **Q2 — Delta exhaustiveness and preservation:** walk every hunk; confirm the only operative edits are the size ceiling and its direct boundary, message, fixture and provenance consequences; confirm §5 security criteria and §7 state expectations are byte-identical; confirm every other budget, safety obligation, error string and scenario body is unchanged.
3. **Q3 — Authority honesty:** read HD-MDP-08 on the current owner-decisions hash; confirm it authorises exactly this supersession and nothing broader; confirm the sealed approval artifact was not rewritten; confirm the r5 overlay infers no new product decision.
4. **Q4 — Provenance and prior findings:** recount IDs and labels; check that the r4 review's conditions and findings are handled rather than silently dropped.
5. **Q5 — Verdict and coverage:** PASS / FAIL / BLOCKED on the exact hash, with conditions and an explicit statement of what the verdict does not cover.

## 4. Q1 — Reconstruction verified in both directions (executed)

Commands run in the work-item directory with standard `patch`, `cmp` and `sha256sum` only (no Git):

- **Forward:** r4 snapshot copied to `/tmp/recon/requirements-r4.md`, the diff extracted verbatim from `requirements-change-r5.md` applied with `patch -p0`. Result SHA-256 `bc6d6b6f…f74037`; `cmp` reported it identical to `requirements.md`.
- **Reverse:** `requirements.md` copied to `/tmp/recon/requirements-r5.md`, the same diff applied with `-R`. Result SHA-256 `ef0ca725…e0dde`; `cmp` reported it identical to the preserved r4 snapshot.

The transformations are exact inverses, and the recorded diff, the change record and the file under review are mutually consistent. Reproducible with only the repository tree and standard tools.

## 5. Q2 — Delta scope: only the authorised ceiling and its direct consequences

The complete r4→r5 diff contains **7 hunks, 12 removed and 28 added lines**, and nothing else. Deleted lines are exactly: the r4 header row, the r4 status paragraph, FR-03, FR-04, FR-18, NF-05, MDP-02, MDP-03, MDP-05, two §9 provenance rows and DEC-03.

1. **Header/status/overlay (administrative):** r4 row now records its PASS and hash; an r5 row is added; status text restated; a "Revision 5 — current authority and bounded delta" block records HD-MDP-08, the unchanged budgets, the preserved approvals, the documentary binding and the historical-wording clause. No requirement originates here except its own statements.
2. **FR-03/FR-04:** only "1 MiB" → "512 KiB" (cross-reference to FR-18 kept); 500 ms, the no-stale-overwrite clause and the retry/retain clauses are byte-identical.
3. **FR-18:** ceiling 1,048,576 → 524,288 bytes inclusive, measured before decoding; message "File too large. Maximum: 1 MiB." → "…512 KiB."; source now HD-MDP-08 with explicit supersession of HD-MDP-01/06/07; preservation of the existing document unchanged.
4. **NF-05:** fixture set 1 KiB/100 KiB/1 MiB → 1 KiB/100 KiB/512 KiB, with an added mostly-unique-block 512 KiB fixture and explicit typing/input plus paste exercise; 20 edits, 500 ms preview, 100 ms input display, 1-second file processing, 375 × 812 viewport and 4× throttling are byte-identical.
5. **MDP-02:** 524,288-byte repeated-paragraph paste, added mostly-unique 524,288-byte fixture and typing-at-ceiling exercise; no-truncation, 100 ms and 500 ms assertions retained.
6. **MDP-03:** file-processing fixture set now 1 KiB/100 KiB/512 KiB; 1-second budget, held-read observation and BOM assertion unchanged.
7. **MDP-05:** boundary moved to 524,289 rejected / 524,288 accepted; adds a multibyte UTF-8 boundary requirement (e.g. two-byte `é` plus ASCII padding) asserting byte counts, not character counts; keeps prior-document preservation, re-attempt and "count raw bytes before decoding, including any BOM".
8. **§9:** the two provenance rows that name the ceiling now cite HD-MDP-08 for the revised ceiling and message, retaining HD-MDP-01 for escaped HTML, memory-only drafts and the five closed decisions. All other rows, the counts line and the conservation statement are byte-identical.
9. **DEC-03:** CLOSED under HD-MDP-08 (superseding HD-MDP-01/06/07), maximum loaded file 512 KiB with the same message; consequence text otherwise unchanged.

Exhaustiveness checks actually run:

- **Byte equality of the safety and state sections:** `awk`-extracted §5 "Rendering-safety acceptance criteria" hashes `f3c15e06…` in both r4 and r5; §7 "Observable behaviour and states" hashes `8e36ca50…` in both. SEC-01–08 and every state row are untouched.
- **No residual old ceiling in operative text:** r5 contains no `1,048,576` or `1,048,577` at all. "1 MiB" survives only in three historical/supersession sentences (r5 overlay line 15 describing the superseded value, the retained r4 overlay, the r3 change log) — none is in §4/§6/§8.
- **Arithmetic:** `512 × 1024 = 524,288` (python3); rejecting 524,289 is exactly "larger than an inclusive 524,288 ceiling".
- **Wording variants:** no `512 KB`, `512KB` or `0.5 MiB`; the message string is identical in FR-18 and DEC-03 and referenced consistently by MDP-05.
- **Preserved values:** occurrence counts r4→r5 are `500 ms` 6→7, `100 ms` 3→4, `1 second` 3→4, `2 seconds` 2→3, `4× CPU` 2→3, `375 × 812` 1→2, `44 × 44` 2→2, `4.5:1` 2→2. Each +1 is the r5 overlay's own preservation sentence; no operative value changed.
- **User messages:** the only changed quoted string is the size error; every other FR-06/07/19/20/21 message is identical.
- **IDs:** 44 total = FR 22, SEC 8, NF 8, DEC 6. Provenance recount confirms **20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED**, unchanged from r4.

**Answer: the operative change is exactly the HD-MDP-08 ceiling, its direct boundary/message/fixture/provenance consequences, and administrative revision text. No criterion, safety control, accessibility obligation, fail-closed deadline, budget or scenario body was weakened, deleted or silently added.**

Scope checks requested for this handoff are satisfied: 524,288 maximum with 524,289 rejected (FR-18, MDP-05), multibyte UTF-8 boundary fixtures (MDP-05), mostly-unique ceiling fixtures in addition to repeated paragraphs (NF-05, MDP-02), typing/input as well as paste (NF-05, MDP-02), and the 500 ms / 100 ms / 1 s / 2 s / 4× CPU / security / accessibility criteria preserved. The reduced ceiling is nowhere presented as performance proof: the overlay states that prior measurements do not certify it and that "General mostly-unique content at the ceiling must pass, not only cache-friendly repeated paragraphs".

## 6. Q3 — Authority: HD-MDP-08 verified; no invented ratification

`owner-decisions.md` on its current hash `0fc27d13…` records HD-MDP-08 (2026-11-27), literal instruction “parece que 1MB para un markdown es mucho... soportemos maximo 512kb, y con eso vuelve a procesar”, with the Coordinator's stated interpretation 512 KiB = 524,288 bytes. It supersedes **only** the ceiling in HD-MDP-01/06/07 and specifically HD-MDP-07's prohibition on reducing it; it preserves preview 500 ms, input display 100 ms, file processing 1 second, fail-closed 2 seconds, the throttled mobile profile, semantics, security and accessibility; it states that a smaller ceiling is not performance evidence, that no architecture redesign or exception is approved, and that renewed independent review precedes application-code changes. The r5 overlay and FR-18/DEC-03 reproduce that authority exactly — no architecture change, no relaxed criterion, no exception.

Approval-coverage facts verified:

- `ASSUMPTIONS-FOR-APPROVAL.md` remains **byte-identical** at `751d2b41…` (mtime 09:38, before this revision) and still presents 1 MiB / 300 ms values. It was not rewritten; HD-MDP-08 explicitly supersedes the ceiling, exactly as HD-MDP-07 superseded the timing value, and neither earlier approval is misrepresented as having approved the new number.
- HD-MDP-02 architecture approval carries forward unchanged; the change touches no architectural element.
- No new product decision is created or implied. The size-error wording "File too large. Maximum: 512 KiB." is the mechanical numeric consequence of the owner-approved message pattern in FR-18/HD-MDP-01 under the new authorised ceiling, not a newly invented product rule.

**Hash deltas are append-only, demonstrated — not requirement drift.** The r5 document cites `owner-decisions.md` at `a3606657…` and the change record cites `WORK_ITEM.md` at `513ce2df…`; both current files hash differently because HD-MDP-09 and the r5 delivery-blocker/recovery notes were appended by the Coordinator after the requirements were written (mtimes 12:52 vs 12:42). I proved the append-only character byte-exactly: truncating the current `owner-decisions.md` immediately before `## HD-MDP-09` reproduces `a3606657cfe7cea9c04eed952f446d52c4df80e4c390d5145a02932119c06707`, and truncating the current `WORK_ITEM.md` immediately before `### Requirements r5 review delivery blocker` reproduces `513ce2dfc8f4e6e35ce9d3b180a8a848e441ee6d4862ca8e01d4b5364d0e00cb`. The later bytes are a model-recovery authorisation and process notes; they change no requirement, and HD-MDP-08 is present verbatim in the proven prefix.

## 7. Q4 — Provenance and prior findings

- Labels and counts are unchanged and re-derived: 44 = 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED; FR-14 and NF-08 keep their conservative mixed labels; DEC-06 remains decided by HD-MDP-04 with no standard/version claim.
- **N2-01 (r2, advisory):** CLOSED since r3 and still closed — no "proposed ceiling" wording remains operative.
- **N2-02 (traceability note):** unchanged, non-blocking.
- **N3-01 (r3, advisory):** NOT CLOSED — FR-09–17 were not touched by r5, so the feature/fixture wording is exactly as r3 left it. No new violation.
- **N4-01 (r4, advisory):** NOT CLOSED and now extended by N5-01 — §1/§11 still carry r3-era statements ("repository binding remains absent", "renewed independent review of r3") that the r4/r5 overlays supersede. Byte preservation explains the retention; the next revision touching those sections should fold current state in.
- **N5-01 (new, ADVISORY, non-blocking):** the retained r4 block is still headed "Revision 4 — current authority and bounded delta" and still asserts "1 MiB support without truncation … remain required". In r4 that was true; under r5 it is a superseded statement that now contradicts the operative ceiling. It is contained: the r5 overlay immediately above declares all r1–r4 material historical and states that it takes precedence, and FR-03/04/18, NF-05, MDP-02/03/05 and DEC-03 are unambiguous. I do not treat it as IMPORTANT because no operative requirement, scenario or provenance row is affected and the precedence rule is explicit; recommend retitling the r4 block as historical in the next revision (do not edit r5 now — any edit voids this PASS).
- **N5-02 (new, ADVISORY, non-blocking):** the r5 documentary-binding sentence and change-record preservation table cite pre-HD-MDP-09 hashes for `owner-decisions.md` and `WORK_ITEM.md`. Proven append-only (§6), so authority is intact, but the cited hashes no longer match the files on disk. The next revision should refresh the binding hashes; until then, readers must use the current hashes recorded here.
- **T5-01 (traceability note):** the mostly-unique ceiling fixture and the explicit typing-at-ceiling exercise in NF-05/MDP-02 go beyond the literal text of HD-MDP-08. They tighten verification coverage (they cannot make acceptance easier), add no product behaviour and imply no owner ratification; they are consistent with HD-MDP-08's "a smaller ceiling is not performance evidence" and HD-MDP-07's "no fallback that weakens acceptance". No condition is attached.

## 8. Q5 — Conditions, findings and coverage

**Exact conditions on this PASS:**

1. This verdict binds only to requirements SHA-256 `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037`. Any further edit to `requirements.md` voids it and requires renewed independent review on the new hash.
2. **Requirements gate only.** 512 KiB, 500 ms, 100 ms, 1 second and 2 seconds are criteria to verify, not results. No measurement exists for a mostly-unique 524,288-byte fixture in this review; the recorded developer observation that a mostly-unique 1 MiB document failed is not evidence either way at 512 KiB, and the reduced ceiling does not prove performance. Independent QA must measure the exact r5 criteria (including typing/input at the ceiling) against the corrected revision, and triggered Security must review that same revision.
3. **Authority and approval limits:** HD-MDP-08 is the sole authority for the ceiling; the sealed `ASSUMPTIONS-FOR-APPROVAL.md` at `751d2b41…` must remain byte-unchanged, and its 1 MiB/300 ms figures are superseded rather than ratified. No architecture change, exception, browser target beyond NF-05, CommonMark claim or extension is approved by this verdict.
4. **Single-reviewer limitation restated:** the same agent (`ai-sdlc-security`) that reviewed these requirements will later perform the security gate on the implementation; that later verdict is therefore not independent of its own earlier requirements advice. Later security evidence must state this plainly.
5. **No regression from the size change:** the reduced ceiling removes no safety control and no accessibility obligation. It does place content between 512 KiB and 1 MiB outside the supported document size; typed/pasted content above the ceiling still has no defined handling, exactly as above 1 MiB before. That inherited gap (not introduced by r5) must be considered by QA's coverage and by any later usability decision, but it blocks neither this requirements gate nor construction within the supported ceiling.
6. **Process:** dependent coding stays paused until the Coordinator records this verdict and the Implementation CLI preflight; this review performed no Git operation and re-verified no checkout state. Branch `feat/wi-mdp-001`, HEAD `3f0615b8b9f59c9f76eb690b4a8caeef0d735945` and base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` are documentary inputs from the handoff, not independently attested here.

**What this verdict does NOT cover:** implementation or corrective code; QA, DevOps, deployment, hosting, publication, remote/push; human acceptance; library/parser/sanitiser selection; the achievability of any budget on any device; and any security verdict on changed application bytes (prior security evidence cannot certify them). No runtime, seam, file, paste or performance test exists at this stage.

## 9. Execution and preservation evidence

Commands actually executed (all local, product root `/home/pazfernando/projects/markdown-preview`, tools: sha256sum 9.4, diff 3.10, patch 2.7.6, python3 3.12.3, stat 9.4):

- `sha256sum` over requirements, change record, r4 review, assumptions, context/project/glossary/constraints/scope, owner-decisions, WORK_ITEM and the r1–r4 snapshots/patch/delta (all results in §2).
- `stat -c '%y %n'` on requirements, change record, owner-decisions, WORK_ITEM and the sealed assumptions artifact.
- `diff -u <r4 snapshot> requirements.md`, `grep '^@@'`, deleted-line inventory, body comparison against `evidence/.../diff-actual.diff` and the diff embedded in the change record (identical).
- Forward and reverse `patch` with `cmp` and `sha256sum` (§4).
- `awk` section extraction piped to `sha256sum` for §5 and §7 equality (§5).
- `grep`/`grep -c` counters for ceilings, budgets, message strings and ID families; unique-message `diff` r4 vs r5 (§5).
- `python3` for `512*1024` and for the append-only truncation reconstruction of `a3606657…` and `513ce2df…` (§6).
- `cmp` for the three evidence copies against their originals (§2).

No application code, test, build, browser, network, Git or `.git` access occurred; no model or runtime configuration was changed; PRODUCT_CONSTRAINTS.md prohibitions (no external targets, synthetic-only data, no secrets) were respected — this review handled only documentary and hash data.

Writes made by this reviewer: this file, plus recovery-specific evidence in `evidence/requirements-review-r5/` (`recovery-verification-log.txt`, `recovery-independent-r4-r5.diff`, `recovery-hashes.txt`, `recovery-environment.md`). All pre-existing evidence files were preserved unchanged. `WORK_ITEM.md`, `owner-decisions.md`, the requirements and the change record were not edited; all were re-hashed after writing and matched the values in §2. Prior reports and human approvals were not modified.
