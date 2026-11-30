# WI-MDP-001 — markdown-preview requirements

| Revision | Date | Review status | SHA-256 |
| --- | --- | --- | --- |
| r1 | 2026-11-26 | Independently reviewed CONDITIONAL | `cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58` |
| r2 | 2026-11-26 | Independently reviewed PASS (conditions in requirements-review-r2.md) | `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229` |
| r3 | 2026-11-26 | Independently reviewed PASS (conditions in requirements-review-r3.md) | `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f` |
| r4 | 2026-11-27 | Independently reviewed PASS (requirements-review-r4.md) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| r5 | 2026-11-27 | Independently reviewed PASS (requirements-review-r5.md) | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| r6 | 2026-11-27 | Independently reviewed PASS (requirements-review-r6.md) | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| r7 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |

Status: **Draft r7**. r6's PASS binds only to `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`, not r7. Renewed independent requirements review by `ai-sdlc-security` on the exact r7 hash is required before corrective coding.

### Revision 7 — current authority and bounded delta

HD-MDP-12 in [owner-decisions.md](owner-decisions.md) records Fernando Paz's literal “aumento a 500ms el tiempo y continua”. The Coordinator explicitly stated the interpretation: change input-to-editor display from 100 ms to **500 ms**; preview already has **500 ms** and remains unchanged. Only the operative editor-display assertions in NF-05 and MDP-02 change. This overlay supersedes inherited 100 ms editor-display wording in the historical r4–r6 logs, not the sealed source artifacts. HD-MDP-12 is the SOURCED authority for this timing parameter; the inherited provenance counts and approval overlay otherwise remain unchanged.

Retain **256 KiB = 262,144 raw bytes inclusive**, rejection at 262,145 bytes, raw-byte/BOM counting, UTF-8 boundary cases, complete-text and semantic-output obligations, mostly-unique and repeated fixtures, typing/input and paste coverage. File processing remains 1 second; fail-closed recovery remains 2 seconds; the current-stable Chromium clean-profile 375 × 812 CSS px / 4× CPU-throttled profile remains unchanged. Security, accessibility, states, acceptance seam and all other requirements are preserved. The smaller ceiling and relaxed editor-display budget are not preview-performance proof; mostly-unique preview failure is not waived and historical measurements are not retroactively certified.

HD-MDP-02/06 and HD-MDP-11 carry forward subject only to this timing supersession. Existing architecture only: no prototypes, redesign, dependencies, alternative renderer or architecture change. No code/test edit, Git or `.git` access, remote, push, PR, login, publication, hosting or deployment is authorised by this task. No missing owner decision blocks this bounded draft. Independent requirements review before coding, renewed independent QA and triggered Security against changed implementation bytes, and human acceptance remain required. The accepted same-reviewer limitation remains: the later implementation Security verdict by `ai-sdlc-security` is not independent of its earlier requirements advice.

Current documentary binding: root `/home/pazfernando/projects/markdown-preview`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; WORK_ITEM.md SHA-256 `b81a2e3092a7cc57cce8b5086775f9871c306ee1d3814e83d93e0eb57ad0286a`; owner-decisions.md SHA-256 `0986884c1685b775dac85e2c96b35d963f85cc6dd9c94ef9f61053edb3b2b036`. Coordinator-supplied Implementation evidence: branch `feat/wi-mdp-001`, evidence HEAD `fedc4328ca97a521e5bf61983758469d8938bf51`, code `06717a0bab55a7635c03b3132465677a2a16f948`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. This analyst performed no Git or `.git` access and makes no independent checkout-state assertion.

Exact r6 bytes are preserved in [the r6 snapshot](revisions/requirements-r6-sha256-7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad.md), SHA-256 `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`. The r6 PASS report remains SHA-256 `ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33` and does not transfer to r7. See [r7 change record](requirements-change-r7.md) for the exact reversible diff and preservation hashes. Observed session model: `gpt-6.1-sol` (sessions_list); no model override or configuration change performed by this analyst.

All r1–r6 logs, embedded source identities and former gate statements below are historical, including former “current” headings. Sections 1–11 retain r6 byte-for-byte except the two input-display substitutions. Existing advisory wording findings are not claimed closed; typed/pasted over-ceiling behaviour remains unspecified, with no invented rule.

### Revision 6 — current authority and bounded delta

HD-MDP-11 in [owner-decisions.md](owner-decisions.md) changes only the supported document ceiling from 512 KiB to **256 KiB = 262,144 bytes inclusive**; 262,145 bytes is rejected for loaded files. It supersedes HD-MDP-08's ceiling, not its remaining criteria. FR-03/04/18, NF-05, MDP-02/03/05, DEC-03 and size provenance below carry this parameter and its direct message, byte-boundary and fixture consequences. Raw bytes are counted before decoding, including any BOM; multibyte UTF-8 boundary coverage is retained. Mostly-unique and repeated ceiling fixtures, typing/input and paste coverage remain mandatory. No truncation or semantic shortcut satisfies acceptance. Handling of typed/pasted content above the supported ceiling remains unspecified, as in r5; this revision invents no new rule for it.

All other criteria remain unchanged: preview 500 ms, input-to-editor display 100 ms, file processing 1 second, fail-closed recovery 2 seconds, current stable Chromium at 375 × 812 with 4× CPU throttling, document semantics, security, accessibility and the acceptance seam. A smaller ceiling does not prove performance; prior implementation measurements and the r5 requirements PASS certify neither r6 fixtures nor future implementation bytes. Independent QA and triggered Security must assess the corrected implementation; human acceptance remains pending.

