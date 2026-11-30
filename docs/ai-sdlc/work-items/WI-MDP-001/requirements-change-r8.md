# Requirements change record — r7 → r8

Document-only bounded revision, 2026-11-27. Observed model `gpt-6.1-sol` via sessions_list; no override. Required independent reviewer: `ai-sdlc-security`; review PENDING, not self-approved. The later same-agent implementation Security opinion is not independent of its earlier requirements advice.

## Authority and exhaustive change inventory

HD-MDP-13 literal “aumenta a 2 segundos”; stated contextual interpretation preview 500 → 2,000 ms ONLY. Administrative edits: r7 revision row records exact-hash PASS, r8 row/status added, r8 current-authority overlay inserted ahead of unchanged historical r7 overlay. Operative edits: FR-03 preview deadline, NF-05 preview deadline, MDP-01 typing-preview deadline, MDP-02 safe-preview deadline. No other sections 1–11 byte changes. Historical logs remain historical, including superseded 500-ms preview wording. No provenance-count relabeling; HD-MDP-13 sources this timing parameter.

Editor 500 ms, file 1 s, fail-closed 2 s (immediate violation clearing), 262,144-byte inclusive ceiling/262,145 rejection, UTF-8/BOM, viewport 375 × 812/4× CPU, complete semantic output, unique/repeated fixtures, typing/paste, security, accessibility and acceptance seam preserved. Equal preview/fail-closed budgets do not waive either or authorize a tolerance. No historical evidence retroactively PASS. No prototype, redesign, architecture/dependency/sanitizer change or code/test change. No Git/.git/provider/external/install/delegation operation. No MCP-backed work claimed; inherited MCP availability is incomplete. Independent requirements review must precede coding/test alignment; QA, triggered implementation Security and human acceptance remain required.

## Disk verification and reconstruction

Exact r7 snapshot written and read back before r8 write. Input hashes independently matched supplied values. r8 write read back byte-identical. All preserved files below rehashed unchanged. Section-body reverse substitutions reconstruct r7 sections 1–11 exactly; difflib ndiff restore independently reconstructs both complete byte streams (forward and reverse), with matching hashes. These are documentary checks, not browser tests, measurements or acceptance. Source checkout facts are supplied references only, not independently Git-attested.

- r7 snapshot: `revisions/requirements-r7-sha256-5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2.md` SHA-256 `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`.
- r8 requirements.md SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`.
- Forward reconstructed SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`.
- Reverse reconstructed SHA-256 `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`.

## Exact exhaustive reversible unified diff

```diff
--- requirements-r7.md
+++ requirements-r8.md
@@ -8,9 +8,26 @@
 | r4 | 2026-11-27 | Independently reviewed PASS (requirements-review-r4.md) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
 | r5 | 2026-11-27 | Independently reviewed PASS (requirements-review-r5.md) | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
 | r6 | 2026-11-27 | Independently reviewed PASS (requirements-review-r6.md) | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
-| r7 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
-
-Status: **Draft r7**. r6's PASS binds only to `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`, not r7. Renewed independent requirements review by `ai-sdlc-security` on the exact r7 hash is required before corrective coding.
+| r7 | 2026-11-27 | Independently reviewed PASS (requirements-review-r7.md) | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` |
+| r8 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
+
+Status: **Draft r8**. r7's PASS binds only to `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`, not r8. Renewed independent requirements review by `ai-sdlc-security` on the exact r8 hash is required before corrective coding or test alignment.
+
+### Revision 8 — current authority and bounded delta
+
+HD-MDP-13 in [owner-decisions.md](owner-decisions.md) records Fernando Paz's literal “aumenta a 2 segundos”. The Coordinator stated the contextual interpretation before execution: increase the live-preview acceptance budget from 500 ms to **2,000 ms (2 seconds)** ONLY. The four operative preview assertions in FR-03, NF-05, MDP-01 and MDP-02 change. Input-to-editor display remains **500 ms**, sourced to HD-MDP-12. HD-MDP-13 is the SOURCED authority for the preview timing parameter; inherited provenance labels/counts and the approval overlay otherwise remain unchanged. This overlay supersedes historical preview-500-ms wording, not sealed source bytes.
+
+Retain **256 KiB = 262,144 raw bytes inclusive**, loaded-file rejection at 262,145 bytes, raw-byte/BOM counting, UTF-8 boundaries, complete editor text and matching semantic output without truncation or omissions. Mostly-unique and repeated fixtures, typing/input and paste coverage remain mandatory. File validation/decoding and editor replacement remain within **1 second** after picker return. Fail-closed recovery remains **2 seconds**, with detected-violation output cleared immediately. Equal preview and fail-closed budgets waive neither: a successful preview must satisfy FR-03 and all safety/currentness criteria; failed, unknown or never-completing rendering must satisfy FR-20/SEC-06/08 independently. Failure output does not count as successful preview, and no grace interval, tolerance, late completion, timeout extension or safety bypass is approved.
+
+The current-stable Chromium clean profile, 375 × 812 CSS px and 4× CPU throttling, recorded CPU/browser versions and loaded assets remain unchanged. Semantics, security, accessibility, states, acceptance seam and every other criterion remain preserved. Relaxing the preview budget is not an implementation fix or performance proof. No historical measurement, earlier failure, absent report or old PASS is retroactively certified. Independent QA must measure the new criteria against exact implementation/environment identities; the literal fail-closed timing concern remains unwaived.
+
+HD-MDP-02/06 and HD-MDP-11/12 carry forward subject only to the preview timing supersession. Existing implementation/architecture only: no prototype, redesign, sanitizer replacement, alternative renderer, dependency or architecture change. No application code/test edits, Git or `.git` access, provider operation, external action, install, delegation or model override is authorized by this requirements task. No missing owner decision blocks this bounded draft; independent exact-r8 requirements review, renewed independent QA and triggered implementation Security, and human acceptance remain mandatory. The accepted same-reviewer limitation remains: the later implementation Security verdict by `ai-sdlc-security` is not independent of its earlier requirements advice.
+
+Current documentary binding: root `/home/pazfernando/projects/markdown-preview`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; scope `docs/ai-sdlc/scope-2026-11-26.md` SHA-256 `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60`; WORK_ITEM.md SHA-256 `ab75a71aec6b7e37366821bb128af237f315666d8f45e9193b7e9603b8e681e7`; owner-decisions.md SHA-256 `5ef3ecc9f8e4e59fbef6875a2ea8415184c1e71f87b91981fa9392d5026a0c6d`. Context explicitly declares skills `[]` and required reviewer `ai-sdlc-security`. Supplied Implementation references only: branch `feat/wi-mdp-001`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, evidence HEAD `5d35b1af223cb4ab917be6f94ec5ddfd8c536677`, test/docs commit `c384d97dfa014425479f19aa10e9b9e6d87a9156`. No independent checkout-state assertion or Git inspection was performed. Prior Coordinator/reviewer dirty records are preserved; no concurrent application writer was commissioned according to the handoff.
+
+Exact r7 bytes were preserved before writing r8 in [the r7 snapshot](revisions/requirements-r7-sha256-5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2.md). Its SHA-256 is `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`; the r7 review remains `3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba`. See [r8 change record](requirements-change-r8.md) for exhaustive reversible diff and preservation hashes. Observed session model: `gpt-6.1-sol` (sessions_list); no override/configuration change. Inherited MCP configuration is incomplete (tools omitted by policy); no MCP-backed work or check is claimed. This document-only filesystem task required no MCP operation.
+
+All r1–r7 logs, embedded input identities and former gate statements below are historical, including former “current” headings. Sections 1–11 retain r7 byte-for-byte except the four preview-budget substitutions. Existing advisory wording findings are not claimed closed; typed/pasted over-ceiling behavior remains unspecified, with no invented rule.
 
 ### Revision 7 — current authority and bounded delta
 
