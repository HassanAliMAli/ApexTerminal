---
draft: true
---

# ApexTerminal Phase 2 audit

**Audited product revision** `9d3134f28a8505166dfabd735d102885c4f763be` · **Benchmark date** 2026-11-30 · **Scope** tracked product code, examples, service contracts, documentation and build/release wiring. The audit builds on Phase 0's native harness. It does not repeat harness installation, change application behavior, select vendors or activate market-data or broker integrations.

## Finding

ApexTerminal can retain the workspace and its authorization, sharing, plugin and AI boundaries. The source supports generic figures and live widget transport. A first-party financial chart workstation still needs typed instrument and time-series semantics, deterministic recovery, an incremental renderer contract, studies and durable drawings. Those boundaries should be proven using fixed synthetic inputs before any provider or broker work.

| Priority | Finding | Evidence and consequence |
|---|---|---|
| P1 | Separate chart data and workspace state | There are 47 declared workspace, identity, plugin and log tables. No first-party instrument, bar or drawing table surfaced. Dashboard snapshots already support workspace persistence and should keep that responsibility. [System architecture](SYSTEM_ARCHITECTURE.md#persistence-and-authorization) · [Technical debt D01–D04](TECHNICAL_DEBT.md) |
| P1 | Treat generic WebSockets as transport | Batched messages and reconnection are reusable. Financial correctness also requires a sequence-aware snapshot handoff, explicit replay and gaps, duplicate correction and entitlement-aware caches. [Charting data paths](CHARTING_CAPABILITIES.md#data-and-rendering-paths) |
| P1 | Measure a dedicated renderer before selecting it | Renderer-only Plotly median first draw rose from 48.3 ms at 250 bars to 459.2 ms at 8,000 bars. At 8,000 bars, median range change and last-close update both exceeded 360 ms by the two-frame proxy. Preserve Plotly for general figures and make a controlled comparison for the primary financial surface. [Renderer probe](PERFORMANCE_BASELINE.md#renderer-probe) · [Decisions](COMPONENT_DECISIONS.md) |
| P1 | Keep security and accessibility on the chart path | Source and plugin authorization, CSP and MCP exposure differ by surface. Existing grid controls need keyboard-equivalent chart-host actions and focus paths. Live permission revocation and assistive technology outcomes remain unmeasured. [Technical debt D05, D06 and D16](TECHNICAL_DEBT.md) |
| P2 | Budget shell and optional chart payloads separately | Fresh fixture readiness median was 46.104 s, including disposable provisioning. Frontend runtime output was 13.1 MB raw. The optional Plotly package was another 11.0 MB raw. Neither output total is a page transfer. [Startup](PERFORMANCE_BASELINE.md#startup) · [Distribution](PERFORMANCE_BASELINE.md#distribution-size) |

## Benchmarking the objective

Use TradingView's published Advanced Charts capabilities as a functional reference for multi-chart layouts, drawing synchronization, studies, session gaps and timeframe alignment. A performance comparison needs a separately authorized, comparable TradingView build and an agreed device, input fixture, viewport and workload. This audit did not execute TradingView or establish a comparative score. [TradingView Advanced Charts release notes](https://www.tradingview.com/charting-library-docs/latest/releases/release-notes/).

The first comparison should report first usable paint and p95 input-to-paint for pan, zoom and crosshair, frame deadline misses under steady and bursty synthetic events, history-range and tab/bookmark restore latency, browser and service memory, and initial bytes by route. Treat price/time alignment, correction handling, synchronized panes, drawing restoration, entitlement checks and keyboard operability as acceptance criteria. Pick numeric budgets with a target hardware class and visible bar count rather than treating a shared-laptop sample as an SLO. [Reproduction and gaps](PERFORMANCE_BASELINE.md#next-measurements) · [Decision gates](COMPONENT_DECISIONS.md#sequencing-and-acceptance-gates).

## Verification and limits

- Independent architecture review cross-checked dashboard concurrency, source revocation scope, MCP exposure and readiness. Independent frontend review checked the chart adapter's claims and traced pointer/keyboard behavior in the chart host. The charting specialist reproduced the data-size and adapter timing fixture on a second run.
- Executed evidence includes 37 targeted frontend tests, 19 Plotly tests, 13 browser-host stream tests, a timed runtime build, five native browser journeys, three fresh startup samples and isolated renderer probes. AG Grid DOM execution was unavailable because the example-local test dependencies were not installed. Executed checks establish behavior only for these fixtures.
- Unmeasured questions include a populated-database startup, approved-plugin data-to-paint latency, browser/GPU memory, multi-venue session behavior, realistic backfill and correction bursts, capacity across replicas, and accessibility with assistive technology. No production instance or external dataset participated.
- Unresolved product choices include the first asset classes and calendars, volume/adjustment conventions, concurrent pane count, expected chart history, data retention, independent chart controls when AI is off, and what should be kept compatible across prior widget versions. [Component decisions](COMPONENT_DECISIONS.md#sequencing-and-acceptance-gates).

## Audit documents

| Deliverable | Contents |
|---|---|
| [System architecture](SYSTEM_ARCHITECTURE.md) | Processes and runtime dependencies, API and data ownership, state, auth, plugins and AI flows |
| [Feature inventory](FEATURE_INVENTORY.md) | Supported, conditional, incomplete, overlapping and obsolete paths with evidence |
| [Charting capabilities](CHARTING_CAPABILITIES.md) | Current engines, financial gaps, chart/stream data flows and adapter measurements |
| [Technical debt](TECHNICAL_DEBT.md) | Prioritized risks, evidence and verification needs |
| [Performance baseline](PERFORMANCE_BASELINE.md) | Native startup, resource, browser, build, size and isolated render measurements with recipes |
| [Component decisions](COMPONENT_DECISIONS.md) | Dispositions, migration constraints and next acceptance gates |
