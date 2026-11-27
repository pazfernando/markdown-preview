# Owner decisions — markdown-preview

Owner: Fernando Paz, Human Product Lead. Evidence: direct instructions relayed from the originating Telegram conversation on 2026-11-26. Quoted rather than paraphrased.

## HD-MDP-01 — functional decisions APPROVED (2026-11-26)

Literal: "si apruebo y me muestras la arquitectura para revisar?"

Decisions approved, closing the five items the scope document left open and the requirements draft carried as DEC-01–DEC-05:

| Item | Approved decision |
| :-- | :-- |
| Raw HTML in Markdown | **Escaped and shown as text.** Raw HTML is not rendered as active markup; a `<script>` or `<img onerror=…>` typed in the source appears as literal text. |
| Maximum file size | **1 MiB** per loaded `.md` file, with the rejection message defined in the requirements. |
| Draft persistence | **None.** The editor holds content in memory only; nothing survives a reload. |
| Export or download | **Not in v1.** |
| Offline operation | **Not guaranteed** after first load. |

This approval does not authorise a repository, publication, deployment, authentication or any external send.

## HD-MDP-02 — architecture APPROVED (2026-11-26)
Literal: "si la apruebo", after being shown option 1 of `REVIEWER-AND-ARCHITECTURE-PROPOSAL.md`.

Approved architecture:

- **Static, client-side only.** TypeScript built with Vite, **no framework**. Editing and preview both run in the browser.
- **Local file reading.** A `.md` file is read locally; its content is never uploaded.
- **Rendering safety by construction.** Markdown parser with raw HTML disabled, plus sanitisation, plus a Content Security Policy. These are structural requirements of the approved design, not optional hardening.
- **Dependencies bundled.** No CDN at runtime.
- **Mobile-first layout.** Alternating editor/preview arrangement on phone widths, side-by-side panels on desktop.
- **Test obligations.** Renderer tests, XSS tests, mobile verification and accessibility checks are part of the approved design.

Explicitly left open by this approval: **the concrete libraries** are to be selected through the team's normal process, not assumed by this record. Choosing a Markdown parser, sanitiser, test runner or CSS approach still requires the usual evidence and, where the choice is consequential, the reviewer's verdict.

Still NOT approved by this record: a repository, a remote, publication, hosting, a domain, deployment, authentication, or any claim that the site is online.

## HD-MDP-04 — Markdown v1 syntax baseline APPROVED (2026-11-26)

Literal: "confirmo" (relayed from the originating Telegram conversation, 2026-11-26), confirming both pending items in one answer.

Guaranteed v1 syntax, as named by the owner:

- Headings
- Paragraphs
- Bold and italic
- Simple lists (nested lists are outside the guaranteed initial scope)
- Block quotes
- Code
- Links
- Images shown as their alternative text, without downloading them

Explicitly outside the guaranteed initial scope: **tables** and **nested lists**. Anything not named above is not guaranteed either.

Recorded honestly, because it matters for the next revision: the owner's list did **not** name the standalone thematic separator (`---`). It therefore stays a labelled design assumption rather than being silently promoted to approved. It is not a blocker.

This decision closes DEC-06. It does not select a parser library, and it does not extend scope to tables, task lists or any other extension.

## HD-MDP-05 — commit author identity APPROVED (2026-11-26)

Same literal answer, "confirmo":

- Author: `Fernando Paz <paz.fernando@gmail.com>`.
- Scope: configured **only** in `/home/pazfernando/projects/markdown-preview`, never globally.
- The Coordinator had previously recorded a proposal of its own; that was withdrawn, and this owner confirmation is what authorises the setting. No commit existed before this approval, so no attribution is retroactively affected.

## Limits

- An approved architecture is not an approved implementation, not independent QA and not acceptance.
- The requirements revision reviewed under the earlier hash remains the reviewed artifact until a new revision incorporating these two decisions is reviewed on its own hash.

## HD-MDP-03 — LOCAL Git repository AUTHORIZED (2026-11-26)

Literal: "ok autorizo" (relayed from the originating Telegram conversation, 2026-11-26).

Authorised:

- Initialise a **local** Git repository at `/home/pazfernando/projects/markdown-preview`.
- Keep the base branch `main` and work on a task branch for this work item.
- Continue implementation **after** the requirements gates are satisfied.

NOT authorised by this decision:

- Any remote, GitHub organisation, repository creation on a provider, credentials, or a push.
- Publication, hosting, a domain, TLS or deployment.
- Skipping, shortening or re-using a review verdict; each new requirements revision still needs its own independent review.
- Any claim that the site is online.

The commit author identity is not invented here: Implementation reuses the verified identity already present in this host's Git configuration and reports what it used.