@@ -121,7 +138,7 @@
 | --- | --- |
 | FR-01 | Provide a plain-text Markdown editor accepting typing, deletion and paste. |
 | FR-02 | Update a separate rendered preview when editor content changes without a submit action. |
-| FR-03 | For supported documents up to the approved 256 KiB (FR-18) UTF-8 size, show output matching the latest edit within 500 ms of the last input event under the NF-05 test profile; no older render result may overwrite a newer one. |
+| FR-03 | For supported documents up to the approved 256 KiB (FR-18) UTF-8 size, show output matching the latest edit within 2,000 ms of the last input event under the NF-05 test profile; no older render result may overwrite a newer one. |
 | FR-04 | Accept an approved 256 KiB (FR-18) UTF-8 size paste without truncating editor text; keep the editor usable while preview work is pending. On rendering failure, retain all editor text and expose a retry action. |
 | FR-05 | Provide a user-initiated local `.md` file selection action that loads the chosen document into the editor and updates the preview. |
 | FR-06 | Select one file at a time; accept a case-insensitive final `.md` suffix and reject other suffixes with “Choose a .md file.” Leave existing editor and preview content unchanged on rejection. |
@@ -167,7 +184,7 @@
 | NF-02 | Proposed layout test widths are 320, 375, 768 and 1280 CSS px. At each width and at 200% browser zoom, editor, preview and load/error controls remain reachable with no page-level horizontal scrolling or overlap. Long code may scroll within its own region. At 320/375 px both surfaces must be reachable without zooming out; their simultaneous display is not required. |
 | NF-03 | Interactive targets have at least 44 × 44 CSS px hit areas and visible focus. Keyboard users can reach editor, file action, preview region and Retry in a logical order, activate actions and leave every control without a trap. |
 | NF-04 | Expose distinct accessible names for editor and preview, preserve semantic heading/list/code output, and announce loading completion and errors once through a status mechanism without moving keyboard focus unexpectedly. Text contrast is at least 4.5:1 (3:1 for large text), and focus/control indicators at least 3:1 against adjacent colours. Verify accessible names/statuses with a screen reader and contrast by measurement. |
-| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/256 KiB UTF-8 fixtures, including a mostly-unique-block 256 KiB fixture as well as repeated paragraphs, exercised through typing/input and paste, every latest preview completes within FR-03's 500 ms; input-to-editor-display stays within 500 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
+| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/256 KiB UTF-8 fixtures, including a mostly-unique-block 256 KiB fixture as well as repeated paragraphs, exercised through typing/input and paste, every latest preview completes within FR-03's 2,000 ms; input-to-editor-display stays within 500 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
 | NF-06 | No document text, file bytes, filenames or derived content may leave the device through application requests, uploads, analytics, logs or automatic preview resources. Verify with distinct canary content and network monitoring through type/paste/load/render/error/retry; no request may carry a canary or be initiated by a document resource. Loading page assets is distinct from sending document content. An explicitly activated external link sends a navigation request, not editor content; it must carry no document-derived referrer or appended text. |
 | NF-07 | Keep the draft only in page memory; reload starts empty, with no draft content in browser storage or any other persistent draft store. Nothing survives reload (HD-MDP-01, DEC-01). |
 | NF-08 | Do not guarantee offline operation after first load (HD-MDP-01, DEC-05). If the already-open page loses connectivity, proposed baseline retains the current text and permits editing, preview and local file loading without content network requests; a fresh offline navigation/reload has no guaranteed outcome. The open-page behaviour remains a design assumption, not an added offline guarantee. |
@@ -198,8 +215,8 @@
 
 These are draft tests, not executed results. UI messages and timers must be inspected independently; safety tests use an execution sentinel and network monitoring.
 
