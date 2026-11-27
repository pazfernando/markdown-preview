# WI-MDP-001 — requirements review (markdown-preview)

Review date: 2026-11-26. Reviewer: `ai-sdlc-security` (declared independent requirements reviewer for this product, option A, Human Product Lead decision 2026-11-26). Runtime model observed for this run: `nan/glm5.3-flash`. Status of the reviewed requirements: Draft, 160 lines, pinned to the SHA-256 below.

This document reviews the requirements text only. No implementation, rendering library, framework, hosting decision or conformance certification is claimed, selected or tested here. No executed test exists; all scenarios referenced are unexecuted draft fixtures.

## 1. Inputs and verified hashes

SHA-256 computed by this reviewer over the files on disk before this review:

| File | SHA-256 (verified) |
| --- | --- |
| requirements.md (`/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/work-items/WI-MDP-001/requirements.md`) | `cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58` |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| WORK_ITEM.md (recorded by the reviewer, as instructed) | `0f412cba5afddb0dfacc64fe8c37be9e995a72f3deef7eff035cbff31f9016a7` |

All five task-named hashes matched exactly. Product records additionally read: `docs/ai-sdlc/PROJECT.md` (execution facts; not an approved scope input). Reading was limited to these documents; `REVIEWER-AND-ARCHITECTURE-PROPOSAL.md` was deliberately not used as a review input (unapproved; it supplies no normative rules and the requirements treat it the same way).

## 2. Review plan (as committed before analysis)

Questions reviewed in the assigned order, each appended below as it was answered:

1. **Q1 — Provenance integrity:** are the 5 SOURCED ids genuinely supported by the scope document; is any assumption mislabelled SOURCED; are any DESIGN ASSUMPTION items so fundamental that v1 cannot be built without the owner deciding them first?
2. **Q2 — Rendering safety:** are SEC-01..SEC-08 sufficient to make XSS containment an acceptance criterion rather than advice? Where is the most likely bypass?
3. **Q3 — Testability:** can an independent tester execute MDP-01..MDP-17 without asking the author what was meant? Unobservable expected results, orphan requirements/scenarios.
4. **Q4 — Consistency and boundaries:** contradictions with PRODUCT_CONSTRAINTS.md or GLOSSARY.md, invented capabilities, hidden backend/network/library dependencies.
5. **Q5 — Verdict and the precise corrections list.**

Method: hash verify → read every input in full → cross-check every provisionance claim against the scope's literal text → walk all 43 ids, 17 scenarios and 8 safety criteria → map FR/SEC/NF to scenarios and back → consistent walk against constraints and glossary.

## 3. Scope and explicit limitations of this review

- Document-only review: no commands were run against any implementation (none exists), no rendering library was evaluated, no accessibility or performance measurement was performed. Numeric thresholds are reviewed as testable statements, not ratified values.
- Closed by owner decision, not reopened here: the reviewer selection (`ai-sdlc-security`, option A, 2026-11-26), including its accepted limitation that this agent's later security gate is not independent of its own requirements review. That limitation must also be restated in the later security evidence.
- Still open and treated as open in this review: DEC-01 (persistence + separate syntax/conformance baseline), DEC-02 (raw-HTML policy), DEC-03 (file-size ceiling/messages), DEC-04 (export), DEC-05 (offline). No answer here approves any of them. Where a requirement silently assumes one of these, that is reported as a finding; none was found unlabelled (see Q1).
- Not reviewed: the acquiring simulator (different product, its own reviewer and history). Not claimed: any approval, deployment, hosting, publication or CommonMark conformance certification.
- The product root is not a Git checkout; no repository, branch or commit identity exists, so no revision hashes beyond the file hashes above can exist yet.

## 4. Verdict

**CONDITIONAL.** The requirements draft is structurally sound, honestly provenance-labelled and unusually explicit about what the scope does and does not approve, but the concrete corrections REV-01..REV-04 below are required before it can be considered reviewed with a PASS verdict. The five open product decisions (DEC-01..DEC-05, plus the syntax/conformance baseline) remain Human Product Lead decisions and are prerequisites for construction, not for requirements review.

## 5. Findings

Severity vocabulary: IMPORTANT (must be corrected before PASS), ADVISORY (should be corrected; not blocking PASS on its own).

