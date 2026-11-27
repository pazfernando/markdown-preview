# Product context — markdown-preview

Routing context for this product. It is a documentary contract consumed by agents, not runtime configuration, and it grants no approval, permission or release authority. Paths are relative to the product root `/home/pazfernando/projects/markdown-preview` and resolve from there, never from an agent working directory.

Product work starts from `PROJECT.md` (execution facts), the selected `work-items/<id>/WORK_ITEM.md` (human scope and selected source revisions), and the functional sources indexed below. A listed source is evidence, not approval. The product is not a Git checkout; repository facts stay deferred until the Human Product Lead reopens that decision.

```json
{
  "schema_version": 1,
  "product": "markdown-preview",
  "domain": "Markdown authoring with live preview and safe HTML rendering in a mobile-first web page",
  "requirements_review": {
    "required": true,
    "agent": "ai-sdlc-security",
    "rationale": "Fernando Paz selected option A on 2026-11-26 after being shown the three reviewer options and their consequences. ai-sdlc-security reviews requirements for this product because untrusted Markdown reaching the DOM is its dominant risk. The accepted limitation is recorded below and is part of the decision, not a later discovery."
  },
  "functional_sources": [
    {
      "path": "docs/ai-sdlc/scope-2026-11-26.md",
      "status": "approved scope statement — human-approved capability list, not an independent standard and not an architecture decision",
      "purpose": "Literal approved scope: the four in-scope capabilities, the exclusions, and the five functional questions still open"
    }
  ],
  "skills": [],
  "glossary": "docs/ai-sdlc/GLOSSARY.md",
  "constraints": "docs/ai-sdlc/PRODUCT_CONSTRAINTS.md"
}
```

## Reviewer decision and its accepted limitation

The Human Product Lead chose option A on 2026-11-26: `ai-sdlc-security` is the independent requirements reviewer for this product.

The limitation he accepted, stated so no later reader mistakes it for a deficiency discovered afterwards: the same agent that reviews these requirements will later perform the security gate on the implementation. That later verdict is therefore **not independent of its own earlier requirements advice**. It is a single reviewer covering two stages, not two independent reviewers. Any final security evidence must say so plainly rather than implying a second independent opinion exists.

This is a requirements-reviewer declaration only. It does not approve the architecture, the open functional questions, a repository, a remote, publication or deployment, and it changes no agent configuration.

## Skills

The `skills` list is deliberately empty and that emptiness is explicit: no installed skill covers Markdown rendering, web front-end behaviour or client-side XSS review for this product. The payment-review skill belongs to another product and must not be borrowed. An empty list blocks no analysis; it means no declared skill may be claimed as available for this product, and the consumer must not substitute an adjacent one.

## Availability evidence (read-only, 2026-11-26)

`ai-sdlc-security` is present in agent configuration and granted to `ai-sdlc-coordinator` in that agent's `subagents.allowAgents`. Its configured model was read as `nan/glm5.3-flash` with fallback `nan/deepseek-v4-flash`; the model actually resolved is reported at each dispatch. No configuration was changed to obtain this evidence.

## Boundaries

Data safety, prohibited external targets and rendering boundaries are owned by `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md`. Team procedure and delivery gates remain in the shared AI-SDLC workspace. Historical reports and hashes, once written, are preserved rather than edited.
