# Project — markdown-preview

Execution facts for this product. Records only what has been verified; unset fields stay PENDING rather than guessed.

| Field | Value |
| :-- | :-- |
| Product | Markdown preview website (mobile-first, online) |
| Human Product Lead | Fernando Paz |
| Product root | `/home/pazfernando/projects/markdown-preview` |
| Repository state | **Local Git repository with history; `feat/wi-mdp-001` merged into `main` and `main` pushed to `origin` on 2026-11-30.** Feature tip `4c0c8c2f876fddd02e26713d2a3d12c1041f66a1`, merged with the independent `LICENSE`-only remote `main` `bf17cd0226a0373b38d8c076a1fdee27938f0e8f` into **`b3a93138dbccf7fb11b10d020031b7720e28ee41`**; accepted source `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`. Superseded historical state: the 2026-11-26 entry recorded the repository as unborn with nine staged documentation files and no commits. |
| Repository provider / URL / visibility | **GitHub, `pazfernando/markdown-preview`, created 2026-11-30 by the owner, visibility PUBLIC (verified 2026-11-30).** Canonical credential-free URL `https://github.com/pazfernando/markdown-preview.git`. Correction: text committed at `df98e1da` claimed the repository was created private by that run; that claim was not verified and is false. Superseded historic entry: 2026-11-26 recorded the provider as NOT AUTHORISED with no remote; that deferral is superseded only by the scoped authority recorded below. |
| Base branch | `main` — advanced 2026-11-30 by fast-forward to `4c0c8c2f876fddd02e26713d2a3d12c1041f66a1` and by an authorized unrelated-histories merge with `origin/main`, producing `b3a93138dbccf7fb11b10d020031b7720e28ee41`; pushed non-force to `origin/main` and read back equal to local `main`. Prior state: `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`, local only. |
| Commit identity | **`Fernando Paz <paz.fernando@gmail.com>` — approved by the Human Product Lead 2026-11-26 (HD-MDP-05).** Configured in this repository's own `.git/config` only, never globally. The Coordinator's earlier unilateral proposal was withdrawn before any commit existed, so no attribution is affected. |
| Execution host | fernando-OC (Linux x64), the same host that holds `/home/pazfernando/projects`. |
| Publication authorization | **SCOPED — `origin` configuration, commit and non-force push of `feat/wi-mdp-001` only, with PUBLIC disclosure of the committed governance, QA and Security evidence**, granted by the Human Product Lead on 2026-11-30: “ok en github cree en pazfernando el repo con el mismo nombre, haz commit y push”, followed by the explicit disclosure answer “no va a ser privado, continua con el push”. Target is `https://github.com/pazfernando/markdown-preview` only, branch `feat/wi-mdp-001` only. Superseded historic entry: 2026-11-26 recorded publication as NOT AUTHORIZED, including no push, no PR, no deployment, no hosting, no domain, no analytics and no authentication setup. Unchanged and still NOT AUTHORIZED: repository creation, visibility changes, pull request, tags, releases, hosting, deployment, domain, analytics, authentication setup and force/reset/rebase. **Superseded only for local merge and non-force `main` push by the 2026-11-30 human exception “haz merge local y empuja el main”, recorded as HD-MDP-20 in `WORK_ITEM.md` and `merge-main-result.md`; pull request, protections and every other prohibition stand.** |
| Deployment status | Not deployed. The website is not online and must not be described as online until a deployment is executed and verified. |
| Product context declaration | `docs/ai-sdlc/PRODUCT_CONTEXT.md` — created 2026-11-26, schema_version 1 |
| Independent reviewer | **`ai-sdlc-security`** — declared by the Human Product Lead on 2026-11-26 (option A). Accepted limitation: the same agent later performs the security gate, so that verdict is not independent of its requirements advice. |

## Authorized scope (from the Human Product Lead, 2026-11-26)

A mobile-first website for online Markdown preview: an editor with live preview, loading `.md` files, and safe rendering. Local folder preparation approved; repository decision explicitly deferred.

## Boundaries carried forward

