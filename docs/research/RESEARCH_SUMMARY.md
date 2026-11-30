# Phase 3 research summary

**Research date: 2026-11-30.** This product research uses current official product and technical documentation, the completed [Phase 2 audit](../architecture/audit/AUDIT_SUMMARY.md), and a limited sample of public user reports. No competitor products were instrumented, no user interviews were conducted, and no automated tests were created or run.

## Recommendation

Retain ApexTerminal's self-hosted FINOS workspace, identity/authorization, dashboards, approved plugins, AI and MCP integration. Add a dedicated first-party financial chart domain and renderer as the next product foundation, while preserving Plotly for general visualization. Start with source-aware time-based bars, exact chart navigation, accessible interaction, deterministic studies, durable drawings and explicit linked-layout behavior. Keep order flow, replay, screeners, AI chart analysis and quant research sequenced behind sound data semantics and user validation.

TradingView is a useful hosted UX reference, but its hosted feature set must not be confused with embeddable-library capability. Lightweight Charts is an Apache-2.0 evaluation candidate; it does not provide a financial data model, indicator engine, durable drawing system, feed, replay or order-flow system. Phase 2's Plotly measurement is a baseline only, not comparative proof.

## Evidence-based findings

- Specialist systems such as Sierra Chart, ATAS, Quantower, Bookmap and NinjaTrader document depth/footprint tools whose accuracy depends on tick, bid/ask or historical depth data. Visualization quality cannot compensate for missing or misclassified input.
- TradingView, GoCharting, cTrader, MT5 and specialist desktops document multi-chart, drawing, indicator, scripting, replay or automation patterns, but capabilities vary by product edition, data source, platform and terms.
- Bloomberg and Koyfin demonstrate that charting can sit inside broader market research, comparison, news, portfolio and dashboard workflows. Data breadth and licensing are material dependencies.
- FINOS Workspace supplies a reusable self-hosted dashboard/plugin/AI shell, while Apex's Phase 2 audit found no first-party financial instrument/bar/study/drawing schema. The gap is a coherent financial product layer, not another dashboard framework.
- A limited Reddit sample reports performance and multi-pane responsiveness concerns. These posts are anecdotal and self-selected; validate pain points through user interviews and reproducible workloads.

## Product classes

**Foundational:** financial semantics, renderer contract, navigation/accessibility, indicators and drawings. **Parity:** multi-chart sync, watchlists, conditions/alerts, and reproducible replay. **Differentiating:** source provenance, deterministic research and scoped chart-aware AI. **Innovative:** evidence-grounded AI workflows and explainable structure analysis. **Future:** footprint/DOM/heatmaps, broad scanners, portfolio backtesting and execution, dependent on user demand, data rights, event quality and risk controls.

## Deliverables

- [Competitive landscape](COMPETITIVE_LANDSCAPE.md)
- [Feature matrix](FEATURE_MATRIX.md)
- [Charting research](CHARTING_RESEARCH.md)
- [Technology evaluation](TECHNOLOGY_EVALUATION.md)
- [User pain points](USER_PAIN_POINTS.md)
- [Competitive advantages](COMPETITIVE_ADVANTAGES.md)
- [Feature priorities](FEATURE_PRIORITIES.md)

## Limits and unresolved decisions

The first asset class, initial feeds, target hardware, chart count, expected visible history, licensing model, calendar/adjustment conventions, retention, team collaboration semantics and user's preferred chart workflows remain undecided. No direct market-data provider or broker was selected, priced or integrated. No superiority claim is supported until usability and performance studies compare equivalent workloads. See [follow-up questions](USER_PAIN_POINTS.md#research-follow-up-questions).
