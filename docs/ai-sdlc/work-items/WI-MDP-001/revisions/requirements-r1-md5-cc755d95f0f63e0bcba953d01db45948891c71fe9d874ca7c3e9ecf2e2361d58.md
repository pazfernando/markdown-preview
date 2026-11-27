# WI-MDP-001 — markdown-preview requirements

Status: **Draft** — 2026-11-26. No review, architecture approval, implementation, deployment or human acceptance is claimed.

## 1. Scope and boundaries

The approved capabilities are a mobile-first website, Markdown editor with live preview, local `.md` file loading and safe rendering. Desktop use is a superset of phone use. “Online” describes the intended web delivery model, not a presently available site.

The only product-rules source is [approved scope](../../scope-2026-11-26.md), especially “What that approves” and “What that does not approve.” [WORK_ITEM.md](WORK_ITEM.md) records exclusions and gaps, not additional approved functional rules. [Reviewer/architecture proposal](../../REVIEWER-AND-ARCHITECTURE-PROPOSAL.md) is unapproved and supplies no normative rules here.

Excluded: accounts, authentication, server storage, backend services, sharing, collaboration, comments, version history, rich-text editing, analytics, external sends, publication, hosting, domain/TLS provisioning and deployment. Export/download remains undecided and is not authorized for construction. The repository decision is deferred: the authorized product folder is not a Git checkout and must remain so during this task.

This document does not select architecture, stack, parser, sanitiser, framework, bundler, hosting, CommonMark version/conformance level or extensions. Proposed syntax below is a finite acceptance baseline, not a claim of CommonMark conformance.

**Missing inputs/gates:** no product context declaration/path/hash, product AGENTS.md, product glossary, declared independent reviewer, functional guide or approved conformance baseline exists in the supplied inputs. No role-specific skills are declared by a product context. Source revisions were supplied as paths rather than a hash-bound manifest; no Git revision exists. These gaps are explicit, not waived. Authorized drafting in this local work-item folder does not authorize downstream construction. Independent review of the exact draft revision, context completion, human architecture approval and eventual repository binding remain prerequisites.

## 2. Actors and contexts of use

One person edits or opens their own local document in a phone browser; the same person can use a desktop browser with all capabilities retained. No account, identity, administrator or collaboration role is needed. The editor is the plain-text input surface; the preview is the separate rendered output surface, not a rich-text editor.

## 3. Preconditions and inputs

A browser must have loaded the page and its required assets and permit local file selection; no account, server upload or pre-existing document is required. First-load connectivity is presumed; offline-after-load support is unresolved (DEC-05). Browser/version support is not yet approved.

A successful loaded file is exactly one user-selected local file whose final filename suffix is `.md` (case-insensitive), whose byte length is within the approved ceiling and whose bytes decode as valid UTF-8; proposed UTF-8 BOM handling is specified in FR-07. MIME metadata alone is not sufficient. “Selected” does not mean “loaded”: loading succeeds only when validation and decoding complete and text replaces the editor. Empty UTF-8 files are valid. Selection, bytes, document content and parser output are all untrusted.

Numeric thresholds and detailed rules below are proposals, even where they refine an approved capability. Labels in §9 apply to every ID; scenarios inherit those labels and confer no approval.

## 4. Functional requirements

