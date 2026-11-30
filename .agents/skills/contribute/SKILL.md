---
name: contribute
description: Change ApexTerminal on main, run permitted non-test engineering checks, sign off commits, and push directly to origin/main.
---

# Contribute

## Project policy

- Work directly on `main`. Do not create feature branches, worktrees or pull requests.
- Do not create, restore or run automated tests of any kind unless the project owner explicitly authorizes them. Do not use TDD or reinstate test suites, test-only fixtures, test configurations, test scripts, test dependencies, coverage tooling or test CI jobs.
- Preserve production dependencies, runtime behavior, security controls and generated documentation workflows.
- Run relevant lint, type, build, documentation-generation, dependency-audit and security-scan commands. Do not run a test runner or a test-specific workflow.

## Before editing

1. Read `AGENTS.md`, check `git status --short --branch`, and confirm the current branch is `main`.
2. Read the relevant source, specifications, docs and dependency manifests. Use OpenSpec for substantial changes and update its requirements, design, tasks and verification record.
3. Use Serena and structural search for targeted navigation. Use Context7 for unfamiliar or upgraded APIs.

## Permitted checks

| Area | Commands |
|---|---|
| Backend lint | `ruff check backend` from `backend-api` |
| Frontend lint and types | `npx biome ci .` and `npm run typecheck` from `frontend` |
| Frontend build | `npm run build` from `frontend` |
| Agent types | `npm run typecheck` from `agent` |
| Documentation references | `npm run reference` from `website` |
| Documentation types and build | `npm run typecheck && npm run build` from `website` |
| Example plugins | `npm ci --ignore-scripts && npm run build` from the example directory |
| Dependency and security scans | `bash scripts/ai-engineering/check.sh dependencies`, `secrets` or `sast` |
| Plugin package validation | `python -m scripts.plugin_check <plugin-version-directory>` from `backend-api/backend` |

Before running commands that generate reference data, check the relevant guide and preserve ignored local files. Never run tests unless the owner explicitly authorizes them.

## Dependency and reference-data changes

- Use current manifests and lockfiles for dependency reviews. Record required license selections in `NOTICE`. Do not edit `sbom/` snapshots by hand.
- Generate frontend reference data with `npm run reference` in `frontend`, and agent reference data with `npm run reference` in `agent`. Backend reference data is generated with `python -m scripts.export_reference_data` from `backend-api/backend`. The docs site coordinates these through `npm run reference` in `website`.
- The Workspace MCP surface source lives in `backend-api/backend/reference-inputs/workspace_mcp_sidecar_surface.json`; regenerate it with `python -m scripts.export_workspace_mcp_surface` when its documented surface changes.
- Generate widget schema artifacts with the maintained schema-generation scripts. Do not recreate test fixtures or generated files by hand.

## Commit and push

1. Inspect `git diff --check`, `git diff`, and `git status --short`.
2. Commit focused changes on `main` with `git commit -s -m "<imperative summary>"`. Use only the committer's own `Signed-off-by` trailer.
3. Push directly with `git push origin main`. Never force-push or rewrite existing history.
4. Report the commit, pushed status, permitted checks and any checks not run under the project policy.
