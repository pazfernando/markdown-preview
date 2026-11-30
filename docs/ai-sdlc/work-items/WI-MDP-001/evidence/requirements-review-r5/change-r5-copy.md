# Requirements change — r5 / WI-MDP-001

Date: 2026-11-27. Author: ai-sdlc-requirements. Status: Draft, renewed independent requirements review required; no self-approval.

## Scope and verification

Authority: Fernando Paz, HD-MDP-08. Only size, direct boundary/message/fixture consequences and decision/revision provenance changed. Operative IDs changed: FR-03, FR-04, FR-18, NF-05, MDP-02, MDP-03, MDP-05 and DEC-03; §9 size provenance updated. Maximum 512 KiB means 524,288 UTF-8 bytes, not characters. No new oversized-typed-input rejection policy is invented: FR-18/MDP-05 reject oversized files, FR-03/04 and NF-05 guarantee input/paste through the supported ceiling.

500 ms preview, 100 ms input display, 1 second file processing, 2 second fail-closed, 4× CPU, semantics, accessibility, security and architecture remain binding. Mostly-unique and repeated-paragraph ceiling fixtures both required, plus 1 KiB/100 KiB/512 KiB input/paste and file measurement coverage. Multibyte boundary tests explicitly require 524,288 accepted / 524,289 rejected. Smaller ceiling is not performance evidence.

Validation performed: source SHA-256 checks; repository realpath containment for selected inputs; exact r4 snapshot preservation; exact security-section and state-section equality assertions; preservation checks for every selected input below; unified diff inspection. No application tests or performance measurement executed (document-only scope). No code, WORK_ITEM, owner decisions, approved assumptions or other agents' reports edited. No Git/provider command, delegation, network, deployment or publication.

No missing product decisions. Gates pending: exact-r5 independent requirements review, Implementation CLI preflight/correction, renewed independent QA and triggered Security, human acceptance. Same-reviewer limitation remains accepted. Configured default model was not overridden; actual resolved model identifier is not exposed in this child execution context (unavailable, not inferred). MCP tools omitted by runtime policy: no MCP-backed work claimed; not needed for this local document revision.

## Output and preservation hashes

- requirements.md r5 SHA-256: `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037`
- Exact r4 snapshot: `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r4-sha256-ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde.md`, SHA-256 `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde`

Selected input files were rehashed unchanged after writing:

| Path | Preserved SHA-256 |
| --- | --- |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` | `513ce2dfc8f4e6e35ce9d3b180a8a848e441ee6d4862ca8e01d4b5364d0e00cb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/owner-decisions.md` | `a3606657cfe7cea9c04eed952f446d52c4df80e4c390d5145a02932119c06707` |
| `docs/ai-sdlc/work-items/WI-MDP-001/ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r4.md` | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` |

## Exact r4 → r5 diff

