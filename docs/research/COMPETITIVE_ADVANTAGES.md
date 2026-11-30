# Competitive advantages and product direction

**Research date: 2026-11-30.** These are strategic hypotheses grounded in current architecture and competitor documentation; they require user validation and engineering prototypes.

## Product thesis

Make ApexTerminal the self-hosted financial workspace where charts are explainable, data semantics are explicit, and analysis composes with the user's authorized tools and dashboards. The advantage would come from a coherent system boundary, not a longer list of indicators.

## Potential advantages

| Advantage hypothesis | Why it could matter | Existing foundation / constraint | Feasibility and proof required |
|---|---|---|---|
| Source-aware chart correctness | A visible chart can disclose tick size, session, timezone, data source/freshness, correction and adjustment semantics alongside values | Phase 2 identified generic data transport but no financial schema | High complexity. Prove with deterministic synthetic fixtures and contract review before provider integration. Acceptance: any displayed bar can be traced to source contract and transformation version. |
| One chart state model across dashboards, layouts and AI | Maintain chart and workspace state through navigation, sharing and authorized assistant tools | FINOS dashboard, plugin, permission, Copilot and MCP boundaries are reusable; no chart state schema today | Medium-high. Acceptance: versioned charts restore, scope permissions are enforced, AI receives only selected authorized data and does not mutate without confirmation. |
| Reproducible interactive analysis | Share a study with inputs, calculation definitions, data snapshot identifier and time range | Workspace sharing/templates exist; no first-party study engine or market data store | High. Requires versioned formulas, point-in-time data and exportable provenance. Acceptance: same inputs/data/version produce exact outputs independent of render timing. |
| Order-flow capability with explicit data caveats | Combine price chart with optional footprint/depth views when a future source provides relevant events | No first-party instrument/trade/depth pipeline; specialist products show the value of detailed orderflow, with tick/depth prerequisites | Very high and data/license dependent. No order-flow promise until acquisition rights and classification correctness are established. |
| AI grounded in chart state and evidence | Ask questions about visible range, compare studies, summarize events and produce citations to data | Agent and MCP already exist, but chart artifacts lack financial semantics | Medium-high. Acceptance: answer includes symbol/timeframe/range/source freshness/formula IDs; invalid/stale data is surfaced; no autonomous execution. |
| Open extension surface without surrendering core trust | Let teams add studies/widgets under existing permission model while keeping core data contracts stable | Approved plugin lifecycle and sandbox are established; arbitrary backend-authored figures are not a chart engine | High. Need capability-scoped chart API, version policy, resource bounds and extension audit. |
| Transparent performance instead of anecdotal superiority | Publish workload and device-specific chart budgets and traces | Phase 2 includes a Plotly baseline but no competitor comparison | Medium. Acceptance: reproducible internal benchmark and disclosed environment; compare candidates only with equivalent fixture and permitted means. |

## Positioning boundaries

- Keep FINOS Workspace shell, access control, sharing, approved plugins and AI/MCP as strengths.
- Build first-party financial chart semantics as a distinct layer and keep generic Plotly analytics intact.
- Avoid claiming superiority over TradingView until a matched usability and performance study exists.
- Avoid a roadmap that implies exchange-grade depth, backtest accuracy, real-time coverage or execution before data rights and service architecture exist.
- Treat open source as a cost/licensing property of software, not as free real-time market data.

See [feature priorities](FEATURE_PRIORITIES.md) for sequencing and measurable gates.