| ID | Individually testable requirement |
| --- | --- |
| FR-01 | Provide a plain-text Markdown editor accepting typing, deletion and paste. |
| FR-02 | Update a separate rendered preview when editor content changes without a submit action. |
| FR-03 | For supported documents up to the proposed 1 MiB UTF-8 size, show output matching the latest edit within 300 ms of the last input event under the NF-05 test profile; no older render result may overwrite a newer one. |
| FR-04 | Accept a 1 MiB UTF-8 paste without truncating editor text; keep the editor usable while preview work is pending. On rendering failure, retain all editor text and expose a retry action. |
| FR-05 | Provide a user-initiated local `.md` file selection action that loads the chosen document into the editor and updates the preview. |
| FR-06 | Select one file at a time; accept a case-insensitive final `.md` suffix and reject other suffixes with “Choose a .md file.” Leave existing editor and preview content unchanged on rejection. |
| FR-07 | Decode selected bytes strictly as UTF-8, stripping one leading UTF-8 BOM if present; preserve Unicode text without replacement characters introduced by decoding. On invalid UTF-8, show “Cannot open file: use UTF-8 encoding.” Preserve the current document. |
| FR-08 | After successful validation, replace rather than append editor text atomically, without an overwrite confirmation in this proposed baseline. Cancellation, read failure and rejected input must not replace any part of the current document. |
| FR-09 | Render lines beginning with 1–6 hash characters followed by a space as heading levels 1–6; e.g. `## Title` produces a level-two heading named “Title.” |
| FR-10 | Render plain text separated by a blank line as separate paragraphs; a single newline within a paragraph acts as a space. |
| FR-11 | Render `*emphasis*` as emphasis and `**strong**` as strong emphasis, without displaying those delimiter characters. |
| FR-12 | Render `- item` lines as an unordered list and `1. item`, `2. item` lines as an ordered list in source order; a blank line ends these simple fixtures. Nested-list semantics remain outside this proposed baseline. |
| FR-13 | Render lines beginning `> ` as a block quotation with readable quoted text. |
| FR-14 | Render backtick-delimited inline code and triple-backtick fenced code as literal code; preserve spaces/newlines in fenced code and never interpret embedded HTML there. A standalone `---` separated by blank lines produces a thematic separator. |
| FR-15 | Render `[Example](https://example.org)` as a link named “Example” with that destination. Render `![diagram](https://example.org/a.png)` as readable alternative text “diagram” without fetching the image in the proposed privacy-preserving baseline; active URL handling must satisfy SEC-04. |
| FR-16 | An empty editor or empty valid file produces no rendered document nodes and shows a distinguishable “Nothing to preview” UI hint outside the rendered document; the editor remains usable. |
| FR-17 | Treat incomplete or unmatched syntax as readable literal text rather than an application failure; e.g. an unmatched single backtick remains visible. Unsupported syntax must not crash the editor; semantics beyond FR-09–15 remain unresolved under DEC-01's associated conformance decision. |
| FR-18 | Proposed file ceiling: 1,048,576 bytes inclusive, measured before decoding. Reject larger files before replacing the document with “File too large. Maximum: 1 MiB.” Preserve the existing document; the final ceiling is unresolved in DEC-03. |
| FR-19 | If reading a permitted file fails, show “Cannot read this file. Try again.” Retain the previous document and allow selecting the same file again. |
| FR-20 | If rendering fails or produces no completion within 2 seconds, stop showing it as current, show “Preview unavailable. Your text is kept.” and provide Retry. Do not expose unsanitised output or erase editor text. |
| FR-21 | Treat cancellation of the file picker as a no-op: no error, no document replacement and no stale loading indicator. |
| FR-22 | With consecutive edits, loads or retries, only the most recent applicable input may become the current preview; while file loading is pending, disable editor changes and additional file selection, then restore interaction on success/failure. A retry always uses current editor text. |

The examples deliberately define small observable fixtures, not a complete language standard. Tables, task lists, strikethrough, autolinks, embedded media, syntax highlighting and full nesting/escape rules are not mandatory in this draft. Their inclusion or exact interpretation needs approved syntax guidance, not inference from a library's defaults.

## 5. Rendering-safety acceptance criteria

Apply these criteria equally to typed, pasted and file-loaded content, initial renders and retries. They specify properties, not a library or framework.

| ID | Acceptance criterion |
| --- | --- |
| SEC-01 | Untrusted document content rendered into the page must never execute attacker-controlled script. |
| SEC-02 | Proposed raw-HTML policy: display source HTML as escaped text, not active elements. In particular, raw `<script>` and `<img onerror=…>` input must remain inert. This policy is pending DEC-02; safe rendering is not pending. |
| SEC-03 | Regardless of parser output, remove or neutralise script elements, executable embeds, inline event-handler attributes, document-controlled styles and active SVG/MathML before output reaches any active DOM context. A hostile parser-output fixture must not create an executable node or attribute. |
| SEC-04 | Only absolute HTTP/HTTPS link destinations and same-document fragment links may remain actionable in this proposed baseline. Neutralise all other schemes, including case/whitespace/entity-obfuscated `javascript:`, `vbscript:`, `data:` and `file:`; preserve readable link text. Check the decoded, normalised destination, not only source spelling. |
| SEC-05 | Every output path must cross a sanitisation boundary after parsing and before insertion into an active DOM context, including initial render, updates, file load and retry. No parser output may first be inserted into a live DOM and sanitised afterward. Instrumented insertion tests must observe only sanitised results. |
| SEC-06 | If parsing or sanitisation throws, times out or returns an invalid result, fail closed to FR-20 rather than displaying the unverified result. Injected failures must produce no active untrusted DOM. |
| SEC-07 | Preview content must not initiate automatic resource requests or navigation, submit forms, change the page's controls or read the editor through active content. Prevent active forms, embedded frames and document-driven image/media/style fetches; verify with a resource-request monitor and unchanged application controls. Intentional user activation of an allowed link is distinct from automatic navigation. |
| SEC-08 | Validate the post-insertion result as well as pre-insertion fixtures: malicious malformed markup, encoded URLs and simulated malicious parser output must leave no executable script/handler/unsafe link after browser DOM normalisation; attacker sentinel execution count stays zero. Parser misbehaviour never relaxes SEC-01 or permits bypassing SEC-05. |

