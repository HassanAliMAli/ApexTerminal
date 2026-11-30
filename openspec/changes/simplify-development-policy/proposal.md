# Simplify development policy

## Why

The project owner has explicitly authorized removal of automated test infrastructure and mandatory test workflows, and direct development on `main`.

## What changes

- Remove test suites, test-only fixtures, configurations, scripts, dependencies, coverage tooling and CI test jobs.
- Prohibit creating, restoring or running automated tests without explicit owner authorization.
- Disable TDD and test-driven workflows in project-level instructions and engineering procedures.
- Make direct-to-main commits and pushes the delivery policy, with no mandatory branches, worktrees, pull requests or review gates.
- Preserve production behavior, licensing, security scans, lint, type checks, builds, AI tools and OpenSpec.

## Out of scope

- Global assistant configuration or other repositories.
- History rewriting, force pushes, unrelated branch deletion, deployment, Docker or production changes.
- Relaxing security controls unrelated to direct push.
