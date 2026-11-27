# WI-MDP-001 — editor/live-preview redesign proposal

- Date: 2026-11-27
- Status: **DESIGN PROPOSAL ONLY — NOT APPROVED, NOT IMPLEMENTED.**
- Owner authority: HD-MDP-10 records Fernando Paz's literal “yes” to preparing this proposal and his explicit “no” to construction. No production code, test, prototype, dependency, remote, push, PR, login, deployment or criteria change is authorised by this document.
- Observed runtime model for this preparation: `nan/deepseek-v4-flash` (the model observed in this session; no model override and no descendant agent was dispatched).
- Product context: `docs/ai-sdlc/PRODUCT_CONTEXT.md`, SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`.
- Declared requirements reviewer: `ai-sdlc-security`. The accepted limitation is restated: the same agent later performs the implementation security gate, so that verdict is not independent of its own requirements advice.
- Skills: `[]` as declared. None was loaded or claimed.

## 1. Authority, inputs and Git preflight

| Input | SHA-256 verified on disk |
| --- | --- |
| `PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `requirements.md` (r5) | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `requirements-review-r5.md` (PASS) | `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f` |
| `implementation-correction-r6.md` | `99bc793f01f4daac01328a6b05e7b1d45113d28e2dcf0ae4e58d2e356551be45` |
| `implementation-continuation-r6.md` | `e6b3fe1e82f6d3883bab13949901fc8df2a146fdf2da9a95a0bc668fa068bfd5` |

Actual Git CLI preflight before any write:

```text
root:            /home/pazfernando/projects/markdown-preview
git top-level:   /home/pazfernando/projects/markdown-preview
branch:          feat/wi-mdp-001
HEAD:            b95237c40fc108e656cb7260a9321529c0bd8643
base main:       2b78c6f2d96534cdeaca564bbf269f8f6cc18def
code revision:   7509f8c8ef1d8a06ea52d220cbfd625b61e6f443
remote:          none
ancestry:        base is an ancestor of HEAD; r6 code revision exists
```

The working tree already contained Coordinator records (`WORK_ITEM.md`, `owner-decisions.md`, `requirements.md`) and untracked historical evidence/caches. They were read but not swept, reset or blanket-staged. This proposal is a scoped documentation change only.

## 2. Binding criteria

These are unchanged and are not relaxed by this proposal:

| Criterion | Value |
| --- | --- |
| Maximum supported document | **524,288 bytes inclusive** (HD-MDP-08), measured before decoding |
| Latest-preview budget | **500 ms** from the last input event under NF-05 |
| Editor input-to-display budget | **100 ms** under NF-05 |
| File processing | **1 second** after picker return for valid files up to the ceiling |
| Fail-closed deadline | **2 seconds**, including insertion and post-insertion validation |
| Profile | current stable Chromium, clean profile, **375 × 812 CSS px**, **4× CPU throttle**, assets loaded |
| Safety | raw HTML escaped as text; independent allowlist/href policy; CSP without `unsafe-inline`; no document content sent anywhere; fail-closed on violation |
| Semantics | HD-MDP-04 features; cross-block reference definitions and loose-list behaviour preserved |
| Accessibility | NF-03/NF-04: keyboard order, 44 × 44 targets, distinct names, semantic headings/lists/code, one status announcement, contrast, no unexpected focus movement |

The 500 ms and 100 ms figures are acceptance criteria, not results. No option in this proposal is claimed to meet them before measurement.

## 3. Measured facts

All figures below are developer measurements from r6 under the mandated profile. They are not independent QA, Security or acceptance evidence.

