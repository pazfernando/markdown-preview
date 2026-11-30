# WI-MDP-001 — requirements change r7

Date: 2026-11-27. Author: ai-sdlc-requirements. Status: Draft r7; exact-hash independent review required before coding. Observed model `gpt-6.1-sol` via sessions_list; no override/configuration mutation performed here.

## Authority, outputs and delta

HD-MDP-12 literal: “aumento a 500ms el tiempo y continua”. Coordinator's stated interpretation: editor input-to-display 100 → 500 ms ONLY; preview stays 500 ms. No prototype/redesign/dependency, code/test edit, Git/.git access or external action. Branch/evidence/code/base are documentary Coordinator-supplied bindings in the r7 overlay, not independently verified checkout facts.

- `requirements.md` r7 SHA-256: `5beb48062dfa2b7c1fe7be118fd3ec442a11a070ad492ad16e39ccb589f245e2`.
- `revisions/requirements-r6-sha256-7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad.md` exact r6 snapshot SHA-256: `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`; persisted and read back before mutation.
- This change record's hash is returned separately to avoid recursive self-hashing.

Only two operative lines change: NF-05 and MDP-02 substitute editor-display 100 ms with 500 ms. Administrative changes: revision table/status and current r7 authority/binding overlay. The r4–r6 narrative remains byte-identical as historical text; the new overlay explicitly supersedes its former editor timing. Historical source files are never rewritten.

Preserved acceptance: 256 KiB/262,144 inclusive and 262,145 rejection, preview 500 ms, file processing 1 s, fail-closed 2 s, mandated mobile/4× CPU profile, all document semantics, safety/accessibility, acceptance seam, mostly-unique/repeated fixtures, typing/input/paste and byte/BOM/UTF-8 boundary coverage. Neither a smaller ceiling nor relaxed editor timing proves preview performance or certifies prior results. Provenance remains 44 IDs, 20 SOURCED / 24 DESIGN ASSUMPTION / 0 UNRESOLVED under inherited approval overlay; HD-MDP-12 supplies the new timing authority without relabelling whole mixed IDs.

## Verification actually executed and next gate

Python assertions verified pinned r6/context hashes, persisted snapshot equality before modification, an exact two-line operative allowlist, unchanged historical overlays, byte equality of §5 security and §7 states, forward and reverse reconstruction from the unified diff below, and actual requirements readback/hash. Every pre-existing documentary file listed below was hashed before and after and remained unchanged. No application/build/browser tests run: documentary-only task, no implementation or performance certification.

No missing owner decision for this bounded draft. Renewed independent requirements review by declared `ai-sdlc-security` must bind the r7 hash above before coding; r6 PASS does not transfer. Independent QA and triggered implementation Security plus human acceptance remain pending. The same-reviewer limitation remains explicit. Existing historical advisories and unspecified typed/pasted over-ceiling behaviour are not silently resolved. Configured MCP tools are incomplete/omitted by policy; no MCP-backed success claimed. Available local documentary tools sufficed; later MCP-dependent work is blocked until the operator/Coordinator resolves that capability gap.

## Preservation hashes

Pre-existing files below are product-root-relative, identical before/after. Writes are limited to requirements.md, the r6 snapshot and this record; WORK_ITEM.md, owner decisions, reviews, sealed sources, code and tests were not edited.

