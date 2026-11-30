# WI-MDP-001 — local merge into `main` and non-force `main` push

Recorded 2026-11-30 by `ai-sdlc-implementation` through the configured OpenCode route. This record documents one authorized action: integrate `feat/wi-mdp-001` into local `main`, preserve the independent remote `main`/`LICENSE` history, verify the combined tree, and push `main` non-force.

## Authorization and bounds

- Owner: Fernando Paz (Human Product Lead).
- Literal instruction, 2026-11-30: **"haz merge local y empuja el main"** — explicitly authorized in the same request as a **human exception to the default PR flow**.
- Authorized: local merge of the feature branch into `main`; a single non-force push of `main`; publication of the committed product documentation and evidence (repository is PUBLIC, disclosure previously authorized under HD-MDP-19).
- Not authorized and not performed: pull request, merge-queue/auto-merge, branch-protection or visibility changes, bypass of a rejected push, force push, reset, rebase, history deletion, tag, release, deployment, hosting, domain, analytics or authentication changes. No app, dependency, requirement or sealed-artifact change was made.
- Repositories: `origin` = credential-free `https://github.com/pazfernando/markdown-preview.git`, GitHub, PUBLIC, viewer permission `ADMIN` (re-read with `gh` 2.68.0, account `pazfernando`, active, keyring/HTTPS; no login initiated and no credential read, copied or printed).

## Execution route and observed model

- Route: OpenCode ACP, configured default model, no `model` override and no delegation.
- Tools: `git` and `gh` CLI only for repository/provider operations; no GitHub MCP or alternate runtime.
- Observed model: `nan/deepseek-v4-flash`.

## Preflight (Git CLI)

- `realpath` and `git rev-parse --show-toplevel`: `/home/pazfernando/projects/markdown-preview` (product root, inside `/home/pazfernando/projects`).
- Ownership: `pazfernando:pazfernando` for the checkout and `.git`.
- Worktrees: exactly one (`/home/pazfernando/projects/markdown-preview`).
- Locks: no `index.lock` or ref lock. No `MERGE_HEAD`, `rebase-merge`, `rebase-apply` or `CHERRY_PICK_HEAD`.
- Branch/HEAD before the action: `feat/wi-mdp-001` at `4c0c8c2f876fddd02e26713d2a3d12c1041f66a1`; local `main` at `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`.
- Commit identity: repository-local `Fernando Paz <paz.fernando@gmail.com>`; global identity untouched.
- Working tree: clean except the intentionally excluded untracked `.openclaw/`, `.bench-opt.mjs` and `sec-files.txt` (none staged or committed).
- No concurrent Git writer observed.

## Fetched remote state

`git fetch origin --prune --tags` then `git ls-remote origin`:

- `refs/heads/main` = `bf17cd0226a0373b38d8c076a1fdee27938f0e8f`
- `refs/heads/feat/wi-mdp-001` = `4c0c8c2f876fddd02e26713d2a3d12c1041f66a1`
- Repository `HEAD` symref = `refs/heads/main`; default branch `main`.

## Histories inspected before integration

- Local `main` (`2b78c6f`): single root commit "Add product documentation, owner decisions and independent reviews for markdown-preview".
- Feature branch: 24 commits ahead of local `main`, ending at `4c0c8c2`; the accepted source is `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`.
- Remote `main` (`bf17cd0`): single independent root commit "Initial commit" containing only `LICENSE` (MIT, "Copyright (c) 2026 Fernando Paz", 21 lines).
- `git merge-base main origin/main` returned no common ancestor: the two histories are unrelated. The license is unambiguous (same copyright holder, permissive MIT text); nothing indicated a different license intent.

## Integration performed

1. `git switch main`; `git merge --ff-only feat/wi-mdp-001` — fast-forwarded `main` to `4c0c8c2` (no commits rewritten).
2. `git merge --allow-unrelated-histories --no-edit origin/main` — the explicitly authorized unrelated-histories merge combined the two known histories without rewriting either.
3. Result: merge commit **`b3a93138dbccf7fb11b10d020031b7720e28ee41`** with parents `4c0c8c2f876fddd02e26713d2a3d12c1041f66a1` and `bf17cd0226a0373b38d8c076a1fdee27938f0e8f`. One file added (`LICENSE`, 21 lines), no conflicts, no content discarded.
4. `LICENSE` blob SHA-256 `ff1f47656762d03626b86046e0e298516ac3b257ae83813eefa85eb9fc27912c`, identical to the blob on `origin/main`.

