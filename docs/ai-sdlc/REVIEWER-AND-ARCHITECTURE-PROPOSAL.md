# Decisions needed before construction — reviewer, context, architecture

Prepared 2026-11-26 for the Human Product Lead. This document proposes; it approves nothing. Each section ends with the exact answer needed.

## 1. Independent reviewer for this product (blocking the requirements gate)

**Decided 2026-11-26: option A — `ai-sdlc-security`.** The Human Product Lead selected A and accepted the stated limitation. Recorded in `PRODUCT_CONTEXT.md`, `PROJECT.md` and the work item. The table below is kept as the rationale that produced the decision, not as an open question.

`PRODUCT_CONTEXT_CONTRACT.md` requires exactly one declared, configured, granted independent reviewer per product. This product has none. The acquiring/payment reviewer is not applicable — its checklist is payment semantics, and reusing it would be a fabricated review.

Installed candidates: `ai-sdlc-acquiring-domain` (not applicable), `ai-sdlc-security`, `ai-sdlc-qa`, `ai-sdlc-devops`, `ai-sdlc-implementation` (cannot review its own work).

| Option | What it means | Strength | Cost / risk |
| :-- | :-- | :-- | :-- |
| **A — declare `ai-sdlc-security`** | Security reviews the requirements and the rendering boundary, using PASS / FAIL / BLOCKED | Installed and granted today; owns the dominant risk of this product (untrusted Markdown to DOM) | The same agent would later perform the security gate on the implementation, so that later verdict is no longer independent of its own earlier advice |
| **B — create a product-appropriate reviewer** (for example `ai-sdlc-web-domain`) | A new configured agent with a web/document-rendering checklist; Security keeps the later XSS gate separate | Keeps the two gates genuinely independent and is reusable for future web utilities | Needs a configuration change and a role definition, which only you can authorize; it is the slower path |
| **C — declare `ai-sdlc-qa`** | QA reviews requirements for testability | Installed today | QA later executes the independent verification, so the same agent would grade requirements it reviewed |

**Recommendation: B**, because this product's only serious risk is exactly the thing Security must verify later, and collapsing both roles into one agent removes the independence that makes the gate worth having. If you prefer to move today and accept that limitation, **A** is honest and workable as long as the final security evidence states the shared-agent limitation.

**Answer needed:** "B" (create the reviewer), "A" (use Security) or "C" (use QA).

## 2. Product context declaration (needs the answer above)

Once the reviewer is named, `docs/ai-sdlc/PRODUCT_CONTEXT.md` gets exactly one fenced JSON declaration:

```json
{
  "schema_version": 1,
  "product": "markdown-preview",
  "domain": "Markdown authoring and safe HTML rendering in a mobile-first web page",
  "requirements_review": {
    "required": true,
    "agent": "<the agent you select in section 1>",
    "rationale": "<your dated selection>"
  },
  "functional_sources": [
    {"path": "docs/ai-sdlc/scope-2026-11-26.md", "status": "approved scope statement — not an independent standard", "purpose": "Literal approved scope; source of in-scope capabilities and exclusions"}
  ],
  "skills": [
    {"name": "<verified skill>", "roles": ["<consuming agent id>"], "purpose": "<why applicable>"}
  ],
  "glossary": "docs/ai-sdlc/GLOSSARY.md",
  "constraints": "docs/ai-sdlc/PRODUCT_CONSTRAINTS.md"
}
```

Two fields cannot be filled honestly yet: the reviewer, and the skills list — no installed skill covers Markdown or web rendering, so the list will be empty with that emptiness stated explicitly. The glossary and constraints files do not exist yet and will be created only if you want them.

## 3. Architecture options

| Option | Shape | Tradeoff |
| :-- | :-- | :-- |
| **1 — static, client-side only (recommended)** | One page, TypeScript compiled with Vite, no framework, Markdown parsed in the browser, sanitised, rendered locally. Dependencies vendored, no CDN. | No backend to attack, nothing to operate, works on a phone; the entire risk sits in the rendering path, which is small enough to test exhaustively |
| 2 — component framework | Same as 1 with React or Preact | More machinery than one screen justifies; larger bundle on mobile |
| 3 — server-side rendering | Server parses Markdown | Adds a service, an upload path and a new attack surface for no user-visible benefit here |

**Recommended shape for option 1**

- Parsing: a CommonMark-compliant parser with raw HTML disabled at the parser level, then sanitisation of the produced HTML as a second layer, so a single library bypass does not become an XSS.
- Content Security Policy: `default-src 'self'` with no `unsafe-inline`; no inline event handlers and no inline `<style>`.
- File loading: the browser reads the chosen `.md` file locally; the content is never uploaded anywhere.
- Layout: single column with an editor/preview switch below roughly 720 px, side by side above it.
- Tests: unit tests over the renderer and the sanitiser including known XSS vectors; a mobile-viewport end-to-end run; accessible-name and contrast checks.

**Answer needed:** approve option 1, or state which alternative and why.

## 4. Functional questions carried from the scope document

Persistence across reload; whether raw HTML is escaped or sanitised-and-rendered; the maximum file size and the message shown when exceeded; whether export/download is in v1; whether the page must work offline after first load.

None of these is an implementation detail: each changes observable behaviour and therefore the acceptance tests.