| Path | SHA-256 before and after |
| --- | --- |
| `AGENTS.md` | `39be8930c517ee535bf24de1b74491c91dd1d26272cb257e2dc382bc10840ba4` |
| `docs/ai-sdlc/GLOSSARY.md` | `340e59a2acb0ee8374116692e467a32f533db9fabf7406ff14be64c0a7814923` |
| `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md` | `d6bb8963fc4ebaced407dc34be612e59073d17e4224e1de9c9197032e4d82580` |
| `docs/ai-sdlc/PRODUCT_CONTEXT.md` | `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` |
| `docs/ai-sdlc/PROJECT.md` | `ec940cf9313a74e45887048da000fe1e65bcc6cd7b30fd3a1106f28bc3242ad1` |
| `docs/ai-sdlc/REVIEWER-AND-ARCHITECTURE-PROPOSAL.md` | `6fb2cab3d6c71e8e5a2b65024a144859fff336a1c9a5e804e8ac181768479c12` |
| `docs/ai-sdlc/scope-2026-11-26.md` | `7c42d58d998dd599bc55eab1ac64bcbb1dc4724e948f371fb7d3ac0f7f627f60` |
| `docs/ai-sdlc/work-items/WI-MDP-001/ASSUMPTIONS-FOR-APPROVAL.md` | `751d2b41ee5b395b9557ba126e29f40cc9ef5e22b264efc38a55874b68434bf7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` | `b81a2e3092a7cc57cce8b5086775f9871c306ee1d3814e83d93e0eb57ad0286a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/delivery-status-r4.md` | `597c349b30a8c1acf8b4df5a7b14922dd2d5682173d18d919ffcc1e5a713af0a` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r4.md` | `07a8d148a21d83ecd74a092ab653ad2435d893112e8a0b7ee713807fd61cf021` |
| `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r7.md` | `7406df8882744d0439196792bf62073fe9834d85b17fe13db18dd082c18c8b98` |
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
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/evidence-index.txt` | `37304146aab59eb00d4d0796becd01522ce44a95edceffb6c19a2634d8b4350e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/hostile-suite-hashes.txt` | `211103fd8b7952d35bb60e81bc95444b9c64dde1c8c5f6b13c7443d2ca48aa6b` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/hostile-suite-run.log` | `04dfefa401f6c713d7fe714af50ad7027e770107c9fb567bf463b8165c4cb946` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/security-r4-hostile.test.ts` | `0aed1c4e1fe9314ac9041df30fe22398643c97049a485eafa6b68e57b02fb174` |
| `docs/ai-sdlc/work-items/WI-MDP-001/evidence/security-r4/vitest.security-r4.config.ts` | `8a2d21e6d2edc81d123d68c258dfab996a68e35570f030f275a7044684484b5e` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-continuation-r6.md` | `e6b3fe1e82f6d3883bab13949901fc8df2a146fdf2da9a95a0bc668fa068bfd5` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r4.md` | `3b62224a5bf4e09c4d1b6c34d75d4b3e31cedd2663ef968713c390a356307549` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r5.md` | `54d16327b5e9617e2522236f7cfab96d68741b6c307174e50237838a46ea01b8` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r6.md` | `99bc793f01f4daac01328a6b05e7b1d45113d28e2dcf0ae4e58d2e356551be45` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-correction-r7.md` | `a10b476618b8d7ac3376f7d5041fd480e98f436d8d8a08f09ca9a9db91f41cda` |
| `docs/ai-sdlc/work-items/WI-MDP-001/implementation-decisions.md` | `8ea8d777689bf249c09815c48115e7a0cbc5d5d23a1e131909abb7b4f8f60fb6` |
| `docs/ai-sdlc/work-items/WI-MDP-001/owner-decisions.md` | `0986884c1685b775dac85e2c96b35d963f85cc6dd9c94ef9f61053edb3b2b036` |
| `docs/ai-sdlc/work-items/WI-MDP-001/redesign-proposal.md` | `00fbfa308dcb95445c1bacc90a0e16a903bf296df28c592ca430cd643714dcb7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r5.md` | `02addeabef65fa9fd3bd330f18dd98fa0a4c85e2fbd38b84fe5e82d2a098f377` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-change-r6.md` | `8efc8c7ab4c9f914e83e3b427aa0f893891cdbd9c8433ad4611e8ed3efce75ae` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r2.md` | `2cc5a75a2d9ead4e813dc07a2195f1261cedc22b707ee4f54797ab2e42a8e1ad` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r3.md` | `21e2f3d1fdebce61085f8aa82ddb57fc21ed2563a70542b6f212f7dd8f4eff6d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r4.md` | `044789407773c35fe1de22fbeda8fc6cf2517fa3e252c3ac4201f446e213524d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r5.md` | `f83401b1265780d622013bcd0b6beba483f762a6c860b53e9127c09add7dae7f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review-r6.md` | `ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33` |
| `docs/ai-sdlc/work-items/WI-MDP-001/requirements-review.md` | `441928a68d4b7d17b62ac5916fa83d32e9b603917a829e13de1ec329f2d162fb` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r1-md5-cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58.md` | `cc755d95f0f63e0bcba953d01db45948891c71fe9d874ca7c3e9ecf2e2361d58` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r2-md5-6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229.md` | `6add860f4e7bfd4ee06776579da1462f703a255c0d94714d606a0c2caed55229` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r3-sha256-0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f.md` | `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r3-to-r4.patch` | `6c6cbdf2ff46fdf4c7a85e08ae4ac2348a0c9a689ca65366440cd847ac3da2c7` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r4-delta.md` | `fcc4f559f4bcdd20734fc4247ca75802402982747d52a478c6514f073e14fd1d` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r4-sha256-ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde.md` | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
| `docs/ai-sdlc/work-items/WI-MDP-001/revisions/requirements-r5-sha256-bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037.md` | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
| `docs/ai-sdlc/work-items/WI-MDP-001/security-review-implementation-r4.md` | `eca711551bca54482974392fff212dc0600fec72a89490b2142311c1baf0df0d` |

## Exact reversible unified diff

```diff
--- requirements-r6.md
+++ requirements-r7.md
@@ -7,9 +7,24 @@
 | r3 | 2026-11-26 | Independently reviewed PASS (conditions in requirements-review-r3.md) | `0f411c153938667d9b36f163940bfea37648e62a2b9f542340954c2f3854f57f` |
 | r4 | 2026-11-27 | Independently reviewed PASS (requirements-review-r4.md) | `ef0ca7256f8446f049ee6743c0a34280b1e85c6b867484881c7e5be0929e0dde` |
 | r5 | 2026-11-27 | Independently reviewed PASS (requirements-review-r5.md) | `bc6d6b6f04b9c741072ca422602b719847c5ad02a7a9bccb0e622ca111f74037` |