## File delta

`git diff --shortstat 2b78c6f b3a9313` — **493 files changed, 61,804 insertions(+), 45 deletions(-)** (489 added, 4 modified). Relative to the feature tip, the merged tree adds exactly `LICENSE`.

## Premerge checks against the combined tree

All checks ran at merge commit `b3a9313` on this host (Linux x64, Node v24.22.2, npm 11.19.1), developer-executed, not independent QA:

| Check | Command | Result |
| :-- | :-- | :-- |
| Typecheck | `npm run typecheck` | clean, no diagnostics |
| Unit tests | `npm run test:unit` | **114/114 passed**, 6 files, 3.65 s |
| Build | `npm run build` / `npm run build:test` (run by the Playwright `webServer`) | succeeded |
| Browser tests | `npm run test:e2e` (Playwright Chromium, `127.0.0.1:4173`) | **57/57 passed**, 46.1 s |

Selected observed measurements from the run: 262,144-byte file load 46.4 ms (MDP-03); fail-closed 4,993.3 ms input-to-failure and 5,315 ms wall clock (MDP-13, within the 5 s failure budget); a render released at 1,995 ms is accepted (1,992.9 ms); a render released at 2,100 ms is not accepted and fails closed within 5 s; forced post-insertion violation clears output immediately; CSP smoke checks and no-network/no-storage checks pass.

## Preserved sealed artifacts (re-hashed on the merged tree)

- Requirements r9: `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`
- QA r10 `qa-report-r10.md`: `fd376da60c93f2d6716804c30808bd2a87857e2c54a51a13b4c79f2c83cb661b`
- Security r10 `security-review-implementation-r10.md`: `4e187f0848e8172caec41fef8eb9061e8829a9fcdb9b53f774ad4d86a591b498`
- Accepted source: `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`

No sealed source, review, report or evidence file was edited, and the merge conflict-free touched no tracked product byte beyond adding `LICENSE`.

## Push and remote verification (merge commit)

- Command: `git push origin main` (non-force, no `--force`, `--force-with-lease`, tags or deletion).
- Result: `bf17cd0..b3a9313  main -> main`; accepted fast-forward.
- `git ls-remote origin refs/heads/main` returned `b3a93138dbccf7fb11b10d020031b7720e28ee41`, equal to local `main` and `HEAD` at that moment.
- Ancestry after push: `4c0c8c2` (feature tip) is an ancestor of `b3a9313`; `bf17cd0` (original remote main) is an ancestor of `b3a9313`.
- Default branch remained `main`; visibility remained PUBLIC; no PR, tag, release, protection, visibility, auth or deployment change.

## Documentation commit and final read-back

This record, the `HD-MDP-20` checkpoint in `WORK_ITEM.md`, and the `PROJECT.md` execution facts are committed on `main` after the verified merge push. The remote `main` ref was re-read after that documentation push and equalled local `main`; the literal post-push read-back is appended below in the follow-up commit.

## Remaining limitations

- These premerge checks are developer-executed reproduction, not renewed independent QA/Security. They do not change the r10 PASS bindings, which remain bound to `a99e19b` under requirements r9.
- The product remains **not deployed** and is not an online or hosted service. No release or production artifact was produced by this merge.
- The merge changes repository state only; it does not constitute human acceptance of new bytes (there are no new application bytes).

## Post-record read-back (appended)

- Documentation commit `8148faaca5a4848f50abba661bba732853e2c338` (this record, `WORK_ITEM.md` HD-MDP-20, `PROJECT.md` execution facts) was pushed non-force: `b3a9313..8148faa  main -> main`.
- `git ls-remote origin refs/heads/main` returned `8148faaca5a4848f50abba661bba732853e2c338`, equal to local `main`/`HEAD`.
- Ancestry re-checked after that push: both `4c0c8c2f876fddd02e26713d2a3d12c1041f66a1` (feature tip) and `bf17cd0226a0373b38d8c076a1fdee27938f0e8f` (original remote main) remain ancestors of `main`.
- This closing paragraph is carried by the final documentation commit pushed immediately after this read-back; its own non-force push was verified the same way (`git ls-remote` equal to local `HEAD`), and the literal final SHA is stated in the execution report.
