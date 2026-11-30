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

## HD-MDP-06 — 24 design assumptions APPROVED, implementation ordered (2026-11-27)

Literal: "ok aprobados los supuestos,,, a codificar!" (relayed from the originating conversation).

Approved artifact: `ASSUMPTIONS-FOR-APPROVAL.md`, SHA-256 `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7`. The file was restored to exactly those bytes before this record was written, because two wording corrections had been applied after the hash was reported to the owner. The approved values were never altered by those corrections.

Approved as presented, therefore including the two behaviours that were flagged for attention:
- **FR-08:** a successfully validated file replaces the editor content atomically, with **no overwrite confirmation**.
- **NF-08:** with the page already open and connectivity lost, the current text is retained and editing, preview and local file loading continue.

Explicitly NOT included in this approval, so it cannot be claimed later:
- No confirmation step was added before replacing editor content.
- The offline behaviour was not narrowed back to the minimum.
- No numeric target in the document was changed.

This approval satisfies the independent review's condition 2 for revision 3 and authorises implementation of the approved scope. It does not authorise a remote, push, publication, hosting or deployment, and it does not convert the requirements document from Draft: revision 3 keeps its PASS, and a later revision may fold these approvals in.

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

## HD-MDP-07 — performance correction and verification AUTHORIZED (2026-11-27)

Literal instruction from Fernando Paz: "ok aumenta a 500ms y corrige la falla y completa las verificaciones".

The preview-update acceptance target changes from 300 ms to 500 ms. Correct the observed large-input rendering failures and complete independent QA and Security verification. All other approved criteria remain unchanged: 1 MiB support, the 100 ms input-display budget, the 1 second file-processing budget, the 2 second fail-closed recovery deadline, the mandated CPU-throttled profile, safety protections and accessibility obligations. No reduced ceiling or fallback that weakens acceptance is authorized. Carry forward HD-MDP-02 and HD-MDP-06; routine correction within that architecture needs no repeated approval. A materially different architecture or reduced scope still needs human decision.

New requirements bytes require independent review before coding. No publication, remote, push, hosting, login or deployment is authorized. Human acceptance remains pending.


## HD-MDP-08 — maximum supported size revised to 512 KiB (2026-11-27)

Fernando Paz's literal instruction: “parece que 1MB para un markdown es mucho... soportemos maximo 512kb, y con eso vuelve a procesar”.

The Coordinator stated the interpretation to Fernando: 512 KiB = 524,288 bytes. This supersedes the 1 MiB ceiling in HD-MDP-01/06/07 and specifically HD-MDP-07's prohibition on reducing that ceiling. Reprocess requirements, correction and independent verification at the new ceiling. All other criteria remain unchanged: preview 500 ms, input display 100 ms, file processing 1 second, fail-closed 2 seconds, mandated throttled mobile profile, semantics, security and accessibility. A smaller ceiling is not performance evidence. No architecture redesign or exception to these remaining budgets is approved.

Preserve historical approved artifacts as point-in-time evidence. Renew independent requirements review before changing application code. Local scoped correction and commits on the existing task branch remain authorized; no remote, push, login, publication or deployment. Human acceptance remains pending.


## HD-MDP-09 — requirements review model recovery (2026-11-27)

Fernando Paz answered “si” to the explicit proposal to use DeepSeek V4 Flash for this recovery of the requirements r5 review, retaining ai-sdlc-security and all criteria. Use `nan/deepseek-v4-flash` for this attempt only; no silent model substitution is authorized. If unavailable or incompatible, report the actual runtime blocker. This is not a standing model change, requirements approval, performance exception or publication authority. Continue the previously authorized 512 KiB correction and independent verification after the reviewed gate passes.


## HD-MDP-10 — redesign proposal preparation AUTHORIZED, construction NOT authorized (2026-11-27)

Literal: Fernando Paz answered **“yes”** to preparing an editor/live-preview redesign proposal, and **“no”** to implementing it.

Authorized by this decision:

- Prepare `docs/ai-sdlc/work-items/WI-MDP-001/redesign-proposal.md` as a design-only document.
- Compare bounded options for the unchanged criteria: maximum 524,288 bytes, preview 500 ms, editor display 100 ms, file load 1 s and fail-closed 2 s at 375 × 812 with 4× CPU throttling.
- Record the exact approval question for any later prototype, plus a future prototype/QA/Security acceptance plan.

Explicitly NOT authorized by this decision:

- Production code or test changes, prototypes, prototype dependencies, benchmarks, architecture acceptance or any revised/reduced criterion.
- Replacement of DOMPurify at runtime, or any claim that a token-to-DOM renderer is approved.
- Any remote, push, PR, login, publication, hosting or deployment.
- Any acceptance of the current implementation or of a future design.

This decision changes no requirement, no approved architecture (HD-MDP-02 remains in force for the current implementation) and no verification gate. A later owner answer is required before any prototype or construction.


## HD-MDP-11 — maximum size reduced to 256 KiB, prototypes NOT AUTHORIZED (2026-11-27)

Literal instruction from Fernando Paz:

> "baja a 256kb no hagas prototipos, cambia la implementacion con ese parametro... ademas no entiendo para que quieres tener prototipos ....cual es tu razonamiento?"

Interpretation stated to Fernando before execution and recorded here: **256 KiB = 262,144 bytes**, using the same KiB convention already recorded in HD-MDP-08 (512 KiB = 524,288 bytes). It governs loaded-file byte counting and every size boundary or fixture.

What this decision authorizes and changes:

- Reduce the maximum loaded `.md` size from 524,288 bytes (HD-MDP-08) to **262,144 bytes inclusive**, measured in raw bytes before decoding, with the rejection message reworded accordingly in the next requirements revision.
- Change the **existing implementation only** with that parameter: no prototype, no redesign, no new architecture and no alternative renderer.
- All other criteria remain unchanged: preview 500 ms, input-to-editor display 100 ms, file processing 1 s, fail-closed 2 s, the mandated 375 × 812 viewport with 4× CPU throttling, document semantics, security protections and accessibility obligations. A smaller ceiling is not evidence that those budgets pass.
- Requirements revision r6 (ceiling only) must be reviewed independently by the declared reviewer `ai-sdlc-security` on its exact hash before any application code changes. The r5 PASS remains bound only to `bc6d6b6f…f74037`; it does not certify 262,144-byte fixtures or measurements.

Explicitly closed by this decision:

- The prototype/redesign approval question labelled HD-MDP-11 in `redesign-proposal.md` (SHA-256 `00fbfa30…dcb7`) is answered **"no"**. The prototype request is **NOT AUTHORIZED**. HD-MDP-10 remains a historical design-only record; nothing in it is constructed, benchmarked or added as a dependency.
- No architecture change, dependency, reduced-scope exception, criteria change other than the ceiling, or fallback that weakens acceptance.

Reasoning given to Fernando, recorded so the question is not left implicit: the r5/r6 developer measurements showed the unchanged budgets missed even at 524,288 bytes (mostly-unique-block preview 849–1,031 ms and editor display above 100 ms), and the existing memoised path had already been tuned. A bounded prototype was proposed only to test, cheaply and outside production code, whether a windowed or incremental design could meet those budgets before committing to one. It was never requested as a deliverable, feasibility was never claimed, and no prototype was built. With the ceiling reduced and prototypes closed, the work returns to the existing implementation and a measured 256 KiB correction.

Not authorized by this record: remote, push, PR, login, publication, hosting, deployment, human acceptance, substitution for QA or Security evidence, or any claim that the implementation meets the unchanged budgets.


## HD-MDP-12 — editor response budget 500 ms (2026-11-27)