-| r6 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
-
-Status: **Draft r6**. r5's PASS binds only to its exact hash, not r6. Renewed independent review by `ai-sdlc-security` is required before corrective coding.
+| r6 | 2026-11-27 | Independently reviewed PASS (requirements-review-r6.md) | `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad` |
+| r7 | 2026-11-27 | Draft — renewed independent review pending | Recalculate over this file for handoff; no self-hash embedded. |
+
+Status: **Draft r7**. r6's PASS binds only to `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`, not r7. Renewed independent requirements review by `ai-sdlc-security` on the exact r7 hash is required before corrective coding.
+
+### Revision 7 — current authority and bounded delta
+
+HD-MDP-12 in [owner-decisions.md](owner-decisions.md) records Fernando Paz's literal “aumento a 500ms el tiempo y continua”. The Coordinator explicitly stated the interpretation: change input-to-editor display from 100 ms to **500 ms**; preview already has **500 ms** and remains unchanged. Only the operative editor-display assertions in NF-05 and MDP-02 change. This overlay supersedes inherited 100 ms editor-display wording in the historical r4–r6 logs, not the sealed source artifacts. HD-MDP-12 is the SOURCED authority for this timing parameter; the inherited provenance counts and approval overlay otherwise remain unchanged.
+
+Retain **256 KiB = 262,144 raw bytes inclusive**, rejection at 262,145 bytes, raw-byte/BOM counting, UTF-8 boundary cases, complete-text and semantic-output obligations, mostly-unique and repeated fixtures, typing/input and paste coverage. File processing remains 1 second; fail-closed recovery remains 2 seconds; the current-stable Chromium clean-profile 375 × 812 CSS px / 4× CPU-throttled profile remains unchanged. Security, accessibility, states, acceptance seam and all other requirements are preserved. The smaller ceiling and relaxed editor-display budget are not preview-performance proof; mostly-unique preview failure is not waived and historical measurements are not retroactively certified.
+
+HD-MDP-02/06 and HD-MDP-11 carry forward subject only to this timing supersession. Existing architecture only: no prototypes, redesign, dependencies, alternative renderer or architecture change. No code/test edit, Git or `.git` access, remote, push, PR, login, publication, hosting or deployment is authorised by this task. No missing owner decision blocks this bounded draft. Independent requirements review before coding, renewed independent QA and triggered Security against changed implementation bytes, and human acceptance remain required. The accepted same-reviewer limitation remains: the later implementation Security verdict by `ai-sdlc-security` is not independent of its earlier requirements advice.
+
+Current documentary binding: root `/home/pazfernando/projects/markdown-preview`; context `docs/ai-sdlc/PRODUCT_CONTEXT.md` SHA-256 `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d`; WORK_ITEM.md SHA-256 `b81a2e3092a7cc57cce8b5086775f9871c306ee1d3814e83d93e0eb57ad0286a`; owner-decisions.md SHA-256 `0986884c1685b775dac85e2c96b35d963f85cc6dd9c94ef9f61053edb3b2b036`. Coordinator-supplied Implementation evidence: branch `feat/wi-mdp-001`, evidence HEAD `fedc4328ca97a521e5bf61983758469d8938bf51`, code `06717a0bab55a7635c03b3132465677a2a16f948`, base `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`. This analyst performed no Git or `.git` access and makes no independent checkout-state assertion.
+
+Exact r6 bytes are preserved in [the r6 snapshot](revisions/requirements-r6-sha256-7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad.md), SHA-256 `7c2c9d59b6d885e72da08b00a5fd2776a0bcd0c73e7b551c1d913caea29528ad`. The r6 PASS report remains SHA-256 `ce54df663c8ea3355f704f2791da2e2f5e36b84290555c669b3a608151cd1d33` and does not transfer to r7. See [r7 change record](requirements-change-r7.md) for the exact reversible diff and preservation hashes. Observed session model: `gpt-6.1-sol` (sessions_list); no model override or configuration change performed by this analyst.
+
+All r1–r6 logs, embedded source identities and former gate statements below are historical, including former “current” headings. Sections 1–11 retain r6 byte-for-byte except the two input-display substitutions. Existing advisory wording findings are not claimed closed; typed/pasted over-ceiling behaviour remains unspecified, with no invented rule.
 
 ### Revision 6 — current authority and bounded delta
 
