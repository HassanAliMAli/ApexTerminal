# ApexTerminal AI engineering setup

The workstation tool directory is `~/.local/share/apex-ai`. It contains pinned npm packages, uv environments, and checksum-verified native binaries. Run `opencode` or `codex` from the project root in WezTerm.

```bash
bash scripts/ai-engineering/check.sh health
bash scripts/ai-engineering/check.sh config
bash scripts/ai-engineering/check.sh mcp
bash scripts/ai-engineering/check.sh init /path/to/new-project
```

OpenCode reads MCP entries under `mcp.servers` in `~/.config/opencode/opencode.json`. Codex reads `mcp_servers` in `~/.codex/config.toml`. Both discover project skills under `.agents/skills`. OpenSpec stores requirements, changes and archives under `openspec/`.

Use Serena for targeted semantic navigation, Context7 for authoritative public API documentation, and the project specialist roles when they help with a focused review. Browser MCPs are available for interactive inspection; automated browser tests are disabled unless the owner explicitly authorizes them.

Run permitted local checks with the `secrets`, `sast`, and `dependencies` commands. CI retains security scanning, linting, type checks, reference generation and builds. There are no automated test jobs.

The application agent supports console traces with `OTEL_TRACES_CONSOLE=true` and collector export with `OTEL_EXPORTER_OTLP_ENDPOINT`. Use synthetic requests for console tracing and inspect only trace IDs, timings and outcomes. Backend instrumentation, metric baselines and cross-service propagation require separate runtime verification.

See [workflow](AGENT_WORKFLOW.md), [tools](TOOL_REGISTRY.md), [skills](SKILLS_REGISTRY.md), [verification](VERIFICATION_REPORT.md), and [maintenance](MAINTENANCE.md).

The [post-installation audit](../engineering/HARNESS_AUDIT.md) records live assistant probes and the remaining verification gaps.