| Fact | Observation |
| --- | --- |
| Whole-document pipeline, mostly-unique 512 KiB | parse 246.7–418.9 ms; DOMPurify sanitise 529.1–660.9 ms; pre-insertion validate 81.0–85.1 ms; insertion 40.2–44.3 ms; post-insertion validate 70.6–71.4 ms; **total 974.7–1,287.8 ms**; 18,409 rendered elements |
| Whole-document pipeline, repeated 512 KiB | total 980.4–1,150.2 ms; 26,547 elements |
| Dominant cost | full sanitise of 18,409 elements cost 519.5–582.7 ms in the isolated microbenchmark; parsing the 694,570-byte parser output cost 97.3 ms |
| Per-block current path, mostly-unique 512 KiB | 4,603 blocks; 1,858.2 ms sanitising; **2,275.1 ms total** — worse than whole-document |
| Application, mostly-unique 512 KiB paste | preview 848.7–1,031.2 ms (median 909 ms); editor first painted frame 1,208.4–1,469.7 ms |
| Application, mostly-unique 512 KiB keyboard edit | preview 867.3–954.6 ms (median 912.6 ms); editor first painted frame 1,230.9–1,423.0 ms |
| Application, repeated 512 KiB | preview max 299.8 ms paste / 351.0 ms typing; editor display median 629.0 ms paste / 241.1 ms typing |
| Native `<textarea>` floor, no application work | 512 KiB single-character edit to painted frame **379.5–536.0 ms**; 100 KiB approximately 98.9–100.6 ms |
| Fail-closed at the ceiling | mostly-unique 512 KiB completed at 1,812.4 ms in one run and exceeded 2 s in another, so it is sometimes cleared as `render-error`; a simulated insertion overrun cleared at 2,106.4 ms |
| Trusted insertion | `Input.insertText` at 100 KiB took **19,623 ms** with 3,889 input events; at 512 KiB it did not complete after 277,264 ms and the target closed |
| File load | 512 KiB load measured **53.7 ms**, within the 1 s budget |
| Parse-and-validate floor | **160.2 ms** without DOMPurify's per-element engine — the only measured evidence that a sub-500 ms preview path is physically possible |

## 4. What remains unproven

- A full token-to-DOM renderer has **not** been built or measured end-to-end. The 160.2 ms floor excludes DOM construction, insertion, post-insertion validation and scheduling.
- A windowed editor has **not** been built or measured at 512 KiB under 4× CPU. The native textarea floor proves the current surface cannot meet 100 ms; it does not prove a replacement will.
- A real trusted clipboard paste at 512 KiB has **not** been characterised. Synthetic value assignment, `locator.fill()` and `Input.insertText` are not proof of real clipboard behaviour.
- Incremental block parsing has **not** been proven semantically equivalent to whole-document parsing for adversarial blank lines, loose lists, reference definitions, fences and block quotes.
- Screen-reader output, browser find, cross-block selection, copy/cut and IME composition in a windowed editor are **unmeasured**.
- Peak memory, cache growth and garbage-collection pauses for a full token model plus a full preview DOM are **unmeasured**.
- It is **not settled** whether FR-03/NF-05 require the entire document's preview to be current within 500 ms on the first ceiling-sized paste, or only the visible region. This proposal assumes the stricter reading: the whole rendered result must be current. An owner interpretation to the contrary would be a criteria change, not an implementation detail.

## 5. Credible options

### Option 1 — full-document token-to-DOM preview + windowed editor (recommended for prototype)

**Preview.** Parse the whole document with the existing markdown-it `commonmark` configuration (raw HTML disabled), then build DOM directly from the token tree instead of from an HTML string. The builder is deny-by-default: only explicitly allowed token types, tags and attributes produce nodes; text becomes text nodes; links use the existing decoded, normalised `isSafeHref` policy and receive `rel="noopener noreferrer"` / `referrerpolicy="no-referrer"`; images remain alternative-text spans; no `id`, `name`, `style`, `src`, `target`, event handler or foreign namespace is emitted. The built fragment is walked by the independent allowlist validator before insertion and the live result again after insertion. DOMPurify is not trusted as the runtime boundary on this path; it remains a test oracle. CSP and the 2-second deadline are unchanged.

**Editor.** Replace the plain `<textarea>` with a model-backed windowed text surface: the full source stays in an in-memory model with a line index; only the visible lines plus overscan are rendered; a hidden input proxy receives trusted keyboard, IME and paste events. Selection, caret, undo/redo and find operate on the model, not on a full-document textarea. No editor library is selected by this proposal; a candidate would need separate dependency approval and must be vendored with no CDN or runtime network.

**Consequences.**