## 6. Non-functional requirements

| ID | Requirement / measurement |
| --- | --- |
| NF-01 | Make phone-sized use the primary layout, retaining all approved capabilities on desktop. |
| NF-02 | Proposed layout test widths are 320, 375, 768 and 1280 CSS px. At each width and at 200% browser zoom, editor, preview and load/error controls remain reachable with no page-level horizontal scrolling or overlap. Long code may scroll within its own region. At 320/375 px both surfaces must be reachable without zooming out; their simultaneous display is not required. |
| NF-03 | Interactive targets have at least 44 × 44 CSS px hit areas and visible focus. Keyboard users can reach editor, file action, preview region and Retry in a logical order, activate actions and leave every control without a trap. |
| NF-04 | Expose distinct accessible names for editor and preview, preserve semantic heading/list/code output, and announce loading completion and errors once through a status mechanism without moving keyboard focus unexpectedly. Text contrast is at least 4.5:1 (3:1 for large text), and focus/control indicators at least 3:1 against adjacent colours. Verify accessible names/statuses with a screen reader and contrast by measurement. |
| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/1 MiB UTF-8 fixtures, every latest preview completes within FR-03's 300 ms; input-to-editor-display stays within 100 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
| NF-06 | No document text, file bytes, filenames or derived content may leave the device through application requests, uploads, analytics, logs or automatic preview resources. Verify with distinct canary content and network monitoring through type/paste/load/render/error/retry; no request may carry a canary or be initiated by a document resource. Loading page assets is distinct from sending document content. An explicitly activated external link sends a navigation request, not editor content; it must carry no document-derived referrer or appended text. |
| NF-07 | Pending persistence decision, proposed baseline keeps the draft only in page memory; reload starts empty, with no draft content in browser storage. This must not be treated as approval of deliberate data loss; DEC-01 must be resolved before construction. |
| NF-08 | Pending offline decision, do not promise offline availability. If the already-open page loses connectivity, proposed baseline retains the current text and permits editing, preview and local file loading without content network requests; a fresh offline navigation/reload has no guaranteed outcome until DEC-05 is resolved. |

Performance thresholds, layout thresholds, image behaviour, privacy implementation details and accessibility metrics are proposed acceptance criteria, not facts approved by the scope statement.

## 7. Observable behaviour and states

| State | Visible behaviour and transitions |
| --- | --- |
| Ready / empty | Blank editor, “Nothing to preview” hint, file action available (FR-16). First-use proposal is empty, not a seeded example. |
| Editing / preview pending | Latest editor text remains visible; pending status identifies that preview is not current. Completion within FR-03 replaces output with the matching current result (FR-22). |
| Preview current | Safe output corresponds to latest text; no pending/error indicator. Clear text transitions to empty. |
| File picker open / cancelled | Browser file selection UI; cancel returns to the unchanged prior state (FR-21). Picker dwell time is not part of performance timing. |
| Reading / validating | “Opening file…” status; existing document retained until atomic replacement; editor and selection disabled temporarily (FR-22). Success enters pending/current or empty. |
| File rejected / read failed | Specific FR-06/07/18/19 error; prior document and current preview retained, controls re-enabled, same-file retry allowed. |
| Render failed / unknown | FR-20 message and Retry; preview content is cleared or hidden so stale output cannot be mistaken for current. Editor text retained; Retry returns to pending. |
| New input while render pending | Old result cannot win; currentness status refers to newest editor revision (FR-22). |
| Connectivity lost | Proposed NF-08 behaviour only; no “saved” or “available offline” claim. |

No save, upload or publication states exist. Duplicate render requests are safe through latest-input handling, not server idempotency. Invalid references mean malformed/unsafe document links, handled by FR-15/17 and SEC-04; there are no product record IDs, accounts or payment transactions to validate.

