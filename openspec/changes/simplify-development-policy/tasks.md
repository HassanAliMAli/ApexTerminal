# Tasks

- [x] Remove automated test suites and test-only scripts, fixtures and configuration.
- [x] Remove test-only JavaScript dependencies and scripts; refresh affected npm lockfiles.
- [x] Remove automated test jobs and test-only CI workflows; preserve security, lint, type, reference and build checks.
- [x] Update project instructions, assistant agents, skills and engineering documentation.
- [x] Update the active engineering workflow specification.
- [x] Remove pytest and VCR tooling from the Python lock graph and update Poetry's content hash; verify parsed lock data and hash locally.
- [ ] Regenerate CycloneDX snapshots with their supported generator.
- [x] Verify final source and dependency changes with available permitted non-test checks.
- [x] Commit and push directly to `main`; GitHub accepted the push without changing branch-protection settings.
