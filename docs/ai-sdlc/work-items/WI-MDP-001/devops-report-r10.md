# WI-MDP-001 — DevOps report r10 (local build reproduction and scans)

Date: 2026-11-28 (America/Bogota; evidence timestamps UTC in logs). Role: `ai-sdlc-devops`.
Observed runtime/model for this run: **`nan/deepseek-v4-flash`** — the configured default, with no
model override and no configuration change.

This is local DevOps reproduction and scan evidence. It is **not** an acceptance verdict, not
independent QA, not a Security verdict, and not release or deployment authorization. Per
`VERIFICATION_DELIVERY.md`, DevOps reports delivery/check outcomes and gaps rather than a PASS/FAIL
acceptance verdict.

## 1. Authority and binding inputs

- Product root: `/home/pazfernando/projects/markdown-preview`.
- Product context: `docs/ai-sdlc/PRODUCT_CONTEXT.md`, SHA-256
  `b17b146ae741403995e4bf3593e2f3cacb36b364409ecaa54a45627136b4ff6d` (verified on disk).
  It declares reviewer `ai-sdlc-security` and **skills `[]`**; no skill was selected, installed or
  claimed for this run.
- Work item: `docs/ai-sdlc/work-items/WI-MDP-001/WORK_ITEM.md` (read; Coordinator-owned working
  tree file, not edited).
- Approved requirements r9: `docs/ai-sdlc/work-items/WI-MDP-001/requirements.md`, SHA-256
  `9f187b09f9d2f6324f717a02a07811b8728d29a984c27ae190ceb28919ab0b2e`, independently reviewed PASS
  in `requirements-review-r9.md` SHA-256
  `85f6a4ad14f46e86239ef65b286bc9cb4fb8814d4cd54ab1f0a26a4f4b8aa81d` (binding only to the r9 hash).
  HD-MDP-16 parameters: failure state 5,000 ms on the render-start → failure-state clock; successful
  preview 2,000 ms; editor display 500 ms; ceiling 262,144 raw bytes inclusive (reject 262,145);
  file processing 1 s.
- Implementation evidence: `implementation-correction-r10.md` SHA-256
  `760c67d4a24c88090624f9f34af35c0ae3563b3519503525ba555616c35c0237`, read in full and re-hashed
  on disk. Its evidence manifest `evidence/r10/hashes.txt` was independently verified **28/28 OK**
  from the `evidence/r10` directory before any other action.
- Supplied Implementation facts (not independently asserted by this role; no Git/`.git` access):
  code commit `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`, evidence bundle commit
  `addae4bf778e45613196e23c05ae6bbed7069f1a`, recorded HEAD
  `9a3059645b3e0c382279491e1dc653aa98722ce9`, branch `feat/wi-mdp-001`, base
  `2b78c6f2d96534cdeaca564bbf269f8f6cc18def`.
- Approved scope `docs/ai-sdlc/scope-2026-11-26.md`; constraints
  `docs/ai-sdlc/PRODUCT_CONSTRAINTS.md`; project facts `docs/ai-sdlc/PROJECT.md`; repository
  `AGENTS.md`; shared `README.md`, `PROJECT_EXECUTION.md`, `VERIFICATION_DELIVERY.md`,
  `PRODUCT_CONTEXT_CONTRACT.md`. Product glossary `docs/ai-sdlc/GLOSSARY.md`.
- Predecessor DevOps report `devops-report-r9.md` SHA-256
  `fab5a75efea32320bdab22e5147a613e65b02a7806bd93fcc72b412d05a3a32d` was read for method and
  gap continuity only. **No earlier verdict is inherited or re-issued here.**

## 2. Scope executed and explicit non-goals

Executed locally, read-only against sealed artifacts:

1. Verified the implementation evidence manifest (28/28) and the implementation source/test manifest
   (35/35) byte-for-byte.
2. Reproduced the production build **twice** from the current working tree into isolated
   `mktemp`-style directories outside the checkout, preserving the implementation `dist/`.
3. Recomputed per-file digests and the artifact-set digest and compared with the implementation's
   recorded values.
4. Ran the available local static checks and dependency checks: TypeScript typecheck, offline
   dependency audit, dependency-tree integrity, CycloneDX SBOM, secret-pattern scan, CSP/inline
   content inspection, network/storage primitive inspection.
