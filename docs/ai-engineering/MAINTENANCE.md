# Maintenance

Initial private backups remain under `~/.local/share/apex-ai/backups/`. Back up assistant configuration with `bash scripts/ai-engineering/check.sh backup`; keep backups private and outside Git.

For tool updates, review the upstream release, stage the exact candidate version, inspect its lockfile diff and verify with permitted builds, type checks and connectivity checks. Reproduce the active npm package graph with `bash scripts/ai-engineering/check.sh reproduce-npm`. Verify checksums for native executables and retain a rollback version until both assistants pass connectivity checks.

For MCP rollback, remove or disable only the affected entry. Compare assistant configuration privately before restoring whole files so newer settings are preserved. Remove only symlinks verified to point to the dedicated Superpowers version directory.

If MCP discovery fails, parse both configurations, check executable paths and inspect client status. Enable optional servers only for sessions that need them. Keep Chrome DevTools disabled during ordinary interactive browser inspection.

GitHub MCP uses the official remote read-only server. Set `APEX_GITHUB_MCP_TOKEN` through a secure environment mechanism with least privilege. Context7 queries should include only public package names and focused documentation questions. Obtain the required Node and Python versions before running native builds. Automated tests remain disabled unless the owner explicitly authorizes them.

## Local entry point

Run these commands from the repository root:

```nu
nu scripts/ai-engineering/harness.nu health
nu scripts/ai-engineering/harness.nu config
nu scripts/ai-engineering/harness.nu mcp
nu scripts/ai-engineering/harness.nu setup-hook
nu scripts/ai-engineering/harness.nu staged-secrets
```

The staged-secret hook uses Gitleaks and preserves existing hooks using pre-commit's default migration behavior. Security scans run locally and in CI on `main`.
