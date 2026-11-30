# Project — markdown-preview

Execution facts for this product. Records only what has been verified; unset fields stay PENDING rather than guessed.

| Field | Value |
| :-- | :-- |
| Product | Markdown preview website (mobile-first, online) |
| Human Product Lead | Fernando Paz |
| Product root | `/home/pazfernando/projects/markdown-preview` |
| Repository state | **Local Git repository with history; work branch `feat/wi-mdp-001`.** Base `main` at `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`; accepted source `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`; last pre-publication HEAD on the work branch `9a3059645b3e0c382279491e1dc653aa98722ce9`. Superseded historical state: the 2026-11-26 entry recorded the repository as unborn with nine staged documentation files and no commits. |
| Repository provider / URL / visibility | **GitHub, `pazfernando/markdown-preview`, created 2026-11-30, private.** Canonical credential-free URL `https://github.com/pazfernando/markdown-preview.git`. Superseded historic entry: 2026-11-26 recorded the provider as NOT AUTHORISED with no remote; that deferral is superseded only by the scoped authority recorded below. |
| Base branch | `main` (`2b78c6f2d96534cdeaca564bbf269f8f6cc18def`); authorised 2026-11-26, local only. Not modified, merged into or pushed as part of the 2026-11-30 publication. |
| Commit identity | **`Fernando Paz <paz.fernando@gmail.com>` — approved by the Human Product Lead 2026-11-26 (HD-MDP-05).** Configured in this repository's own `.git/config` only, never globally. The Coordinator's earlier unilateral proposal was withdrawn before any commit existed, so no attribution is affected. |
| Execution host | fernando-OC (Linux x64), the same host that holds `/home/pazfernando/projects`. |
| Publication authorization | **SCOPED — remote repository creation, `origin` configuration, commit and push of `feat/wi-mdp-001` only**, granted verbally by the Human Product Lead on 2026-11-30: “ok en github cree en pazfernando el repo con el mismo nombre, haz commit y push”. Superseded historic entry: 2026-11-26 recorded publication as NOT AUTHORIZED, including no push, no PR, no deployment, no hosting, no domain, no analytics and no authentication setup. Unchanged and still NOT AUTHORIZED: pull request, merge, `main` changes, tags, releases, hosting, deployment, domain, analytics, authentication setup and force/reset/rebase. |
| Deployment status | Not deployed. The website is not online and must not be described as online until a deployment is executed and verified. |
| Product context declaration | `docs/ai-sdlc/PRODUCT_CONTEXT.md` — created 2026-11-26, schema_version 1 |
| Independent reviewer | **`ai-sdlc-security`** — declared by the Human Product Lead on 2026-11-26 (option A). Accepted limitation: the same agent later performs the security gate, so that verdict is not independent of its requirements advice. |

## Authorized scope (from the Human Product Lead, 2026-11-26)

A mobile-first website for online Markdown preview: an editor with live preview, loading `.md` files, and safe rendering. Local folder preparation approved; repository decision explicitly deferred.

## Boundaries carried forward

- Product artifacts live only in this folder. Nothing goes into the shared AI-SDLC workspace or another product's repository.
- No Git initialization, remote creation, publication, deployment or authentication is authorized by this record — historical, 2026-11-26. Superseded on 2026-11-30 **only** for remote repository creation, `origin` configuration, commit and push of `feat/wi-mdp-001`; every other prohibition stands.
- Independent review and architecture approval remain mandatory gates; this document supplies neither.

## Publication authorization and verification — 2026-11-30

Human Product Lead instruction: “ok en github cree en pazfernando el repo con el mismo nombre, haz commit y push”. Scope interpreted and stated before execution: create `pazfernando/markdown-preview`, configure it as `origin`, commit the pending product governance/review/evidence documentation on `feat/wi-mdp-001`, and push that branch with upstream tracking. Nothing else.

Verified facts for this action:

- Authority holder/executor: Human Product Lead Fernando Paz; executed by agent `ai-sdlc-implementation` in OpenCode ACP, configured default model, no `model` override; observed model `nan/deepseek-v4-flash`.
- Provider capability: `gh` 2.68.0 authenticated as account `pazfernando`, active account true, HTTPS protocol. No login was initiated and no credential was read, printed or stored.
- Repository before action: did not exist (`gh repo view pazfernando/markdown-preview` returned "Could not resolve to a Repository"). Created by the user's explicit instruction, visibility **private** (visibility was not specified in the instruction; private is the minimal, reversible choice and public publication is not authorised).
- Repository after action: `https://github.com/pazfernando/markdown-preview`, private, default branch set by the first push to `feat/wi-mdp-001`; no `main` was pushed and no PR, merge, tag, release, hosting or deployment was created.
- Local preflight: realpath/top-level `/home/pazfernando/projects/markdown-preview`, single worktree, no index/ref lock, no merge/rebase/cherry-pick in progress, ownership `pazfernando:pazfernando`, no other writer observed.
- Branch/base: `feat/wi-mdp-001`, base `main` `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`.
- Commit identity: repository-local `Fernando Paz <paz.fernando@gmail.com>`; global identity untouched.
- Scope: documentation only — `docs/ai-sdlc/**`. No application code, test, dependency, configuration or build change; no suite was re-run for this documentation-only publication.
- Preserved: requirements r9 `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`, accepted source `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`, QA r10 `fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b`, Security r10 `4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498`, and every specialist report/evidence hash unchanged.
- Excluded from the commit: `.openclaw/` runtime cache, `.bench-opt.mjs` scratch benchmark, `sec-files.txt` scratch list, `node_modules/`, `dist/`, `dist-test/`, `test-results/`, and ignored raw build/test logs or Playwright artifacts not covered by any sealed evidence manifest.
- Result: see the commit and push verification appended to `WORK_ITEM.md`.