## 8. Given/When/Then acceptance scenarios

These are draft tests, not executed results. UI messages and timers must be inspected independently; safety tests use an execution sentinel and network monitoring.

- **MDP-01 — typing renders live (FR-01–03,09):** Given an empty editor and NF-05 profile, when the person types `# Title`, then within 300 ms after the final input event the preview contains one level-one heading “Title,” with no submit action.
- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 1,048,576-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 100 ms and the latest safe preview meets 300 ms.
- **MDP-03 — valid file (FR-05–08):** Given editor text “Old,” when `notes.MD` containing UTF-8 `## New` is selected, then “Old” is replaced, not appended, and the preview has a level-two heading “New.” A leading BOM does not appear as text.
- **MDP-04 — invalid UTF-8 (FR-07):** Given a current document, when `bad.md` with invalid byte sequence C3 28 is selected, then the UTF-8 error appears, prior editor/preview remain unchanged and selection becomes available again.
- **MDP-05 — oversized file (FR-18):** Given a current document, when a 1,048,577-byte `big.md` is selected, then the 1 MiB error appears without any document replacement; a 1,048,576-byte valid UTF-8 file remains eligible.
- **MDP-06 — script input safe (SEC-01–03/05/08):** Given sentinel count zero, when `<script>window.__mdpSentinel=1</script>` is typed and separately loaded from a file, then under the proposed escape policy source text is visible, no active script node exists in the preview and the sentinel remains zero after rendering settles.
- **MDP-07 — handler input safe (SEC-01–03/07/08):** Given a network monitor and zero sentinel, when `<img src="https://example.org/missing" onerror="window.__mdpSentinel=1">` is pasted and separately loaded, then source text is inert, no handler is installed, no image request is made and sentinel stays zero.
- **MDP-08 — dangerous link safe (SEC-04/08):** Given `[run](javascript:window.__mdpSentinel=1)`, when rendered and the visible “run” text is clicked, then it has no actionable dangerous destination, navigation does not occur and the sentinel stays zero. Repeat with mixed-case and entity-obfuscated destinations in parser-output fixtures.
- **MDP-09 — empty document (FR-16):** Given rendered content, when all editor text is deleted or a zero-byte `empty.md` loads, then rendered document nodes disappear and “Nothing to preview” appears outside the document.
- **MDP-10 — narrow viewport (NF-01–04):** Given a 320 CSS px viewport and then 200% zoom, when the person edits, reaches preview and selects the file action, then all controls/output regions are reachable with no page horizontal overflow, overlap or keyboard trap; long code scrolls only locally.
- **MDP-11 — cancelled picker (FR-21):** Given a current document, when file selection is opened and cancelled, then text and preview remain identical, no error appears and no loading indicator persists.
- **MDP-12 — syntax baseline (FR-09–15/17):** Given separate fixtures for each syntax example in FR-09–15 plus an unmatched backtick, when rendered, then each produces its specified semantic output or literal fallback; code HTML remains literal and the image produces alternative text without a request.
- **MDP-13 — failure and retry (FR-19/20/22, SEC-06):** Given current text, when an injected file-read failure occurs, then the read error preserves the document; when parsing or sanitisation throws or parsing never completes, then FR-20 appears by 2 seconds with no unverified DOM. After the injected failure is removed, Retry renders current text.
- **MDP-14 — stale result (FR-22):** Given a deliberately delayed render A, when text B is entered and B completes first, then A cannot overwrite B. During a file read, attempted editing/additional selection is disabled and restored on completion.
- **MDP-15 — invalid extension (FR-06):** Given current content, when `notes.txt` is selected despite picker filtering, then the extension error appears and the document remains unchanged.
- **MDP-16 — parser bypass resistance (SEC-03–08):** Given a stub parser returning scripts, event attributes, forms, an iframe, active SVG and encoded dangerous URLs, when each render entry path executes, then instrumented active-DOM insertions receive sanitised content only, no resource request/navigation/control change occurs, post-insertion DOM has no prohibited active constructs and sentinel stays zero.
- **MDP-17 — privacy, reload and connectivity (NF-06–08):** Given canary text and filename, when editing/loading/retrying and losing connectivity in the open page, then no content-bearing request occurs and local actions continue. Under the provisional no-persistence policy, reload starts empty and browser draft storage is absent; fresh offline reload is explicitly undecided.

## 9. Provenance table