@@ -152,7 +167,7 @@
 | NF-02 | Proposed layout test widths are 320, 375, 768 and 1280 CSS px. At each width and at 200% browser zoom, editor, preview and load/error controls remain reachable with no page-level horizontal scrolling or overlap. Long code may scroll within its own region. At 320/375 px both surfaces must be reachable without zooming out; their simultaneous display is not required. |
 | NF-03 | Interactive targets have at least 44 × 44 CSS px hit areas and visible focus. Keyboard users can reach editor, file action, preview region and Retry in a logical order, activate actions and leave every control without a trap. |
 | NF-04 | Expose distinct accessible names for editor and preview, preserve semantic heading/list/code output, and announce loading completion and errors once through a status mechanism without moving keyboard focus unexpectedly. Text contrast is at least 4.5:1 (3:1 for large text), and focus/control indicators at least 3:1 against adjacent colours. Verify accessible names/statuses with a screen reader and contrast by measurement. |
-| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/256 KiB UTF-8 fixtures, including a mostly-unique-block 256 KiB fixture as well as repeated paragraphs, exercised through typing/input and paste, every latest preview completes within FR-03's 500 ms; input-to-editor-display stays within 100 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
+| NF-05 | Proposed performance profile: current stable Chromium, clean profile, viewport 375 × 812 CSS px, 4× CPU throttling with test-machine CPU/browser version recorded and assets already loaded. For 20 edits across 1 KiB/100 KiB/256 KiB UTF-8 fixtures, including a mostly-unique-block 256 KiB fixture as well as repeated paragraphs, exercised through typing/input and paste, every latest preview completes within FR-03's 500 ms; input-to-editor-display stays within 500 ms. Local file processing after picker return completes within 1 second for valid files up to the ceiling. No pass claim until measured; other browser/device targets require approval. |
 | NF-06 | No document text, file bytes, filenames or derived content may leave the device through application requests, uploads, analytics, logs or automatic preview resources. Verify with distinct canary content and network monitoring through type/paste/load/render/error/retry; no request may carry a canary or be initiated by a document resource. Loading page assets is distinct from sending document content. An explicitly activated external link sends a navigation request, not editor content; it must carry no document-derived referrer or appended text. |
 | NF-07 | Keep the draft only in page memory; reload starts empty, with no draft content in browser storage or any other persistent draft store. Nothing survives reload (HD-MDP-01, DEC-01). |
 | NF-08 | Do not guarantee offline operation after first load (HD-MDP-01, DEC-05). If the already-open page loses connectivity, proposed baseline retains the current text and permits editing, preview and local file loading without content network requests; a fresh offline navigation/reload has no guaranteed outcome. The open-page behaviour remains a design assumption, not an added offline guarantee. |
