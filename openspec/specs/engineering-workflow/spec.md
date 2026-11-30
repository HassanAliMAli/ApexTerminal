# Engineering workflow

## Purpose

Retain reproducible engineering decisions and verification evidence.

## Requirements

### Requirement: Shared change record

A substantial engineering change SHALL retain its requirements, acceptance criteria, design decisions, and verification evidence in the repository.

#### Scenario: Record a completed change

- **WHEN** implementation is ready for delivery
- **THEN** the handoff identifies the OpenSpec change, relevant files, permitted verification evidence, commit, and outstanding risks

### Requirement: Owner-authorized automated tests

Project contributors MUST NOT create, restore, or run automated tests, test-only infrastructure, or test coverage unless the project owner explicitly authorizes that work. TDD and test-driven agent workflows are disabled by default.

#### Scenario: Verify a normal change

- **WHEN** a change needs verification
- **THEN** contributors use source review, linting, type checking, builds, documentation generation, and security or dependency scans as applicable, and record which checks ran

### Requirement: Direct main delivery

Development MUST occur on `main`. Pull requests, feature branches, worktrees, and merge reviews are not mandatory project gates. Contributors MUST preserve Git history and unrelated branches.

#### Scenario: Deliver an authorized change

- **WHEN** the owner authorizes delivery
- **THEN** the contributor commits and pushes directly to `origin/main` without force-pushing or rewriting history