| ID | Severity | Location | Finding | Evidence | Required correction |
| --- | --- | --- | --- | --- | --- |
| REV-01 | IMPORTANT | requirements.md §1 "Missing inputs/gates" | Stale/false statement of the input state: the paragraph says that "no product context declaration/path/hash, product AGENTS.md, product glossary, declared independent reviewer [or] approved conformance baseline exists in the supplied inputs". For this assigned review the context declaration, glossary, constraints and reviewer declaration all exist with verified hashes; the reviewer question is also already closed by the owner. Only the product AGENTS.md link and the approved conformance baseline are still genuinely absent. | requirements.md §1; PRODUCT_CONTEXT.md, GLOSSARY.md, PRODUCT_CONSTRAINTS.md hashes verified in §1 above; WORK_ITEM.md "Independent domain review" section (decision 2026-11-26). | Replace the stale paragraph with the actual residual gaps (no product AGENTS.md/repository binding, no approved conformance baseline) and state that PRODUCT_CONTEXT.md, GLOSSARY.md, PRODUCT_CONSTRAINTS.md and the reviewer declaration are now supplied, hash-pinned inputs. Do not reopen the reviewer decision. |
| REV-02 | IMPORTANT | SEC-03, SEC-06, SEC-08 | Fail-closed is defined only for failures **before/inside** sanitisation. SEC-08 validates the post-insertion DOM but specifies no reaction when IT detects a violation; SEC-06's trigger list ("throws, times out or returns an invalid result") does not include a post-insertion detection, so breached content has no mandated removal or rollback. In addition, SEC-03's enumerated removal list can be read as exhaustive without an allowlist default, leaving unlisted active document-level constructs (`<base>` (re-targeting of every relative/fragment URL), `<meta http-equiv=refresh/auto>` navigation, DOM-clobbering `id`/`name` attributes) not explicitly covered. | requirements.md §5 SEC-03 "remove or neutralise script elements, executable embeds, inline event-handler attributes, document-controlled styles and active SVG/MathML"; SEC-06 trigger list; SEC-08 "Validate the post-insertion result …" with no failure action. | Make sanitisation removal explicitly allowlist-based (default-deny for any unparsed active construct), name the document-level cases (`<base>`, meta refresh, clobbering `id`/`name`) in SEC-03, and wire post-insertion violation in SEC-08 to the same fail-closed path (clear/re-render, never show unverified output). Shift the scenarios in MDP-16 accordingly. |
| REV-03 | IMPORTANT | FR-19/20/22, MDP-13, MDP-14, MDP-16 | Expected results are not reproducible without an author: those scenarios require an "injected file-read failure", parsing/sanitisation "throws" and "parsing never completes", a "deliberately delayed render A" and a "stub parser returning scripts, …" — but no requirement defines the test seams/hooks these presuppose. An independent tester cannot execute them as written unless the author supplies instrumentation; that contradicts the rule that scenarios must be executable without asking what was meant. | requirements.md §8 MDP-13/14/16 text quoted above; no FR/NF defines instrumentation; §8 header says "UI messages and timers must be inspected independently" but names no injection mechanism. | Add an explicit instrumented-acceptance statement: QA must be able to execute in a test-instrumented build (functionally identical, but with hooks for injected failure/delay/substitution) and spell out which hooks the acceptance tests may assume, without selecting a particular good technology or parser implementation. |
| REV-04 | IMPORTANT | NF-03, NF-04, NF-05 vs MDP-03/10 | Scenario coverage gaps NF-05: the "≤ 1 second for local file processing after the picker returns" belongs to no scenario (MDP-03 asserts replacement only). NF-04: accessible names, one-time status announcements and 4.5:1/3:1 contrast have no scenario (MDP-10 covers only overlap/reachability/paging). NF-03: the 44×44 px hit-area minimum. | requirements.md §6 NF-03/04/05 text; §8 MDP-03/10 content. | Extend the scenarios (or add one) to assert the one-second file-processing time and to declare the a11y/hit-area requirements specifically and independently executable. |
| REV-05 | ADVISORY | SEC-02, MDP-06, MDP-07 | Specific expected results "source text is visible/inert" are derived from the proposed escape policy (SEC-02), which is pending DEC-02. If DEC-02 resolves to "render after sanitisation", those assertions become false as written while the safety invariants (SEC-01/03/05/08) remain. The scenarios already say "under the proposed escape policy" so this is a labeling consideration, not an internal contradiction. | requirements.md §5 SEC-02; §8 MDP-06/07; §10 DEC-02. | Annotate MDP-06/07 (and blocking question 2) that the literal-output assertion applies only if DEC-02 is resolved as escape; on any other resolution, restate the scenario around the invariant assertions only. |
| REV-06 | ADVISORY | FR-17 vs §10/§11 | FR-17 says remaining semantics are "unresolved under DEC-01's associated conformance decision", but §10 shows the syntax/conformance baseline is a separate approval that DEC-01 (persistence) explicitly "does not settle". The cross-reference is misleading that persistence is involved in the syntax decision. | requirements.md FR-17; §10 DEC-01 row ("Separately, approve a syntax/conformance baseline … persistence does not settle it"). | Refer to the FR-09–17 syntax baseline as its own owner decision (e.g., a DEC-06 or as an explicit branch in §10/blocking question 2) and remove the DEC-01 link. |
| REV-07 | ADVISORY | FR-01, FR-02 | The SOURCED labels are sound, but the wording "typing, deletion and paste" (FR-01) and "separate rendered preview" (FR-02) includes a light refinement of the scope's "Markdown editor with live preview" wording. Acceptable as a plain reading; recorded here for the originator's awareness only, no correction mandatory for PASS. | requirements.md FR-01/FR-02; scope items "What that approves" 3. | Optional: no change needed; do not add a narrower SOURCED claim than the scope text covers in any later revision. |