@@ -184,7 +199,7 @@
 These are draft tests, not executed results. UI messages and timers must be inspected independently; safety tests use an execution sentinel and network monitoring.
 
 - **MDP-01 — typing renders live (FR-01–03,09):** Given an empty editor and NF-05 profile, when the person types `# Title`, then within 500 ms after the final input event the preview contains one level-one heading “Title,” with no submit action.
-- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 262,144-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 100 ms and the latest safe preview meets 500 ms. Repeat with a mostly-unique-block 262,144-byte UTF-8 fixture; both must retain complete text and matching semantic output, without truncation or omitted content. Exercise typing/input edits at the supported ceiling as well as paste under NF-05, measuring input-event-to-editor-display and latest safe-preview completion independently.
+- **MDP-02 — large paste (FR-03/04/22, NF-05):** Given the profile, when a valid exactly 262,144-byte UTF-8 fixture made of repeated paragraphs is pasted, then editor text equals the fixture without truncation, input display meets 500 ms and the latest safe preview meets 500 ms. Repeat with a mostly-unique-block 262,144-byte UTF-8 fixture; both must retain complete text and matching semantic output, without truncation or omitted content. Exercise typing/input edits at the supported ceiling as well as paste under NF-05, measuring input-event-to-editor-display and latest safe-preview completion independently.
 - **MDP-03 — valid file (FR-05–08, NF-05):** Given editor text “Old,” when `notes.MD` containing UTF-8 `## New` is selected, then “Old” is replaced, not appended, and the preview has a level-two heading “New.” A leading BOM does not appear as text. Under NF-05, repeat with valid 1 KiB, 100 KiB and exactly 256 KiB UTF-8 fixtures: measure from picker return to validation/decoding and editor replacement completion, each ≤1 second; picker dwell is excluded. Observe “Opening file…” during a held read through the acceptance seam, then completion and re-enabled controls.
 - **MDP-04 — invalid UTF-8 (FR-07):** Given a current document, when `bad.md` with invalid byte sequence C3 28 is selected, then the UTF-8 error appears, prior editor/preview remain unchanged and selection becomes available again.
 - **MDP-05 — oversized file (FR-18):** Given a current document, when a 262,145-byte `big.md` is selected, then the 256 KiB error appears without any document replacement; a 262,144-byte valid UTF-8 file is accepted, decoded and replaces the document under FR-07/08. Repeat both boundaries with multibyte UTF-8 content (for example two-byte `é` plus ASCII padding to exact byte counts); assert 262,144 bytes accepted and 262,145 bytes rejected, not character-count limits. Rejection retains prior editor/preview and permits reattempt. Count raw file bytes before decoding, including any BOM.
```
