# Requirements change r9 — WI-MDP-001

Requirements gate only; Draft r9. Authority HD-MDP-16 and Coordinator current-input rebind. Observed model `gpt-6.1-sol` (sessions_list), no override. No Git/provider, code/test changes, installs, external actions or independent QA/Security execution. MCP incomplete by policy; no MCP-backed work claimed.

## Bounded change

Administrative revision row/status and r9 precedence overlay; exactly two operative substitutions: FR-20 no-completion bound 2 → 5 seconds and MDP-13 failure-state appearance 2 → 5 seconds. Sections 1–11 byte-compared against r8 after exactly these substitutions. Everything else is byte-identical. Historical overlays retained unchanged and explicitly superseded where conflicting. Preview success 2,000 ms, editor 500 ms, file 1 s, ceiling 262,144 raw bytes inclusive, immediate violation clearing and all other criteria unchanged. No success after 2,000 ms newly authorized. Early rejection at approximately 1,995 ms, display measurement and mandatory coverage gaps remain unwaived. No invented remedy or rule and no historical recertification. Same-reviewer limitation retained; independent exact-r9 review by ai-sdlc-security remains next gate.

## Input identities verified before writes

| File | SHA-256 |
| --- | --- |
| `requirements.md` (work-item-relative) | `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` |
| `WORK_ITEM.md` (work-item-relative) | `8241c836ab99a18580fff6eee6f73b2529eda5cbd9f8d0ac55157fea2a7dd147` |
| `qa-report-r9.md` (work-item-relative) | `bb71c3fe046d19028cd91d901e5ece67775659240f61d450b17ef7021131e6e5` |
| `owner-decisions.md` (work-item-relative) | `5d115cea8bd5c6cf4ade418acf0487c57c6c0095f62f69dd3eb505ca0f2eed38` |
| `security-review-implementation-r9.md` (work-item-relative) | `ff42a6f6317667b1403ef64fb1477f8c750f2a29529b9aff67974617f4b6f5bf` |
| `requirements-review-r8.md` (work-item-relative) | `3e3906979f7d53f96068151c6df6a51b600458b565ec66f66cda9fa98a821da0` |
| `AGENTS.md` (repository-relative) | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `docs/ai-sdlc/PROJECT.md` (repository-relative) | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` (repository-relative) | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/GLOSSARY.md` (repository-relative) | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` (repository-relative) | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/scope-2026-11-26.md` (repository-relative) | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |

Implementation-attested branch `feat/wi-mdp-001`, code `ae274c5e32c32ad8bbb70a36693d2798876f6553`, evidence HEAD `d4f95850d50739961d6b879160d4ca5ffec7ea41`; no independent Git assertion.

## Outputs and reversible reconstruction

- requirements.md r9 SHA-256: `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`.
- `revisions/requirements-r8-sha256-d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245.md` SHA-256: `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` (byte-identical r8).
- Embedded unified-diff SHA-256 (UTF-8, includes final newline): `4340ed825b3e573ce122b5e03d603971079dcb1a41267d97d85eb2f171facdfd`.

Extract fenced diff verbatim to delta.patch in a scratch directory outside the checkout. Copy r8 snapshot there as requirements.md; run `patch --batch -p0 -i delta.patch` and compare to r9 hash above. Run `patch --batch -R -p0 -i delta.patch` and compare to r8 hash. Both directions actually executed successfully on scratch copies and compared byte-for-byte. Never apply to sealed historical documents.

## Exact unified diff

```diff
--- requirements.md
+++ requirements.md
@@ -9,9 +9,28 @@
 | r5 | 2026-11-27 | Independently reviewed PASS (requirements-review-r5.md) | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
 | r6 | 2026-11-27 | Independently reviewed PASS (requirements-review-r6.md) | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
 | r7 | 2026-11-27 | Independently reviewed PASS (requirements-review-r7.md) | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` |
-| r8 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
-
-Status: **Draft r8**. r7's PASS binds only to `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`, not r8. Renewed independent requirements review by `ai-sdlc-security` on the exact r8 hash is required before corrective coding or test alignment.
+| r8 | 2026-11-27 | Independently reviewed PASS (requirements-review-r8.md; r8 only) | `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` |
+| r9 | 2026-11-28 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
+
+Status: **Draft r9**. r8's PASS binds only to `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`, not r9. Renewed independent requirements review by `ai-sdlc-security` on the exact r9 hash is required before corrective coding or test alignment.
+
+### Revision 9 — current authority and bounded delta
+
+HD-MDP-16 in [owner-decisions.md](owner-decisions.md) records Fernando Paz's literal “pon a 5 segundos , quiero que ya salgamos de ese pantano”. The Coordinator explicitly interpreted this before action as increasing ONLY the fail-closed failure-state deadline from 2,000 to **5,000 ms (5 seconds)**. FR-20 and MDP-13 carry the two operative substitutions. HD-MDP-16 is SOURCED authority for this parameter; inherited provenance/approval labels and counts otherwise remain unchanged.
+
+**Separate obligations:** successful latest preview remains due within **2,000 ms from the last input event** (FR-03/NF-05/MDP-01/02); failure-state surfacing is due within **5,000 ms on its own render-start → failure-state clock** (FR-20/SEC-06/08, MDP-13). No success after 2,000 ms is newly authorized. The longer failure-state budget is not a preview grace interval, delayed-success permission or safety bypass. Detected-violation output still clears immediately, never retained hidden. Sanitisation, zero execution, currentness, retained editor text, failure message and Retry remain required. Failure output is not successful preview.
+
+Unchanged: editor display **500 ms**; ceiling **256 KiB = 262,144 raw bytes inclusive**, file rejection at 262,145 bytes with raw-byte/BOM counting; file validation/decoding and editor replacement **1 second** after picker return; complete text and matching semantic output without truncation/omissions; mostly-unique/repeated fixtures, typing/input/paste and 20-edit coverage; Chromium clean profile, 375 × 812 CSS px, 4× CPU throttling, recorded CPU/browser versions and loaded assets. All other semantics, security, accessibility, states and acceptance-seam obligations remain unchanged. Typed/pasted over-ceiling behaviour remains unspecified.
+
+Final QA r9 records early watchdog rejection of a render released at approximately 1,995 ms; this success-side finding remains unwaived. Editor-display measurement and mandatory coverage gaps remain unresolved and unwaived. Security S9-01 and all QA/Security findings remain point-in-time evidence, not retroactively reclassified by this parameter change. No new acceptance rule, proxy, tolerance or implementation remedy is invented here. No historical result is recertified; new independent verification must bind exact implementation/environment identities and separate clocks.
+
+Existing architecture and HD-MDP-02/06 approvals carry forward subject only to approved parameter supersessions. No prototype, redesign, dependency/sanitizer replacement, code/test edit, Git or `.git` access, provider operation, external action, install, delegation or model override is authorized here. Independent exact-r9 requirements review by `ai-sdlc-security` is next, then bounded implementation alignment, renewed independent QA/triggered implementation Security and human acceptance. Same-reviewer limitation remains: implementation Security is not independent of its own earlier requirements advice. No missing owner decision blocks this bounded draft. Context explicitly declares skills `[]`.
+
+Current documentary binding: root `/home/pazfernando/projects/markdown-preview`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`. Coordinator-rebound inputs: `requirements.md` SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`; `WORK_ITEM.md` SHA-256 `8241c836ab99a18580fff6eee6f73b2529eda5cbd9f8d0ac55157fea2a7dd147`; `qa-report-r9.md` SHA-256 `bb71c3fe046d19028cd91d901e5ece67775659240f61d450b17ef7021131e6e5`; `owner-decisions.md` SHA-256 `5d115cea8bd5c6cf4ade418acf0487c57c6c0095f62f69dd3eb505ca0f2eed38`; `security-review-implementation-r9.md` SHA-256 `ff42a6f6317667b1403ef64fb1477f8c750f2a29529b9aff67974617f4b6f5bf`; `requirements-review-r8.md` SHA-256 `3e3906979f7d53f96068151c6df6a51b600458b565ec66f66cda9fa98a821da0`. Final QA supersedes the interim hash, not its FAIL verdict. Implementation-attested branch `feat/wi-mdp-001`, code `ae274c5e32c32ad8bbb70a36693d2798876f6553`, evidence HEAD `d4f95850d50739961d6b879160d4ca5ffec7ea41`; no independent checkout-state assertion.
+
+Exact r8 bytes are preserved in [the r8 snapshot](revisions/requirements-r8-sha256-d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245.md), SHA-256 `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245`. See [r9 change record](requirements-change-r9.md) for exact reversible diff and preservation evidence. Observed model: `gpt-6.1-sol` (sessions_list); no override. Inherited MCP tools are incomplete/omitted by policy; no MCP-backed work is claimed or needed for this document-only filesystem task.
+
+All earlier overlays, former “current” headings, source identities and gate claims below are historical and superseded by this r9 overlay where conflicting. Their bytes remain unchanged. Sections 1–11 retain r8 byte-for-byte except FR-20 and MDP-13 failure-deadline substitutions. Immediate clearing is not delayed to five seconds.
 
 ### Revision 8 — current authority and bounded delta
 