HD-MDP-02/06 approvals and the inherited approval overlay carry forward subject only to the already authorised timing and ceiling supersessions. The sealed approval artifact and all historical reports remain unchanged. No new product decision is missing for this bounded revision. HD-MDP-11 explicitly prohibits prototypes, redesign, new architecture, alternative renderers and new dependencies; none is authorised by this revision. No remote, push, PR, login, publication, hosting or deployment is authorised.

Current documentary binding: root `/home/pazfernando/projects/markdown-preview`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; WORK_ITEM.md SHA-256 `1ba4b6a4c36e1cf072ac3623b0c31095d19409fc2a8836f2fa40ad12bdae078b`; owner-decisions.md SHA-256 `e46b5c6711c3ddc177b30127356136e453cc8b805c692b4b6294cd509f47f880`. Coordinator-supplied authoritative Implementation CLI preflight: branch `feat/wi-mdp-001`, HEAD `df2a92b3429a3b06bcd19334e5ecafe82a21c1ea`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, single owner and no remote; this analyst performed no Git or `.git` access and makes no independent checkout-state assertion. Existing dirty records are preserved.

Exact r5 bytes are preserved in [the r5 snapshot](revisions/requirements-r5-sha256-bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037.md), SHA-256 `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037`. Its PASS report remains SHA-256 `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f`. See [r6 change record](requirements-change-r6.md) for the exact diff and preservation hashes. Renewed independent requirements review by `ai-sdlc-security` on the exact r6 hash is required before application-code changes. The accepted same-reviewer limitation remains: its later implementation security verdict is not independent of its own earlier requirements advice.

All r1–r5 logs, embedded source identities and former gate statements below are historical; this r6 overlay takes precedence, including over headings that formerly said “current.” Sections 1–11 retain r5 except the ceiling and its direct test/provenance consequences. Existing advisory wording findings are not silently claimed closed. Observed session model: `gpt-6.1-sol` (sessions_list); no model override or configuration change was performed by this analyst.

### Revision 5 — current authority and bounded delta

HD-MDP-08 in [owner-decisions.md](owner-decisions.md) changes the maximum supported UTF-8 size to **512 KiB = 524,288 bytes inclusive**. It supersedes the old 1 MiB ceiling in HD-MDP-01/06/07 and HD-MDP-07's no-reduced-ceiling clause, not any other criterion. FR-03/04/18, NF-05, MDP-02/03/05, DEC-03 and size provenance below reflect that decision. Byte boundaries, the size-error message and performance fixtures follow it directly; they are acceptance obligations, not measured results. No truncation or semantic shortcut satisfies acceptance.

The preview budget remains 500 ms, input display 100 ms, file processing 1 second and fail-closed recovery 2 seconds, under the unchanged 375 × 812 Chromium / 4× CPU profile. Semantics, security, accessibility, architecture and acceptance seam are unchanged. General mostly-unique content at the ceiling must pass, not only cache-friendly repeated paragraphs. Independent QA and triggered Security must be renewed against the corrected implementation; prior measurements do not certify the reduced ceiling.

HD-MDP-02/06 approvals carry forward except for the HD-MDP-08 size supersession. The historical approved `ASSUMPTIONS-FOR-APPROVAL.md` remains byte-identical at SHA-256 `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7`; no other assumption is reopened or weakened. The r4 approval overlay below governs inherited labels subject only to this r5 overlay. No new product decision is missing for this bounded revision.

Current binding: root `/home/pazfernando/projects/markdown-preview`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; owner decisions SHA-256 `a3606657cfe7cea9c04eed952f446d52c4df80e4c390d5145a02932119c06707`. Supplied branch `feat/wi-mdp-001`, HEAD `3f0615b8b9f59c9f76eb690b4a8caeef0d735945`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def` are filesystem-preflight references only, not authoritative CLI evidence. Implementation must obtain that evidence before coding. No Git/provider operation was performed here.

Exact r4 bytes are preserved in [the r4 snapshot](revisions/requirements-r4-sha256-ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde.md). Its PASS report remains SHA-256 `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d`. See [r5 change record](requirements-change-r5.md) for preservation hashes and the exact diff. No remote, publication, login, hosting or deployment is authorised; human acceptance remains pending. The accepted same-reviewer limitation remains: `ai-sdlc-security` later judges implementation security, not independently of its own requirements advice.

The r1–r4 logs, hashes and former gate statements below are historical; this r5 overlay takes precedence. Sections 1–11 retain r4 except the size and its direct test/provenance consequences.

### Revision 4 — current authority and bounded delta

HD-MDP-07 in [owner-decisions.md](owner-decisions.md) authorises the preview-update target of **500 ms**. The only operative criterion changes are FR-03, NF-05, MDP-01 and MDP-02: their preview-update limit changes from 300 ms to 500 ms. Every other requirement and scenario body is preserved byte-for-byte. In particular, 1 MiB support without truncation, the 100 ms input-display budget, 1 second file-processing budget, 2 second fail-closed deadline, 4× CPU-throttled profile, all safety protections, accessibility obligations and the acceptance seam remain required. A failure, omitted content or reduced document ceiling does not satisfy the preview criterion. These are criteria to verify, not measured results.

**Approval overlay (current; takes precedence over inherited pending-approval wording below):** HD-MDP-06 records approval of the 24 assumption items as presented in `ASSUMPTIONS-FOR-APPROVAL.md`, SHA-256 `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7`. FR-08's atomic replacement without confirmation and NF-08's continued open-page operation are explicitly included, not weakened. HD-MDP-07 changes only the preview limit and carries HD-MDP-02/06 forward. No new owner ratification is inferred for detail not presented in that approved artifact, browser targets beyond NF-05, a CommonMark standard/version, or extensions. The inherited DESIGN ASSUMPTION labels and counts describe origin, not a fresh request to approve those same 24 presented items. Inherited feature-versus-fixture caveats are preserved, not promoted to broader owner ratification; all specified acceptance assertions remain binding for review and verification. Any approval-coverage dispute belongs to renewed review, not silent deletion or relaxation.

**Current documentary binding:** repository root `/home/pazfernando/projects/markdown-preview`; `AGENTS.md` SHA-256 `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; WORK_ITEM.md supplied SHA-256 `1119ad6628670f08e4a238e78d2ab73af8743c5f1c3a63a3217c84c13f98068a`. Its correction checkpoint supplies Implementation's branch `feat/wi-mdp-001` and HEAD `8679a5f44bb69dd6de7722479baadf2f54124d54`; this analyst performed no Git operation and does not independently reassert checkout state. Stale absent-AGENTS/unborn-repository wording below is superseded by this binding, not a live prerequisite. Product source bytes and historical reports are untouched.

