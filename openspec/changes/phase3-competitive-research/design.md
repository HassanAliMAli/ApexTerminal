# Research method and product direction

## Method

Research date: 2026-11-30. Use current official product documentation, official technical references and licenses as the primary evidence. Include selected public user discussions only as anecdotes that suggest hypotheses, not as representative research. Phase 2's audit is the authority for current ApexTerminal capabilities. Distinguish product/vendor statements, direct source facts, and our inferences. Do not claim head-to-head performance without a controlled benchmark.

## Direction

Retain FINOS Workspace's self-hosted shell, access controls, plugin lifecycle and AI/MCP boundaries. Build a distinct, first-party financial chart domain and renderer behind those boundaries; keep Plotly for general analytics. Treat typed instrument/time/bar semantics, reproducible data lineage, keyboard operability and deterministic replay as prerequisites. Explore an Apache-2.0 chart library as a candidate, subject to an in-repository prototype and licensed review in a later authorized implementation phase. Defer order entry, live providers and broker integrations.

## Research constraints

No implementation or market-data integration. No paid dependency or proprietary library selection. No automated tests of any kind. Do not edit global configuration, upstream FINOS or other projects.