## 6. Answers

(Appended below per question, in the assigned order.)

## 6.1 Q1 — Provenance integrity

**Answer: yes for the five SOURCED labels, with two documented refinements (REV-07); the assumption/decision labelling is complete and honest; one stale status paragraph was found (REV-01). No requirement silently assumes an open decision. Yes, both the labels are sufficiently supporting, and the open decisions are surfaced rather than assumed.**

1. Sources check. All five SOURCED ids map to the literal scope text:
   - FR-01 ← "What that approves" item 3 (Markdown editor).
   - FR-02 ← item 3 (live preview, "without a separate submit step").
   - FR-05 ← item 4 (local `.md` loading).
   - SEC-01 ← item 5 ("must not execute attacker-controlled script, whether it arrives through the editor or through a loaded file").
   - NF-01 ← item 1 (mobile-first; desktop as superset).
   The count is internally consistent: 43 ids = FR-01–22 (22) + SEC-01–08 (8) + NF-01–08 (8) + DEC-01–05 (5); 5 SOURCED + 33 DESIGN ASSUMPTION (19 FR + 7 SEC + 7 NF) + 5 UNRESOLVED; the row "FR-03–04, FR-06–22" has exactly 19 ids. The high assumption count matches the LOW width of the approved scope (four capabilities) as the originator itself recorded.
2. Mislabelled as SOURCED? Nothing substantive. Two refinements exist inside the SOURCED wording (REV-07): "typing, deletion and paste" and "separate preview surface". These are plain-word readings of "Markdown editor with live preview" and not new capabilities; the provenance table itself states "SOURCED means only the stated high-level capability", which keeps the distinction honest. Not a PASS-blocking correction.
3. Fundamental decisions blocking construction? Yes, and the draft already surfaces each:
   - The FR-09–17 syntax baseline / CommonMark conformance level: without an approval, no observable renderer behaviour is final and implementation cannot begin.
   - DEC-02 raw-HTML policy (§10) — SEC-02's proposed escape is explicitly a proposal.
   - DEC-03 1 MiB ceiling and FR-07/18 messages, which FR-03/04/NF-05 also depend on.
   - DEC-01 persistence — NF-07 and MDP-17 depend on it.
   - DEC-05 offline — NF-08 and MDP-17 depend on it.
   All five are mapped in §10 and blocking questions 2–3 of the requirements themselves. No silently assumed outcome was found: each proposal that touches a pending DEC identifies the DEC and states it is a proposal. DEC-04 (export) is consistently excluded from the requirements list and from error/state tables.
4. The single provenance-adjacent finding is REV-01's stale §1 paragraph, a statement about the review input state, not about requirements provenance.

## 6.2 Q2 — Rendering safety (SEC-01..SEC-08)

**Answer: the set is sufficient to make XSS containment an acceptance criterion rather than advice, with one named gap (REV-02) that is the most likely route for a real bypass: the fail-closed path is not wired to post-insertion detection, and SEC-03's removal list is not declared allowlist-complete.**