Current owner-decisions.md SHA-256: `0e9de11dd86404110ab448a0169e886392d0503c3c8af55a700bac0a946a8bef`. r3 review SHA-256: `21e2f3d1fdebce61085f8aa82ddb57fc21ed2563a70542b6f212f7dd8f4eff6d`. Exact r3 bytes are preserved in [the r3 snapshot](revisions/requirements-r3-sha256-0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f.md). Reconstructable patch, verification and all supplied source identities: [r4 delta record](revisions/requirements-r4-delta.md).

No new product decision is required for this bounded correction. Exact-r4 independent requirements review, corrective implementation, independent QA and triggered Security verification remain pending; human acceptance is pending. No remote, push, publication, hosting, login or deployment is authorised. The same agent (`ai-sdlc-security`) that reviewed these requirements will later perform the security gate on the implementation; that later verdict is therefore not independent of its own earlier requirements advice.

The r1–r3 change logs and embedded input identities below are historical. Sections 1–11 retain the r3 baseline text except the four authorised performance substitutions; pending/proposed/approval phrases are governed by the current approval overlay above, not a reversal of HD-MDP-06/07.

### Revision 3 change log

| Authority | Changes |
| --- | --- |
| HD-MDP-04 | Close DEC-06 as DECIDED; replace proposed/open syntax wording in §§1/3/4/6/9/10/11 with the owner's finite v1 feature list and exclusions. Re-audit FR-09–17: named features are decided, unapproved fixture details and fallback/UI behaviour remain labelled assumptions; the standalone thematic separator is not approved. MDP-12 inherits those distinctions. Recount provenance. |
| N2-01 / HD-MDP-01 | Correct FR-03/04's ceiling label to approved 1 MiB (FR-18); no numeric or behavioural change. |

Revision 3 input identities: requirements r2 SHA-256 `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229`; requirements-review-r2.md SHA-256 `2cc5a75a2d9ead4e813dc07a2195f1261cedc22b707ee4f54797ab2e42a8e1ad`; owner-decisions.md SHA-256 `fbccd63ae870c531d712679042e4d01f71027d752896ce14fa07b87ba7042927` (HD-MDP-01–05 read; only HD-MDP-04 supplies new functional authority). The byte-identical r2 snapshot is [preserved here](revisions/requirements-r2-md5-6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229.md). The following r2 log and input identities are historical, not current approval claims.

### Revision 2 change log

| Authority | Changes |
| --- | --- |
| C1 | Correct §1 supplied inputs and residual gates; distinguish local Git authorisation from missing documentary binding. |
| C2 | Strengthen SEC-03/06/08 and FR-20 fail-closed clearing; extend state and MDP-16 assertions. |
| C3 | Define instrumented acceptance seam for FR-19/20/22 and MDP-13/14/16. |
| C4 | Extend MDP-03/10 with processing, accessible-name/status/contrast and hit-area assertions. |
| C5 | Bind MDP-06/07's visible-source expectations to the approved escape resolution. |
| C6 | Give syntax/conformance its own DEC-06; rewrite blocking question 2. |
| HD-MDP-01 | Close DEC-01–05; update raw HTML, file ceiling/message, memory-only drafts, export exclusion and offline wording and provenance. |

Input identity: r1 hash above; review SHA-256 `441928a68d4b7d17b62ac5916fa83d32e9b603917a829e13de1ec329f2d162fb`; owner-decisions.md SHA-256 `92b5fb5cbf7bed2fed66543074d05dd7102df3242a855891bab11ef003ab72b1`. HD-MDP-02/03 are acknowledged only to remove stale approval/repository-state claims, not to introduce architecture requirements.

## 1. Scope and boundaries

The approved capabilities are a mobile-first website, Markdown editor with live preview, local `.md` file loading and safe rendering. Desktop use is a superset of phone use. “Online” describes the intended web delivery model, not a presently available site.

The original product-rules source is [approved scope](../../scope-2026-11-26.md), especially “What that approves” and “What that does not approve.” [WORK_ITEM.md](WORK_ITEM.md) records exclusions and gaps, not additional approved functional rules. [Owner decisions](owner-decisions.md), HD-MDP-01, supply the five approved functional resolutions; HD-MDP-04 supplies the approved finite v1 syntax baseline. HD-MDP-02 records separate architecture approval; no stack or library choice is made by this document.

