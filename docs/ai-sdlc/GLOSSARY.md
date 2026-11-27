# Glossary — markdown-preview

Product vocabulary. Use these terms consistently in requirements, reviews, tests and conversation; do not introduce a second word for the same concept.

| Term | Meaning in this product |
| :-- | :-- |
| Markdown | The plain-text authoring format the user types or loads. Its exact dialect is CommonMark unless a different level is approved. |
| CommonMark | The specification defining Markdown syntax and its rendering semantics. Its conformance level for v1 is not yet decided. |
| Live preview | Rendered output that updates while the user edits, without a submit or refresh step. |
| Rendered output | The HTML produced from the Markdown and displayed to the reader. |
| Sanitisation | Removing or neutralising parts of the produced HTML that could execute or redirect, applied after parsing. |
| Raw HTML | HTML written directly inside the Markdown source, for example a `<script>` tag or an attribute. Its policy is an open product decision. |
| XSS (cross-site scripting) | Execution of attacker-controlled script in the page as a result of rendering untrusted content. The dominant risk of this product. |
| CSP (Content Security Policy) | Browser-enforced rules limiting what the page may load or execute. |
| Mobile-first | The phone-sized viewport is the primary design target; wider screens are a superset, not the reference case. |
| Viewport threshold | The width at which the layout changes between the stacked phone arrangement and the side-by-side desktop arrangement. |
| `.md` file loading | Opening a Markdown file from the user's device into the editor. Local read only; never uploaded. |
| Draft persistence | Whether the editor content survives a page reload. Open product decision. |