5. Recorded environment identity, missing scanners/providers, preservation and cleanup.

Explicit non-goals / not done: no browser or end-to-end suite (QA owns it), no performance or
display measurement (QA owns F-3/F-5), no production code, test or configuration edit, no
dependency install or lockfile change, no Git/`.git`/provider operation, no remote, push, PR, login,
publication, provisioning or deployment, no DAST (no runnable API target exists), no onward
delegation.

## 3. Environment identity

Recorded in `evidence/devops-r10/environment.txt`:

| Field | Value |
| --- | --- |
| Host | `fernando-OC` |
| OS / arch | Linux 7.0.0-43-generic x86_64 |
| CPU | AMD Ryzen 7 7730U with Radeon Graphics |
| Node / npm | v24.22.2 / 11.19.1 |
| Vite | 8.4.0 |
| TypeScript | 7.0.2 (devDependency) |
| Observed runtime model | `nan/deepseek-v4-flash` (configured default, no override) |
| Environment class | **local-only / NOT PROVISIONED** |

No cloud account, remote environment, registry push or deployed target was contacted or created.

## 4. Source and revision inputs

I did **not** run Git or read `.git`; commit/branch/HEAD facts above are supplied by
Implementation/Coordinator. Instead I bound the build inputs by content:

- `evidence/r10/hashes.txt` (implementation bundle manifest): **28/28 OK** recomputed from
  `evidence/r10`.
- `evidence/r10/source-test-manifest.txt` (35 files: `AGENTS.md`, `index.html`, `package.json`,
  `package-lock.json`, `playwright.config.ts`, `public/styles.css`, `README.md`, `tsconfig.json`,
  `vite.config.ts`, `src/*` (13), `tests/*` (17)): **all 35 OK** recomputed from the repository root.
  This establishes that the tree used for the reproduced build is byte-identical to the
  implementation's recorded source inputs. It does not by itself prove the supplied commit id; that
  remains Implementation-supplied evidence.
- `package-lock.json` SHA-256 `c93c44605ee54ac29ca8ba95466d493113ddb489428d2844af8451a129a94ed5`
  (unchanged; matches the implementation preservation value).

## 5. Build reproduction and artifact identity

Commands run from the repository root (logs in `evidence/devops-r10/`):

```sh
npm run typecheck
npx vite build --outDir /tmp/devops-r10-b1 --emptyOutDir
npx vite build --outDir /tmp/devops-r10-b2 --emptyOutDir
```

The isolated output directories preserve the implementation's `dist/` untouched. Both builds
completed with exit 0, 33 modules transformed, Vite 8.4.0.

### Per-file digests (build 1 == build 2 == implementation `dist/`)

| Delivery file | SHA-256 |
| --- | --- |
| `dist/assets/index-BXN9Scfy.js` | `bdc3fc0786ef1a387e35f209ca1497ff3667c24212fccbeba2a181dcb58cf704` |
| `dist/index.html` | `e3f1a1cf239683baafd2b48d8facb95ad7a9d1750afa82c2d8aa796b989cbe2b` |
| `dist/styles.css` | `e9cf44fb8cc9a6c6727bae98a225c849945b4f9988b76c44d63bf1683d763b15` |

`diff` of build 1 against build 2 is empty; `diff` against the implementation
`evidence/r10/dist-digests.txt` is equal modulo line order. The implementation `dist/` currently on
disk also matches these digests.

### Artifact-set digest

Reproduced value: **`58b52f3fc61447d30951d2608c58e829d2d8dedbb31487c43c14dc6a3ac69103`** — equal to
the implementation value.

Reproducible definition used here (also in `evidence/devops-r10/artifact-set-lines.txt` and
`artifact-set-digest.txt`): take the three per-file SHA-256 hex digests, order the files by path
(`dist/assets/index-BXN9Scfy.js`, `dist/index.html`, `dist/styles.css`), concatenate each digest
followed by a newline, and SHA-256 that byte string. The implementation's historical r9 file used a
line-sorted variant; this report records the exact r10 method so the value can be recomputed without
guessing.

