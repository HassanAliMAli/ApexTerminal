# Agent workflow

Read the repository's `AGENTS.md` and load only the skills needed for the current change. Use OpenSpec to record requirements, acceptance criteria, design decisions and tasks for substantial work. Use Serena for targeted semantic navigation and Context7 for unfamiliar public APIs or dependency upgrades.

All development takes place on `main`. Commit and push directly to `origin/main` when the owner authorizes delivery. Do not require feature branches, worktrees, pull requests or merge reviews. Preserve existing Git history and unrelated branches.

Do not create, restore or run automated test suites unless the owner explicitly authorizes them. This restriction applies to TDD procedures, test-specific fixtures, coverage and CI test jobs. Permitted verification includes source review, linting, type checking, builds, documentation generation and security/dependency scans. Record exactly which checks ran and their outcomes in the OpenSpec change. Browser interaction can be used for manual inspection when authorized; do not execute automated browser tests.

Validate contracts, authorization and data boundaries through source inspection and permitted static checks. Preserve security scanning and application behavior. Resolve relevant findings before delivery and inspect the final diff.

## Handoff

Record the change, commit, modified files, permitted checks and evidence, known limitations and remaining tasks in the OpenSpec change. Do not require a separate worktree or reviewer handoff.

## Specialist routing

OpenCode loads project roles from `.opencode/agents/`. Codex loads them from `.codex/agents/` in a trusted checkout. Route focused questions to the role that owns the relevant discipline.

| Role | Work |
|---|---|
| `apex-architecture` | Contracts, design decisions and task sequencing |
| `apex-frontend` | React, TypeScript and accessible interactions |
| `apex-service` | API, authorization, persistence and migrations |
| `apex-operations` | Native runtime, CI and deployment readiness |
| `apex-quant` | Financial correctness and chart rendering |
| `apex-design` | Interaction and visual review |
| `apex-review` | Source review for correctness and security |
| `apex-quality` | Acceptance criteria, performance and verification |
| `apex-debug` | Reproduction and root-cause analysis |
| `apex-documentation` | Architecture records, verification evidence and handoff |