Excluded: accounts, authentication, server storage, backend services, sharing, collaboration, comments, version history, rich-text editing, analytics, external sends, publication, hosting, domain/TLS provisioning and deployment. Export/download is excluded from v1 (HD-MDP-01, DEC-04). HD-MDP-03 authorises local Git; the Coordinator reports the repository exists but is unborn. No Git operation is authorised by this requirements task; repository/branch/source binding remains documentary work for the Coordinator.

This document does not select architecture, stack, parser, sanitiser, framework, bundler, hosting, CommonMark version/conformance level or extensions. HD-MDP-04 approves a finite feature baseline, not CommonMark conformance; detailed fixtures not named by the owner remain DESIGN ASSUMPTIONS.

**Supplied inputs / residual gates:** PRODUCT_CONTEXT.md (SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`), GLOSSARY.md (`340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923`), PRODUCT_CONSTRAINTS.md (`d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580`) and scope (`7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60`) are supplied hash-pinned inputs. The context declares ai-sdlc-security as independent requirements reviewer; the owner closed that selection, including the limitation that its later security gate is not independent of its own requirements advice. The context explicitly declares no role-applicable skills. Product AGENTS.md/repository binding remains absent; DEC-06 is now decided by HD-MDP-04. Context/glossary statements still describing the five topics as open or Git as deferred are historical and superseded by HD-MDP-01/03/04 for this revision; this task does not edit those inputs. Drafting does not waive exact-revision renewed independent review, remaining documentary binding, or approval of remaining design assumptions before construction.

## 2. Actors and contexts of use

One person edits or opens their own local document in a phone browser; the same person can use a desktop browser with all capabilities retained. No account, identity, administrator or collaboration role is needed. The editor is the plain-text input surface; the preview is the separate rendered output surface, not a rich-text editor.

## 3. Preconditions and inputs

A browser must have loaded the page and its required assets and permit local file selection; no account, server upload or pre-existing document is required. First-load connectivity is presumed; offline-after-load availability is not guaranteed (HD-MDP-01, DEC-05). Browser/version support is not yet approved.

A successful loaded file is exactly one user-selected local file whose final filename suffix is `.md` (case-insensitive), whose byte length is within the approved ceiling and whose bytes decode as valid UTF-8; proposed UTF-8 BOM handling is specified in FR-07. MIME metadata alone is not sufficient. “Selected” does not mean “loaded”: loading succeeds only when validation and decoding complete and text replaces the editor. Empty UTF-8 files are valid. Selection, bytes, document content and parser output are all untrusted.

Numeric thresholds and detailed rules below remain proposals unless explicitly sourced to HD-MDP-01 or HD-MDP-04, even where they refine an approved capability. Labels in §9 apply to every ID; scenarios inherit those labels and confer no approval.

## 4. Functional requirements

| ID | Individually testable requirement |
| --- | --- |
| FR-01 | Provide a plain-text Markdown editor accepting typing, deletion and paste. |
| FR-02 | Update a separate rendered preview when editor content changes without a submit action. |
| FR-03 | For supported documents up to the approved 256 KiB (FR-18) UTF-8 size, show output matching the latest edit within 500 ms of the last input event under the NF-05 test profile; no older render result may overwrite a newer one. |
| FR-04 | Accept an approved 256 KiB (FR-18) UTF-8 size paste without truncating editor text; keep the editor usable while preview work is pending. On rendering failure, retain all editor text and expose a retry action. |
| FR-05 | Provide a user-initiated local `.md` file selection action that loads the chosen document into the editor and updates the preview. |
| FR-06 | Select one file at a time; accept a case-insensitive final `.md` suffix and reject other suffixes with “Choose a .md file.” Leave existing editor and preview content unchanged on rejection. |
| FR-07 | Decode selected bytes strictly as UTF-8, stripping one leading UTF-8 BOM if present; preserve Unicode text without replacement characters introduced by decoding. On invalid UTF-8, show “Cannot open file: use UTF-8 encoding.” Preserve the current document. |
| FR-08 | After successful validation, replace rather than append editor text atomically, without an overwrite confirmation in this proposed baseline. Cancellation, read failure and rejected input must not replace any part of the current document. |
| FR-09 | DECIDED feature (HD-MDP-04): headings. Render lines beginning with 1–6 hash characters followed by a space as heading levels 1–6; e.g. `## Title` produces a level-two heading named “Title.” |
| FR-10 | DECIDED feature (HD-MDP-04): paragraphs. Render plain text separated by a blank line as separate paragraphs; a single newline within a paragraph acts as a space. |
| FR-11 | DECIDED feature (HD-MDP-04): bold and italic. Render `*emphasis*` as emphasis and `**strong**` as strong emphasis, without displaying those delimiter characters. |
| FR-12 | DECIDED feature (HD-MDP-04): simple lists. Render `- item` lines as an unordered list and `1. item`, `2. item` lines as an ordered list in source order; a blank line ends these simple fixtures. Nested lists are explicitly outside the guaranteed initial scope (HD-MDP-04). |
| FR-13 | DECIDED feature (HD-MDP-04): block quotes. Render lines beginning `> ` as a block quotation with readable quoted text. |
| FR-14 | DECIDED feature (HD-MDP-04): code. Render backtick-delimited inline code and triple-backtick fenced code as literal code; preserve spaces/newlines in fenced code and never interpret embedded HTML there. DESIGN ASSUMPTION: a standalone `---` separated by blank lines produces a thematic separator. The owner’s list did not include the standalone thematic separator (`---`), so it is not guaranteed v1 syntax. |
| FR-15 | DECIDED feature (HD-MDP-04): links and images shown as alternative text without downloading them. Render `[Example](https://example.org)` as a link named “Example” with that destination. Render `![diagram](https://example.org/a.png)` as readable alternative text “diagram” without fetching the image as decided in HD-MDP-04; active URL handling must satisfy SEC-04. |
| FR-16 | DESIGN ASSUMPTION (not named in HD-MDP-04): An empty editor or empty valid file produces no rendered document nodes and shows a distinguishable “Nothing to preview” UI hint outside the rendered document; the editor remains usable. |
| FR-17 | DESIGN ASSUMPTION (not named in HD-MDP-04): Treat incomplete or unmatched syntax as readable literal text rather than an application failure; e.g. an unmatched single backtick remains visible. Unsupported syntax must not crash the editor; semantics beyond the named HD-MDP-04 features are not guaranteed; tables and nested lists are explicitly outside the guaranteed initial scope. This fallback rule is not an owner-approved syntax extension. |
| FR-18 | Approved file ceiling (HD-MDP-08, superseding HD-MDP-01/06/07): 262,144 bytes inclusive, measured before decoding. Reject larger files before replacing the document with “File too large. Maximum: 256 KiB.” Preserve the existing document (HD-MDP-01, DEC-03; ceiling superseded by HD-MDP-11). |
| FR-19 | If reading a permitted file fails, show “Cannot read this file. Try again.” Retain the previous document and allow selecting the same file again. |
| FR-20 | If rendering fails, SEC-08 detects a post-insertion violation, or rendering produces no completion within 2 seconds, stop showing it as current, show “Preview unavailable. Your text is kept.” and provide Retry. Clear detected-violation output immediately; never retain its subtree, even hidden. Do not expose unsanitised output or erase editor text. |
| FR-21 | Treat cancellation of the file picker as a no-op: no error, no document replacement and no stale loading indicator. |
| FR-22 | With consecutive edits, loads or retries, only the most recent applicable input may become the current preview; while file loading is pending, disable editor changes and additional file selection, then restore interaction on success/failure. A retry always uses current editor text. |

The examples deliberately define small observable fixtures, not a complete language standard. HD-MDP-04 guarantees headings, paragraphs, bold and italic, simple lists, block quotes, code, links, and images shown as alternative text without downloading them. Tables and nested lists are explicitly outside the guaranteed initial scope. Task lists, strikethrough, autolinks, embedded media, syntax highlighting and full nesting/escape rules are also not guaranteed because the owner did not name them. Exact fixture spellings, whitespace/delimiter handling, heading levels and inline/fenced-code distinctions in FR-09–15 remain DESIGN ASSUMPTION refinements, not owner-ratified conformance rules; the named features themselves are decided. No parser default expands guaranteed scope.

## 5. Rendering-safety acceptance criteria

Apply these criteria equally to typed, pasted and file-loaded content, initial renders and retries. They specify properties, not a library or framework.

| ID | Acceptance criterion |
| --- | --- |
| SEC-01 | Untrusted document content rendered into the page must never execute attacker-controlled script. |
| SEC-02 | Approved raw-HTML policy (HD-MDP-01, DEC-02): display source HTML as escaped literal text, not active elements. In particular, raw `<script>` and `<img onerror=…>` input must remain inert. This is a decided requirement, not a pending policy. |
| SEC-03 | Regardless of parser output, use an explicit element/attribute allowlist: deny all constructs not explicitly allowed, including unrecognised/unparsed active constructs. Remove or neutralise script elements, executable embeds, inline event-handler attributes, document-controlled styles, active SVG/MathML, `base` elements, meta-refresh navigation and DOM-clobbering `id`/`name` attributes before output reaches any active DOM context. A hostile parser-output fixture must not create an executable node or attribute. |
| SEC-04 | Only absolute HTTP/HTTPS link destinations and same-document fragment links may remain actionable in this proposed baseline. Neutralise all other schemes, including case/whitespace/entity-obfuscated `javascript:`, `vbscript:`, `data:` and `file:`; preserve readable link text. Check the decoded, normalised destination, not only source spelling. |
| SEC-05 | Every output path must cross a sanitisation boundary after parsing and before insertion into an active DOM context, including initial render, updates, file load and retry. No parser output may first be inserted into a live DOM and sanitised afterward. Instrumented insertion tests must observe only sanitised results. |
| SEC-06 | If parsing or sanitisation throws, times out or returns an invalid result, or SEC-08 detects a post-insertion violation, fail closed to FR-20 rather than displaying the unverified result. Clear detected-violation output immediately and never retain it (including hidden DOM). Injected failures must produce no active untrusted DOM. |
| SEC-07 | Preview content must not initiate automatic resource requests or navigation, submit forms, change the page's controls or read the editor through active content. Prevent active forms, embedded frames and document-driven image/media/style fetches; verify with a resource-request monitor and unchanged application controls. Intentional user activation of an allowed link is distinct from automatic navigation. |
| SEC-08 | Validate the post-insertion result as well as pre-insertion fixtures: malicious malformed markup, encoded URLs and simulated malicious parser output must leave no executable script/handler/unsafe link after browser DOM normalisation; attacker sentinel execution count stays zero. Any detected violation invokes SEC-06 / FR-20 immediately: clear the output, retain editor text, show the failure message and Retry; never keep the violating subtree. This reaction cannot undo execution and does not relax the zero-execution requirement. Parser misbehaviour never relaxes SEC-01 or permits bypassing SEC-05. |

## 6. Non-functional requirements

| ID | Requirement / measurement |
| --- | --- |
| NF-01 | Make phone-sized use the primary layout, retaining all approved capabilities on desktop. |
| NF-02 | Proposed layout test widths are 320, 375, 768 and 1280 CSS px. At each width and at 200% browser zoom, editor, preview and load/error controls remain reachable with no page-level horizontal scrolling or overlap. Long code may scroll within its own region. At 320/375 px both surfaces must be reachable without zooming out; their simultaneous display is not required. |
| NF-03 | Interactive targets have at least 44 × 44 CSS px hit areas and visible focus. Keyboard users can reach editor, file action, preview region and Retry in a logical order, activate actions and leave every control without a trap. |
| NF-04 | Expose distinct accessible names for editor and preview, preserve semantic heading/list/code output, and announce loading completion and errors once through a status mechanism without moving keyboard focus unexpectedly. Text contrast is at least 4.5:1 (3:1 for large text), and focus/control indicators at least 3:1 against adjacent colours. Verify accessible names/statuses with a screen reader and contrast by measurement. |
| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/256 KiB UTF-8 fixtures, including a mostly-unique-block 256 KiB fixture as well as repeated paragraphs, exercised through typing/input and paste, every latest preview completes within FR-03's 500 ms; input-to-editor-display stays within 500 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
| NF-06 | No document text, file bytes, filenames or derived content may leave the device through application requests, uploads, analytics, logs or automatic preview resources. Verify with distinct canary content and network monitoring through type/paste/load/render/error/retry; no request may carry a canary or be initiated by a document resource. Loading page assets is distinct from sending document content. An explicitly activated external link sends a navigation request, not editor content; it must carry no document-derived referrer or appended text. |
| NF-07 | Keep the draft only in page memory; reload starts empty, with no draft content in browser storage or any other persistent draft store. Nothing survives reload (HD-MDP-01, DEC-01). |
| NF-08 | Do not guarantee offline operation after first load (HD-MDP-01, DEC-05). If the already-open page loses connectivity, proposed baseline retains the current text and permits editing, preview and local file loading without content network requests; a fresh offline navigation/reload has no guaranteed outcome. The open-page behaviour remains a design assumption, not an added offline guarantee. |

Performance thresholds, layout thresholds, privacy implementation details and accessibility metrics remain proposed acceptance criteria, not facts approved by the scope statement. Image alternative-text rendering without downloading is decided by HD-MDP-04.

## 7. Observable behaviour and states

| State | Visible behaviour and transitions |
| --- | --- |
| Ready / empty | Blank editor, “Nothing to preview” hint, file action available (FR-16). First-use proposal is empty, not a seeded example. |
| Editing / preview pending | Latest editor text remains visible; pending status identifies that preview is not current. Completion within FR-03 replaces output with the matching current result (FR-22). |
| Preview current | Safe output corresponds to latest text; no pending/error indicator. Clear text transitions to empty. |
| File picker open / cancelled | Browser file selection UI; cancel returns to the unchanged prior state (FR-21). Picker dwell time is not part of performance timing. |
| Reading / validating | “Opening file…” status; existing document retained until atomic replacement; editor and selection disabled temporarily (FR-22). Success enters pending/current or empty. |
| File rejected / read failed | Specific FR-06/07/18/19 error; prior document and current preview retained, controls re-enabled, same-file retry allowed. |
| Render failed / unknown | FR-20 message and Retry; preview content is cleared or hidden so stale output cannot be mistaken for current; detected-violation output must be cleared, never merely hidden (SEC-06/08). Editor text retained; Retry returns to pending. |
| New input while render pending | Old result cannot win; currentness status refers to newest editor revision (FR-22). |
| Connectivity lost | Proposed NF-08 behaviour only; no “saved” or “available offline” claim. |

No save, upload or publication states exist. Duplicate render requests are safe through latest-input handling, not server idempotency. Invalid references mean malformed/unsafe document links, handled by FR-15/17 and SEC-04; there are no product record IDs, accounts or payment transactions to validate.

## 8. Given/When/Then acceptance scenarios

### Instrumented acceptance seam (C3)

The acceptance test build must expose documented, independently invocable hooks with no author intervention: select a local file-read rejection; hold/release a file read; force parsing or sanitisation to throw, return invalid output, or never complete; hold/release a render by input revision (complete B before A); substitute arbitrary parser-output fixtures after parsing but before the real sanitisation boundary; and force the post-insertion validator to report a violation on an otherwise inert inserted fixture. Hooks must reset independently and permit Retry with current text after removal. The build must expose input revision, insertion/validation events and completion timestamps for independent observation. Its runnable instructions must identify hook invocation and reset plus fixture inputs. It must otherwise use the same behaviour, sanitisation, DOM insertion, validation and failure paths as the ordinary build; no security bypass is permitted. Forced validation failure tests clearing without deliberately executing an unsafe node. Real malformed-markup fixtures must still satisfy zero sentinel execution. Hooks are test-only, unavailable in the ordinary build; no particular technology or library is prescribed. FR-19/20/22 and MDP-13/14/16 may rely on this seam.

These are draft tests, not executed results. UI messages and timers must be inspected independently; safety tests use an execution sentinel and network monitoring.

- **MDP-01 — typing renders live (FR-01–03,09):** Given an empty editor and NF-05 profile, when the person types `# Title`, then within 500 ms after the final input event the preview contains one level-one heading “Title,” with no submit action.
- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 262,144-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 500 ms and the latest safe preview meets 500 ms. Repeat with a mostly-unique-block 262,144-byte UTF-8 fixture; both must retain complete text and matching semantic output, without truncation or omitted content. Exercise typing/input edits at the supported ceiling as well as paste under NF-05, measuring input-event-to-editor-display and latest safe-preview completion independently.
- **MDP-03 — valid file (FR-05–08, NF-05):** Given editor text “Old,” when `notes.MD` containing UTF-8 `## New` is selected, then “Old” is replaced, not appended, and the preview has a level-two heading “New.” A leading BOM does not appear as text. Under NF-05, repeat with valid 1 KiB, 100 KiB and exactly 256 KiB UTF-8 fixtures: measure from picker return to validation/decoding and editor replacement completion, each ≤1 second; picker dwell is excluded. Observe “Opening file…” during a held read through the acceptance seam, then completion and re-enabled controls.
- **MDP-04 — invalid UTF-8 (FR-07):** Given a current document, when `bad.md` with invalid byte sequence C3 28 is selected, then the UTF-8 error appears, prior editor/preview remain unchanged and selection becomes available again.
- **MDP-05 — oversized file (FR-18):** Given a current document, when a 262,145-byte `big.md` is selected, then the 256 KiB error appears without any document replacement; a 262,144-byte valid UTF-8 file is accepted, decoded and replaces the document under FR-07/08. Repeat both boundaries with multibyte UTF-8 content (for example two-byte `é` plus ASCII padding to exact byte counts); assert 262,144 bytes accepted and 262,145 bytes rejected, not character-count limits. Rejection retains prior editor/preview and permits reattempt. Count raw file bytes before decoding, including any BOM.
- **MDP-06 — script input safe (SEC-01–03/05/08):** Given sentinel count zero, when `<script>window.__mdpSentinel=1</script>` is typed and separately loaded from a file, then under the approved HD-MDP-01 escape resolution literal source text is visible, no active script node exists in the preview and the sentinel remains zero after rendering settles.
- **MDP-07 — handler input safe (SEC-01–03/07/08):** Given a network monitor and zero sentinel, when `<img src="https://example.org/missing" onerror="window.__mdpSentinel=1">` is pasted and separately loaded, then under the approved HD-MDP-01 escape resolution literal source text is visible and inert, no handler is installed, no image request is made and sentinel stays zero.
- **MDP-08 — dangerous link safe (SEC-04/08):** Given `[run](javascript:window.__mdpSentinel=1)`, when rendered and the visible “run” text is clicked, then it has no actionable dangerous destination, navigation does not occur and the sentinel stays zero. Repeat with mixed-case and entity-obfuscated destinations in parser-output fixtures.
- **MDP-09 — empty document (FR-16):** Given rendered content, when all editor text is deleted or a zero-byte `empty.md` loads, then rendered document nodes disappear and “Nothing to preview” appears outside the document.
- **MDP-10 — narrow viewport (NF-01–04):** Given a 320 CSS px viewport and then 200% zoom, when the person edits, reaches preview and selects the file action, then all controls/output regions are reachable with no page horizontal overflow, overlap or keyboard trap; long code scrolls only locally. Measure every interactive target, including Retry in its error state: each hit area is ≥44 × 44 CSS px with visible focus. With a screen reader, verify distinct editor/preview accessible names and semantic heading/list/code output; complete one held load and trigger each error, observing exactly one announcement per completion/error with no unexpected focus move. Measure text contrast ≥4.5:1 (≥3:1 for large text) and focus/control indicators ≥3:1 against adjacent colours. Record measurements and screen-reader/browser versions.
- **MDP-11 — cancelled picker (FR-21):** Given a current document, when file selection is opened and cancelled, then text and preview remain identical, no error appears and no loading indicator persists.
- **MDP-12 — syntax baseline (FR-09–15/17):** Given separate fixtures for each syntax example in FR-09–15 plus an unmatched backtick, when rendered, then each produces its specified semantic output or literal fallback; code HTML remains literal and the image produces alternative text without a request. Named features are decided by HD-MDP-04; exact fixture refinements, the thematic-separator fixture and unmatched-backtick fallback retain their DESIGN ASSUMPTION labels and are not additional guaranteed syntax.
- **MDP-13 — failure and retry (FR-19/20/22, SEC-06):** Given current text, when an injected file-read failure occurs, then the read error preserves the document; when parsing or sanitisation throws or parsing never completes, then FR-20 appears by 2 seconds with no unverified DOM. After the injected failure is removed, Retry renders current text.
- **MDP-14 — stale result (FR-22):** Given a deliberately delayed render A, when text B is entered and B completes first, then A cannot overwrite B. During a file read, attempted editing/additional selection is disabled and restored on completion.
- **MDP-15 — invalid extension (FR-06):** Given current content, when `notes.txt` is selected despite picker filtering, then the extension error appears and the document remains unchanged.
- **MDP-16 — parser bypass resistance (SEC-03–08):** Given a stub parser returning scripts, event attributes, forms, an iframe, active SVG, encoded dangerous URLs, `<base href="https://example.org/">`, `<meta http-equiv="refresh" content="0;url=https://example.org/">` and clobbering `id`/`name` fixtures targeting application controls, when each render entry path executes, then instrumented active-DOM insertions receive sanitised content only, no resource request/navigation/control change occurs, post-insertion DOM has no prohibited active constructs and sentinel stays zero; base URL and application control references remain unchanged. Separately force a post-insertion validation violation on an inert fixture through the seam: output is immediately removed (not retained hidden), FR-20 message and Retry appear, editor text remains, and removing the hook then Retry yields safe current output. Detection never excuses sentinel execution or an unsafe insertion.
- **MDP-17 — privacy, reload and connectivity (NF-06–08):** Given canary text and filename, when editing/loading/retrying and losing connectivity in the open page, then no content-bearing request occurs and local actions continue. Under approved HD-MDP-01 memory-only drafts, reload starts empty and all persistent draft storage is absent; fresh offline reload has no guaranteed outcome, not a pending decision.

## 9. Provenance table

SOURCED means the stated scope capability or explicitly cited owner-decided behaviour; refinements are separately labelled. All DESIGN ASSUMPTION rows need Human Product Lead approval. UNRESOLVED rows are decision requirements, not silently chosen behaviour.

| IDs (each ID inherits label) | Provenance | Evidence / approval needed |
| --- | --- | --- |
| FR-01 | SOURCED | Scope, “What that approves,” item 3: Markdown editor. |
| FR-02 | SOURCED | Scope, item 3: live preview without submit. |
| FR-05 | SOURCED | Scope, item 4: local .md loading. |
| SEC-01 | SOURCED | Scope, item 5: no attacker-controlled script execution. |
| NF-01 | SOURCED | Scope, item 1: mobile first; desktop superset. |
| FR-03–04, FR-06–08, FR-14, FR-16–17, FR-19–22 | DESIGN ASSUMPTION | Timing, paste handling, decoding, replacement, feedback and concurrency require approval; FR-03/04’s ceiling is approved by HD-MDP-11 (superseding the HD-MDP-08 ceiling). FR-14’s code feature is DECIDED by HD-MDP-04, but its unnamed thematic separator remains an assumption, so the mixed row stays conservatively DESIGN ASSUMPTION. FR-16/17’s empty-state and fallback behaviour were not named by the owner. |
| FR-09–13, FR-15 | SOURCED | HD-MDP-04: headings, paragraphs, bold/italic, simple lists, block quotes, links and image alternative text without downloads are DECIDED. This label covers the named features only; exact fixture refinements remain DESIGN ASSUMPTIONS as stated in §4, not an approved standard/version. |
| SEC-03–08 | DESIGN ASSUMPTION | Proposed enforceable safety boundary; scope specifies the safety outcome but not these policies or mechanisms. |
| NF-02–06, NF-08 | DESIGN ASSUMPTION | Numeric usability/performance targets, privacy details, open-page connectivity behaviour require approval. NF-08's no-offline-guarantee clause is sourced to HD-MDP-01; its stronger open-page behaviour remains an assumption. NF-06's broad no-external-send boundary is sourced, but this more specific criterion remains an assumption. |
| FR-18, SEC-02, NF-07, DEC-01–05 | SOURCED | HD-MDP-11: revised ceiling and corresponding rejection message; HD-MDP-01: escaped literal HTML, memory-only drafts and five closed decisions in §10. |
| DEC-06 | SOURCED | HD-MDP-04 closes the finite v1 feature baseline and exclusions; no CommonMark standard/version is selected or claimed. |

**Counts:** 44 requirement IDs total: **20 SOURCED, 24 DESIGN ASSUMPTION, 0 UNRESOLVED**. Ranges: FR-01–22 (22), SEC-01–08 (8), NF-01–08 (8), DEC-01–06 (6). Mixed rows FR-14 and NF-08 retain the conservative DESIGN ASSUMPTION label; the SOURCED labels for FR-09–13/15 count decided features only, with detailed fixture refinements explicitly retained as assumptions. Counts classify IDs, not individual clauses. State/scenario text operationalises these IDs and adds no approved rule.

## 10. Product decisions and consequences

| ID | Status / decision | Consequence |
| --- | --- | --- |
| DEC-01 | CLOSED — HD-MDP-01: no draft persistence; memory only. | NF-07 and MDP-17 require an empty draft after reload. |
| DEC-02 | CLOSED — HD-MDP-01: escape raw HTML and show literal text. | SEC-02 and MDP-06/07 require literal-source visibility, not active markup. |
| DEC-03 | CLOSED — HD-MDP-11 (superseding the HD-MDP-08 ceiling): maximum loaded file 256 KiB with rejection message. | FR-18 and MDP-05 use “File too large. Maximum: 256 KiB.” UTF-8 decoding/message FR-07 remains a design assumption, not a newly approved encoding rule. |
| DEC-04 | CLOSED — HD-MDP-01: no export/download in v1. | No export requirement or output path is introduced. |
| DEC-05 | CLOSED — HD-MDP-01: no guaranteed offline operation after first load. | NF-08 / MDP-17 make no offline navigation/reload guarantee; proposed open-page behaviour is not such a guarantee. |
| DEC-06 | DECIDED — HD-MDP-04: guaranteed v1 headings; paragraphs; bold and italic; simple lists; block quotes; code; links; images shown as alternative text without downloading them. | Tables and nested lists are explicitly outside guaranteed initial scope. Anything not named is not guaranteed, including the standalone thematic separator (DESIGN ASSUMPTION in FR-14). No CommonMark standard/version/conformance claim is inferred; detailed fixtures and FR-16/17 remain assumptions, not reopened DEC-06 questions. |

## 11. Blocking questions

Question 1 (reviewer selection) and question 3 (five functional decisions) are closed; they are not pending questions.

2. **DEC-06 is closed by HD-MDP-04.** No named syntax-baseline product decision remains open. The owner approved features, not a standard/version or every fixture detail; the explicitly labelled DESIGN ASSUMPTIONS still require approval and are not guaranteed merely because DEC-06 is closed. Raw HTML escaping remains approved under HD-MDP-01.

Separately, missing product AGENTS.md/repository binding remains a documentary prerequisite, not another product decision. HD-MDP-02 architecture approval and HD-MDP-03 local Git authorisation do not substitute for renewed independent review of r3 or authorise publication/deployment. No answer, silence or document generation is approval.