What the set already prescribes as testable acceptance, not advice:
- **Placement:** SEC-05 requires a sanitisation boundary on every output path after parsing and before any active-DOM insertion, explicitly forbidding sanitise-after-insert, with instrumented-insertion evidence.
- **Fail-closed:** SEC-06 requires thrown/timed-out/invalid results to fall back to FR-20's cleared preview and retained text instead of displaying unverified output.
- **URL schemes:** SEC-04 restricts actionable destinations to absolute HTTP/HTTPS and same-document fragments, requires checking the decoded, normalised destination against case/whitespace/entity obfuscation, and preserves readable text.
- **No automatic fetches:** SEC-07 forbids content-initiated requests, navigation, forms, frames, and media/style fetches, verified with a request monitor, while distinguishing intended user-activated links.
- **Post-insertion validation:** SEC-08 requires validation after browser DOM normalisation with sentinel-execution count zero and structural invariants, so parser misbehaviour cannot relax the boundary (SEC-05/SEC-01). SEC-03 subjects parser output itself to the same treatment; SEC-02 pins the proposed raw-HTML policy while keeping safety independent of DEC-02.
- **Verification hooks:** MDP-06/07/08 exercise typed, pasted and file-loaded vectors; MDP-16 exercises a hostile parser-output fixture; NF-06 supplies the canary/network-monitor regime. Together they make containment measurable: a verdict can point at observed sentinel counts and monitor output.

The gap that would most likely let a real bypass through (REV-02):
- **Mutation/parse-context divergence:** HTML that sanitises cleanly as the sanitizer sees it (as a string or in one parsing context) may reparse into an executable construct when assigned into the live page — namespace switching via SVG/MathML, `<template>`/`<noscript>` content differences, attribute-value mutations. The document already bans active SVG/MathML and requires post-insertion checking, so detection exists; what is missing is the mandated reaction. SEC-06 fails closed only for "throws, times out or returns an invalid result" — a sanitiser that *succeeds* while the inserted result still violates the invariant is not inside that trigger, so the specification leaves breached content rendered rather than cleared. The correction is to wire SEC-08 detection into the SEC-06/FR-20 fail-closed path (clear the render, never keep a detected-violation subtree).
- **Allowlist incompleteness:** the SEC-03 list can be read as a closed enumeration of threat classes. Unbounded constructors that survive such a list include `<base>` (re-targets every relative and even fragment URL, converting SEC-04-cleared fragment links into attacker-controlled navigation targets), `<meta http-equiv=refresh>` (navigation not normally associated with "executable embeds"), and DOM-clobbering `id`/`name` attributes (not script/handler/URL, but capable of re-routing document-object references). The correction is to state that any element/attribute not explicitly allowed is removed by default, and to name these classes.

## 6.3 Q3 — Testability of MDP-01..MDP-17

**Answer: yes, with named exceptions. All scenarios except MDP-13, MDP-14 and MDP-16 are executable as written; three scenarios depend on test seams that the revision does not define (REV-03), and three requirements lack full scenario coverage (REV-04). No scenario orphans an undefined requirement, except the coverage gaps.**