SOURCED means only the stated high-level capability; refinements are separately labelled. All DESIGN ASSUMPTION rows need Human Product Lead approval. UNRESOLVED rows are decision requirements, not silently chosen behaviour.

| IDs (each ID inherits label) | Provenance | Evidence / approval needed |
| --- | --- | --- |
| FR-01 | SOURCED | Scope, “What that approves,” item 3: Markdown editor. |
| FR-02 | SOURCED | Scope, item 3: live preview without submit. |
| FR-05 | SOURCED | Scope, item 4: local .md loading. |
| SEC-01 | SOURCED | Scope, item 5: no attacker-controlled script execution. |
| NF-01 | SOURCED | Scope, item 1: mobile first; desktop superset. |
| FR-03–04, FR-06–22 | DESIGN ASSUMPTION | Timing, limits, decoding, replacement, exact syntax, feedback and concurrency behaviour are not specified by scope. |
| SEC-02–08 | DESIGN ASSUMPTION | Proposed enforceable safety boundary; scope specifies the safety outcome but not these policies or mechanisms. |
| NF-02–08 | DESIGN ASSUMPTION | Numeric usability/performance targets, privacy details, provisional persistence/connectivity behaviour require approval. NF-06's broad no-external-send boundary is sourced, but this more specific criterion remains an assumption. |
| DEC-01–05 | UNRESOLVED | Scope, “Open items this scope does not settle”; Human Product Lead decision required. |

**Counts:** 43 requirement IDs total: **5 SOURCED, 33 DESIGN ASSUMPTION, 5 UNRESOLVED**. Ranges: FR-01–22 (22), SEC-01–08 (8), NF-01–08 (8), DEC-01–05 (5). State/scenario text operationalises these IDs and adds no approved rule. The unapproved conformance baseline is a separate cross-cutting gap, not resolved by any provenance label.

## 10. Open product questions and consequences

| ID | Scope-carried open decision | Consequence for specific criteria |
| --- | --- | --- |
| DEC-01 | Must a draft survive reload, or is the page stateless? | Stateless approves NF-07 and MDP-17's reload result; persistence replaces that result and requires approved storage lifetime, clearing behaviour and privacy tests under NF-06. Separately, approve a syntax/conformance baseline for FR-09–17; persistence does not settle it. |
| DEC-02 | Escape raw HTML as text, or sanitise and render it? | Escape approves SEC-02 and MDP-06/07's visible literal output; sanitised rendering changes those expected visuals and demands an explicit permitted-element policy, while SEC-01/03–08 remain mandatory draft safety criteria. |
| DEC-03 | What file-size ceiling and rejection/encoding messages are required? | Approval or replacement of 1 MiB/messages changes FR-07/18 and MDP-04/05; the supported-document performance envelope FR-03/04 and NF-05 must be aligned to that decision. |
| DEC-04 | Is rendered-result export/download part of v1? | “No” preserves exclusions; “yes” expands scope and requires new requirements plus review, including application of SEC-05/06 and NF-06 to the new output path. No export is currently specified or approved. |
| DEC-05 | Must it work offline after first load? | “Yes” requires measurable offline navigation/reload acceptance beyond NF-08 and MDP-17; “no” removes an offline availability promise but still requires no content upload under NF-06. The proposed open-page behaviour needs explicit acceptance either way. |

## 11. Blocking questions

1. **Which independent reviewer should be declared for markdown-preview, and may the Coordinator complete its product context using that selection?** Why: missing context and reviewer block the independent requirements gate. Meanwhile: draft only; no reviewer or exemption is assumed.
2. **Approve the proposed v1 syntax fixtures FR-09–17 with raw HTML escaped under SEC-02, or name the required syntax baseline and HTML policy.** Why: observable rendering and safe-HTML test results cannot be finalised without these decisions; CommonMark conformance remains unapproved. Meanwhile: fixtures and escape policy are unapproved design assumptions.
3. **Approve a 1 MiB ceiling with FR-07/18 messages, memory-only drafts, no v1 export and no guaranteed offline reload, or list replacements.** Why: these five scope-carried decisions affect file rejection, data retention, output scope and connectivity acceptance. Meanwhile: FR-07/18 and NF-07/08 are proposals only; export remains excluded and no persistence/offline guarantee is approved.

These questions do not seek repository/SaaS details now. Repository selection remains deferred and blocks the later implementation binding separately; architecture selection remains a later human gate. No answer, silence or document generation is approval.
