# WI-MDP-001 — requirements r4 revision delta

Date: 2026-11-27. Author role: ai-sdlc-requirements. Status: Draft r4; independent review pending. Authority: HD-MDP-07; carry-forward HD-MDP-02/06. No new owner ratification.

## Artifacts and SHA-256

- r3 exact snapshot: `requirements-r3-sha256-0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f.md` — `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f`.
- r4 working artifact: `../requirements.md` — `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde`.
- Unified patch: `requirements-r3-to-r4.patch` — `6c6cbdf2ff46fdf4c7a85e08ae4ac2348a0c9a689ca65366440cd847ac3da2c7`.

## Exhaustive delta

- Operative requirements changed: FR-03 and NF-05, preview-update target only, 300 ms → 500 ms.
- Scenarios changed: MDP-01 and MDP-02, preview-update target only, 300 ms → 500 ms.
- Administrative changes: revision table/status and current r4 authority/approval/documentary-binding overlay. r1–r3 change logs retained. No provenance recount or silent wholesale relabelling: 44 origin IDs = 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED, with HD-MDP-06 approval of the presented 24 items recorded separately.
- All sections 1–11 are exactly equal to r3 after substituting only the four preview-limit occurrences. Therefore all other requirement/scenario bodies, states, seam, 1 MiB ceiling, input/file/failure budgets, security and accessibility criteria are unchanged. Inherited proposal labels are governed by the explicit approval overlay, not a weakening of acceptance.

## Reconstruction (no Git)

From this work-item directory, with standard `patch` and `sha256sum`:

```sh
cp revisions/requirements-r3-sha256-0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f.md /tmp/WI-MDP-001-requirements-r4.md
patch /tmp/WI-MDP-001-requirements-r4.md revisions/requirements-r3-to-r4.patch
sha256sum /tmp/WI-MDP-001-requirements-r4.md requirements.md
cmp /tmp/WI-MDP-001-requirements-r4.md requirements.md
```

Both hashes must equal `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` and cmp must exit 0. Use a fresh temporary destination if the example path is occupied.

## Verification actually performed

- All 11 supplied source hashes and repository-confined resolved paths matched before writing.
- Exact r3 snapshot hash matched the input and its bytes compare equal.
- Unified patch applied successfully to a temporary r3 copy; reconstructed r4 bytes compare exactly equal to requirements.md.
- Full operative-text equality assertion passed after the four substitutions; no sampling.
- All 16 pre-existing product-document files other than requirements.md plus repository AGENTS.md were hash-sealed before editing and rechecked unchanged afterward (listed below).
- No product code, Git operation, runtime test, MCP-backed check, independent review or acceptance performed. Configured MCP omissions prevent claiming MCP-backed work; they did not block local document/hash checks. No model override or descendant dispatch used; execution model identity is not exposed by these checks.

## Open matters and gates

No new product decision is needed for 500 ms. HD-MDP-06 covers only values actually presented in the pinned assumptions artifact, not invented ratification of all fixture details or new browser/conformance guarantees. Retained fixture/feature caveats remain explicit; the reviewer must assess approval coverage without weakening any criterion. N3-01 remains advisory, not silently closed. Current binding supersedes historical absent-AGENTS/Git-state text. Coordinator owns fidelity of owner quotations and supplied branch/HEAD evidence.

Mandatory next gate: ai-sdlc-security must review the exact r4 hash; r3 PASS does not transfer. Corrective coding follows that gate. Independent QA and triggered Security against corrected implementation remain pending. Same-reviewer limitation applies. Human acceptance remains pending; publication/deployment remain unauthorised.

## Preserved input/historical document identities

Paths relative to repository root; requirements r3 identity is separately given above.

| Path | SHA-256 unchanged |
| --- | --- |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/REVIEWER-AND-ARCHITECTURE-PROPOSAL.md` | `6fb2cab3d6c71e8e5a2b65024a144859fff336a1c9a5e804e8ac181768479c12` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `docs/ai-sdlc/work-items/WI-MDP-001/ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` | `1119ad6628670f08e4a238e78d2ab73af8743c5f1c3a63a3217c84c13f98068a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-decisions.md` | `4646043755494f64f46030bdd1fe38e0bbf5dc40bc76cacc154730ebb21c273c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/owner-decisions.md` | `0e9de11dd86404110ab448a0169e886392d0503c3c8af55a700bac0a946a8bef` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r2.md` | `2cc5a75a2d9ead4e813dc07a2195f1261cedc22b707ee4f54797ab2e42a8e1ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r3.md` | `21e2f3d1fdebce61085f8aa82ddb57fc21ed2563a70542b6f212f7dd8f4eff6d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review.md` | `441928a68d4b7d17b62ac5916fa83d32e9b603917a829e13de1ec329f2d162fb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r1-md5-cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58.md` | `cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r2-md5-6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229.md` | `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229` |