@@ -155,7 +174,7 @@
 | FR-17 | DESIGN ASSUMPTION (not named in HD-MDP-04): Treat incomplete or unmatched syntax as readable literal text rather than an application failure; e.g. an unmatched single backtick remains visible. Unsupported syntax must not crash the editor; semantics beyond the named HD-MDP-04 features are not guaranteed; tables and nested lists are explicitly outside the guaranteed initial scope. This fallback rule is not an owner-approved syntax extension. |
 | FR-18 | Approved file ceiling (HD-MDP-08, superseding HD-MDP-01/06/07): 262,144 bytes inclusive, measured before decoding. Reject larger files before replacing the document with “File too large. Maximum: 256 KiB.” Preserve the existing document (HD-MDP-01, DEC-03; ceiling superseded by HD-MDP-11). |
 | FR-19 | If reading a permitted file fails, show “Cannot read this file. Try again.” Retain the previous document and allow selecting the same file again. |
-| FR-20 | If rendering fails, SEC-08 detects a post-insertion violation, or rendering produces no completion within 2 seconds, stop showing it as current, show “Preview unavailable. Your text is kept.” and provide Retry. Clear detected-violation output immediately; never retain its subtree, even hidden. Do not expose unsanitised output or erase editor text. |
+| FR-20 | If rendering fails, SEC-08 detects a post-insertion violation, or rendering produces no completion within 5 seconds, stop showing it as current, show “Preview unavailable. Your text is kept.” and provide Retry. Clear detected-violation output immediately; never retain its subtree, even hidden. Do not expose unsanitised output or erase editor text. |
 | FR-21 | Treat cancellation of the file picker as a no-op: no error, no document replacement and no stale loading indicator. |
 | FR-22 | With consecutive edits, loads or retries, only the most recent applicable input may become the current preview; while file loading is pending, disable editor changes and additional file selection, then restore interaction on success/failure. A retry always uses current editor text. |
 
@@ -227,7 +246,7 @@
 - **MDP-10 — narrow viewport (NF-01–04):** Given a 320 CSS px viewport and then 200% zoom, when the person edits, reaches preview and selects the file action, then all controls/output regions are reachable with no page horizontal overflow, overlap or keyboard trap; long code scrolls only locally. Measure every interactive target, including Retry in its error state: each hit area is ≥44 × 44 CSS px with visible focus. With a screen reader, verify distinct editor/preview accessible names and semantic heading/list/code output; complete one held load and trigger each error, observing exactly one announcement per completion/error with no unexpected focus move. Measure text contrast ≥4.5:1 (≥3:1 for large text) and focus/control indicators ≥3:1 against adjacent colours. Record measurements and screen-reader/browser versions.
 - **MDP-11 — cancelled picker (FR-21):** Given a current document, when file selection is opened and cancelled, then text and preview remain identical, no error appears and no loading indicator persists.
 - **MDP-12 — syntax baseline (FR-09–15/17):** Given separate fixtures for each syntax example in FR-09–15 plus an unmatched backtick, when rendered, then each produces its specified semantic output or literal fallback; code HTML remains literal and the image produces alternative text without a request. Named features are decided by HD-MDP-04; exact fixture refinements, the thematic-separator fixture and unmatched-backtick fallback retain their DESIGN ASSUMPTION labels and are not additional guaranteed syntax.
-- **MDP-13 — failure and retry (FR-19/20/22, SEC-06):** Given current text, when an injected file-read failure occurs, then the read error preserves the document; when parsing or sanitisation throws or parsing never completes, then FR-20 appears by 2 seconds with no unverified DOM. After the injected failure is removed, Retry renders current text.
+- **MDP-13 — failure and retry (FR-19/20/22, SEC-06):** Given current text, when an injected file-read failure occurs, then the read error preserves the document; when parsing or sanitisation throws or parsing never completes, then FR-20 appears by 5 seconds with no unverified DOM. After the injected failure is removed, Retry renders current text.
 - **MDP-14 — stale result (FR-22):** Given a deliberately delayed render A, when text B is entered and B completes first, then A cannot overwrite B. During a file read, attempted editing/additional selection is disabled and restored on completion.
 - **MDP-15 — invalid extension (FR-06):** Given current content, when `notes.txt` is selected despite picker filtering, then the extension error appears and the document remains unchanged.
 - **MDP-16 — parser bypass resistance (SEC-03–08):** Given a stub parser returning scripts, event attributes, forms, an iframe, active SVG, encoded dangerous URLs, `<base href="https://example.org/">`, `<meta http-equiv="refresh" content="0;url=https://example.org/">` and clobbering `id`/`name` fixtures targeting application controls, when each render entry path executes, then instrumented active-DOM insertions receive sanitised content only, no resource request/navigation/control change occurs, post-insertion DOM has no prohibited active constructs and sentinel stays zero; base URL and application control references remain unchanged. Separately force a post-insertion validation violation on an inert fixture through the seam: output is immediately removed (not retained hidden), FR-20 message and Retry appear, editor text remains, and removing the hook then Retry yields safe current output. Detection never excuses sentinel execution or an unsafe insertion.