-- **MDP-01 — typing renders live (FR-01–03,09):** Given an empty editor and NF-05 profile, when the person types `# Title`, then within 500 ms after the final input event the preview contains one level-one heading “Title,” with no submit action.
-- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 262,144-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 500 ms and the latest safe preview meets 500 ms. Repeat with a mostly-unique-block 262,144-byte UTF-8 fixture; both must retain complete text and matching semantic output, without truncation or omitted content. Exercise typing/input edits at the supported ceiling as well as paste under NF-05, measuring input-event-to-editor-display and latest safe-preview completion independently.
+- **MDP-01 — typing renders live (FR-01–03,09):** Given an empty editor and NF-05 profile, when the person types `# Title`, then within 2,000 ms after the final input event the preview contains one level-one heading “Title,” with no submit action.
+- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 262,144-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 500 ms and the latest safe preview meets 2,000 ms. Repeat with a mostly-unique-block 262,144-byte UTF-8 fixture; both must retain complete text and matching semantic output, without truncation or omitted content. Exercise typing/input edits at the supported ceiling as well as paste under NF-05, measuring input-event-to-editor-display and latest safe-preview completion independently.
 - **MDP-03 — valid file (FR-05–08, NF-05):** Given editor text “Old,” when `notes.MD` containing UTF-8 `## New` is selected, then “Old” is replaced, not appended, and the preview has a level-two heading “New.” A leading BOM does not appear as text. Under NF-05, repeat with valid 1 KiB, 100 KiB and exactly 256 KiB UTF-8 fixtures: measure from picker return to validation/decoding and editor replacement completion, each ≤1 second; picker dwell is excluded. Observe “Opening file…” during a held read through the acceptance seam, then completion and re-enabled controls.
 - **MDP-04 — invalid UTF-8 (FR-07):** Given a current document, when `bad.md` with invalid byte sequence C3 28 is selected, then the UTF-8 error appears, prior editor/preview remain unchanged and selection becomes available again.
 - **MDP-05 — oversized file (FR-18):** Given a current document, when a 262,145-byte `big.md` is selected, then the 256 KiB error appears without any document replacement; a 262,144-byte valid UTF-8 file is accepted, decoded and replaces the document under FR-07/08. Repeat both boundaries with multibyte UTF-8 content (for example two-byte `é` plus ASCII padding to exact byte counts); assert 262,144 bytes accepted and 262,145 bytes rejected, not character-count limits. Rejection retains prior editor/preview and permits reattempt. Count raw file bytes before decoding, including any BOM.