```diff
--- requirements-r4.md
+++ requirements-r5.md
@@ -5,9 +5,24 @@
 | r1 | 2026-11-26 | Independently reviewed CONDITIONAL | `cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58` |
 | r2 | 2026-11-26 | Independently reviewed PASS (conditions in requirements-review-r2.md) | `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229` |
 | r3 | 2026-11-26 | Independently reviewed PASS (conditions in requirements-review-r3.md) | `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f` |
-| r4 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
-
-Status: **Draft r4**. r3's PASS binds only to its exact hash and does not cover r4; renewed independent review by `ai-sdlc-security` is required before corrective coding. HD-MDP-02 architecture approval and HD-MDP-06 assumption approval carry forward within their recorded scope. No implementation verification, deployment or human acceptance is claimed.
+| r4 | 2026-11-27 | Independently reviewed PASS (requirements-review-r4.md) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
+| r5 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
+
+Status: **Draft r5**. r4's PASS binds only to its exact hash, not r5. Renewed independent review by `ai-sdlc-security` is required before corrective coding.
+
+### Revision 5 — current authority and bounded delta
+
+HD-MDP-08 in [owner-decisions.md](owner-decisions.md) changes the maximum supported UTF-8 size to **512 KiB = 524,288 bytes inclusive**. It supersedes the old 1 MiB ceiling in HD-MDP-01/06/07 and HD-MDP-07's no-reduced-ceiling clause, not any other criterion. FR-03/04/18, NF-05, MDP-02/03/05, DEC-03 and size provenance below reflect that decision. Byte boundaries, the size-error message and performance fixtures follow it directly; they are acceptance obligations, not measured results. No truncation or semantic shortcut satisfies acceptance.
+
+The preview budget remains 500 ms, input display 100 ms, file processing 1 second and fail-closed recovery 2 seconds, under the unchanged 375 × 812 Chromium / 4× CPU profile. Semantics, security, accessibility, architecture and acceptance seam are unchanged. General mostly-unique content at the ceiling must pass, not only cache-friendly repeated paragraphs. Independent QA and triggered Security must be renewed against the corrected implementation; prior measurements do not certify the reduced ceiling.
+
+HD-MDP-02/06 approvals carry forward except for the HD-MDP-08 size supersession. The historical approved `ASSUMPTIONS-FOR-APPROVAL.md` remains byte-identical at SHA-256 `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7`; no other assumption is reopened or weakened. The r4 approval overlay below governs inherited labels subject only to this r5 overlay. No new product decision is missing for this bounded revision.
+
+Current binding: root `/home/pazfernando/projects/markdown-preview`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; owner decisions SHA-256 `a3606657cfe7cea9c04eed952f446d52c4df80e4c390d5145a02932119c06707`. Supplied branch `feat/wi-mdp-001`, HEAD `3f0615b8b9f59c9f76eb690b4a8caeef0d735945`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` are filesystem-preflight references only, not authoritative CLI evidence. Implementation must obtain that evidence before coding. No Git/provider operation was performed here.
+
+Exact r4 bytes are preserved in [the r4 snapshot](revisions/requirements-r4-sha256-ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde.md). Its PASS report remains SHA-256 `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d`. See [r5 change record](requirements-change-r5.md) for preservation hashes and the exact diff. No remote, publication, login, hosting or deployment is authorised; human acceptance remains pending. The accepted same-reviewer limitation remains: `ai-sdlc-security` later judges implementation security, not independently of its own requirements advice.
+
+The r1–r4 logs, hashes and former gate statements below are historical; this r5 overlay takes precedence. Sections 1–11 retain r4 except the size and its direct test/provenance consequences.
 
 ### Revision 4 — current authority and bounded delta
 
@@ -76,8 +91,8 @@
 | --- | --- |
 | FR-01 | Provide a plain-text Markdown editor accepting typing, deletion and paste. |
 | FR-02 | Update a separate rendered preview when editor content changes without a submit action. |
-| FR-03 | For supported documents up to the approved 1 MiB (FR-18) UTF-8 size, show output matching the latest edit within 500 ms of the last input event under the NF-05 test profile; no older render result may overwrite a newer one. |
-| FR-04 | Accept an approved 1 MiB (FR-18) UTF-8 size paste without truncating editor text; keep the editor usable while preview work is pending. On rendering failure, retain all editor text and expose a retry action. |
+| FR-03 | For supported documents up to the approved 512 KiB (FR-18) UTF-8 size, show output matching the latest edit within 500 ms of the last input event under the NF-05 test profile; no older render result may overwrite a newer one. |
+| FR-04 | Accept an approved 512 KiB (FR-18) UTF-8 size paste without truncating editor text; keep the editor usable while preview work is pending. On rendering failure, retain all editor text and expose a retry action. |
 | FR-05 | Provide a user-initiated local `.md` file selection action that loads the chosen document into the editor and updates the preview. |
 | FR-06 | Select one file at a time; accept a case-insensitive final `.md` suffix and reject other suffixes with “Choose a .md file.” Leave existing editor and preview content unchanged on rejection. |
 | FR-07 | Decode selected bytes strictly as UTF-8, stripping one leading UTF-8 BOM if present; preserve Unicode text without replacement characters introduced by decoding. On invalid UTF-8, show “Cannot open file: use UTF-8 encoding.” Preserve the current document. |
@@ -91,7 +106,7 @@
 | FR-15 | DECIDED feature (HD-MDP-04): links and images shown as alternative text without downloading them. Render `[Example](https://example.org)` as a link named “Example” with that destination. Render `![diagram](https://example.org/a.png)` as readable alternative text “diagram” without fetching the image as decided in HD-MDP-04; active URL handling must satisfy SEC-04. |
 | FR-16 | DESIGN ASSUMPTION (not named in HD-MDP-04): An empty editor or empty valid file produces no rendered document nodes and shows a distinguishable “Nothing to preview” UI hint outside the rendered document; the editor remains usable. |
 | FR-17 | DESIGN ASSUMPTION (not named in HD-MDP-04): Treat incomplete or unmatched syntax as readable literal text rather than an application failure; e.g. an unmatched single backtick remains visible. Unsupported syntax must not crash the editor; semantics beyond the named HD-MDP-04 features are not guaranteed; tables and nested lists are explicitly outside the guaranteed initial scope. This fallback rule is not an owner-approved syntax extension. |