```
sha256("bdc3fc07...f704\n" + "e3f1a1cf...be2b\n" + "e9cf44fb...3b15\n")
  = 58b52f3fc61447d30951d2608c58e829d2d8dedbb31487c43c14dc6a3ac69103
```

**Conclusion:** the local build is reproducible from the recorded source inputs and produces exactly
the implementation-declared artifact-set digest. This is build reproducibility evidence, not a
release artifact: there is no signing, registry, immutability or provenance attestation beyond local
content hashing.

## 6. Local scans and checks

All results are in `evidence/devops-r10/scan-summary.txt` and the individual files.

| Check | Command / method | Result | Evidence |
| --- | --- | --- | --- |
| Static type check | `npm run typecheck` (`tsc --noEmit`) | exit 0, clean | `typecheck.log` |
| Dependency audit | `npm audit --offline --json` | exit 0; 0 advisories (0 low/moderate/high/critical); 128 deps | `audit-offline.json` |
| Dependency tree | `npm ls --all` | exit 0; 69 UNMET **optional** platform-specific binaries only; no required dep missing/invalid | `npm-ls-all.txt`, `npm-ls-prod.txt` |
| SBOM | `npm sbom --sbom-format cyclonedx` | CycloneDX 1.5, 82 components, tool npm/cli 11.19.1 | `sbom-cyclonedx.json` |
| Secret patterns (app/config) | regex scan over `src`, `tests`, `public`, `index.html`, manifests, configs, `README.md`, `AGENTS.md` | 0 findings | `secret-scan-app.txt` |
| Secret patterns (repo-wide) | same patterns incl. `docs/` | 2 matches, both historical report prose quoting scan patterns; not credentials; no value printed | `secret-scan-repo-notes.txt` |
| CSP and inline content | parse source and built `index.html` | CSP present; no `unsafe-inline`, no `unsafe-eval`; 0 non-empty inline scripts; 0 inline handlers; 0 `style=` | `csp-inline-scan.txt` |
| Network/storage primitives | grep built bundle | `fetch(` 0, `XMLHttpRequest` 0, `WebSocket` 0, `sendBeacon` 0, `EventSource` 0, `localStorage`/`sessionStorage`/`indexedDB` 0 | `bundle-network-primitives.txt` |
| External references | grep source/built HTML/CSS | source: only W3C XHTML namespace constant; built HTML/CSS: none | `external-reference-check.txt` |

The CSP is `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'none'; font-src
'none'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none';
worker-src 'none'; manifest-src 'none'; form-action 'none'; base-uri 'none'`.

Notes and honest limits:

- `npm audit --offline` consulted the **local npm cache**. It made no registry request; therefore
  advisory-database freshness/date is not established, and "0 advisories" is not a claim about the
  public advisory state at this time.
- The 69 `UNMET OPTIONAL DEPENDENCY` entries are platform-specific optional binaries (for example
  TypeScript platform packages and rolldown bindings). They are expected in this environment and are
  not missing runtime requirements.
- DAST is **not applicable**: the product is a static client-side page with no backend/API and I
  started no preview server. No dynamic scan was performed or claimed.

## 7. Software bill of materials

`npm sbom --sbom-format cyclonedx` produced `sbom-cyclonedx.json` (CycloneDX 1.5, 82 components,
generated from the local lockfile/tree by npm 11.19.1). This is an available SBOM generated locally;
it is not a signed or attested supply-chain artifact.

## 8. Delivery promotion and environment status

- CI/CD pipeline: **NOT CONFIGURED**. There is no `.github/`, no workflow YAML, no `Dockerfile`, no
  Jenkinsfile and no Terraform/IaC file in the repository.
- Remote/provider controls (protected branch, required checks, manual production approval,
  environment protection, provenance/immutability): **UNVERIFIED / NOT PRESENT** — there is no
  remote, no provider and no deployed environment. Nothing in this report should be read as
  provider-side enforcement.
- Test environment: **local-only / NOT PROVISIONED**.
- Deployment: **NOT DEPLOYED**. No hosting, domain or TLS action occurred.
- Rollback: only local rebuild/rollback to a previous digest is possible; no deployed candidate or
  migration exists to roll back.
- Negative gate checks from `VERIFICATION_DELIVERY.md` (failed/missing evidence, stale approval,
  digest mismatch, rebuild-on-promotion, superseded/concurrent candidate): **not executable** without
  a pipeline or provider. They are recorded as UNVERIFIED, not passed.

