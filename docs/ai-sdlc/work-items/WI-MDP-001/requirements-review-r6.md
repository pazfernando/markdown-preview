# WI-MDP-001 — requirements review, revision 6 (markdown-preview)

Review date: 2026-11-27. Reviewer: `ai-sdlc-security`, the declared independent requirements reviewer in `docs/ai-sdlc/PRODUCT_CONTEXT.md` (SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`). Runtime model observed for this run: **`nan/glm5.3-flash`** (the agent's configured default; no model override or configuration change was made). No descendant agent was dispatched.

This is a bounded re-review of requirements revision 6, checking whether the single authorised HD-MDP-11 correction (maximum supported size 512 KiB → 256 KiB = 262,144 bytes inclusive; 262,145 rejected; prototypes NOT AUTHORIZED) was incorporated exactly and without any other change or weakening. The r5 PASS is not imported: every question below was answered against the r6 bytes on their verified hash, with the r5↔r6 delta reconstructed independently in both directions before any verdict. Nothing outside local document/hash auditing was executed: no build, no browser, no runtime measurement, no network call, and no Git or `.git` operation of any kind.

## 1. Verdict

**PASS**, binding only to requirements SHA-256 `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`, under the conditions in §8.

Severity: **BLOCKER 0 / IMPORTANT 0 / ADVISORY 1 (N6-01, wording) / traceability notes 1 (T6-01)**. Carried-open prior advisories remain historical and block nothing (§7).

## 2. Inputs and verified hashes

All hashes computed with `sha256sum` over files on disk before analysis and re-checked after writing.

| File | Expected | Verified | Match |
| --- | --- | --- | --- |
| `requirements.md` (r6 under review) | `7c2c9d59…528ad` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` | ✔ |
| `requirements-change-r6.md` | `8efc8c7a…ce75ae` | `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae` | ✔ |
| `revisions/requirements-r5-sha256-bc6d6b6f…md` (exact r5 bytes) | `bc6d6b6f…f74037` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` (equal to filename) | ✔ |
| `requirements-review-r5.md` (the r5 PASS report) | `f83401b1…7dae7f` | `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f` | ✔ |
| `owner-decisions.md` (HD-MDP-11 present, verified by direct read) | `e46b5c67…f47f880` | `e46b5c6711c3ddc177b30127356136e453cc8b805c692b4b6294cd509f47f880` | ✔ |
| `WORK_ITEM.md` | `1ba4b6a4…078b` | `1ba4b6a4c36e1cf072ac3623b0c31095d19409fc2a8836f2fa40ad12bdae078b` | ✔ |
| `PRODUCT_CONTEXT.md` / `AGENTS.md` / `PROJECT.md` / `GLOSSARY.md` / `PRODUCT_CONSTRAINTS.md` / `scope-2026-11-26.md` | `b17b146a…` / `39be8930…` / `ec940cf9…` / `340e59a2…` / `d6bb8963…` / `7c42d58d…` | all equal | ✔ |
| `ASSUMPTIONS-FOR-APPROVAL.md` (sealed) | `751d2b41…b68434bf7` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` | ✔ |
| `requirements-change-r5.md`; r1/r2/r3/r4 snapshots, `r3-to-r4.patch`, `r4-delta.md` | per change record | all equal | ✔ |

Both r6 overlay-binding hashes (`owner-decisions.md` `e46b5c67…`, `WORK_ITEM.md` `1ba4b6a4…`) match the files on disk exactly — unlike at r5, no append-only delta needed explaining. Full list in `evidence/requirements-review-r6/hashes.txt`.

## 3. Review plan (fixed before answering)

1. **Q1 — Exact reconstruction:** apply the change record's embedded diff forward to the r5 snapshot and reverse to a copy of the r6 file; both must be byte-exact.
2. **Q2 — Delta exhaustiveness / no weakening:** confirm the only operative edits are the ceiling and its direct boundary, message, fixture and provenance consequences; confirm §5 (security) and §7 (states) are byte-identical; confirm budgets, boundary fixtures (UTF-8 multibyte, BOM, mostly-unique and repeated content, typing/input and paste), error strings and scenario bodies are unchanged.
3. **Q3 — Authority honesty:** read HD-MDP-11 on the current `owner-decisions.md` hash; confirm the r6 overlay infers no new product rule, no prototype/redesign authorisation, and does not present the smaller ceiling as performance proof.
4. **Q4 — Provenance and prior findings:** recount IDs/labels; disposition prior advisories.
5. **Q5 — Verdict, conditions, declared coverage limits.**

## 4. Q1 — Reconstruction verified in both directions (executed)

Commands run in the work-item directory with python3 (diff extraction), GNU `diff`, `patch`, `cmp`, `sha256sum` — no Git.

- **Forward:** r5 snapshot copied to `/tmp/recon-r6/requirements-r5.md`; the diff embedded in `requirements-change-r6.md` applied with `patch -p0`. Result SHA-256 `7c2c9d59…528ad`; `cmp` identical to `requirements.md`. 
- **Reverse:** `requirements.md` copied; the same diff applied with `patch -p0 -R`. Result SHA-256 `bc6d6b6f…f74037`; `cmp` identical to the preserved r5 snapshot.
- The independently produced `diff -u` (7 hunks) matches the change record's embedded diff after normalising the two header path lines; both are preserved in `evidence/requirements-review-r6/` (`diff-actual.diff`, `diff-embedded-change-record.diff`). Reproducible with only the repository tree and standard tools.

## 5. Q2 — Delta scope: exactly the HD-MDP-11 ceiling and its direct consequences; no weakening

The complete r5→r6 diff contains **7 hunks**; 10 operative lines changed: FR-03, FR-04, FR-18, NF-05, MDP-02, MDP-03, MDP-05, the two §9 size-provenance rows, and DEC-03. Administrative changes are limited to the revision table/status and the r6 authority overlay. MDP-04 and every other scenario line are untouched context. Detailed results (executed checks):

1. **FR-03/FR-04:** only "512 KiB" → "256 KiB"; the 500 ms budget, no-stale-overwrite clause, paste/no-truncation, editor-usability and retry/retain clauses are byte-identical.
2. **FR-18:** ceiling 524,288 → **262,144 bytes inclusive, measured before decoding**; message "File too large. Maximum: 512 KiB." → "…256 KiB."; the row's trailing note now reads "ceiling superseded by HD-MDP-11". Preserve-existing-document unchanged.
3. **NF-05:** fixture set 1 KiB/100 KiB/**256 KiB**, mostly-unique-block 256 KiB fixture retained in addition to repeated paragraphs; typing/input **and** paste coverage retained; 20 edits, 500 ms preview, 100 ms input display, 1-second file processing, 375 × 812 viewport, 4× CPU throttling and "No pass claim until measured" all byte-identical.
4. **MDP-02:** repeated-paragraph paste at exactly 262,144 bytes, mostly-unique 262,144-byte fixture, typing/input edits at the ceiling, no-truncation, 100 ms and 500 ms assertions retained.
5. **MDP-03:** file fixtures now 1 KiB/100 KiB/256 KiB; BOM assertion, 1-second budget, held-read observation and control re-enablement unchanged.
6. **MDP-05:** boundary moved to **262,145 rejected / 262,144 accepted**; multibyte UTF-8 boundary repetition (two-byte `é` plus ASCII padding to exact byte counts), raw-byte counting before decoding including any BOM, prior-document retention and re-attempt all retained verbatim.
7. **§9:** the two size-provenance rows now cite **HD-MDP-11** for the revised ceiling and message, retaining HD-MDP-01 for escaping/drafts/decisions. **Counts line byte-identical: 44 IDs, 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED.**
8. **DEC-03:** CLOSED under HD-MDP-11 (superseding the HD-MDP-08 ceiling), 256 KiB with the same message; FR-07 remains a design assumption as before.

Executed exhaustiveness checks:

- **§5 security criteria** hash `553f0116…37278` and **§7 observable states** hash `b7872978…18760` are **identical in r5 and r6** — SEC-01–08 and every state row are byte-untouched; no weakening of fail-closed (2 s), SEC-05/06, or any accessibility/layout/accessibility metric (NF-02–04, "44 × 44", "4.5:1" counts unchanged where present).
- **No residual old ceiling in operative text:** no `512 KiB`, `524,288` or `524,289` outside the r6 supersession sentence (line 16, describing what changed) and the retained historical r5 overlay (line 30). "1 MiB" survives only in historical lines 30/44/61.
- **Arithmetic (python3):** 256 × 1024 = 262,144; boundary 262,145 = ceiling+1. Message variants consistent: only "256 KiB"/byte forms used; no "256 KB", "256KB" or "0.25 MiB".
- **Message uniqueness:** the exact string "File too large. Maximum: 256 KiB." occurs exactly twice (FR-18, DEC-03); MDP-05 references it consistently.
- **Values preserved r5→r6 (grep counts):** "500 ms" 6→7, "100 ms" 4→5, "1 second" 4→5, "2 seconds" 3→4, "4× CPU" 3→4, "375 × 812" 2→3, "44 × 44" 2→2, "4.5:1" 2→2 — every +1 is the r6 overlay's own preservation sentence; no operative value changed.
- All acceptance-seam, privacy (NF-06 canary), memory-only-draft (NF-07) and connectivity (NF-08) obligations are byte-retained.

**Answer: the operative change is exactly the HD-MDP-11 ceiling, its direct boundary/message/fixture/provenance consequences, and administrative revision text. No criterion, safety control, accessibility obligation, budget or scenario body was weakened, deleted or silently added.** The boundary scope required by the handoff is fully present: 262,144 accepted / 262,145 rejected, multibyte UTF-8 and BOM boundary tests, mostly-unique and repeated ceiling fixtures, and typing/input as well as paste.

## 6. Q3 — Authority: HD-MDP-11 verified; no invented ratification

`owner-decisions.md` on hash `e46b5c67…` records HD-MDP-11 (2026-11-27), the literal instruction “baja a 256kb no hagas prototipos, cambia la implementacion con ese parametro…”, the Coordinator's stated interpretation **256 KiB = 262,144 bytes** governing loaded-file raw-byte counting and every boundary/fixture, and: implementation-only change; **prototype/redesign NOT AUTHORIZED** (the `redesign-proposal.md` question answered "no"; HD-MDP-10 historical only); all other budgets unchanged; smaller ceiling not performance evidence; renewed independent review before any application code change; r5 PASS does not certify 262,144-byte fixtures; no remote/push/PR/publication/deployment. The r6 overlay reproduces every one of these limits without adding a rule. Notably it explicitly preserves the inherited unspecified handling of typed/pasted content above the ceiling ("invents no new rule for it"), correctly refusing to fill that gap editorially.

The sealed `ASSUMPTIONS-FOR-APPROVAL.md` remains byte-identical at `751d2b41…` (mtime 09:38; predates the revision); HD-MDP-11 supersedes its ceiling values exactly as HD-MDP-08 did before it, without representing the sealed artifact as having approved the new number. No architecture change, dependency, browser target beyond NF-05, or scope extension is implied.

**No self-hash is embedded in the r6 file** (as required); its hash is supplied externally here.

## 7. Q4 — Provenance and prior findings

- Counts re-derived from the unchanged counts line: 44 = 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED; mixed rows FR-14 and NF-08 keep conservative labels.
- **N5-02 (r5 advisory, refresh binding hashes): CLOSED.** The r6 binding sentence cites `WORK_ITEM.md` `1ba4b6a4…` and `owner-decisions.md` `e46b5c67…`, both verified equal to disk.
- **N5-01 (r5 advisory, r4 block still headed "current"): PARTIAL, non-blocking.** The r4 block heading is unchanged, but the r6 overlay now explicitly states the r6 overlay takes precedence "including over headings that formerly said 'current'." Recommendation stands for the next revision that touches those blocks; no edit to r6 is permitted now.
- **N4-01 (r4/r5 advisory, stale r3-era gate statements in §1/§11): NOT CLOSED, non-blocking, still superseded by the current overlay.**
- **N3-01 (r3 advisory, FR-09–17 fixture wording): NOT CLOSED, non-blocking; r6 did not touch those sections.**
- **T6-01 (traceability note):** FR-18's leading parenthetical still attributes the ceiling row to HD-MDP-08 ("Approved file ceiling (HD-MDP-08, superseding HD-MDP-01/06/07)") while the number/message per HD-MDP-11 are resolved in the trailing note "ceiling superseded by HD-MDP-11", the r6 overlay, §9 and DEC-03, all of which name HD-MDP-11. Contained and unambiguous for acceptance; recommend harmonising the FR-18 attribution in the next revision without editing r6 now.
- **N6-01, ADVISORY (non-blocking):** the retained r5 overlay block (still headed "Revision 5 — current authority and bounded delta") still asserts 512 KiB values as current there, as r5 did; as at r5 this is superseded by the r6 overlay's precedence clause, no operative criterion cites it, and FR-03/04/18/DEC-03 are unambiguous. Same disposition as N5-01: retitle historical blocks in the next revision; do not edit r6 now.

## 8. Q5 — Conditions, findings and coverage

**Exact conditions on this PASS:**

1. This verdict binds only to requirements SHA-256 `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`. Any further edit to `requirements.md` voids it and requires renewed independent review on the new hash.
2. **Requirements gate only.** 256 KiB = 262,144 bytes inclusive and 262,145 rejected are acceptance criteria, not measurements. The reduced ceiling is **not** performance evidence: no measured run at 262,144 bytes exists in this review, and the r5 developer measurements at 524,288 bytes certify neither r6 fixtures nor the corrected implementation. Independent QA must measure the exact r6 criteria (including mostly-unique and typing-at-ceiling exercises) under the unchanged NF-05 profile against the corrected implementation; triggered Security must review that same revision; human acceptance remains pending.
3. **Authority and approval limits:** HD-MDP-11 is the sole authority for the ceiling and the prototype exclusion; the sealed `ASSUMPTIONS-FOR-APPROVAL.md` at `751d2b41…` must remain byte-unchanged. No prototype, redesign, new architecture, alternative renderer, dependency, browser target beyond NF-05, scope extension or weakened fallback is approved by this verdict.
4. **Single-reviewer limitation restated (carried forward):** the same agent (`ai-sdlc-security`) that recorded this requirements review will later perform the implementation security gate; that later verdict is not independent of its own earlier requirements advice and must state this plainly.
5. **Inherited gap unchanged:** handling of typed/pasted content above the supported ceiling remains unspecified, exactly as at r5; r6 invents no rule for it. This must surface in QA coverage and any later usability decision but blocks neither this gate nor construction within the supported ceiling.
6. **Process:** dependent coding stays paused until the Coordinator records this verdict in `WORK_ITEM.md`. Branch `feat/wi-mdp-001`, HEAD `df2a92b3429a3b06bcd19334e5ecafe82a21c1ea` and base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` are Coordinator-supplied documentary preflight inputs; this review performed no Git operation and re-asserts no checkout state. Existing dirty governance/evidence in the working tree was left untouched.

**What this verdict does NOT cover:** implementation or corrective code (including `implementation-correction-r6.md`, observed read-only at `99bc793f…`, which is not an authority here); QA, DevOps, deployment, hosting, publication, remote/push, login; human acceptance; library/parser/sanitiser selection; achievability of any budget on any device; and any security verdict on changed application bytes. No runtime, seam, file, paste or performance test exists at this stage.

## 9. Execution and preservation evidence

Commands actually executed (product root `/home/pazfernando/projects/markdown-preview`; tools: sha256sum, diff, patch, cmp, awk/sed, grep, python3 3.12.3, stat):

- `sha256sum` over all inputs, snapshots and preserved artifacts (results in §2 and `evidence/requirements-review-r6/hashes.txt`); re-run after writing — all inputs unchanged.
- python3 extraction of the embedded diff; `diff -u` r5 snapshot vs r6; hunk/deleted-line inventory; body-equality of embedded vs actual diff modulo header path lines (§4).
- Forward and reverse `patch` with `cmp` and `sha256sum` (§4).
- `awk`-extracted §5 and §7 piped to `sha256sum` — byte-identical across revisions (§5).
- `grep` counters for old ceilings, budget strings, message variants and values; `python3` arithmetic `256*1024` (§5).
- Direct read of `owner-decisions.md` HD-MDP-11 block on the verified current hash (§6).
- Reads of `AGENTS.md`, `PROJECT.md`, `GLOSSARY.md`, `PRODUCT_CONSTRAINTS.md`, shared contract docs, scope, change records, r5 review and `WORK_ITEM.md`-context records as documentary inputs; no writes outside this review's own outputs.

No application code, test, build, browser, network, Git or `.git` access occurred; no model or runtime configuration was changed; PRODUCT_CONSTRAINTS prohibitions (no external targets, synthetic-only data, no secrets) were respected — only documentary and hash data was handled.

Writes made by this reviewer: this file plus `evidence/requirements-review-r6/` (`r6-copy.md`, `r5-snapshot-copy.md`, `change-r6-copy.md`, `diff-actual.diff`, `diff-embedded-change-record.diff`, `reconstruction-log.txt`, `hashes.txt`, `mtimes.txt`). `requirements.md`, the change record, `owner-decisions.md`, `WORK_ITEM.md`, all prior reviews/evidence and the sealed approval artifact were not edited; their post-write hashes matched §2.