-| FR-18 | Approved file ceiling (HD-MDP-01): 1,048,576 bytes inclusive, measured before decoding. Reject larger files before replacing the document with “File too large. Maximum: 1 MiB.” Preserve the existing document (HD-MDP-01, DEC-03). |
+| FR-18 | Approved file ceiling (HD-MDP-08, superseding HD-MDP-01/06/07): 524,288 bytes inclusive, measured before decoding. Reject larger files before replacing the document with “File too large. Maximum: 512 KiB.” Preserve the existing document (HD-MDP-01, DEC-03; ceiling superseded by HD-MDP-08). |
 | FR-19 | If reading a permitted file fails, show “Cannot read this file. Try again.” Retain the previous document and allow selecting the same file again. |
 | FR-20 | If rendering fails, SEC-08 detects a post-insertion violation, or rendering produces no completion within 2 seconds, stop showing it as current, show “Preview unavailable. Your text is kept.” and provide Retry. Clear detected-violation output immediately; never retain its subtree, even hidden. Do not expose unsanitised output or erase editor text. |
 | FR-21 | Treat cancellation of the file picker as a no-op: no error, no document replacement and no stale loading indicator. |
@@ -122,7 +137,7 @@
 | NF-02 | Proposed layout test widths are 320, 375, 768 and 1280 CSS px. At each width and at 200% browser zoom, editor, preview and load/error controls remain reachable with no page-level horizontal scrolling or overlap. Long code may scroll within its own region. At 320/375 px both surfaces must be reachable without zooming out; their simultaneous display is not required. |
 | NF-03 | Interactive targets have at least 44 × 44 CSS px hit areas and visible focus. Keyboard users can reach editor, file action, preview region and Retry in a logical order, activate actions and leave every control without a trap. |
 | NF-04 | Expose distinct accessible names for editor and preview, preserve semantic heading/list/code output, and announce loading completion and errors once through a status mechanism without moving keyboard focus unexpectedly. Text contrast is at least 4.5:1 (3:1 for large text), and focus/control indicators at least 3:1 against adjacent colours. Verify accessible names/statuses with a screen reader and contrast by measurement. |
-| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/1 MiB UTF-8 fixtures, every latest preview completes within FR-03's 500 ms; input-to-editor-display stays within 100 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
+| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/512 KiB UTF-8 fixtures, including a mostly-unique-block 512 KiB fixture as well as repeated paragraphs, exercised through typing/input and paste, every latest preview completes within FR-03's 500 ms; input-to-editor-display stays within 100 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
 | NF-06 | No document text, file bytes, filenames or derived content may leave the device through application requests, uploads, analytics, logs or automatic preview resources. Verify with distinct canary content and network monitoring through type/paste/load/render/error/retry; no request may carry a canary or be initiated by a document resource. Loading page assets is distinct from sending document content. An explicitly activated external link sends a navigation request, not editor content; it must carry no document-derived referrer or appended text. |
 | NF-07 | Keep the draft only in page memory; reload starts empty, with no draft content in browser storage or any other persistent draft store. Nothing survives reload (HD-MDP-01, DEC-01). |
 | NF-08 | Do not guarantee offline operation after first load (HD-MDP-01, DEC-05). If the already-open page loses connectivity, proposed baseline retains the current text and permits editing, preview and local file loading without content network requests; a fresh offline navigation/reload has no guaranteed outcome. The open-page behaviour remains a design assumption, not an added offline guarantee. |
@@ -154,10 +169,10 @@
 These are draft tests, not executed results. UI messages and timers must be inspected independently; safety tests use an execution sentinel and network monitoring.
 
 - **MDP-01 — typing renders live (FR-01–03,09):** Given an empty editor and NF-05 profile, when the person types `# Title`, then within 500 ms after the final input event the preview contains one level-one heading “Title,” with no submit action.
-- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 1,048,576-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 100 ms and the latest safe preview meets 500 ms.
-- **MDP-03 — valid file (FR-05–08, NF-05):** Given editor text “Old,” when `notes.MD` containing UTF-8 `## New` is selected, then “Old” is replaced, not appended, and the preview has a level-two heading “New.” A leading BOM does not appear as text. Under NF-05, repeat with valid 1 KiB, 100 KiB and exactly 1 MiB UTF-8 fixtures: measure from picker return to validation/decoding and editor replacement completion, each ≤1 second; picker dwell is excluded. Observe “Opening file…” during a held read through the acceptance seam, then completion and re-enabled controls.
+- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 524,288-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 100 ms and the latest safe preview meets 500 ms. Repeat with a mostly-unique-block 524,288-byte UTF-8 fixture; both must retain complete text and matching semantic output, without truncation or omitted content. Exercise typing/input edits at the supported ceiling as well as paste under NF-05, measuring input-event-to-editor-display and latest safe-preview completion independently.
+- **MDP-03 — valid file (FR-05–08, NF-05):** Given editor text “Old,” when `notes.MD` containing UTF-8 `## New` is selected, then “Old” is replaced, not appended, and the preview has a level-two heading “New.” A leading BOM does not appear as text. Under NF-05, repeat with valid 1 KiB, 100 KiB and exactly 512 KiB UTF-8 fixtures: measure from picker return to validation/decoding and editor replacement completion, each ≤1 second; picker dwell is excluded. Observe “Opening file…” during a held read through the acceptance seam, then completion and re-enabled controls.
 - **MDP-04 — invalid UTF-8 (FR-07):** Given a current document, when `bad.md` with invalid byte sequence C3 28 is selected, then the UTF-8 error appears, prior editor/preview remain unchanged and selection becomes available again.
-- **MDP-05 — oversized file (FR-18):** Given a current document, when a 1,048,577-byte `big.md` is selected, then the 1 MiB error appears without any document replacement; a 1,048,576-byte valid UTF-8 file remains eligible.
+- **MDP-05 — oversized file (FR-18):** Given a current document, when a 524,289-byte `big.md` is selected, then the 512 KiB error appears without any document replacement; a 524,288-byte valid UTF-8 file is accepted, decoded and replaces the document under FR-07/08. Repeat both boundaries with multibyte UTF-8 content (for example two-byte `é` plus ASCII padding to exact byte counts); assert 524,288 bytes accepted and 524,289 bytes rejected, not character-count limits. Rejection retains prior editor/preview and permits reattempt. Count raw file bytes before decoding, including any BOM.
 - **MDP-06 — script input safe (SEC-01–03/05/08):** Given sentinel count zero, when `<script>window.__mdpSentinel=1</script>` is typed and separately loaded from a file, then under the approved HD-MDP-01 escape resolution literal source text is visible, no active script node exists in the preview and the sentinel remains zero after rendering settles.
 - **MDP-07 — handler input safe (SEC-01–03/07/08):** Given a network monitor and zero sentinel, when `<img src="https://example.org/missing" onerror="window.__mdpSentinel=1">` is pasted and separately loaded, then under the approved HD-MDP-01 escape resolution literal source text is visible and inert, no handler is installed, no image request is made and sentinel stays zero.
 - **MDP-08 — dangerous link safe (SEC-04/08):** Given `[run](javascript:window.__mdpSentinel=1)`, when rendered and the visible “run” text is clicked, then it has no actionable dangerous destination, navigation does not occur and the sentinel stays zero. Repeat with mixed-case and entity-obfuscated destinations in parser-output fixtures.
@@ -182,11 +197,11 @@
 | FR-05 | SOURCED | Scope, item 4: local .md loading. |
 | SEC-01 | SOURCED | Scope, item 5: no attacker-controlled script execution. |
 | NF-01 | SOURCED | Scope, item 1: mobile first; desktop superset. |
