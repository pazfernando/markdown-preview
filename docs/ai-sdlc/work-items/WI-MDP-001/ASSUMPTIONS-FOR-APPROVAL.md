# Assumptions awaiting owner approval — WI-MDP-001

Prepared 2026-11-26 because the independent review passed revision 3 **on condition** that the 24 DESIGN ASSUMPTION items are approved by the Human Product Lead before construction. This document exists so that approval can be given on concrete values rather than on a summary.

How to answer: "approve all", or name the ids you change. Each row states the value that would be built and what the user would notice.

## Block 1 — Rendering safety (the substance that stops XSS)

| Id | Assumed value | What the user notices |
| :-- | :-- | :-- |
| SEC-03 | Allowlist: only a fixed set of formatting elements survives; `script`, `iframe`, `object`, `embed`, forms, `base`, meta-refresh and document-controlled styles are removed, as are inline event handlers and `id`/`name` values that could clobber the page | Malicious markup renders as harmless or disappears |
| SEC-04 | Only absolute http/https links and same-page anchors stay clickable; `javascript:`, `vbscript:`, `data:`, `file:` are neutralised after decoding, including obfuscated spellings | A disguised malicious link does nothing |
| SEC-05 | Sanitisation runs after parsing and before the result touches the live page, on every path: first render, update, file load, retry | No path bypasses the filter |
| SEC-06 | If parsing or sanitising throws, times out or returns something invalid, the preview clears and offers retry; it never shows unverified output | On failure the user sees an error, never a half-rendered document |
| SEC-07 | Preview never triggers downloads, fetches, form submits or navigation on its own | Opening a document does not silently contact the network |
| SEC-08 | After insertion, the result is validated again; a violation clears the preview instead of leaving it on screen | Detected danger is removed, not just logged |

**Recommendation: approve as written.** These are the mechanisms; the scope only said "safe rendering".

## Block 2 — Functional behaviour

| Id | Assumed value | What the user notices |
| :-- | :-- | :-- |
| FR-03 | Preview reflects the latest edit within 300 ms of the last keystroke on the tested profile; an older result never overwrites a newer one | Typing feels immediate; no flicker back to stale output |
| FR-04 | A 1 MiB paste is accepted without truncation; editor stays usable while rendering; on failure all text is kept with a retry action | Large pastes do not lose content |
| FR-06 | One file at a time; `.md` suffix matched case-insensitively; anything else rejected with "Choose a .md file." and nothing replaced | A wrong file changes nothing |
| FR-07 | Strict UTF-8 decode, one leading BOM stripped; invalid bytes rejected with "Cannot open file: use UTF-8 encoding." and the current document preserved | Garbled files are refused instead of half-loaded |
| FR-08 | A valid file **replaces** the editor content atomically, with no overwrite confirmation; cancel, read failure and rejection never replace anything | Opening a file overwrites the draft — by design, silently |
| FR-14 (part) | Standalone `---` renders as a thematic separator. **You did not name this feature**; it is kept as an assumption, not as approved syntax | A line of three dashes draws a horizontal rule |
| FR-16 | Empty editor or empty file renders nothing and shows "Nothing to preview"; editor stays usable | Clear empty state |
| FR-17 | Incomplete or unmatched syntax shows as readable literal text and never errors; e.g. an unclosed backtick stays visible | Typos degrade gracefully |
| FR-19–22 | Feedback, retry, loading and concurrency follow the values stated in those rows: no duplicate concurrent renders, retry reuses the latest input, no error state left behind after a successful render | Predictable recovery |

**Decision worth calling out:** FR-08 means opening a file silently discards what was typed. That is a deliberate choice for a memory-only product; if you want a confirmation step instead, say so and FR-08 changes.

## Block 3 — Numeric targets and privacy

| Id | Assumed value | What the user notices |
| :-- | :-- | :-- |
| NF-02 | Verified at 320, 375, 768 and 1280 CSS px and at 200% zoom: no page-level horizontal scrolling, no overlap; long code scrolls inside its own block | Works on a small phone and on desktop |
| NF-03 | Every interactive target at least 44 × 44 CSS px with visible focus and a logical keyboard order | Thumb-friendly, keyboard-usable |
| NF-04 | Distinct accessible names for editor and preview; headings, lists and code stay semantic; loading and errors announced once; text contrast at least 4.5:1 | Screen-reader and low-vision usable |
| NF-05 | Performance profile: current stable Chromium, 375 × 812 viewport, 4× CPU throttling, 20 edits over 1 KiB, 100 KiB and 1 MiB documents, browser version recorded | Sets the machine on which the 300 ms promise is measured |
| NF-06 | No document text, bytes, filename or derived content ever leaves the device — no upload, analytics, logging or automatic resource fetch; verified with canary content and network monitoring | Strictly local |
| NF-08 | No offline guarantee. If an already-open page loses connectivity, it keeps the text and still allows editing, preview and local file loading | Losing signal does not destroy work in progress |

**Decision worth calling out:** NF-08's second half is stronger than your "no offline guarantee" decision — it promises the open page keeps working without a connection. Approving it means the product tolerates connectivity loss better than the minimum you set; declining it means the product makes no such promise.

## What approval does not do

It does not authorise implementation by itself: it converts the assumptions into approved requirements, which produces revision 4 and a fresh independent review of that hash. It does not authorise any remote, publication, hosting or deployment.