1. Scenarios that execute as written: MDP-01 (timed heading render), MDP-02 (fixture-sized paste), MDP-03 (BOM/case suffix), MDP-04 (C3 28), MDP-05 (1 MiB+1 rejection), MDP-08 (clicked link), MDP-09 (empty), MDP-10 (reachable layout at 320 px/200 %), MDP-11 (cancel), MDP-12 (full baseline + unmatched backtick), MDP-15 (wrong extension), MDP-17 (canary, reload, offline-open-page). Each asserts an observable outcome with a named instrument (sentinel, monitor, DOM inspection, screen reader not needed here). REV-05 flags the MDP-06/07 visual assertion as dependent on DEC-02, but the invariants themselves are observable.
2. MDP-06/07 invariants are observable (sentinel count, absent handler, absent request). Their "source text visible/inert" assertions are policy-dependent (REV-05).
3. MDP-13/14/16 are the testability exceptions (REV-03): "injected file-read failure", "parsing or sanitisation throws", "parsing never completes", "deliberately delayed render A" and a "stub parser" all presuppose failure/delay/substitution hooks that no FR/NF requires and that no scenario defines. Since these are directly failure-path scenarios, whose whole value is that an independent tester can force the failing condition, without a defined seam the expected result is not repeatable and the scenarios lapse into asking the author for a test hook — exactly what the task defines as a defect here.
4. Orphan checks (each scenario traced to its requirement): MDP-01→FR-01/02/03/09; MDP-02→FR-03/04 (the 1 MiB fixture is pending DEC-03, so ceiling-dependent, correctly flagged); MDP-03→FR-05/06/07/08; MDP-04→FR-07; MDP-05→FR-18; MDP-06→SEC-01/02/03/05/08; MDP-07→SEC-01/03/07; MDP-08→SEC-04/08; MDP-09→FR-16; MDP-10→NF-01/02/03 (partial, see gap); MDP-11→FR-21; MDP-12→FR-09–15/17; MDP-13→FR-19/20/22/SEC-06; MDP-14→FR-22; MDP-15→FR-06; MDP-16→SEC-03–08; MDP-17→NF-06/07/08. All 17 scenarios are anchored.
5. Requirement-to-scenario gaps (REV-04): NF-05's "local file processing after picker return completes within 1 second" belongs to no scenario; NF-04's accessible-name distinctness, one-time status announcement and contrast measures, and NF-03's 44×44 hit-area minimum have no dedicated assertion (MDP-10 covers reachability/overflow/overlap/trap only). MDP-13 covers FR-19/20/22 but not the §7 state-table wording about what "reading/validating" shows for the state transition "Opening file…", which is visible behaviour a scenario should assert.
6. No scenario asserts something no requirement states: every scenario's assertion traces to an FR/SEC/NF requirement or to a §7 state-table entry.

## 6.4 Q4 — Consistency and boundaries

**Answer: no contradiction with PRODUCT_CONSTRAINTS.md or GLOSSARY.md was found; nothing invents a capability outside the approved scope or quietly requires a backend, a network call or a library decision. Three boundary notes are recorded.**

1. Constraints cross-check: PRODUCT_CONSTRAINTS.md's data-safety rules (content never leaves the device; synthetic-only fixtures; no secrets) are mirrored by NF-06 and §8's canary mechanics; its rendering boundaries (no surviving script/handlers/schemes; no `unsafe-inline` CSP requirement; product-owned even if the parser misbehaves) are mirrored by SEC-01/03/04 and the MDP-16 "parser misbehaviour never relaxes SEC-01" wording; its scope boundaries (no backend, no database, no server-side rendering, no sharing/collaboration/accounts) match exclusions in §1 and the absence of any such requirement. GLOSSARY.md terms are used consistently: sanitisation "applied after parsing" matches SEC-05; the glossary statement that the dialect is CommonMark "unless a different level is approved" is compatible with the requirements' own statement that FR-09–17 are fixtures, not a conformance claim.
2. Boundary note 1 (accepted, no defect): the requirements never mention CSP. PRODUCT_CONSTRAINTS.md only forbids a design that *requires* `unsafe-inline`; it does not obligate a CSP criterion in requirements. Nothing in the text implies inline reliance, so this is not contradiction or a gap in v1 scope. When SEC review is later commissioned for the implementation, CSP is the natural place to verify this constraint, and the absence of a requirements-level CSP criterion should not be read as an exemption from it.
3. Boundary note 2 (REV-03-adjacent): MDP-16's "stub parser" is the only requirements text that presupposes a system seam (that the parser can be substituted in a test build). It does not require any library choice — no library, framework, bundler or version is named anywhere, and constraint compliance does not require one — but it does make the substitution seam a de-facto acceptance-test dependency, which belongs in REV-03's instrumentation statement rather than an architecture decision.
4. Boundary note 3: nothing in the requirements performs or assumes an external effect: FR-15/SEC-07/NF-06 make not-initiating requests part of the specification; the network's only permitted use is page assets plus a user-activated, referrer-clean navigation link (SEC-07/NF-06, consistent with the constraints' no-upload and no-third-party-runtime rules). No backend, server-side render, database, account, sharing, publication, hosting, domain or deployment is required or implied anywhere; the browser file-selection dialog and local file read are the whole I/O surface besides page assets.

## 6.5 Q5 — Verdict and corrections required before PASS

**Answer: CONDITIONAL.** See §4. The verdict is decided by the requirement's own quality, not by the open product decisions: the draft already labels every pending decision and does not assume an answer, so the review gate clears when the following documentation corrections are made and re-reviewed; construction separately remains blocked by the Human Product Lead's pending decisions and the architecture/repository gates.