- *Semantics:* whole-document parsing preserves cross-block reference definitions and loose-list grouping by construction. The new risk is token-builder fidelity, not block splitting.
- *Find/selection:* preview keeps native browser find and cross-block selection because the full preview DOM exists. The editor loses native textarea find/selection and must provide its own; this is a real usability change and must be accepted and tested.
- *Accessibility:* preview semantics remain intact. A windowed editor has a much harder accessibility problem: screen readers expect a textbox containing the full text, while only visible lines exist in the DOM. A full-text accessibility mirror or an accessible reading mode may be required; this is unproven and is a gate, not an assumption.
- *Trusted keyboard/paste:* the input proxy must handle `beforeinput`/`paste` from real trusted events, insert clipboard `text/plain` once, and never route a 512 KiB paste through per-character `Input.insertText`. Clipboard content remains untrusted Markdown and crosses the same preview boundary.
- *Cancellation/stale updates:* each input increments a revision; stale preview builds and stale window renders are discarded; the newest revision wins; scroll and caret are anchored.
- *Memory:* the full preview DOM is similar in element count to today's (18k–26k); the added token model and line index are unmeasured. Caches must stay bounded.
- *Fail-closed including insertion:* any parse, build, validate or insertion failure clears the preview, keeps editor text, shows “Preview unavailable. Your text is kept.” and Retry; the deadline is checked before and after insertion; no partial or hidden violating subtree is retained.
- *Security:* this is the largest security change. The token stream is attacker-influenced and the new builder becomes the trust boundary. Replacing DOMPurify at runtime is **not approved** by this proposal and must not happen before an independent Security PASS.
- *Meets both budgets:* the 160.2 ms measured parse-plus-validate floor and the small insertion cost make a sub-500 ms preview plausible; removing the full-document textarea relayout makes a sub-100 ms editor plausible. Both remain unproven.

### Option 2 — windowed preview and windowed editor, DOMPurify retained

**Architecture.** Keep a canonical block model with a document-scoped reference map and list-run grouping. On input, reparse only affected blocks; render only the visible preview window plus overscan; sanitise each visible block through DOMPurify and the independent validator; keep offscreen blocks as height-estimated placeholders. The editor is the same model-backed windowed surface as Option 1.

**Consequences.**

- *Semantics:* depends entirely on incremental block-boundary equivalence. A late reference definition, a loose list spanning a blank line or a fence boundary can change earlier output; dirty-block invalidation must be proved against whole-document parsing.
- *Find/selection:* browser find and selection cannot see offscreen blocks; custom find and selection mapping are required, and cross-window selection is a product regression risk. Accessibility trees expose only the active window unless a reader mode or mirror is added.
- *Security:* DOMPurify remains the runtime sanitiser, which is a smaller renderer change, but there are now many insertion windows, placeholders and scroll-driven updates. Each window must cross the same pre-insertion and post-insertion validation, and a violation anywhere must clear the whole preview.
- *Trusted paste:* the first 512 KiB paste still needs a full-document index; visible-first rendering may show the viewport quickly while offscreen semantics are still being computed. Whether that satisfies “output matching the latest edit” is unproven and needs an owner interpretation.
- *Memory:* lower active DOM and likely lower peak than a full preview DOM, but the block model, reference map and height map add cost; placeholder drift and scroll anchoring need measurement.
- *Meets both budgets:* plausible for steady-state edits if incremental parsing is correct; the first ceiling paste and the editor remain unproven.
- *Assessment:* lower renderer-replacement risk than Option 1, but materially higher semantic, find/selection and accessibility risk. It is the escalation path if the full-document token path cannot stay under 500 ms with margin.

### Option 3 — incremental full-DOM patching with DOMPurify, plus windowed editor

**Architecture.** Keep the full preview DOM, but reparse and re-sanitise only dirty blocks and patch their subtrees; retain DOMPurify everywhere; replace the textarea with the windowed editor. This is the smallest security change and preserves full-preview find/selection once patched.

**Consequences.**

- *Semantics:* same incremental block-equivalence risk as Option 2, while retaining the full DOM.
- *Find/selection/accessibility:* best fidelity after patching because the full preview DOM remains; the editor still needs its own find/selection and accessibility work.
- *Security:* lowest renderer change; DOMPurify and the validator remain the boundary. Patch paths and stale updates still need post-insertion validation.
- *Fail-closed:* a failed dirty block must clear the whole preview, not leave a mixed old/new document; deadline checks must cover parsing, patching and post-insertion validation.
- *Meets both budgets:* **does not credibly meet the first ceiling-sized input.** The initial full parse plus DOMPurify sanitise is 974.7–1,287.8 ms, and the first 512 KiB paste is itself an input event under the strict reading of FR-03. It can meet steady-state edits after an initial render, but that would require an owner decision that the 500 ms budget applies only after the document has settled. No such decision exists.
- *Assessment:* useful as a comparator and as a lower-risk fallback only if the owner later clarifies the measurement point. It is not recommended under the current criteria.

## 6. Comparison