- Product artifacts live only in this folder. Nothing goes into the shared AI-SDLC workspace or another product's repository.
- No Git initialization, remote creation, publication, deployment or authentication is authorized by this record — historical, 2026-11-26. Superseded on 2026-11-30 **only** for `origin` configuration, commit and non-force push of `feat/wi-mdp-001`; every other prohibition stands.
- Independent review and architecture approval remain mandatory gates; this document supplies neither.

## Publication authorization and verification — 2026-11-30

Human Product Lead instructions: “ok en github cree en pazfernando el repo con el mismo nombre, haz commit y push”, then, answering the visibility question, “no va a ser privado, continua con el push”. Scope: PUBLIC publication of the product governance, review and verified evidence on `feat/wi-mdp-001` at `https://github.com/pazfernando/markdown-preview` only. Repository creation, visibility changes, pull request, merge, `main` changes, tags, releases, hosting, deployment, domain, analytics and authentication setup remain NOT AUTHORIZED and were not performed.

Verified facts for this action:

- Authority holder/executor: Human Product Lead Fernando Paz; executed by agent `ai-sdlc-implementation` in OpenCode ACP, configured default model, no `model` override or delegation; observed model `nan/deepseek-v4-flash`.
- Provider capability: `gh` 2.68.0 authenticated as account `pazfernando`, active account true, HTTPS protocol; repository identity `pazfernando/markdown-preview` verified, viewer permission `ADMIN`. No login was initiated and no credential was read, printed, copied or stored.
- Repository before action: **already existed**, created `2026-11-30T22:23:19Z` by the owner, visibility **PUBLIC**, default branch `main`. Remote `main` was `bf17cd0226a0373b38d8c076a1fdee27938f0e8f` (`Initial commit`, `LICENSE` only) and `feat/wi-mdp-001` did not exist remotely. The local repository had no remotes configured.
- Correction of previously committed claims: text committed at `df98e1da` stated that the repository had been created private by the earlier run, that the push had succeeded, and that `feat/wi-mdp-001` had become the default branch. None of those three claims was verified; all three were false. No push had occurred, the repository was public, and `main` was and remains the default branch.
- Origin: added once, credential-free `https://github.com/pazfernando/markdown-preview.git`; no unexpected existing destination was overwritten.
- Push: non-force `git push -u origin feat/wi-mdp-001`; `git ls-remote origin refs/heads/feat/wi-mdp-001` returned `df98e1dae533718dda7af0b31d004897fa592a8c`, equal to local `HEAD` at that point, with upstream `origin/feat/wi-mdp-001` configured.
- Remote after push: branches `main` and `feat/wi-mdp-001` only; `main` unchanged at `bf17cd02…`; default branch unchanged (`main`); no PR, merge, tag, release, visibility change, hosting or deployment created.
- Local preflight: realpath/top-level `/home/pazfernando/projects/markdown-preview`, single worktree, ownership `pazfernando:pazfernando`, no index/ref lock, no merge/rebase/cherry-pick in progress, no concurrent writer observed.
- Branch/base: `feat/wi-mdp-001`, base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`.
- Commit identity: repository-local `Fernando Paz <paz.fernando@gmail.com>`; global identity untouched.
- Scope: documentation only — `docs/ai-sdlc/**`. No application code, test, dependency, configuration or build change; no suite was re-run for this documentation-only publication.
- Secret review before public push: pattern scan of the pushed tree for provider tokens, private keys, URL-embedded credentials, bearer/authorization headers and credential-keyed assignments returned no match. The committed `evidence/security-r10/sec-files.txt` is a SHA-256 manifest, not a credential list.
- Preserved: requirements r9 `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`, accepted source `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`, QA r10 `fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b`, Security r10 `4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498`, and every specialist report/evidence hash unchanged. No sealed source was rewritten.
- Excluded: `.openclaw/`, `.bench-opt.mjs`, `sec-files.txt`, `node_modules/`, `dist/`, `dist-test/`, `test-results/`, and ignored raw build/test logs or Playwright artifacts not covered by any sealed evidence manifest.
- Result: exact local and remote commit SHAs, branch URL and remaining limitations are recorded in `docs/ai-sdlc/work-items/WI-MDP-001/publication-result.md` and the `HD-MDP-19` correction appended to `WORK_ITEM.md`.