Corrections required before (a revised requirements.md can) be considered reviewed with PASS:
1. **C1 (REV-01):** correct §1's stale missing-inputs paragraph so it names the current absences (product AGENTS.md/repository binding; approved syntax/conformance baseline) and acknowledges PRODUCT_CONTEXT.md, GLOSSARY.md, PRODUCT_CONSTRAINTS.md and the closed reviewer decision as supplied inputs.
2. **C2 (REV-02):** wire any SEC-08 post-insertion violation into the SEC-06/FR-20 fail-closed reaction (clear render, never keep detected-violation output), and change SEC-03 to an explicit allowlist default that also names `base`, `meta refresh` and `id`/`name` clobbering. Adjust MDP-16 to cover a `<base>`/meta-refresh/clobbering fixture and confirm the post-insertion clear behaviour.
3. **C3 (REV-03):** define the instrumented-acceptance seam (what failure/delay/substitution hooks an independent test build may assume for MDP-13/14/16 and FR-19/20/22) so the scenarios are executable without asking the author.
4. **C4 (REV-04):** add scenario assertions for NF-05's 1-second file-processing time, NF-04's accessible names/one-time announcements/contrast measures, and NF-03's 44×44 hit-area minimum.
5. **C5 (REV-05, could ride along with C1/C2 – advisory):** annotate MDP-06/07 that the visible-literal-source assertion is valid only under the DEC-02 escape resolution.
6. **C6 (REV-06, advisory):** unhook FR-17's cross-reference from DEC-01 and point the syntax-baseline decision at its own slot (§10/blocking question 2, e.g. a distinct DEC id).

REV-07 is noted, no correction mandatory.

Per contract, any corrected revision requires renewed independent review because review is pinned to the exact revision; those corrections require a new dispatch with the rehashed requirements.md and the same scope/source context. Do not reopen blocking question 1, which the owner already answered on 2026-11-26.

## 7. Explicitly unverified items

- No test was executed anywhere in this review; every scenario above is an unexecuted draft. No accessibility, performance, zoom or contrast measurement was made.
- The product root is not a Git checkout (verified by listing: no `.git` directory), so no branch, base, commit or remote identity exists to verify. No Git or provider operation was performed by this reviewer.
- PRODUCT_CONTEXT.md's availability evidence about this agent (`subagents.allowAgents`, configured model/fallback) is accepted as documentation; it was not independently re-verified against the agent configuration in this run.
- `REVIEWER-AND-ARCHITECTURE-PROPOSAL.md` was deliberately not read, and was not used as a review input or as approval evidence; it remains unapproved by this review either way.
- Whether the severity thresholds in NF-02/04/05 (zoom, contrast, CPU-throttling metrics, 300/100 ms/1 s targets) are actually achievable is unknown from a document review; they are evaluated only for testability.
- The SEC-01..08 correction in REV-02 describes threat classes (mutation divergence, `base`/meta refresh, clobbering) as design risk, not as executed exploit evidence; no library or sanitiser is named, so no library-specific bypass is asserted.
- No claim is made about CommonMark conformance, deployment, hosting, publication or regulatory compliance, and none may be inferred from this document.

## 8. Residual owner questions (decisions still open for the Human Product Lead)

These do not block correcting the requirements document, but they do block construction; they are restated here so nothing is lost from blocking questions 1–3 and §10 of the requirements draft:
1. Approve the DEC-02 raw-HTML policy (proposed: escape as text) — decides SEC-02's final wording and MDP-06/07's expected visuals.
2. Approve the DEC-03 1 MiB ceiling with FR-07/18 messages — decides FR-03/04/18, NF-05 and MDP-02/05's fixtures.
3. Approve the DEC-01 persistence answer (proposed: memory-only) and separately approve the FR-09–17 syntax fixture baseline/conformance level for v1 (REV-06 keeps these two apart).
4. Decide DEC-04 (export) — no export requirement exists until this is answered "yes", in which case new requirements plus renewed review are needed.
5. Decide DEC-05 (offline after first load) — proposed baseline retains open-page capability only.
6. Confirm the instrumented-acceptance seam (C3) as an owner-level understanding of what QA may assume, since it shapes the architecture's observable test surface without selecting technology.