| Dimension | Option 1: full token-to-DOM + windowed editor | Option 2: windowed preview + windowed editor | Option 3: incremental full DOM + windowed editor |
| --- | --- | --- | --- |
| Preview ≤ 500 ms, first ceiling input | Plausible; unproven end-to-end | At risk; visible-first may not satisfy whole-document reading | Not credible under strict reading; initial render 975–1,288 ms |
| Editor ≤ 100 ms | Plausible only if windowed surface beats native floor; unproven | Same; unproven | Same; unproven |
| Cross-block references / loose lists | Preserved by whole-document parse | Requires incremental equivalence proof | Requires incremental equivalence proof |
| Find / selection | Preview native; editor custom | Custom for both surfaces; cross-window risk | Preview native after patch; editor custom |
| Accessibility / screen readers | Preview intact; windowed editor unproven | Both surfaces at risk; needs reader mode/mirror | Preview intact; editor unproven |
| Trusted keyboard / paste | Explicit paste proxy; real 512 KiB paste unproven | Same, plus visible-first semantics | Same |
| Cancellation / stale updates | Revision gate; straightforward | Revision + window/placeholder coordination | Revision + dirty-block patch coordination |
| Memory | Full DOM + token model; unmeasured | Lower DOM + model/height map; unmeasured | Full DOM + model; unmeasured |
| Fail-closed incl. insertion | Clear whole preview; deadline before/after insertion | Clear whole preview on any window violation | Clear whole preview on any patch violation |
| Security change | High: new renderer trust boundary; Security gate mandatory | Medium: DOMPurify retained, many windows | Low/medium: DOMPurify retained, patch paths |
| Product fidelity | Closest to today; editor interaction changes | Material preview/editor fidelity risk | Closest after initial render |
| Evidence status | Not built; only 160.2 ms floor measured | Not built; equivalence unproven | Not built; initial budget fails on current evidence |

## 7. Recommendation

Recommend **Option 1 as the bounded prototype path**, not as an approved architecture and not as a production change:

1. It is the only option with a measured preview floor (160.2 ms) that leaves plausible margin under 500 ms and the 2-second fail-closed deadline, while preserving whole-document semantics and full-preview find/selection.
2. The 100 ms editor budget is unavoidable for every option: the native textarea floor is 379.5–536.0 ms at 512 KiB. A model-backed windowed editor is the only credible direction, but it is unproven and carries find/selection, accessibility and trusted-paste risk.
3. DOMPurify is **not** approved for replacement. It remains the production runtime boundary until the independent Security gate passes on the exact token builder and validator. If the gate fails, there is no production change and the owner receives the evidence.
4. The 524,288-byte ceiling, 500 ms, 100 ms, 1 s and 2 s criteria are unchanged. No fallback, reduced fixture, relaxed profile or “good enough” threshold is proposed.

**Hard stops.** Stop and return to the owner, with measurements, if any of these occurs:

- the prototype cannot show the mostly-unique 512 KiB preview at or below 500 ms across repeated runs with usable margin below 2 s;
- the editor cannot show a single-character edit at 512 KiB at or below 100 ms across repeated runs;
- semantics differ from whole-document parsing on the cross-block/list/reference corpus;
- find, selection, copy/cut, IME or screen-reader use regresses without an owner-approved product decision;
- a real trusted 512 KiB paste truncates, stalls or cannot be characterised;
- a Security BLOCKER or IMPORTANT finding remains open.

A failed prototype is a valid result. It must not be converted into a reduced criterion.

## 8. Security gate (mandatory, independent)

No token-to-DOM runtime replacement until `ai-sdlc-security` returns PASS on the exact prototype revision. The gate must cover:

- **Trust boundary:** token stream, builder, validator and insertion are all attacker-influenced. The builder must not trust token `tag`, `attrs`, `content` or nesting; unknown token types, tags, attributes and namespaces are rejected by default.
- **No HTML-string shortcut:** no `innerHTML`/`outerHTML`/`insertAdjacentHTML` with document or parser output on the trusted path; text is assigned as text; links are validated after entity/whitespace normalisation.
- **Independent validation:** the validator rechecks the final DOM and must not simply trust builder decisions. The allowlist policy must be explicit and reviewed for SEC-03/SEC-04 completeness; the existing shared policy module is not by itself proof of independence.
- **Post-insertion validation:** SEC-08 remains, with immediate clearing and no retained hidden subtree.
- **Deadline:** the 2-second fail-closed check covers parsing, DOM building, insertion and post-insertion validation; a late completion must clear the preview.
- **Abuse corpus:** raw `<script>`, event handlers, `javascript:`/`vbscript:`/`data:`/`file:` with entity/whitespace obfuscation, SVG/MathML, `base`/`meta`, DOM clobbering `id`/`name`, mutation-XSS shapes, hostile simulated parser output and malformed nesting.
- **Differential oracle:** DOMPurify output is compared as a test oracle on a corpus; this informs the review but does not prove equivalence.
- **CSP and network:** no `unsafe-inline`; no document-derived request; no automatic image/media fetch; no form/frame/navigation.
- **Paste path:** clipboard text is untrusted, inserted once as source, never as HTML, and never sent anywhere.
- **Same-reviewer limitation:** the final Security verdict must state that the reviewer also reviewed the requirements and is therefore not independent of that earlier advice.

## 9. Prototype, QA and Security acceptance plan (future, not authorised now)

**Stage 0 — owner approval of this proposal.** Only the exact approval question in §10 authorises a prototype. It does not authorise production implementation or dependencies.

**Stage 1 — bounded prototype.** Isolated, non-production, time-boxed, no dependency added without separate approval, no network, no remote. Fixtures: exact mostly-unique 512 KiB, repeated 512 KiB, 1 KiB and 100 KiB. Measure 20 edits per fixture, typing and real trusted paste, with raw logs. Record median, max, variance and proximity to the 2-second deadline. Include a single-character editor-display probe. The prototype must be discarded if the hard stop is reached.

**Stage 2 — semantics and interaction evidence.** Differential checks against whole-document parsing for cross-block references, loose lists, fences, block quotes, code, links, image alt text, empty and malformed input. Manual keyboard, IME, selection, copy/cut, find and screen-reader checks; 44 px targets, focus order, names, status announcements, 200% zoom and contrast. Memory and cache-growth observations.

**Stage 3 — independent QA.** QA receives the exact prototype revision, the unchanged criteria and the raw evidence. QA must execute the scoped redesign checks, not merely re-read developer logs, and must not rerun the broad historical suite as a substitute. PASS requires all mandatory scoped checks executed and passed with no open acceptance-blocking defect.

**Stage 4 — independent Security.** The §8 gate on the exact revision. PASS requires no unresolved BLOCKER or IMPORTANT finding. A failing or missing gate blocks production use; risk acceptance, if any, belongs to the designated Human Solution Architect and does not turn a failing review into PASS.

**Stage 5 — human acceptance and separate implementation authority.** Only after QA PASS, Security PASS and recorded human acceptance may implementation of the redesign be commissioned. Production implementation, dependency selection, architecture acceptance, publication, remote, push and deployment each remain separately gated.

## 10. Exact approval question

> **HD-MDP-11 — Do you approve a bounded, non-production prototype of Option 1: a full-document token-to-DOM preview built from markdown-it tokens, with the existing independent allowlist/href validator and DOMPurify retained as the runtime boundary and test oracle until an independent Security PASS, plus a model-backed windowed editor — measured against the unchanged 524,288-byte ceiling, 500 ms preview, 100 ms editor display, 1 s file load and 2 s fail-closed criteria at 375 × 812 and 4× CPU, with a hard stop and return to you if any criterion, semantic check, accessibility check or Security gate is not met — and explicitly not approval of production implementation, dependency selection, architecture acceptance, criteria change, remote, push, PR, login or deployment?**

A “yes” authorises only the bounded prototype and its evidence. A “no” leaves the current implementation and all criteria unchanged.

## 11. Gaps and limits

- No prototype, benchmark, dependency, production code or test was created or run for this proposal.
- No screen reader, real mobile device, browser zoom or real clipboard paste was exercised.
- The 160.2 ms floor is a microbenchmark, not an end-to-end result.
- The 100 ms editor budget has no demonstrated solution; only the native floor is measured.
- The first-input versus steady-state interpretation of FR-03/NF-05 remains open and is treated conservatively here.
- The current r6 code still has an unexpected browser failure on the mostly-unique 512 KiB fixture and expected-gap failures; none of that is re-certified by this document.
- `README.md` still states the old 1 MiB ceiling; it is outside this proposal's write scope and remains a recorded gap.
- The same-reviewer limitation and the absence of independent QA/Security for the current bytes remain in force.
- This proposal grants no approval, no acceptance, no publication and no deployment authority.