Against the owner-approved trunk-based strategy in `PROJECT_EXECUTION.md`, the repository is a local
Git checkout with no remote: the policy target is documented, but no pre-merge binding, protected
`main`, test deployment, promotion-without-rebuild or enforced manual production approval exists yet.

## 9. Missing checks, limitations and blockers

1. **No independent browser/end-to-end suite here.** QA owns browser verification, the success-clock
   (input → validated, < 2,000 ms) and failure-clock (render-start → render-error, < 5,000 ms)
   measurements, the early-rejection regression, and the F-3/F-5 display-instrument gap. DevOps did
   not execute or inherit those results.
2. **No SAST/secret-scanner/container/IaC scanner installed.** `semgrep`, `eslint`, `snyk`, `trivy`,
   `grype`, `syft`, `osv-scanner`, `retire`, `gitleaks`, `detect-secrets` are all absent on this
   host. Only regex secret matching and TypeScript checking were available. This is a recorded tool
   gap, not a clean SAST result.
3. **Offline advisory data.** Dependency audit freshness is unknown (see §6).
4. **No CI/provider enforcement.** All promotion controls are UNVERIFIED/NOT PRESENT (§8).
5. **Single machine, single Node/npm and single Vite version.** Reproducibility across hosts or
   toolchains is not quantified.
6. **Commit identity is supplied, not independently verified.** Per role routing, this specialist
   does not run Git; content binding is established through the 35/35 source manifest instead.
7. **Implementation r10's own open items remain open** (display instrument, independent coverage,
   changed fail-closed timing needing independent QA/Security). DevOps does not waive or resolve
   them.

No DevOps-side blocker prevents the requested local reproduction; the missing checks above constrain
what this evidence can support.

## 10. Preservation, cleanup and rollback

Preservation readback (`evidence/devops-r10/preservation.txt`) reproduced unchanged: requirements
r9, requirements-review-r9, implementation-correction-r10, qa-report-r9, security-review-r9,
devops-report-r9, `PRODUCT_CONTEXT.md`, `PROJECT.md`, `PRODUCT_CONSTRAINTS.md`, `AGENTS.md`,
`package-lock.json`. The implementation `dist/` was not modified (digests unchanged). Sealed
historical reports and evidence directories were not edited.

Cleanup: the two reproduced builds live under `/tmp/devops-r10-b1` and `/tmp/devops-r10-b2`; the
repository received only this report and `evidence/devops-r10/`. No server or browser process was
left running. No dependency install, lockfile change, `.openclaw`/cache deletion or staging occurred.
The temporary build directories can be deleted at any time without affecting the repository.

## 11. Handoff to Coordinator

- Report: `docs/ai-sdlc/work-items/WI-MDP-001/devops-report-r10.md` (this file).
- Evidence directory: `docs/ai-sdlc/work-items/WI-MDP-001/evidence/devops-r10/` with
  `hashes.txt` (manifest of every evidence file plus this report, excluding itself).
- Reviewed implementation identity: code `a99e19bbcf791b8a1d3da82926ddb27f8ddde3cc`, evidence
  bundle `addae4bf778e45613196e23c05ae6bbed7069f1a`, recorded HEAD
  `9a3059645b3e0c382279491e1dc653aa98722ce9` (supplied).
- Reproduced artifact set digest: `58b52f3fc61447d30951d2608c58e829d2d8dedbb31487c43c14dc6a3ac69103`.
- Environment identity: local-only / **NOT PROVISIONED**.
- Delivery promotion: **UNVERIFIED** (no CI, remote, provider or deployment).

Recommended next independent steps (not performed here): QA measures both clocks and executes its
coverage list against the exact artifact; Security re-reviews the changed `src/app.ts` fail-closed
path. DevOps evidence may be supplied to both, but neither verdict is implied by it.

## 12. Boundaries

Local DevOps evidence only. It does not modify or approve architecture, does not waive any known
gap, does not declare acceptance or a security result, and grants no remote, push, PR, publication,
hosting, deployment or external-send authority. The accepted same-reviewer limitation for
`ai-sdlc-security` remains as recorded by the owner and is not affected by this report.