-| FR-03–04, FR-06–08, FR-14, FR-16–17, FR-19–22 | DESIGN ASSUMPTION | Timing, paste handling, decoding, replacement, feedback and concurrency require approval; FR-03/04’s ceiling is approved by HD-MDP-01. FR-14’s code feature is DECIDED by HD-MDP-04, but its unnamed thematic separator remains an assumption, so the mixed row stays conservatively DESIGN ASSUMPTION. FR-16/17’s empty-state and fallback behaviour were not named by the owner. |
+| FR-03–04, FR-06–08, FR-14, FR-16–17, FR-19–22 | DESIGN ASSUMPTION | Timing, paste handling, decoding, replacement, feedback and concurrency require approval; FR-03/04’s ceiling is approved by HD-MDP-08 (superseding HD-MDP-01/06/07). FR-14’s code feature is DECIDED by HD-MDP-04, but its unnamed thematic separator remains an assumption, so the mixed row stays conservatively DESIGN ASSUMPTION. FR-16/17’s empty-state and fallback behaviour were not named by the owner. |
 | FR-09–13, FR-15 | SOURCED | HD-MDP-04: headings, paragraphs, bold/italic, simple lists, block quotes, links and image alternative text without downloads are DECIDED. This label covers the named features only; exact fixture refinements remain DESIGN ASSUMPTIONS as stated in §4, not an approved standard/version. |
 | SEC-03–08 | DESIGN ASSUMPTION | Proposed enforceable safety boundary; scope specifies the safety outcome but not these policies or mechanisms. |
 | NF-02–06, NF-08 | DESIGN ASSUMPTION | Numeric usability/performance targets, privacy details, open-page connectivity behaviour require approval. NF-08's no-offline-guarantee clause is sourced to HD-MDP-01; its stronger open-page behaviour remains an assumption. NF-06's broad no-external-send boundary is sourced, but this more specific criterion remains an assumption. |
-| FR-18, SEC-02, NF-07, DEC-01–05 | SOURCED | HD-MDP-01: ceiling/rejection, escaped literal HTML, memory-only drafts and five closed decisions in §10. |
+| FR-18, SEC-02, NF-07, DEC-01–05 | SOURCED | HD-MDP-08: revised ceiling and corresponding rejection message; HD-MDP-01: escaped literal HTML, memory-only drafts and five closed decisions in §10. |
 | DEC-06 | SOURCED | HD-MDP-04 closes the finite v1 feature baseline and exclusions; no CommonMark standard/version is selected or claimed. |
 
 **Counts:** 44 requirement IDs total: **20 SOURCED, 24 DESIGN ASSUMPTION, 0 UNRESOLVED**. Ranges: FR-01–22 (22), SEC-01–08 (8), NF-01–08 (8), DEC-01–06 (6). Mixed rows FR-14 and NF-08 retain the conservative DESIGN ASSUMPTION label; the SOURCED labels for FR-09–13/15 count decided features only, with detailed fixture refinements explicitly retained as assumptions. Counts classify IDs, not individual clauses. State/scenario text operationalises these IDs and adds no approved rule.
@@ -197,7 +212,7 @@
 | --- | --- | --- |
 | DEC-01 | CLOSED — HD-MDP-01: no draft persistence; memory only. | NF-07 and MDP-17 require an empty draft after reload. |
 | DEC-02 | CLOSED — HD-MDP-01: escape raw HTML and show literal text. | SEC-02 and MDP-06/07 require literal-source visibility, not active markup. |
-| DEC-03 | CLOSED — HD-MDP-01: maximum loaded file 1 MiB with rejection message. | FR-18 and MDP-05 use “File too large. Maximum: 1 MiB.” UTF-8 decoding/message FR-07 remains a design assumption, not a newly approved encoding rule. |
+| DEC-03 | CLOSED — HD-MDP-08 (superseding HD-MDP-01/06/07): maximum loaded file 512 KiB with rejection message. | FR-18 and MDP-05 use “File too large. Maximum: 512 KiB.” UTF-8 decoding/message FR-07 remains a design assumption, not a newly approved encoding rule. |
 | DEC-04 | CLOSED — HD-MDP-01: no export/download in v1. | No export requirement or output path is introduced. |
 | DEC-05 | CLOSED — HD-MDP-01: no guaranteed offline operation after first load. | NF-08 / MDP-17 make no offline navigation/reload guarantee; proposed open-page behaviour is not such a guarantee. |
 | DEC-06 | DECIDED — HD-MDP-04: guaranteed v1 headings; paragraphs; bold and italic; simple lists; block quotes; code; links; images shown as alternative text without downloading them. | Tables and nested lists are explicitly outside guaranteed initial scope. Anything not named is not guaranteed, including the standalone thematic separator (DESIGN ASSUMPTION in FR-14). No CommonMark standard/version/conformance claim is inferred; detailed fixtures and FR-16/17 remain assumptions, not reopened DEC-06 questions. |
```