```

## Preservation hashes (before = after)

| Repository-relative file | SHA-256 |
| --- | --- |
| `.bench-opt.mjs` | `3e7db2895c70fa421bdd502c4900465cccce3d1d916bd553a5d5bd568f502162` |
| `.gitignore` | `956dfd87325329d941364efa7bbf2a2f4a7fc5a8c4fc1860262c247abfe5994d` |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `README.md` | `b7a331fc7a3a794b1d021556a3d0dbebf0e740a40d2e59387f8aaa95cbd969c0` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/REVIEWER-AND-ARCHITECTURE-PROPOSAL.md` | `6fb2cab3d6c71e8e5a2b65024a144859fff336a1c9a5e804e8ac181768479c12` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `docs/ai-sdlc/work-items/WI-MDP-001/ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` | `ab75a71aec6b7e37366821bb128af237f315666d8f45e9193b7e9603b8e681e7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/delivery-status-r4.md` | `597c349b30a8c1acf8b4df5a7b14922dd2d5682173d18d919ffcc1e5a713af0a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r4.md` | `07a8d148a21d83ecd74a092ab653ad2435d893112e8a0b7ee713807fd61cf021` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r7.md` | `7406df8882744d0439196792bf62073fe9834d85b17fe13db18dd082c18c8b98` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r8.md` | `7c7818aed466e8aa0c70f53810bd2174ea5fce159773b779e2e3b9f1dad9f58f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/artifact-checks.txt` | `c89df5740ad48a3cd1c3ecac7ff1fe0ea27b51a9ddc658aad0252426736db78a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/artifact-set-digest.txt` | `95fe3800fd7bb6aa334c58c6367862f2f504975439da6aa3ee95e812fd3d1716` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/build-1.log` | `2063f62293c29bcc340862f84d1d861a33e452ed63268cfb155e91feb1c155e8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/build-2.log` | `d4869a86f11b61990937a39d24d66563c3f4483b4ff1db7ebde0c54eb75a2aef` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/cleanup.txt` | `95c2d58f893a71635de071bf05f19a2ade439a7a66572c1d3099018d01369792` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-audit-prod.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-audit-summary.txt` | `96ba2ec7faa4763d6ddec4b64a79935f0de5e6fed5a2386e86e8c84743ee6d8f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-audit.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-inventory.txt` | `2382ffd42aa19dc3714991ba340814baf0fe73f543d32e0be8863195780cdc19` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dist-digests-build1.txt` | `8a38c188a2844ba35302db91c462bfad757c97532ae918009aa64859de446197` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dist-digests-build2.txt` | `8a38c188a2844ba35302db91c462bfad757c97532ae918009aa64859de446197` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/environment.txt` | `628328355ae4799b331755c3cce91147d7bd168c12d528f7c59a46f2566be984` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/evidence-crosscheck.txt` | `338abcb34f32e50a451cfc6c72365c1de882ae7e6fa6da18f79c04fbae298f9d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/fixture-recompute.txt` | `1a69296ce6a54047cbcc45a5138062c38c8586873b9a1bee5240b8e98686625f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/reproducibility.txt` | `b14e92357a06246c253f208ddb36097b8b6084bd514421c326724a358d211cff` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/runtime-dependency-versions.txt` | `4b6eb9a5f457c8a996cd030ea9cd544678f38df28dab1bdb0a58c9eb0d8361e3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/secret-scan.txt` | `c8a02172c5ad41fe7a27b2773cd995f9876c26a464ccedf64ce41ffcd5bb2b7e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/source-test-manifest.txt` | `0f7ffc00b7df3c85a9d62a67864f57c5f0f14ae0fc7821ad7cf1428305bed405` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/static-api-inventory.txt` | `60df517af62efcc3f72b27bc3c16e55e7f45b65c4bf3eb69a532d4b16249fc24` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/unit-reproduction.log` | `a6eac589218fd54a5d2436071e787f0c0fb73e720b226bad2f79cc75b1d2243f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/artifact-checks.txt` | `114d9333968be55895ad13cb28a1163f2cee4d2b2e711855ccd9feb6ca37d9b8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/artifact-set-digest.txt` | `ab5109ba79fbfc0bd41e1c2a9c3e6120bfe85c0ec6c7933bddba2c729ab1dcbe` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/artifact-set-lines.txt` | `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/build-1.log` | `8eff26fb497af67512b433a5b1bab55c46558315aab2e77951b493b83742ebf0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/build-2.log` | `7d9e5de2cc587da9cfd6f3a19bc20e6e7e8effd3208ef834a166854b9c7e1c75` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/bundle-urls.txt` | `a82b0b2dc4cdccc06d4415162b95d1e4a1dca1a62d698012b904ff997e481cd3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-audit-prod.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-audit.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-audit.stderr` | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-inventory.txt` | `8ea3539ede3df0763267e69d0bd637ee7f81ab46f1f00292dde7011817f3864a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-licenses.txt` | `79cc02e222ce4a64529e4c142f39dec94808070fe693170d7998a4c0222344a2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dist-digests-build1.txt` | `a5a8d5c16c9e5ba1500d422fb887f6b66760fc414d241cf90ee75df532343f1c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dist-digests-build2.txt` | `ad9b3fece1dbbdbde0fb7fa2c9a2b034cd2ae23eea5c94dbf0721bf01c5efd76` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dist-preexisting-digests.txt` | `cc3d605effe02e67f669d7c10d7a4dd068c3b0afa76684c1a8699e76cc6e9af0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/environment.txt` | `e7a63751d6dfb9b02eb66fc5f6b1a1bdf4f43fcaa088525d7b3a41aa644b4908` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/fixture-recompute.txt` | `0b322809f12bb84f3079a00d499ef7e356dfd8d368c3a871f479766a440234a4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/hashes.txt` | `e704fe51dc4ccecf050677b8fb1913c397aa932f6f5662bd031b5fc3a3adf6e3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/lockfile-consistency.txt` | `7c79fb09b6126b6e59ae6a3ec526aba560bec3bcfa56a6c21e2d08c4ec6daac5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/preservation.txt` | `fa6ae565fd6a59f299cea434099e46c820f0363da684e9720fc0d6213a63ea61` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/secret-scan.txt` | `6466c829d0051e5662811c60a07ad58b48b8a8c34a8a9c9e211a9cccb16e1f03` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/static-api-inventory.txt` | `16a3e20b10a52b6ad376ff191965ddb06ffcc7a7b4e0f2f51e93005d760a0513` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/typecheck.log` | `32d92ffd18c70384fad304ba4f3273a0c24d7868a9e6190985482e472bc8991b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/unit-reproduction.log` | `fc4a48b1856e04e2c20aa9f0a9ae0d3a19113327a96774ca77de8e2153867a86` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/artifact-checks.txt` | `7898009ec71ad3261ca5703b184a40c62ce2694745d1dd25f26967038ff93304` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/artifact-set-digest.txt` | `0aad4151b51d6e1d622ba8e06ef778a2e1a689b477821a5e5f2c338d63828f61` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/artifact-set-lines.txt` | `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/build-1.log` | `40b22dc7eb6f61a9660b591093decd8660211e0f00714db707512997bf926c79` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/build-2.log` | `dc6643666b5d1b35b396d906bc6883d97444ec6408864676bf7cc80ef013efb6` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dependency-audit-prod.json` | `0f5607403f6b0fc2c23af46bb7cec8cfbe23e470a8e3a7efa9599337ca7c9aac` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dependency-audit.json` | `0f5607403f6b0fc2c23af46bb7cec8cfbe23e470a8e3a7efa9599337ca7c9aac` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dependency-inventory.txt` | `6f18a010b0284495ee1fc9ac17c030fae574b3449cf75e9df1783e6febf6ccd3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dist-digests-build1.txt` | `463223a1e2ef61cdda4ccc8bb6292a1a749bc6075fdc5341f00a092ac07feb8a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dist-digests-build2.txt` | `463223a1e2ef61cdda4ccc8bb6292a1a749bc6075fdc5341f00a092ac07feb8a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dist-preexisting-digests.txt` | `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/environment.txt` | `0cbb40a8c30d69ff8d49007b1a628005e7f32a757324d111c9d051ee92731d08` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/fixture-recompute.txt` | `1b728a9dbf851709a1bbea599fbcc15173cc5b50b8d253ee3fa8fce8bc13b9b9` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/hashes.txt` | `bf33c8b9ffcd8eef800c3aaebc1fb555cc1a745745a2f957e8b8890341f5702a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/lockfile-consistency.txt` | `0b7ae12370fc8710663d02777d9a3faa4eeef533de7f159196f09b10831fd7f7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/manifest-verify.txt` | `87a8832330b31981d6e2c88236ac26759941c2ce694eb01d25ae129f5a22ee8d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/preservation-src.txt` | `749f927f97f2ec39d50d1ce89dccae40db39c6456058396a8e793c512a5a4e1b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/preservation.txt` | `59ebb065fda8f7b184eafdfadd180c341aabb16428ac4e5b20951c2dcec6441e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/secret-scan.txt` | `89bfc8e7ae8e469e3c1bd16ed8b274625d8b7cae77ccf6e9053920114b8f16d0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/static-api-inventory.txt` | `e2209b5ab95710293d5d4c36d5aca1241549f94c764d697c1fa44fc747e90bc5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/typecheck.log` | `243d44178bde1a7f3df80b229a6d8b246358054eb8c9dd467d0ed64d81168f44` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/unit-reproduction.log` | `d6edadc7b116f89a035a30ac44ed4fd8193c897af67e8fe45d3843cd8ae3a4f7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/playwright.qa-config.ts` | `cd9a072ff9b25b4ffd32a84e9547de52bea5d0a009be3fca800572c7369b7cc0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-artifact-hashes.txt` | `499f097a9e8a74e4d224445f04bc729ec934aa636095577c6827a75bdd91e36e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-block-equiv.spec.ts` | `a7c03913a755322863560eddc0eaff137f92b325d6c8b17ea9e204b1422d9656` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-display.spec.ts` | `2c26b8a6a373a109e11e37812c32c6d31f862dd95aa072182d7094862044c754` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-env.txt` | `a09ed886da9cc391164e4f1773d308a2be32b3eb7334c6cdab4079d05e0298a4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-isolate.spec.ts` | `a58c9880635b9ccef745740aa3f7e5bc4b790de2d9a6ee952e14bb62be99fd69` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-nf05-repeated-1mib-rerun.txt` | `baa8b51136785e0320e7a3325a0a2fc3fa0a2e6c135873aad5c11a55671b8665` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-probes.spec.ts` | `2c98a9177c585f1e72071a3685c86f592ddfb4df0d747d319e2aa279b7e9c089` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-r4.config.ts` | `d39c3ec7d269bdd3ea803bea9ce487c6025a37ce9174f6198f316464710f45d1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-run-log-2.txt` | `7392af2608d6d0e48c78f8982bfff40f53c8ccc014d9cd0f9565ad1f8177d96a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/.last-run.json` | `d8ab443aca3672aa9f80244709e24eb802e6a9a585b4e2f2302a3bd70d66a47f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-display-display-isolati-38754-ce-1-KiB-1-MiB-native-paste/error-context.md` | `3c2740dcd60984f5bbc3f76989a290f34e620dd6c7827a143861c6456db352cc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-probes-QA-DISP-input-to-87a3b-ithin-100-ms-of-input-event/error-context.md` | `2f90562a40f03fa9d569125df0d81976a71ca6d14a0cbfeee3b1d4ebaa77486b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-probes-QA-SEM-semantic--a9bed-us-link-schemes-neutralised/error-context.md` | `f59c0430849320be22f9e4d0089f45bfcce5fcfb2c7b065771baba0f617e2db9` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-probes-QA-SEM-semantic--beff7-ic-raw-html-escaped-as-text/error-context.md` | `49ec11a85d428c089a70df1480c384aef32a7fccdeb801b6c5f4f1f4bc0d2528` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/shared.ts` | `54b072147d1a2fd8e74ffd98c8fcc5019295065b12d9c61216896e33b491c2b8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/assets/index-bgGBnQy2.js` | `76fff44c638043af9be806d607624e8572606273dfe2826a93fefd7c9f9c6e80` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/assets/test-hooks-DCuhJKtG.js` | `6dfe87fe871d59ec1cdeba93bdc320149ee98653d50986d51e370a9befb97333` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/index.html` | `006e486295056e94300b8c3f767f15d4fe53ffb11472403364f4e15846a795fb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist/assets/index-Bz451nN2.js` | `94ed0d7fe51018c650c07746ab98ffe98d786c04bcf4f2dbf1fd59c093b9aac1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist/index.html` | `764d00e9cb9d0b9ea17d7227dca95b93419ffd65f9d20f66dbb39c57759ab828` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs-evidence-hashes-check-prelim.txt` | `2f61d42e3611b72591ef922a115a600bd90490ff7f35ce54ae71366d929663b1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs-manifest-check-prelim.txt` | `0c6af7206ef658cf85bbd6188896c445fe08960775e8c2d5003718dc4dc12c3d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/artifact-set.txt` | `8ea5559f00290acd64a92a3b5c34f62040e052a5e7759f699661c142fb029092` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/build-dist-digests.txt` | `3a485bab924eca4c8f9cc47ba34b6f953f21d8cd0c8fa8fc6e86fdc72112bda9` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/build-ordinary.log` | `310f100ed60ffc72bdc67b2912d6311a1c3388ba22566b3da5def81cb03613b4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/e2e-extra.log` | `782020c200157ee80b1f180cabf172754cd1c9403d190d0e20cb7b4b7f98f66d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/e2e-extra2.log` | `7389b1e55b1aa9cf2268d562c2ef8c60c6d29fc642e1b06b8a21f852ece39650` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/e2e-full.log` | `870d7d16d3ff4fe67f8a500568de6b9f04939c77f54ca6a783eababe794e508b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/typecheck.log` | `3615af874f998a6b487fabb18021e89eb22728d65c7e94892dce0a4bb7518d8f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/unit.log` | `a915a8f91553f8e789c57138351671f4fa3c809438effdfd3da5e2a3c9b9d5c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/playwright-qa.config.ts` | `42d6f08afbd0498c6b7b355ef151ca2f6a4dfaa7c93f0bb5ea3edc50ccf1f94e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/qa-debug.spec.ts` | `6299d233cf348b15dc825b958da19b96302bbabaf4ebcb36db0a9350c15f2af3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/qa-extra.spec.ts` | `19582b6f294e794c302437c79e1e2dd19e7424ab4809746c3c162862d20e10bb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/qa-trusted-paste.spec.ts` | `c57f033aed22959eb0e103f5a03af9ba029e93cbd0c98337180f1872b671311f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/.last-run.json` | `44b9ed23459d14f565b57441106f9129b9c50273c436de2184953f0500f329ae` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-3f5f5-within-2-000-ms-page-clock-/error-context.md` | `824a5ba92b60ec14f62de3b7169b7e367a4101e9c6c632ce534fd4e2791cb83a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-4f831-within-2-000-ms-page-clock-/error-context.md` | `f13327c21d5dc5c977ddf13625b91da2311e37f319519973620d94be37ccefed` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-6aab7-within-2-000-ms-page-clock-/error-context.md` | `28304cbc87bea5a9f51970e0941d7e123914f773192303f2174bba2061ff3aff` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-a1ac9-within-2-000-ms-page-clock-/error-context.md` | `f44c729bea7406bd7962f7b9fee371f223e367a23ed7d300bb1a57ef50cd098d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-f8792-within-2-000-ms-page-clock-/error-context.md` | `9c255e8fc16940c9d05862603aceeafd7572c2af31390ca76b231a2561e56c1c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/logs/typecheck.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/logs/unit.log` | `4bf518b25857737a009b9e9083b9c2f53154ea36b401fa45a95b5d5d3a40fd93` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/playwright-qa.config.ts` | `bda858475aa498dbe3b4847c0211093abf224ec73cc43461ea632a1ef6f1b310` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/specs/qa-cookie-crumb.spec.ts` | `9f5728ce98a98d72d1d3cb05a791ab9fed918f32927929c6a2bf99e88dba978e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/specs/qa-failclosed-literal.spec.ts` | `5fb9d087f114de106b4366763773de9a04206b9058a237c12523e9e800a01096` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/specs/qa-size-boundaries.spec.ts` | `44a3fba62a8f8cf4817a1988e4ddda62aaa59c1c82c1178ee977f19aa2b0b6d7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/e2e.log` | `d52d5799603008b900f67126007e8ec7f8925ee31f2fcd49b5c3537b9faa9295` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/environment.txt` | `5b1a0ab1a86a5706b73c64028ffe6cc5d6b97016b4d707d8baddf6963381bc58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/input-hashes.txt` | `424bf33182fac6fb2cd639d462731e9597a659c676e2a8ab5c2bfbd61b3ef6c1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/typecheck-unit.log` | `12e60446f58aba356783d5723de1d4d8821ca2c48bfe8654f2198f5717056464` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/unique-1mib.txt` | `633476add014d6f567f853720ab70e5d19d51adcf53023a2a9e9a17c8b9e280b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/e2e.log` | `d09ec9ac6d644b80b675e9b68b65f5f118df7d24a29e51ea0fa24378fda8efc2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/environment.txt` | `e950c420df1920c6e58f4c674b1ed7ce5bfb33a67aafebd1bc230a39d699434f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/evidence-index.txt` | `c0b235d89fd8c58fcf71019d9962af4c0568f715fd8b12e9961e17567d7664a2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/measure-r5.mjs` | `558820f58f92d0bb3ab2ec2153516b9afcb3537e0a0edaea034c8588986f812b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/measurements.json` | `5398aa6a790827a97344c52062205895cb9e662d42daba83e92197682007d5aa` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/playwright.r5.config.ts` | `cf7cd349d6a89d00e1ffbd3c857dba9e7bdfcf4fd3fefa6f9b9990f41e69e88d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/revisions.txt` | `6c48ea268c553892aaf1d12a47b78efb3941fd41393d18d36b97a2f3713df775` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/typecheck-unit.log` | `d15c2c22fef3b603e11df1447e4cec7bfee7c547dc21fd810d90dc52e94675ab` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/build.log` | `3ec21432eea046f7fd7eb5a8e489294044deaf639e0824f356beb5feddfb0a1a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/continuation-index.txt` | `862b694e14beadc7636b0f21f52c13a5fe8450197059d40e6046eef4861481d1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/layout.json` | `5db9a68ba16e54c3d46fa471e718db4dfd0172d5e525e4d8cf42d46b46f6e993` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/layout.log` | `f7dd2e9497601da28a3d47ef3e886c16eb0dbb6b80ce9c2858617259d591ffba` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-display-gap.json` | `00f4d9214b14a7d49cf9f782007b0c93a6ffa1acc5be77d91cce5027d8d57179` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-display-gap.log` | `bb96fee67679f3d672e2627458a9e0c53395944371924a438dfe110b5efb6d13` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-final.json` | `01eec844367e4129abe9031c05ce57ea84aebd0542f35ba784e0e5454043f015` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-final.log` | `a0b80ba5432c71a9cf1fe6fe6a81939579c563df7c37412de284589eeda3a1eb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance.log` | `7a36d90af42ce4e8c6bb61ebb48a9e59a6f995e74b0962293fcb66ee903a1ca1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/pw.cont.r6.config.ts` | `085d2e75660e2919785d2ff2b480ca7477d63458b24de9d47fda407ae9646eef` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/rendering.json` | `96e28b2e11e49da9c8f1070ec0df62410b8274de5470df115cf6fac4d1aec959` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/rendering.log` | `ae3ad583bc6b732bd35287410c158d3cd4a65518a2276e2b518362449cd4822f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/resilience.json` | `6adda869ada62e66b859b50ee9b58b684e5ecb614f35f6a6619663b69d644359` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/resilience.log` | `3d80f0caa9331715996541814ef780c076b24a99fdc08dbd5763e48119876715` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/security.json` | `e1897f10855ea021f9808c8a7a0b1ff925b6caf76a1c49a6569fd48377bd8a4c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/security.log` | `6c190495230339f6d20e2e8d0de8878ab68902f5cbaae4892a3205c68ef688fd` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/semantics.json` | `10dff9cfabacbab8c972e747d3b361298121b67c896570e4a29877920ff44b72` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/semantics.log` | `c4724a1863a0564858666403b67a83869a83f9d883f98e2b9da83d7f9363a3a0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/server.log` | `e5e7d48a5fff5a014eb0c8fb31a7a9b5fd8c2325e1af3ffcddd2d2901a844a44` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/smoke.json` | `10f577f18a5d464c4c19c0ddc26ce87b6b9097fba7b567a59a4735e682ab01fa` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/smoke.log` | `c7bfc79756a0fb4dbc62b5289a32b888e7c0ec381e7651deece29170194af029` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/typecheck-after-test-edit.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/typecheck.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/unit.log` | `6654036158442407592d991f7d07d6a420c11fd33425a3f58a720a9089a9fa58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/e2e-partial.log` | `1bf692f5d4ac3436f97368cf884ab6966acf60b12c697e4502daaf4f4427b057` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/environment.txt` | `4203bdd5f8d785447fe2cf371e00e2a001f250643b969e551d4f1be496f2bf74` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/evidence-index.txt` | `be1e41e69a657e5ca4a18c634d177565d4ee3c98e267e937c7b5f395b5c56a79` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/isolated-fill-stall-debug.extract.txt` | `cfd2b6705becbaf521d73e1710e2b5e88ecd75bdcf9d71773d8aef43944c1416` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/measure-r6.mjs` | `63c079497ea385d57d4b3a9844bd430a031793a53a635661136263d3201ae461` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/measurements-baseline-512.json` | `6375f68eba868b6594393d8ae0f4591a858a1b6886255b18d43cc8b9130ec93e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/native-and-app-display-512.json` | `cc5cb617c172483ac6280031995bf71930f44e5c40587c49035e80bbb3dac3a5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/pipeline-microbench-512.txt` | `124ea32868d5fcfe391c5d6d626f9d0310c365822e16602ac2bbcc5384285c1f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/revisions.txt` | `24f5d1c0880c01a516163bc022bcb9bfbc5a13c86abfa7b649e230a0416429b5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/trusted-paste-characterisation.txt` | `cf02b5cde54ff9435d7492c562449438b23be79768040c516f59caec9362a164` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/typecheck-unit.log` | `2339de0d635ce2d5b07f46a13eaf463905fa0680c07239ba08bac9229fa5144c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/typing-loop-512.txt` | `70dabd9064b5acbc62860ce5ec119981d216825448429e5f07dd77c21647387a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/build.log` | `5f758a498180b8d942a9b6dcdf868a74b432baa379495508173eae70f6029c06` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/e2e-performance.json` | `668df66af5c9a359cf8cc4564c591e3292f193ce20c72b8938199929d6906567` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/e2e.log` | `25157b967736bdc875d1e79c9446acf454d19e5987344d47e7faadd1ccfbbfda` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/environment.txt` | `6d1287e037fd541e4a72ec33865bf9f3d2868a8ca6dd0f3088e0f9bc240150c3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/git-preflight.txt` | `da2017068adec783bdecbe2475b6236b87e42acc4a7e572d383343beff8dad08` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/hashes.txt` | `f9499dfde1905c60e98bc86e60aa64a7d374f7d9ec0947fc1ac9026d677125c8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/preservation.txt` | `4fba112b6e7608bdc56f8eac6a25725034529a4e898c1f81ef9f7feb565cc3c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/source-test-manifest.txt` | `00249a217e1c1b4539800e95ba198a7d727d52bef0110f7fba19b24dafe58c6a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/typecheck.log` | `2842a6e2fb55d344f03489de05311cac61c80cb09e1ae83fd66f586d0b98e7dc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/unit.log` | `beeccabaaf3af00746618711fe4488b109dcbff7fe0a02cbae75b3d99745ff9b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/bottleneck-analysis.txt` | `a661b281ef4fdd73a8f2896e0b4174508167ed575b54eff899c074c328300136` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/build.log` | `d6c902ee79108ede04813a814a8f111d12167b840ad6aacd56fc657f5e044315` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/change-set.txt` | `b66ed023b0571817b591b75628c5afbbdeeb54b1e8ad710a7da3dd3f30d5457c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/cpu-profile-summary.json` | `7965120d5f2bbcaa1cb3a9baac46534ba4bc14ca52993f1b7edc9c77158a6734` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/e2e.json` | `a8621c2698de2a5ce2807ada61a45f8b69477c7a9cc6ff7699ecc693dad78745` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/e2e.log` | `492cf5eae53dc801ed0cb9c50b46e050f11d8257c9a6212cfc15d2330b855446` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/environment.txt` | `49865f76d70c2c3fef667401ef6b652c533458a0bc2d1821e77b902627072034` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/git-preflight.txt` | `c653f5e145e079079e6ae2b26d8e67562f2aa62f04085d8ba0296b4135a4410d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/hashes.txt` | `6ce6bb0fd977cf8dab08d357eb2f8d504e243de8683dde5762c3e1243c5542cd` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/preservation.txt` | `bf8f1675affd5a570afcd5cc7ef24298d42d9aed2a03af93621ce2ca6aa0f800` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/source-test-manifest.txt` | `7db44fc7efd3825c495ba6ae8e75662499acd71512b45c014d2326002b1dc46d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/tracked-change-diff.txt` | `8f0767cb1e6ec16327eaf3a8574e5e7ba17d9707530ba03fe4bfa6cdb9fd3158` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/trusted-paste-probe.log` | `4aafdad0f823f8d7e90eece8422ade93a4fec96f0c6f77cad96979c3801013cb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/typecheck.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/unit.log` | `1fd05abee55cfa5b2a351b46b4efaf43b8ee13e2888e071d3788725001076da2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/change-r5-copy.md` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/diff-actual.diff` | `71dcbb60c67d0b5586c7e3efb6a28ce50344d9a7516a4042e086e07adab379bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/diff-recorded.diff` | `4dd36e7952a8ca7d10aa859a28f51c9b347bc7244c5c3dbfe36bf66561bc4107` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/r4-copy.md` | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/r5-copy.md` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-environment.md` | `a71360e3546893bd02b7d20991e114faa60b58ee724b014ec8b791e5ded8ee2b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-hashes.txt` | `e57d4f4494d89c8129527fb2086dfe977b99c7f380842206fabfbf9c197a6787` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-independent-r4-r5.diff` | `0d8d0c26d17fec48fca704d1b3784d84a49f07b4edb95b28fac445b86df877ed` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-verification-log.txt` | `5862f8f4886fb3b32ca7a6e61d7665e89b4a8337bbdfc82fddce5aa1cd671184` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/change-r6-copy.md` | `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/diff-actual.diff` | `aa91fb0bf2e4eeaa8d24cfff23ce544dd589e3bf592c8aa5bed1f8ed94fc1029` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/diff-embedded-change-record.diff` | `66e6d359743205f9470718b30a59a0d1b4b625233b209f01b828bb2c53f608ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/hashes.txt` | `65b6ecbafcfc6758b739ff92479daace748d96df362789afc0c36ab3b5715792` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/mtimes.txt` | `a6a3f86a968d09f6e9c13f84796051c16b54f9aef9e19ff6a8b417e8f4b414ed` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/r5-snapshot-copy.md` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/r6-copy.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/reconstruction-log.txt` | `29ad24f0bf788eb31a945a9858b65d69c7f35c2dfc109476820c72d3e049ebce` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/change-r7-copy.md` | `975880afc5f6253ef3c564798b87ea31da04c1079670cb494410207a96858a20` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/diff-actual.diff` | `153d6966868609000552a814a4b7e130c8e2ce875c5fc92a82cf03319b9a3bd4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/hashes.txt` | `f5da542234ab08c9d399594ee079c58a11d6c29b4f01807f75871047b7767bfb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/r6-reversed-reconstruction.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/r6-snapshot-copy.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/r7-copy.md` | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/reconstruction-log.txt` | `2b4834b638e9e2d1505fc809d1f10d4eaeb138029afd6cba1a38e5eb1c72b720` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/evidence-index.txt` | `37304146aab59eb00d4d0796becd01522ce44a95edceffb6c19a2634d8b4350e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/hostile-suite-hashes.txt` | `211103fd8b7952d35bb60e81bc95444b9c64dde1c8c5f6b13c7443d2ca48aa6b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/hostile-suite-run.log` | `04dfefa401f6c713d7fe714af50ad7027e770107c9fb567bf463b8165c4cb946` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/security-r4-hostile.test.ts` | `0aed1c4e1fe9314ac9041df30fe22398643c97049a485eafa6b68e57b02fb174` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/vitest.security-r4.config.ts` | `8a2d21e6d2edc81d123d68c258dfab996a68e35570f030f275a7044684484b5e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-continuation-r6.md` | `e6b3fe1e82f6d3883bab13949901fc8df2a146fdf2da9a95a0bc668fa068bfd5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r4.md` | `3b62224a5bf4e09c4d1b6c34d75d4b3e31cedd2663ef968713c390a356307549` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r5.md` | `54d16327b5e9617e2522236f7cfab96d68741b6c307174e50237838a46ea01b8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r6.md` | `99bc793f01f4daac01328a6b05e7b1d45113d28e2dcf0ae4e58d2e356551be45` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r7.md` | `a10b476618b8d7ac3376f7d5041fd480e98f436d8d8a08f09ca9a9db91f41cda` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r8.md` | `5e040286c1e0009ec934c950854d07289a661085c202399a49035f3ec39dbbd4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-decisions.md` | `8ea8d777689bf249c09815c48115e7a0cbc5d5d23a1e131909abb7b4f8f60fb6` |
| `docs/ai-sdlc/work-items/WI-MDP-001/owner-decisions.md` | `5ef3ecc9f8e4e59fbef6875a2ea8415184c1e71f87b91981fa9392d5026a0c6d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/redesign-proposal.md` | `00fbfa308dcb95445c1bacc90a0e16a903bf296df28c592ca430cd643714dcb7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r5.md` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r6.md` | `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r7.md` | `975880afc5f6253ef3c564798b87ea31da04c1079670cb494410207a96858a20` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r2.md` | `2cc5a75a2d9ead4e813dc07a2195f1261cedc22b707ee4f54797ab2e42a8e1ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r3.md` | `21e2f3d1fdebce61085f8aa82ddb57fc21ed2563a70542b6f212f7dd8f4eff6d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r4.md` | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r5.md` | `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r6.md` | `ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r7.md` | `3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review.md` | `441928a68d4b7d17b62ac5916fa83d32e9b603917a829e13de1ec329f2d162fb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r1-md5-cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58.md` | `cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r2-md5-6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229.md` | `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r3-sha256-0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f.md` | `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r3-to-r4.patch` | `6c6cbdf2ff46fdf4c7a85e08ae4ac2348a0c9a689ca65366440cd847ac3da2c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r4-delta.md` | `fcc4f559f4bcdd20734fc4247ca75802402982747d52a478c6514f073e14fd1d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r4-sha256-ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde.md` | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r5-sha256-bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037.md` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r6-sha256-7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/security-review-implementation-r4.md` | `eca711551bca54482974392fff212dc0600fec72a89490b2142311c1baf0df0d` |
| `index.html` | `68e9bffa3de710960bd03d4754188b2b1ed2dee06bd8d67491649f6128c70d44` |
| `package-lock.json` | `c93c44605ee54ac29ca8ba95466d493113ddb489428d2844af8451a129a94ed5` |
| `package.json` | `4fcef2b531d386c9e06f7de529f8d7c4dc0ed2966fad05e2309cc87caff4dd17` |
| `playwright.config.ts` | `2e4259529a1e91b084e3640f9f362402f49679c18b9cd4816bd47febf7d8689d` |
| `public/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `src/app.ts` | `88d1d2b085909316f760ad1b602c806726f6a253491d491ca3151462bda7fb0d` |
| `src/blocks.ts` | `2b9ffd06f988a3fcb10acf3284107548bdac6715c34b8dcdbd12010083302b1a` |
| `src/file-loader.ts` | `c3814505d606a67fc12d7bbc0b70ce35adf7edae99c3d092f6afe126db7ad595` |
| `src/hooks.ts` | `001fa553f1f74d6b42f2ce720661bb07091467d07320df1db2faacfdaa1ae259` |
| `src/main.ts` | `a1e0ec185c686ad0e7f5783e218bc463bc8ab6285883adb8a1d720a0ca9aa078` |
| `src/messages.ts` | `e5c29cce1575b15d2bd8e2e66448b312b41bf88c3c21e4121558f1e28f7722a1` |
| `src/parser.ts` | `39754976a7054ddd87b2e5e1b4669c3952cd1f9b5bf25a5fb0127859260f4673` |
| `src/preview-controller.ts` | `efec7a58085035b9ebbf6435e9ffe5686e709bbb8678dfb49b8f7db7e0f0dcfb` |
| `src/sanitize.ts` | `75129b20f9fdfb08125f3121efc0e497a3a73b56d81c52ec91dc8676d3af1654` |
| `src/test-hooks.ts` | `6399dfe2159ba2e6e2ed300d72f686f99ae245e80196d5464e8cf8cf8c71f914` |
| `src/validate.ts` | `20f8a2e9ccf7dbb9e9222541330d1ce605f7d85d2274c23ad42b6e83ab8ccf27` |
| `tests/e2e/clipboard.spec.ts` | `a4be2b36597de7139b084e6e4315da18f533073596f574a77bcd34bc2c59f920` |
| `tests/e2e/helpers.ts` | `c54d0ad667eb895c595d9cf299538e534190a32abe3da6eaf9ee132d20c3dfaf` |
| `tests/e2e/layout.spec.ts` | `886a0214f346f6931f727d25b8f5b5dc07bdec37662fa4ddb03e653f2fda7d21` |
| `tests/e2e/performance.spec.ts` | `d86a74b35f139b9328022f6a45e1d46b597aa126f4a7a5c73f7d3d14f8655394` |
| `tests/e2e/rendering.spec.ts` | `aa264192137188c77e1e25f921e3ce97ebf2d5b0b5fa5df44dbb95a3ed85c10b` |
| `tests/e2e/resilience.spec.ts` | `05ecca6260b55fc18bfa294aa4c562387d287637b5815069179360f8d57cf710` |
| `tests/e2e/security.spec.ts` | `a536699d111b3ada73a6bb2ef8b2c3f94509bdb83e5e0162eceaaf1c0beee3c5` |
| `tests/e2e/semantics.spec.ts` | `fece90a0a3949275602ec50ecd6550ce0bdac4cfbb4bc40e42091d62d13117ee` |
| `tests/e2e/smoke.spec.ts` | `6cf1f1a0dbaa13bf6763e7f3d6477188d7a68e2b6854f47c21022a562999e1ec` |
| `tests/unit/app.test.ts` | `890a187d6321376f6cf792fd926c880f9301835c50a462f04f2bd821de65d3e5` |
| `tests/unit/block-equivalence.test.ts` | `d6360390efd84a1f1a6f6dd55961450686fb38e708f177b00b8f77d22819e616` |
| `tests/unit/blocks.test.ts` | `e63b88d9cdca194eb2bafcf523327e12a68b0cc1c1d6bbd77e72e05a4c285a46` |
| `tests/unit/file-loader.test.ts` | `d661c32773e6ec2192a6ed10426960d224358f138e930d15b8b34c9e44887c3f` |
| `tests/unit/helpers.ts` | `4b94b7ec02335bd3a6b4c191c267f873eb7940eac273e06d2d5458213ffb7558` |
| `tests/unit/rendering.test.ts` | `981ea0608dda65841b0b519978412045a8c817d007de686301178497fa8f9781` |
| `tests/unit/xss.test.ts` | `ba0ee90a3d3d8b4265862d526f62b0e395152312bee977a37c603d722363fa4e` |
| `tsconfig.json` | `f82e4cbf16731bf2e32447b83960835d22ca477b0dd8f99125a99cd3c958c231` |
| `vite.config.ts` | `188b4c15d1aaa964263aa8054e5e8e234589e977ad438e88dba686bf99646139` |