Fernando Paz: “aumento a 500ms el tiempo y continua”. Coordinator interpretation stated before execution: increase input-to-editor display from 100 ms to 500 ms; preview already has 500 ms and retains it. Retain 256 KiB (262,144 raw bytes), 1 s file processing, 2 s fail-closed, mobile/4x CPU profile and all semantics/security/accessibility protections. Existing architecture only; no prototype or redesign. Continue requirements revision, independent review, implementation/test alignment and independent QA/Security. No remote, publication or deployment. Mostly-unique preview failure is not waived; historical timing evidence is not retroactively certified.


## HD-MDP-13 — preview budget 2 seconds (2026-11-27)

Fernando Paz's literal instruction: “aumenta a 2 segundos”. The Coordinator stated the contextual interpretation before execution: increase the live-preview acceptance budget from 500 ms to 2,000 ms, the outstanding performance failure. Editor display remains 500 ms, ceiling 262,144 raw bytes, file processing 1 s, fail-closed 2 s, mandated viewport/CPU profile and all semantics/security/accessibility unchanged. No prototype, redesign, sanitizer replacement or deployment authorized. Continue bounded requirements revision and independent review before test/implementation alignment and independent QA/Security. Equal preview and fail-closed budgets do not waive either criterion or certify historical results.


## HD-MDP-14 — r8 requirements review model recovery (2026-11-27)

Fernando Paz answered “si” to using DeepSeek V4 Flash for another attempt at the r8 requirements review. Authorize nan/deepseek-v4-flash for this recovery only, retaining ai-sdlc-security, all criteria and independent-review obligations. No standing default change or silent model substitution; if unavailable, report the blocker. No prototype/redesign, publication or deployment.

## HD-MDP-15 — r9 QA and Security report recovery model (2026-11-28)
Fernando Paz explicitly answered “si autorizo” to using DeepSeek V4 Flash to recover both missing r9 reports, QA and implementation Security. Authorize nan/deepseek-v4-flash for one recovery attempt per existing specialist only. Preserve captured evidence and unchanged criteria: 262,144 bytes, preview 2,000 ms, editor 500 ms, file 1 s, fail-closed 2 s. No standing default change; no silent substitute if unavailable. No prototype, redesign, source changes, publication, deployment or acceptance authorized.

## HD-MDP-16 — failure-state deadline 5 seconds (2026-11-28)
Fernando Paz: “pon a 5 segundos , quiero que ya salgamos de ese pantano”. Context: Security S9-01 reports failure-state surfacing at 2.10 s vs 2 s. Coordinator interpretation explicitly stated before action: increase only the fail-closed failure-state deadline to 5,000 ms. Preview success remains 2,000 ms; editor display 500 ms; maximum 262,144 raw bytes; file processing 1 s and all security, semantics, accessibility criteria remain. Continue bounded existing-implementation adjustment and independent verification. No prototype, redesign, dependency/sanitizer replacement, publication, deployment, waiver of other findings or acceptance authorized. Historical FAIL reports remain point-in-time records. Requirements must distinguish preview success deadline from failure-state deadline; no success after 2,000 ms is newly authorized by this instruction.

## HD-MDP-17 — human acceptance of the verified local version (2026-11-28)
Fernando Paz explicitly answered “si acepto” to the Coordinator's question accepting the local version with its disclosed limitations. Acceptance binds code a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc, implementation evidence addae4bf778e45613196e23c05ae6bbed7069f1a, requirements r9 9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e, QA PASS qa-report-r10.md (SHA-256 fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b), and Security PASS security-review-implementation-r10.md (SHA-256 4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498). Report hashes independently reproduced at acceptance recording.
Scope: maximum 262,144 raw bytes; preview success 2,000 ms; editor display 500 ms; failure state 5,000 ms. Local-only environment and disclosed verification limitations/advisories remain as documented in the r10 completion checkpoint and specialist reports, including single host/Chromium, instrumented browser builds, simulated accessibility checks and the same-reviewer limitation.
Status: ACCEPTED LOCAL VERSION. No active work or pending acceptance decision. Acceptance does not authorize publication, hosting, push, PR, merge, deployment or changes to architecture/dependencies. Not deployed. No Git operations or commits performed to record this acceptance.
