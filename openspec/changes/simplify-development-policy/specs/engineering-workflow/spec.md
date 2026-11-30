# Engineering workflow

## Requirements

### Requirement: No automated tests without owner authorization

Contributors MUST NOT create, restore or run automated tests, test-only infrastructure, or coverage tooling unless the project owner explicitly authorizes it. TDD and test-driven workflows are disabled by default.

#### Scenario: Verify a normal code change

- **WHEN** a code change needs verification
- **THEN** contributors use source inspection, linting, type checking, builds, documentation generation, and security or dependency scans as applicable, recording only checks actually performed

### Requirement: Direct-to-main development

Development MUST occur on `main`. Feature branches, worktrees, pull requests and merge reviews are not mandatory gates. Contributors MUST preserve Git history and unrelated branches.

#### Scenario: Deliver a change

- **WHEN** delivery is authorized
- **THEN** the contributor commits and pushes directly to `origin/main` without force-pushing or rewriting history