```

## Preservation (before = after)

Hashed and re-read 412 pre-existing regular files other than requirements.md; all unchanged. Traversal excluded `.git`, `node_modules`, runtime `.openclaw`, symlinks and nonregular files. No Git metadata read. All inventoried source/tests, historical reports, Coordinator files and evidence preserved. Only requirements.md modified; snapshot and this record new.

| Repository-relative file | SHA-256 before = after |
| --- | --- |
| `.bench-opt.mjs` | `3e7db2895c70fa421bdd502c4900465cccce3d1d916bd553a5d5bd568f502162` |
| `.gitignore` | `956dfd87325329d941364efa7bbf2a2f4a7fc5a8c4fc1860262c247abfe5994d` |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `README.md` | `4eb2ccfb05e95ee89be1e684dd399dd4780fc93830d55b86993eb2670066a905` |
| `dist-test/assets/index-BXkpZCbh.js` | `70f55011f7ce00ffc3da3f974da7f569b74379e0b45750fd05edfc7e8b479d65` |
| `dist-test/assets/test-hooks-Bi6b9tgW.js` | `bbd55cb0ca42a2f01575ceb3d185a26d44ae6ca30dff46bac3231786078051c7` |
| `dist-test/index.html` | `0c040bf2c01689808b4683b607cbab6f958dd45629928e08106eba00ff1ae7dd` |
| `dist-test/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `dist/assets/index-cAvYaL3f.js` | `f65cd7ac061bc8f6f2f743ebde228d631881c649ddd2ff37ea39bf931e238c9d` |
| `dist/index.html` | `f45bd233276351cf322ee78f2770d7bcd099a03677798b0d1a2b15bf33bf1048` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/REVIEWER-AND-ARCHITECTURE-PROPOSAL.md` | `6fb2cab3d6c71e8e5a2b65024a144859fff336a1c9a5e804e8ac181768479c12` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `docs/ai-sdlc/work-items/WI-MDP-001/ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` | `8241c836ab99a18580fff6eee6f73b2529eda5cbd9f8d0ac55157fea2a7dd147` |
| `docs/ai-sdlc/work-items/WI-MDP-001/delivery-status-r4.md` | `597c349b30a8c1acf8b4df5a7b14922dd2d5682173d18d919ffcc1e5a713af0a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r4.md` | `07a8d148a21d83ecd74a092ab653ad2435d893112e8a0b7ee713807fd61cf021` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r7.md` | `7406df8882744d0439196792bf62073fe9834d85b17fe13db18dd082c18c8b98` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r8.md` | `7c7818aed466e8aa0c70f53810bd2174ea5fce159773b779e2e3b9f1dad9f58f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r9.md` | `fab5a75efea32320bdab22e5147a613e65b02a7806bd93fcc72b412d05a3a32d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/artifact-checks.txt` | `c89df5740ad48a3cd1c3ecac7ff1fe0ea27b51a9ddc658aad0252426736db78a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/artifact-set-digest.txt` | `95fe3800fd7bb6aa334c58c6367862f2f504975439da6aa3ee95e812fd3d1716` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/build-1.log` | `2063f62293c29bcc340862f84d1d861a33e452ed63268cfb155e91feb1c155e8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/build-2.log` | `d4869a86f11b61990937a39d24d66563c3f4483b4ff1db7ebde0c54eb75a2aef` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/cleanup.txt` | `95c2d58f893a71635de071bf05f19a2ade439a7a66572c1d3099018d01369792` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-audit-prod.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-audit-summary.txt` | `96ba2ec7faa4763d6ddec4b64a79935f0de5e6fed5a2386e86e8c84743ee6d8f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-audit.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dependency-inventory.txt` | `2382ffd42aa19dc3714991ba340814baf0fe73f543d32e0be8863195780cdc19` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dist-digests-build1.txt` | `8a38c188a2844ba35302db91c462bfad757c97532ae918009aa64859de446197` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/dist-digests-build2.txt` | `8a38c188a2844ba35302db91c462bfad757c97532ae918009aa64859de446197` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/environment.txt` | `628328355ae4799b331755c3cce91147d7bd168c12d528f7c59a46f2566be984` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/evidence-crosscheck.txt` | `338abcb34f32e50a451cfc6c72365c1de882ae7e6fa6da18f79c04fbae298f9d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/fixture-recompute.txt` | `1a69296ce6a54047cbcc45a5138062c38c8586873b9a1bee5240b8e98686625f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/reproducibility.txt` | `b14e92357a06246c253f208ddb36097b8b6084bd514421c326724a358d211cff` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/runtime-dependency-versions.txt` | `4b6eb9a5f457c8a996cd030ea9cd544678f38df28dab1bdb0a58c9eb0d8361e3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/secret-scan.txt` | `c8a02172c5ad41fe7a27b2773cd995f9876c26a464ccedf64ce41ffcd5bb2b7e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/source-test-manifest.txt` | `0f7ffc00b7df3c85a9d62a67864f57c5f0f14ae0fc7821ad7cf1428305bed405` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/static-api-inventory.txt` | `60df517af62efcc3f72b27bc3c16e55e7f45b65c4bf3eb69a532d4b16249fc24` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r4/unit-reproduction.log` | `a6eac589218fd54a5d2436071e787f0c0fb73e720b226bad2f79cc75b1d2243f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/artifact-checks.txt` | `114d9333968be55895ad13cb28a1163f2cee4d2b2e711855ccd9feb6ca37d9b8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/artifact-set-digest.txt` | `ab5109ba79fbfc0bd41e1c2a9c3e6120bfe85c0ec6c7933bddba2c729ab1dcbe` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/artifact-set-lines.txt` | `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/build-1.log` | `8eff26fb497af67512b433a5b1bab55c46558315aab2e77951b493b83742ebf0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/build-2.log` | `7d9e5de2cc587da9cfd6f3a19bc20e6e7e8effd3208ef834a166854b9c7e1c75` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/bundle-urls.txt` | `a82b0b2dc4cdccc06d4415162b95d1e4a1dca1a62d698012b904ff997e481cd3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-audit-prod.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-audit.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-audit.stderr` | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-inventory.txt` | `8ea3539ede3df0763267e69d0bd637ee7f81ab46f1f00292dde7011817f3864a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dependency-licenses.txt` | `79cc02e222ce4a64529e4c142f39dec94808070fe693170d7998a4c0222344a2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dist-digests-build1.txt` | `a5a8d5c16c9e5ba1500d422fb887f6b66760fc414d241cf90ee75df532343f1c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dist-digests-build2.txt` | `ad9b3fece1dbbdbde0fb7fa2c9a2b034cd2ae23eea5c94dbf0721bf01c5efd76` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/dist-preexisting-digests.txt` | `cc3d605effe02e67f669d7c10d7a4dd068c3b0afa76684c1a8699e76cc6e9af0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/environment.txt` | `e7a63751d6dfb9b02eb66fc5f6b1a1bdf4f43fcaa088525d7b3a41aa644b4908` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/fixture-recompute.txt` | `0b322809f12bb84f3079a00d499ef7e356dfd8d368c3a871f479766a440234a4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/hashes.txt` | `e704fe51dc4ccecf050677b8fb1913c397aa932f6f5662bd031b5fc3a3adf6e3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/lockfile-consistency.txt` | `7c79fb09b6126b6e59ae6a3ec526aba560bec3bcfa56a6c21e2d08c4ec6daac5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/preservation.txt` | `fa6ae565fd6a59f299cea434099e46c820f0363da684e9720fc0d6213a63ea61` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/secret-scan.txt` | `6466c829d0051e5662811c60a07ad58b48b8a8c34a8a9c9e211a9cccb16e1f03` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/static-api-inventory.txt` | `16a3e20b10a52b6ad376ff191965ddb06ffcc7a7b4e0f2f51e93005d760a0513` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/typecheck.log` | `32d92ffd18c70384fad304ba4f3273a0c24d7868a9e6190985482e472bc8991b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r7/unit-reproduction.log` | `fc4a48b1856e04e2c20aa9f0a9ae0d3a19113327a96774ca77de8e2153867a86` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/artifact-checks.txt` | `7898009ec71ad3261ca5703b184a40c62ce2694745d1dd25f26967038ff93304` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/artifact-set-digest.txt` | `0aad4151b51d6e1d622ba8e06ef778a2e1a689b477821a5e5f2c338d63828f61` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/artifact-set-lines.txt` | `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/build-1.log` | `40b22dc7eb6f61a9660b591093decd8660211e0f00714db707512997bf926c79` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/build-2.log` | `dc6643666b5d1b35b396d906bc6883d97444ec6408864676bf7cc80ef013efb6` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dependency-audit-prod.json` | `0f5607403f6b0fc2c23af46bb7cec8cfbe23e470a8e3a7efa9599337ca7c9aac` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dependency-audit.json` | `0f5607403f6b0fc2c23af46bb7cec8cfbe23e470a8e3a7efa9599337ca7c9aac` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dependency-inventory.txt` | `6f18a010b0284495ee1fc9ac17c030fae574b3449cf75e9df1783e6febf6ccd3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dist-digests-build1.txt` | `463223a1e2ef61cdda4ccc8bb6292a1a749bc6075fdc5341f00a092ac07feb8a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dist-digests-build2.txt` | `463223a1e2ef61cdda4ccc8bb6292a1a749bc6075fdc5341f00a092ac07feb8a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/dist-preexisting-digests.txt` | `d34e0bc1c7da91da201370422c36d2cfe4b6048dbb36d4eb89e98af2dfe8126e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/environment.txt` | `0cbb40a8c30d69ff8d49007b1a628005e7f32a757324d111c9d051ee92731d08` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/fixture-recompute.txt` | `1b728a9dbf851709a1bbea599fbcc15173cc5b50b8d253ee3fa8fce8bc13b9b9` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/hashes.txt` | `bf33c8b9ffcd8eef800c3aaebc1fb555cc1a745745a2f957e8b8890341f5702a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/lockfile-consistency.txt` | `0b7ae12370fc8710663d02777d9a3faa4eeef533de7f159196f09b10831fd7f7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/manifest-verify.txt` | `87a8832330b31981d6e2c88236ac26759941c2ce694eb01d25ae129f5a22ee8d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/preservation-src.txt` | `749f927f97f2ec39d50d1ce89dccae40db39c6456058396a8e793c512a5a4e1b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/preservation.txt` | `59ebb065fda8f7b184eafdfadd180c341aabb16428ac4e5b20951c2dcec6441e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/secret-scan.txt` | `89bfc8e7ae8e469e3c1bd16ed8b274625d8b7cae77ccf6e9053920114b8f16d0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/static-api-inventory.txt` | `e2209b5ab95710293d5d4c36d5aca1241549f94c764d697c1fa44fc747e90bc5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/typecheck.log` | `243d44178bde1a7f3df80b229a6d8b246358054eb8c9dd467d0ed64d81168f44` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r8/unit-reproduction.log` | `d6edadc7b116f89a035a30ac44ed4fd8193c897af67e8fe45d3843cd8ae3a4f7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/artifact-checks.txt` | `41422c623141da2830121dab52a27f84c426db692ac830b90d301fc6ae98df13` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/artifact-set-digest.txt` | `caf02c7cd97de6692b4d1225d91beeaae811efa944033175a49c157c89bfe937` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/artifact-set-lines.txt` | `b76b7a36b6f408f2ea32668bb3010199728e059965ba8087f16977d709688450` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/build-1.log` | `eec2c1e8e8131cc6c3b009409fc9026b8dc035f9c4c9546ed43bdaa649bfde09` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/build-2.log` | `bdc4f78375ec7c8c191d3ae6d86f101b7b6ee14eb03cc3e21efbf6c4c270e240` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/dependency-audit-prod.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/dependency-audit.err` | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/dependency-audit.json` | `b4a2a855e5aff478ff012eb73a3ff22b29fbfb5d6013d7c4919bef1e7c18f6bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/dependency-inventory.txt` | `2ffb3f8d0426344c3c58010b05ba5313d00920c35fe8023ce891ea99bbf70a17` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/dist-digests-build1.txt` | `3560375beafdfb7a370e2dca7a2fb6cdaa7c5181f14ea36496cc3e31c9cf03f5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/dist-digests-build2.txt` | `3560375beafdfb7a370e2dca7a2fb6cdaa7c5181f14ea36496cc3e31c9cf03f5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/environment.txt` | `f39dd230f507f76ee8fe777056e6e07fce1f14ed9b2262d286bec5d5bfe1768c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/hashes.txt` | `6a89d1164f95f37e945f356651d9841a8c1e66f492bb324bafb90b581889e788` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/lockfile-consistency.txt` | `30b1965cb2b0095b7945cde83cfbd5f82666a96a16d08e8741a501b3b00b633f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/manifest-verify.txt` | `bf721e19efe38c4212831ac2d39788459bb413bd80597143e54c84984ce6db95` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/preservation.txt` | `10d065f317a4ccaae805539f32875cf0942ff4bbf38c2a9efb4185b4d0db665f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/runtime-licences.txt` | `7031ae095a5283abe8b2b662f5572d5eb8052f3a51769374a59287acd00de4f5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/sbom-cyclonedx.json` | `329b9c1276fc16497e532444401b4ac0242af562155f6de2b807ad1ce88ccd1b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/sbom.err` | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/secret-scan.txt` | `f995d199165f69a770a7feb7d66ea0c271f0ad4a1205a9b2caf5d1008bf4cc9f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/static-api-inventory.txt` | `a1d26388928ae2a775ce75952486d2c15e9f0bd5d510de309799a14b312f9f8e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/tool-inventory.txt` | `3a7d1d1cc6cef14d3b382872957fe0d71afcbd8e155db16a0c0c6a74bf9fc9bd` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/tracked-change-diff.txt` | `3a1557179bd1535d897149f590bbbdb3632afee49a80cf9d3cca5e385f69e7e4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/typecheck.log` | `252bb8543f09e8dae9f0c64c5f3a2b3c349195a06f144e91a38e442d035b4733` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r9/unit-reproduction.log` | `7fb4d1d0e98043f669d6a49775f2da9183b843433fb9476ff2c8e426bf33a8f2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/playwright.qa-config.ts` | `cd9a072ff9b25b4ffd32a84e9547de52bea5d0a009be3fca800572c7369b7cc0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-artifact-hashes.txt` | `499f097a9e8a74e4d224445f04bc729ec934aa636095577c6827a75bdd91e36e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-block-equiv.spec.ts` | `a7c03913a755322863560eddc0eaff137f92b325d6c8b17ea9e204b1422d9656` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-display.spec.ts` | `2c26b8a6a373a109e11e37812c32c6d31f862dd95aa072182d7094862044c754` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-env.txt` | `a09ed886da9cc391164e4f1773d308a2be32b3eb7334c6cdab4079d05e0298a4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-isolate.spec.ts` | `a58c9880635b9ccef745740aa3f7e5bc4b790de2d9a6ee952e14bb62be99fd69` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-nf05-repeated-1mib-rerun.txt` | `baa8b51136785e0320e7a3325a0a2fc3fa0a2e6c135873aad5c11a55671b8665` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-probes.spec.ts` | `2c98a9177c585f1e72071a3685c86f592ddfb4df0d747d319e2aa279b7e9c089` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-r4.config.ts` | `d39c3ec7d269bdd3ea803bea9ce487c6025a37ce9174f6198f316464710f45d1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/qa-run-log-2.txt` | `7392af2608d6d0e48c78f8982bfff40f53c8ccc014d9cd0f9565ad1f8177d96a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/.last-run.json` | `d8ab443aca3672aa9f80244709e24eb802e6a9a585b4e2f2302a3bd70d66a47f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-display-display-isolati-38754-ce-1-KiB-1-MiB-native-paste/error-context.md` | `3c2740dcd60984f5bbc3f76989a290f34e620dd6c7827a143861c6456db352cc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-probes-QA-DISP-input-to-87a3b-ithin-100-ms-of-input-event/error-context.md` | `2f90562a40f03fa9d569125df0d81976a71ca6d14a0cbfeee3b1d4ebaa77486b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-probes-QA-SEM-semantic--a9bed-us-link-schemes-neutralised/error-context.md` | `f59c0430849320be22f9e4d0089f45bfcce5fcfb2c7b065771baba0f617e2db9` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/results/qa-probes-QA-SEM-semantic--beff7-ic-raw-html-escaped-as-text/error-context.md` | `49ec11a85d428c089a70df1480c384aef32a7fccdeb801b6c5f4f1f4bc0d2528` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r4/shared.ts` | `54b072147d1a2fd8e74ffd98c8fcc5019295065b12d9c61216896e33b491c2b8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/assets/index-bgGBnQy2.js` | `76fff44c638043af9be806d607624e8572606273dfe2826a93fefd7c9f9c6e80` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/assets/test-hooks-DCuhJKtG.js` | `6dfe87fe871d59ec1cdeba93bdc320149ee98653d50986d51e370a9befb97333` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/index.html` | `006e486295056e94300b8c3f767f15d4fe53ffb11472403364f4e15846a795fb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist-test/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist/assets/index-Bz451nN2.js` | `94ed0d7fe51018c650c07746ab98ffe98d786c04bcf4f2dbf1fd59c093b9aac1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist/index.html` | `764d00e9cb9d0b9ea17d7227dca95b93419ffd65f9d20f66dbb39c57759ab828` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/build-dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs-evidence-hashes-check-prelim.txt` | `2f61d42e3611b72591ef922a115a600bd90490ff7f35ce54ae71366d929663b1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs-manifest-check-prelim.txt` | `0c6af7206ef658cf85bbd6188896c445fe08960775e8c2d5003718dc4dc12c3d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/artifact-set.txt` | `8ea5559f00290acd64a92a3b5c34f62040e052a5e7759f699661c142fb029092` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/build-dist-digests.txt` | `3a485bab924eca4c8f9cc47ba34b6f953f21d8cd0c8fa8fc6e86fdc72112bda9` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/build-ordinary.log` | `310f100ed60ffc72bdc67b2912d6311a1c3388ba22566b3da5def81cb03613b4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/e2e-extra.log` | `782020c200157ee80b1f180cabf172754cd1c9403d190d0e20cb7b4b7f98f66d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/e2e-extra2.log` | `7389b1e55b1aa9cf2268d562c2ef8c60c6d29fc642e1b06b8a21f852ece39650` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/e2e-full.log` | `870d7d16d3ff4fe67f8a500568de6b9f04939c77f54ca6a783eababe794e508b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/typecheck.log` | `3615af874f998a6b487fabb18021e89eb22728d65c7e94892dce0a4bb7518d8f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/logs/unit.log` | `a915a8f91553f8e789c57138351671f4fa3c809438effdfd3da5e2a3c9b9d5c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/playwright-qa.config.ts` | `42d6f08afbd0498c6b7b355ef151ca2f6a4dfaa7c93f0bb5ea3edc50ccf1f94e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/qa-debug.spec.ts` | `6299d233cf348b15dc825b958da19b96302bbabaf4ebcb36db0a9350c15f2af3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/qa-extra.spec.ts` | `19582b6f294e794c302437c79e1e2dd19e7424ab4809746c3c162862d20e10bb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/qa-trusted-paste.spec.ts` | `c57f033aed22959eb0e103f5a03af9ba029e93cbd0c98337180f1872b671311f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/.last-run.json` | `44b9ed23459d14f565b57441106f9129b9c50273c436de2184953f0500f329ae` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-3f5f5-within-2-000-ms-page-clock-/error-context.md` | `824a5ba92b60ec14f62de3b7169b7e367a4101e9c6c632ce534fd4e2791cb83a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-4f831-within-2-000-ms-page-clock-/error-context.md` | `f13327c21d5dc5c977ddf13625b91da2311e37f319519973620d94be37ccefed` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-6aab7-within-2-000-ms-page-clock-/error-context.md` | `28304cbc87bea5a9f51970e0941d7e123914f773192303f2174bba2061ff3aff` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-a1ac9-within-2-000-ms-page-clock-/error-context.md` | `f44c729bea7406bd7962f7b9fee371f223e367a23ed7d300bb1a57ef50cd098d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r7/test-results/qa-extra-literal-fail-clos-f8792-within-2-000-ms-page-clock-/error-context.md` | `9c255e8fc16940c9d05862603aceeafd7572c2af31390ca76b231a2561e56c1c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/logs/typecheck.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/logs/unit.log` | `4bf518b25857737a009b9e9083b9c2f53154ea36b401fa45a95b5d5d3a40fd93` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/playwright-qa.config.ts` | `bda858475aa498dbe3b4847c0211093abf224ec73cc43461ea632a1ef6f1b310` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/specs/qa-cookie-crumb.spec.ts` | `9f5728ce98a98d72d1d3cb05a791ab9fed918f32927929c6a2bf99e88dba978e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/specs/qa-failclosed-literal.spec.ts` | `5fb9d087f114de106b4366763773de9a04206b9058a237c12523e9e800a01096` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r8/specs/qa-size-boundaries.spec.ts` | `44a3fba62a8f8cf4817a1988e4ddda62aaa59c1c82c1178ee977f19aa2b0b6d7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/build-dist-test/assets/index-BXkpZCbh.js` | `70f55011f7ce00ffc3da3f974da7f569b74379e0b45750fd05edfc7e8b479d65` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/build-dist-test/assets/test-hooks-Bi6b9tgW.js` | `bbd55cb0ca42a2f01575ceb3d185a26d44ae6ca30dff46bac3231786078051c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/build-dist-test/index.html` | `0c040bf2c01689808b4683b607cbab6f958dd45629928e08106eba00ff1ae7dd` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/build-dist-test/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/criteria-matrix.md` | `6aad36fd3bcafe1b37b2db9ee4b53ed14e5087926b3a990180fa573d6f5ea8aa` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/hashes.txt` | `1f7872c1588cd8470874f64e6e75f4f27fd7939164811eac2ef4e17602011fcf` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/logs/qa-e2e.json` | `1b0bf30834b0569b28ff5307f51eb699818cd0e570f4f7b2d8cd10032546ca63` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/logs/qa-env-r9.txt` | `caf0f1c65a2895823f2a9f2e75e5d381297a44fb34138f13c287f9a3bd1a28b3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/logs/qa-failclosed-tolerance.log` | `b985ac95c32b3b2448e50930f4b73b079d2ae2038e0acfc320ef68f6f5585a1c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/logs/qa-failclosed.log` | `c8875dc3c9d21a69e20d72f113d50d6e248586ac20a0b65c94e19b0bc14db0d1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/logs/qa-paint.log` | `684fa9dd3819909d3871bed553436136257052b7f36022d3fc54611814e1cca2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/logs/qa-timing.log` | `40a924743552dc2150a15940a9151673c4212e9d38827cdcf4c97038e13fdfa8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/playwright-qa-repo.config.ts` | `6a2362347ec4955c1f2fd22eaf829d9a769ef3bba4b5a6f1998696b411b25ab1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/playwright-qa.config.ts` | `b765d9d70a74aa1501d6ea6d4bccb5b89fac7bbb1b3048eb2f63c5e904d36694` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/preserved-prior-2026-11-28/qa-e2e-mdp01.json` | `0d08f91ba1eb59b1568a19b8f8d3f883daba55c6d1a58837cc96d70c8984b954` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/preserved-prior-2026-11-28/qa-failclosed-tolerance.log` | `b985ac95c32b3b2448e50930f4b73b079d2ae2038e0acfc320ef68f6f5585a1c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/preserved-prior-2026-11-28/qa-failclosed.log` | `c8875dc3c9d21a69e20d72f113d50d6e248586ac20a0b65c94e19b0bc14db0d1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/preserved-prior-2026-11-28/test-results/.last-run.json` | `6e1ade0fb6a2f8dcdf701e0793b8b1fbef8fe46b44781d6e3d6d66e13baa3c1a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/preserved-prior-2026-11-28/test-results/qa-failclosed-FR-20-FR-03--e7a66-mplete-not-fail-at-1-990-ms/error-context.md` | `769f93c06641d27cd3456ff78e2ea0be75ddf1b9c8a36cfc2b364942374d0abb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/preserved-prior-2026-11-28/test-results/qa-failclosed-FR-20-FR-03--e7a66-mplete-not-fail-at-1-990-ms/test-failed-1.png` | `22f1245c2d8ae2e91e8cca98e47ba4e46000880e66f85a1dad3796fd862edeb7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/specs/qa-failclosed.spec.ts` | `8b540efce9e396eb1c2b88899c117fe4219e95c8ac14ffec4803622e2a3050b3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/specs/qa-keypaint.spec.ts` | `cffa94fbb408391ea1b6da6dc5bde3b1edaa89293df4932ab85b6dbaee5e4a2d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/specs/qa-lib.ts` | `9a42878365e7c082dda3c8e9d326856eeca5a98e7f6d75fea4145722656533d7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/specs/qa-paint.spec.ts` | `481c24c941c1bf5c7d8456cc221f5d628e5e23cf9e888c7839b61058cc8791a5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/specs/qa-paint2.spec.ts` | `aa66053cc99aff61a93efb78f890719c070edd6c6dfc0d0cc7a948178602c821` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/specs/qa-timing.spec.ts` | `d70d14199c5685259aaa00f2ee5eb92a0f0730b5bc44bd2b3a90da1d268ef14b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/.last-run.json` | `2d7711debbbd3619f4d7e51c41498da705e991ed8940a7c5e6a7fcb07900ebb4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint-paint-bound-a-rea-17029-comes-visible-within-500-ms/error-context.md` | `b08429122515703d69e3e4db0adcb9387e9e80f0fe1011b6e55923a29a31e0b1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint-paint-bound-a-rea-17029-comes-visible-within-500-ms/test-failed-1.png` | `416ca9b6c1108a0f0907a8309c05e65cbe0828960dcb506fbebf217aa50f061d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint-paint-bound-mostl-248fd-ore-its-1-s-render-finishes/error-context.md` | `297c46a3f4c3ca8d129c0ec66dda4c693feb1cb5f86d6630f176a90f6f2183b5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint-paint-bound-mostl-248fd-ore-its-1-s-render-finishes/test-failed-1.png` | `aeefefc2986cb16d03af00b782388e7f6ae5d7ebec176f5972f5ad91456651db` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint-paint-bound-repea-35c48-comes-visible-within-500-ms/error-context.md` | `4c8a800cc286fddbabf524e1c6f40c4626b66999c2f09532fbc49ebf457c1701` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint-paint-bound-repea-35c48-comes-visible-within-500-ms/test-failed-1.png` | `bd5c83b712a02e457afa2c24739d88721c8f3649f3a3694c4c74ca44af102fc5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint2-paint-256-KiB-pa-d9364-nder-mostly-unique-fixture-/error-context.md` | `333dff7f09816510e5c44eb3aae5979e611c21a6bf3c95ec26059be8fb8aa554` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/qa-r9/test-results/qa-paint2-paint-256-KiB-pa-d9364-nder-mostly-unique-fixture-/test-failed-1.png` | `aeefefc2986cb16d03af00b782388e7f6ae5d7ebec176f5972f5ad91456651db` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/e2e.log` | `d52d5799603008b900f67126007e8ec7f8925ee31f2fcd49b5c3537b9faa9295` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/environment.txt` | `5b1a0ab1a86a5706b73c64028ffe6cc5d6b97016b4d707d8baddf6963381bc58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/input-hashes.txt` | `424bf33182fac6fb2cd639d462731e9597a659c676e2a8ab5c2bfbd61b3ef6c1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/typecheck-unit.log` | `12e60446f58aba356783d5723de1d4d8821ca2c48bfe8654f2198f5717056464` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r4/unique-1mib.txt` | `633476add014d6f567f853720ab70e5d19d51adcf53023a2a9e9a17c8b9e280b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/e2e.log` | `d09ec9ac6d644b80b675e9b68b65f5f118df7d24a29e51ea0fa24378fda8efc2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/environment.txt` | `e950c420df1920c6e58f4c674b1ed7ce5bfb33a67aafebd1bc230a39d699434f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/evidence-index.txt` | `c0b235d89fd8c58fcf71019d9962af4c0568f715fd8b12e9961e17567d7664a2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/measure-r5.mjs` | `558820f58f92d0bb3ab2ec2153516b9afcb3537e0a0edaea034c8588986f812b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/measurements.json` | `5398aa6a790827a97344c52062205895cb9e662d42daba83e92197682007d5aa` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/playwright.r5.config.ts` | `cf7cd349d6a89d00e1ffbd3c857dba9e7bdfcf4fd3fefa6f9b9990f41e69e88d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/revisions.txt` | `6c48ea268c553892aaf1d12a47b78efb3941fd41393d18d36b97a2f3713df775` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r5/typecheck-unit.log` | `d15c2c22fef3b603e11df1447e4cec7bfee7c547dc21fd810d90dc52e94675ab` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/build.log` | `3ec21432eea046f7fd7eb5a8e489294044deaf639e0824f356beb5feddfb0a1a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/continuation-index.txt` | `862b694e14beadc7636b0f21f52c13a5fe8450197059d40e6046eef4861481d1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/layout.json` | `5db9a68ba16e54c3d46fa471e718db4dfd0172d5e525e4d8cf42d46b46f6e993` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/layout.log` | `f7dd2e9497601da28a3d47ef3e886c16eb0dbb6b80ce9c2858617259d591ffba` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-display-gap.json` | `00f4d9214b14a7d49cf9f782007b0c93a6ffa1acc5be77d91cce5027d8d57179` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-display-gap.log` | `bb96fee67679f3d672e2627458a9e0c53395944371924a438dfe110b5efb6d13` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-final.json` | `01eec844367e4129abe9031c05ce57ea84aebd0542f35ba784e0e5454043f015` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance-final.log` | `a0b80ba5432c71a9cf1fe6fe6a81939579c563df7c37412de284589eeda3a1eb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/performance.log` | `7a36d90af42ce4e8c6bb61ebb48a9e59a6f995e74b0962293fcb66ee903a1ca1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/pw.cont.r6.config.ts` | `085d2e75660e2919785d2ff2b480ca7477d63458b24de9d47fda407ae9646eef` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/rendering.json` | `96e28b2e11e49da9c8f1070ec0df62410b8274de5470df115cf6fac4d1aec959` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/rendering.log` | `ae3ad583bc6b732bd35287410c158d3cd4a65518a2276e2b518362449cd4822f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/resilience.json` | `6adda869ada62e66b859b50ee9b58b684e5ecb614f35f6a6619663b69d644359` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/resilience.log` | `3d80f0caa9331715996541814ef780c076b24a99fdc08dbd5763e48119876715` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/security.json` | `e1897f10855ea021f9808c8a7a0b1ff925b6caf76a1c49a6569fd48377bd8a4c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/security.log` | `6c190495230339f6d20e2e8d0de8878ab68902f5cbaae4892a3205c68ef688fd` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/semantics.json` | `10dff9cfabacbab8c972e747d3b361298121b67c896570e4a29877920ff44b72` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/semantics.log` | `c4724a1863a0564858666403b67a83869a83f9d883f98e2b9da83d7f9363a3a0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/server.log` | `e5e7d48a5fff5a014eb0c8fb31a7a9b5fd8c2325e1af3ffcddd2d2901a844a44` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/smoke.json` | `10f577f18a5d464c4c19c0ddc26ce87b6b9097fba7b567a59a4735e682ab01fa` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/smoke.log` | `c7bfc79756a0fb4dbc62b5289a32b888e7c0ec381e7651deece29170194af029` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/typecheck-after-test-edit.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/typecheck.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/continuation/unit.log` | `6654036158442407592d991f7d07d6a420c11fd33425a3f58a720a9089a9fa58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/e2e-partial.log` | `1bf692f5d4ac3436f97368cf884ab6966acf60b12c697e4502daaf4f4427b057` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/environment.txt` | `4203bdd5f8d785447fe2cf371e00e2a001f250643b969e551d4f1be496f2bf74` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/evidence-index.txt` | `be1e41e69a657e5ca4a18c634d177565d4ee3c98e267e937c7b5f395b5c56a79` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/isolated-fill-stall-debug.extract.txt` | `cfd2b6705becbaf521d73e1710e2b5e88ecd75bdcf9d71773d8aef43944c1416` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/measure-r6.mjs` | `63c079497ea385d57d4b3a9844bd430a031793a53a635661136263d3201ae461` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/measurements-baseline-512.json` | `6375f68eba868b6594393d8ae0f4591a858a1b6886255b18d43cc8b9130ec93e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/native-and-app-display-512.json` | `cc5cb617c172483ac6280031995bf71930f44e5c40587c49035e80bbb3dac3a5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/pipeline-microbench-512.txt` | `124ea32868d5fcfe391c5d6d626f9d0310c365822e16602ac2bbcc5384285c1f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/revisions.txt` | `24f5d1c0880c01a516163bc022bcb9bfbc5a13c86abfa7b649e230a0416429b5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/trusted-paste-characterisation.txt` | `cf02b5cde54ff9435d7492c562449438b23be79768040c516f59caec9362a164` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/typecheck-unit.log` | `2339de0d635ce2d5b07f46a13eaf463905fa0680c07239ba08bac9229fa5144c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r6/typing-loop-512.txt` | `70dabd9064b5acbc62860ce5ec119981d216825448429e5f07dd77c21647387a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/build.log` | `5f758a498180b8d942a9b6dcdf868a74b432baa379495508173eae70f6029c06` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/e2e-performance.json` | `668df66af5c9a359cf8cc4564c591e3292f193ce20c72b8938199929d6906567` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/e2e.log` | `25157b967736bdc875d1e79c9446acf454d19e5987344d47e7faadd1ccfbbfda` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/environment.txt` | `6d1287e037fd541e4a72ec33865bf9f3d2868a8ca6dd0f3088e0f9bc240150c3` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/git-preflight.txt` | `da2017068adec783bdecbe2475b6236b87e42acc4a7e572d383343beff8dad08` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/hashes.txt` | `f9499dfde1905c60e98bc86e60aa64a7d374f7d9ec0947fc1ac9026d677125c8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/preservation.txt` | `4fba112b6e7608bdc56f8eac6a25725034529a4e898c1f81ef9f7feb565cc3c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/source-test-manifest.txt` | `00249a217e1c1b4539800e95ba198a7d727d52bef0110f7fba19b24dafe58c6a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/typecheck.log` | `2842a6e2fb55d344f03489de05311cac61c80cb09e1ae83fd66f586d0b98e7dc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r7/unit.log` | `beeccabaaf3af00746618711fe4488b109dcbff7fe0a02cbae75b3d99745ff9b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/bottleneck-analysis.txt` | `a661b281ef4fdd73a8f2896e0b4174508167ed575b54eff899c074c328300136` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/build.log` | `d6c902ee79108ede04813a814a8f111d12167b840ad6aacd56fc657f5e044315` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/change-set.txt` | `b66ed023b0571817b591b75628c5afbbdeeb54b1e8ad710a7da3dd3f30d5457c` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/cpu-profile-summary.json` | `7965120d5f2bbcaa1cb3a9baac46534ba4bc14ca52993f1b7edc9c77158a6734` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/e2e.json` | `a8621c2698de2a5ce2807ada61a45f8b69477c7a9cc6ff7699ecc693dad78745` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/e2e.log` | `492cf5eae53dc801ed0cb9c50b46e050f11d8257c9a6212cfc15d2330b855446` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/environment.txt` | `49865f76d70c2c3fef667401ef6b652c533458a0bc2d1821e77b902627072034` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/git-preflight.txt` | `c653f5e145e079079e6ae2b26d8e67562f2aa62f04085d8ba0296b4135a4410d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/hashes.txt` | `6ce6bb0fd977cf8dab08d357eb2f8d504e243de8683dde5762c3e1243c5542cd` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/preservation.txt` | `bf8f1675affd5a570afcd5cc7ef24298d42d9aed2a03af93621ce2ca6aa0f800` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/source-test-manifest.txt` | `7db44fc7efd3825c495ba6ae8e75662499acd71512b45c014d2326002b1dc46d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/tracked-change-diff.txt` | `8f0767cb1e6ec16327eaf3a8574e5e7ba17d9707530ba03fe4bfa6cdb9fd3158` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/trusted-paste-probe.log` | `4aafdad0f823f8d7e90eece8422ade93a4fec96f0c6f77cad96979c3801013cb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/typecheck.log` | `44ef34ced7a32e3acc4ef15e91a3f202891f7bd2aac044c9c6002f033dd52604` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r8/unit.log` | `1fd05abee55cfa5b2a351b46b4efaf43b8ee13e2888e071d3788725001076da2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/artifact-set-digest.txt` | `caf02c7cd97de6692b4d1225d91beeaae811efa944033175a49c157c89bfe937` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/artifact-set-lines.txt` | `b76b7a36b6f408f2ea32668bb3010199728e059965ba8087f16977d709688450` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/build.log` | `4217723eecf1c0289dccfe5914ba0ef2aebaae3c4bf24a6063b1343d89f07fd2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/change-set.patch` | `dcc94283a07bba52534d1842ea02574189bc2644a39fba4df38fca79cc2d2fee` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/change-set.txt` | `3066053fae9d2e0ab5124a38b7238338c6168f861024d3305d3f13305863c68b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/dist-digests.txt` | `3560375beafdfb7a370e2dca7a2fb6cdaa7c5181f14ea36496cc3e31c9cf03f5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/e2e-summary.txt` | `539639a4a28269ef64979fb1cd12a06cbfc79218bd461c58d7d513dcbfa01bc5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/e2e.json` | `5195bd9d3e3bfea28b0d86cc2a639134bbfc1b4bd6d420a39d0b597f94bd392d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/e2e.log` | `3127f27d597b66cb5ef9d65346a421ebe116eda06e3d89ef1efeaf7542590051` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/environment.txt` | `08081bf17eb659776d7e29b58b29a293f2e855ed56772fb28dc175ab1771b7bf` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/evidence-index.txt` | `f11772f2fc71e0f507845f96c1f2e6c6b330bebbcec0ac37636f3916362c9789` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/failclosed-repeat.log` | `9e9539e89ead749baa59ad2b51dba930f2a2e30fa7e2d7ee459d3628a4c6ed0e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/git-preflight.txt` | `80b6e72c57244d41dfc786cd0cbfc8559eac7d2be99350e8d6a9bb9a2b451b1f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/hashes.txt` | `fb1de228264bede1c8d370e133b38d24eaf36a5d20a40fa09a7d72d3c99ad818` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/measurements-raw.txt` | `79d93696e4403cfd9311556d85d441fc0a3f1c739a7591ae76e6b7ffc8de7e7f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/measurements.md` | `3716b4ae469a082354dcf7866140432d35a78e0cedfd996545d2ca5201f56236` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/performance-repeat.log` | `a724db36c2c8cb407250fb911de32efaf50ddb959eff90dd79a38ca982fcdccd` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/preservation.txt` | `c843efb2b96fbe7fda0e9a12d4e2dcd768bbbf2eccf4f07015c7eee8eb9ecb21` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/source-test-manifest.txt` | `f3e1b9bf8fefbefa5bb25e9699cee09797cbdaa6fcaf762e894d77b6feefcc1b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/src-r8-vs-r9.txt` | `2bf6070e423940e7ba89527b655f5eeb58d249e20916404ec6c61d7ae072927e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/typecheck.log` | `252bb8543f09e8dae9f0c64c5f3a2b3c349195a06f144e91a38e442d035b4733` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/r9/unit.log` | `869beb448a7ce67a4afedf4865008edc95c3e992ed380732b39340ea5e4c4dd7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/change-r5-copy.md` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/diff-actual.diff` | `71dcbb60c67d0b5586c7e3efb6a28ce50344d9a7516a4042e086e07adab379bc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/diff-recorded.diff` | `4dd36e7952a8ca7d10aa859a28f51c9b347bc7244c5c3dbfe36bf66561bc4107` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/r4-copy.md` | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/r5-copy.md` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-environment.md` | `a71360e3546893bd02b7d20991e114faa60b58ee724b014ec8b791e5ded8ee2b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-hashes.txt` | `e57d4f4494d89c8129527fb2086dfe977b99c7f380842206fabfbf9c197a6787` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-independent-r4-r5.diff` | `0d8d0c26d17fec48fca704d1b3784d84a49f07b4edb95b28fac445b86df877ed` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r5/recovery-verification-log.txt` | `5862f8f4886fb3b32ca7a6e61d7665e89b4a8337bbdfc82fddce5aa1cd671184` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/change-r6-copy.md` | `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/diff-actual.diff` | `aa91fb0bf2e4eeaa8d24cfff23ce544dd589e3bf592c8aa5bed1f8ed94fc1029` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/diff-embedded-change-record.diff` | `66e6d359743205f9470718b30a59a0d1b4b625233b209f01b828bb2c53f608ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/hashes.txt` | `65b6ecbafcfc6758b739ff92479daace748d96df362789afc0c36ab3b5715792` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/mtimes.txt` | `a6a3f86a968d09f6e9c13f84796051c16b54f9aef9e19ff6a8b417e8f4b414ed` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/r5-snapshot-copy.md` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/r6-copy.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r6/reconstruction-log.txt` | `29ad24f0bf788eb31a945a9858b65d69c7f35c2dfc109476820c72d3e049ebce` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/change-r7-copy.md` | `975880afc5f6253ef3c564798b87ea31da04c1079670cb494410207a96858a20` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/diff-actual.diff` | `153d6966868609000552a814a4b7e130c8e2ce875c5fc92a82cf03319b9a3bd4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/hashes.txt` | `f5da542234ab08c9d399594ee079c58a11d6c29b4f01807f75871047b7767bfb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/r6-reversed-reconstruction.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/r6-snapshot-copy.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/r7-copy.md` | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r7/reconstruction-log.txt` | `2b4834b638e9e2d1505fc809d1f10d4eaeb138029afd6cba1a38e5eb1c72b720` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/change-r8-copy.md` | `a6cc6896c6171171de68e3ffa3c2a280bc8ce87794523c0a39abf0d55ec49b77` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/diff-actual.diff` | `57df934f66e7c31697e2d47d05d6d2b9ead9145035769fe77e3e3e17d64a38c2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/hashes.txt` | `091a895686c35eac14bb5e263515ea50f1dd4781a03681ac6dfc9397b463fa6b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/r7-reversed-reconstruction.md` | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/r7-snapshot-copy.md` | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/r8-copy.md` | `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/r8-forward-reconstruction.md` | `d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/reconstruction-log.txt` | `a9275c16dc641878ccb6eb62b4298b79a97313b1db0457882853554bab230957` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/requirements-review-r8/review-execution-r8.txt` | `ab7240bece26033f1470a9a78364a226f4c09e51f01d00762534d9fa219a446d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/evidence-index.txt` | `37304146aab59eb00d4d0796becd01522ce44a95edceffb6c19a2634d8b4350e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/hostile-suite-hashes.txt` | `211103fd8b7952d35bb60e81bc95444b9c64dde1c8c5f6b13c7443d2ca48aa6b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/hostile-suite-run.log` | `04dfefa401f6c713d7fe714af50ad7027e770107c9fb567bf463b8165c4cb946` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/security-r4-hostile.test.ts` | `0aed1c4e1fe9314ac9041df30fe22398643c97049a485eafa6b68e57b02fb174` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/vitest.security-r4.config.ts` | `8a2d21e6d2edc81d123d68c258dfab996a68e35570f030f275a7044684484b5e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/build-verify.txt` | `9cc6b2f41a18110a847f3a2e1ee0496a57eb4b51878fa26e5f6118a78c64200d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/dist-checks.txt` | `c36588d6f15f1233d75d071297d5e4ae87f996a3fadceabd42c42db519f673ac` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/fragments-probe.json` | `57773c5148395c3b09fc72a0a99781c87d2e3fcfeeb929dbef0c5406bd0ac176` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/fragments-probe.mjs` | `71295e1260672da5e8f918db05a77235e04023a01b75911dd91d7f6ff7ff3dfc` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/hostile-probe-run1.json` | `c60ec7bdf97c24b6c6ad4ac42f7c186e5a63746ae97d6c9237fcee5613e0ad9b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/hostile-probes.mjs` | `79785ac26810911a4c83db1964149563c308903fe0675d70b695520fb20d5513` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/hostile-probes.txt` | `022a81be880759be3a4768f30523cc94e85d77b92fd9897951b6d897b1f49136` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/manifest-r9-security.txt` | `90e01ac70ecee384dc038c23e36d7cdf93d7dc5d213f47225550dbeb851d8457` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/manifest-verify.txt` | `1ecdee5b14e4d0facc7ffb114d4c30515c24c289e6ef1714df839c5290017f49` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/proto-pollution-probe.txt` | `516d26d124433263614a72fb96f8b95534065f45bd28cc8b0739c49e9f6734f1` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r9/recovery-verification-2026-11-28.txt` | `bf4d2b6e0d619122ae459dfe9aa1771480ed27db6aa8026057c7aef81db8130a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-continuation-r6.md` | `e6b3fe1e82f6d3883bab13949901fc8df2a146fdf2da9a95a0bc668fa068bfd5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r4.md` | `3b62224a5bf4e09c4d1b6c34d75d4b3e31cedd2663ef968713c390a356307549` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r5.md` | `54d16327b5e9617e2522236f7cfab96d68741b6c307174e50237838a46ea01b8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r6.md` | `99bc793f01f4daac01328a6b05e7b1d45113d28e2dcf0ae4e58d2e356551be45` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r7.md` | `a10b476618b8d7ac3376f7d5041fd480e98f436d8d8a08f09ca9a9db91f41cda` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r8.md` | `5e040286c1e0009ec934c950854d07289a661085c202399a49035f3ec39dbbd4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r9.md` | `d953acf7d79fec5e6cf03ab801176a027bcd2fd1bdb830144c8c53773fd896b4` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-decisions.md` | `8ea8d777689bf249c09815c48115e7a0cbc5d5d23a1e131909abb7b4f8f60fb6` |
| `docs/ai-sdlc/work-items/WI-MDP-001/owner-decisions.md` | `5d115cea8bd5c6cf4ade418acf0487c57c6c0095f62f69dd3eb505ca0f2eed38` |
| `docs/ai-sdlc/work-items/WI-MDP-001/qa-report-r9.md` | `bb71c3fe046d19028cd91d901e5ece67775659240f61d450b17ef7021131e6e5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/redesign-proposal.md` | `00fbfa308dcb95445c1bacc90a0e16a903bf296df28c592ca430cd643714dcb7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r5.md` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r6.md` | `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r7.md` | `975880afc5f6253ef3c564798b87ea31da04c1079670cb494410207a96858a20` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r8.md` | `a6cc6896c6171171de68e3ffa3c2a280bc8ce87794523c0a39abf0d55ec49b77` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r2.md` | `2cc5a75a2d9ead4e813dc07a2195f1261cedc22b707ee4f54797ab2e42a8e1ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r3.md` | `21e2f3d1fdebce61085f8aa82ddb57fc21ed2563a70542b6f212f7dd8f4eff6d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r4.md` | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r5.md` | `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r6.md` | `ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r7.md` | `3dbfc4994c984bb6e6b1d0bc0be7ddf25b9a809cb6bb2a4e9a883077b681ccba` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r8.md` | `3e3906979f7d53f96068151c6df6a51b600458b565ec66f66cda9fa98a821da0` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review.md` | `441928a68d4b7d17b62ac5916fa83d32e9b603917a829e13de1ec329f2d162fb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r1-md5-cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58.md` | `cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r2-md5-6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229.md` | `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r3-sha256-0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f.md` | `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r3-to-r4.patch` | `6c6cbdf2ff46fdf4c7a85e08ae4ac2348a0c9a689ca65366440cd847ac3da2c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r4-delta.md` | `fcc4f559f4bcdd20734fc4247ca75802402982747d52a478c6514f073e14fd1d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r4-sha256-ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde.md` | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r5-sha256-bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037.md` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r6-sha256-7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad.md` | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r7-sha256-5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2.md` | `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2` |
| `docs/ai-sdlc/work-items/WI-MDP-001/security-review-implementation-r4.md` | `eca711551bca54482974392fff212dc0600fec72a89490b2142311c1baf0df0d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/security-review-implementation-r9.md` | `ff42a6f6317667b1403ef64fb1477f8c750f2a29529b9aff67974617f4b6f5bf` |
| `index.html` | `68e9bffa3de710960bd03d4754188b2b1ed2dee06bd8d67491649f6128c70d44` |
| `package-lock.json` | `c93c44605ee54ac29ca8ba95466d493113ddb489428d2844af8451a129a94ed5` |
| `package.json` | `4fcef2b531d386c9e06f7de529f8d7c4dc0ed2966fad05e2309cc87caff4dd17` |
| `playwright.config.ts` | `2e4259529a1e91b084e3640f9f362402f49679c18b9cd4816bd47febf7d8689d` |
| `public/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |
| `src/app.ts` | `8492e8a515dbd2d1ba52f56cdbbc76bbee1faac98616735388ed5b447448e22a` |
| `src/blocks.ts` | `2b9ffd06f988a3fcb10acf3284107548bdac6715c34b8dcdbd12010083302b1a` |
| `src/file-loader.ts` | `c3814505d606a67fc12d7bbc0b70ce35adf7edae99c3d092f6afe126db7ad595` |
| `src/hooks.ts` | `001fa553f1f74d6b42f2ce720661bb07091467d07320df1db2faacfdaa1ae259` |
| `src/main.ts` | `a1e0ec185c686ad0e7f5783e218bc463bc8ab6285883adb8a1d720a0ca9aa078` |
| `src/messages.ts` | `e5c29cce1575b15d2bd8e2e66448b312b41bf88c3c21e4121558f1e28f7722a1` |
| `src/parser.ts` | `39754976a7054ddd87b2e5e1b4669c3952cd1f9b5bf25a5fb0127859260f4673` |
| `src/preview-controller.ts` | `efec7a58085035b9ebbf6435e9ffe5686e709bbb8678dfb49b8f7db7e0f0dcfb` |
| `src/sanitize.ts` | `75129b20f9fdfb08125f3121efc0e497a3a73b56d81c52ec91dc8676d3af1654` |
| `src/test-hooks.ts` | `6399dfe2159ba2e6e2ed300d72f686f99ae245e80196d5464e8cf8cf8c71f914` |
| `src/validate.ts` | `20f8a2e9ccf7dbb9e9222541330d1ce605f7d85d2274c23ad42b6e83ab8ccf27` |
| `test-results/.last-run.json` | `91d1c43004802cd49950d78eb11c8fa7d05da8ffffe219a8b13b2f561bc00903` |
| `tests/e2e/clipboard.spec.ts` | `71b9c103e6541ac6e1c812620d597fc009513a693b802da8e8d3b82e0d4b127f` |
| `tests/e2e/helpers.ts` | `c54d0ad667eb895c595d9cf299538e534190a32abe3da6eaf9ee132d20c3dfaf` |
| `tests/e2e/layout.spec.ts` | `886a0214f346f6931f727d25b8f5b5dc07bdec37662fa4ddb03e653f2fda7d21` |
| `tests/e2e/performance.spec.ts` | `43866a415cd6e2a550a9cb0f5b49537ff78c4b27de2336174171a32d082e5c06` |
| `tests/e2e/rendering.spec.ts` | `5cbbbc8bc8d5052c41891a2cabfc71f5e267654fe75ce6448dabb7c5eda64501` |
| `tests/e2e/resilience.spec.ts` | `ef641243eae1ced9d47f396eb51f746712785bd10b9e5a0ab72b6ebaf486070c` |
| `tests/e2e/security.spec.ts` | `a536699d111b3ada73a6bb2ef8b2c3f94509bdb83e5e0162eceaaf1c0beee3c5` |
| `tests/e2e/semantics.spec.ts` | `fece90a0a3949275602ec50ecd6550ce0bdac4cfbb4bc40e42091d62d13117ee` |
| `tests/e2e/smoke.spec.ts` | `6cf1f1a0dbaa13bf6763e7f3d6477188d7a68e2b6854f47c21022a562999e1ec` |
| `tests/unit/app.test.ts` | `890a187d6321376f6cf792fd926c880f9301835c50a462f04f2bd821de65d3e5` |
| `tests/unit/block-equivalence.test.ts` | `d6360390efd84a1f1a6f6dd55961450686fb38e708f177b00b8f77d22819e616` |
| `tests/unit/blocks.test.ts` | `e63b88d9cdca194eb2bafcf523327e12a68b0cc1c1d6bbd77e72e05a4c285a46` |
| `tests/unit/file-loader.test.ts` | `d661c32773e6ec2192a6ed10426960d224358f138e930d15b8b34c9e44887c3f` |
| `tests/unit/helpers.ts` | `4b94b7ec02335bd3a6b4c191c267f873eb7940eac273e06d2d5458213ffb7558` |
| `tests/unit/rendering.test.ts` | `981ea0608dda65841b0b519978412045a8c817d007de686301178497fa8f9781` |
| `tests/unit/xss.test.ts` | `ba0ee90a3d3d8b4265862d526f62b0e395152312bee977a37c603d722363fa4e` |
| `tsconfig.json` | `f82e4cbf16731bf2e32447b83960835d22ca477b0dd8f99125a99cd3c958c231` |
| `vite.config.ts` | `188b4c15d1aaa964263aa8054e5e8e234589e977ad438e88dba686bf99646139` |
