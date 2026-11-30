# Charting research

**Research date: 2026-11-30.** This report compares documented interaction capabilities and financial semantics. No third-party application was benchmarked in this phase. Apex's measured Plotly adapter baseline is from Phase 2 and is not a competitor comparison: [Performance Baseline](../architecture/audit/PERFORMANCE_BASELINE.md).

## Chart experience model

A financial chart is a coordinated system, not only a drawing canvas:

```mermaid
flowchart LR
  FEED[Authorized source / replay log] --> NORM[Validated instrument + event contract]
  NORM --> SERIES[Time series, sessions, corrections]
  SERIES --> STUDY[Deterministic indicator graph]
  SERIES --> VIEW[Viewport and linked-chart state]
  STUDY --> VIEW
  VIEW --> RENDER[Canvas renderer + accessible interaction layer]
  DRAW[Versioned drawings and annotations] --> VIEW
  VIEW --> WORKSPACE[Workspace persistence / sharing]
  VIEW --> AI[Scoped read-only analysis and provenance]
```

The domain must distinguish exchange observations from transformed bars, preserve timestamps/time zones and price precision, identify partial/final/corrected bars, and make session calendars and corporate-action adjustments explicit. A rendering library does not supply market-data correctness. Phase 2 found no first-party Apex instrument/bar/drawing schema, indicator engine, viewport loader or chart navigation contract.

## Reference capabilities

- **TradingView** sets a strong web interaction reference: configurable multi-chart layouts, symbol/interval synchronization, drawing synchronization scopes, crosshair/data values and a mature study UI. Documentation distinguishes the hosted product from embeddable libraries; Advanced Charts does not itself bring the full hosted Pine/alerts/replay stack. See [library FAQ](https://www.tradingview.com/charting-library-docs/latest/getting_started/Frequently-Asked-Questions/), [layout synchronization](https://www.tradingview.com/support/solutions/43000629990-leveraging-multi-chart-layouts-in-your-analysis/) and [current releases](https://www.tradingview.com/charting-library-docs/latest/releases/release-notes/).
- **Sierra Chart / Quantower / ATAS / NinjaTrader** show why order-flow rendering must be tied to event granularity and source limitations. Sierra requires intraday tick records for accurate Numbers Bars and saved historical depth for depth replay. NinjaTrader's volumetric bid/ask interpretation depends on historical bid/ask ticks. These are data-contract requirements, not decorative chart options. [Sierra](https://www.sierrachart.com/index.php?page=doc%2FNumbersBars.php) · [NinjaTrader volumetric bars](https://ninjatrader.com/support/helpGuides/nt8/order_flow_volumetric_bars.htm)
- **Bookmap** makes liquidity history visually salient through a heatmap and overlays executed volume dots, but visible resting liquidity can change and does not establish execution certainty. [Main chart](https://bookmap.com/knowledgebase/docs/KB-SettingUpAndOperating-HeatmapMainChart)
- **GoCharting** documents footprint, multiple chart types, scaling, history-on-pan and replay. This illustrates breadth; feed/entitlement-specific behavior still requires validation. [Cluster/footprint](https://docs.gocharting.com/docs/charting/chart-types/cluster-aka-footprint-chart) · [chart settings](https://gocharting.com/docs/general-settings/gc-chart-settings)

## User workflow and UX requirements

1. Search/select instrument while seeing venue, currency, tick size, session and data status.
2. Pick time or explicitly defined non-time bars, preserve viewport and report gaps/corrections.
3. Pan/zoom/crosshair with predictable pointer and keyboard controls; show exact time, price, values and timezone.
4. Add/remove/configure studies; explain formula, input, warm-up and missing-value policy.
5. Draw and annotate with snapping, undo/redo, export, persistence and visibly chosen synchronization scope.
6. Link chart groups by symbol, interval, crosshair and range independently; avoid implicit global changes.
7. Save/reopen layouts with migration compatibility; make source freshness, stale state and entitlement failures legible.
8. Provide table/summary equivalents and accessible focus/announcements for canvas-only detail.

These are proposed acceptance behaviors, not current Apex features. See [pain points](USER_PAIN_POINTS.md) and [priorities](FEATURE_PRIORITIES.md).

## Order-flow and SMC guardrails

Footprint is derived from trade classification at price; DOM heatmaps depict order-book state; bar volume is not a substitute for either. A chart should state its source and classification method. Session profiles require calendar and session templates. SMC/ICT terms do not have one universally enforced algorithmic definition: every automated structure label should expose its rule, input timeframe, repaint/lookahead behavior and confidence/uncertainty. Never render inferred concepts as exchange facts.

## Candidate charting foundation

TradingView Lightweight Charts is a strong candidate for a first comparison because it offers purpose-built financial series, time/price scales, incremental `update` versus full `setData`, visible-range callbacks and custom primitives/series. It is Apache-2.0. It supplies rendering primitives, not indicators, financial validation, persisted drawings, feeds, order flow or replay. Preserve TradingView attribution requirements and verify exact current license obligations. Sources: [project docs](https://tradingview.github.io/lightweight-charts/docs), [time scale](https://tradingview.github.io/lightweight-charts/docs/time-scale), [plugins](https://tradingview.github.io/lightweight-charts/docs/plugins/intro), [license/library comparison](https://www.tradingview.com/free-charting-libraries/).

The target architecture should keep chart domain and state independent of the renderer through a typed adapter. Retain Plotly for general analytical figures and existing plugin compatibility. Do not make the current Plotly package the source of financial semantics.

## Performance evidence and future comparison

Phase 2 measured the standalone Plotly renderer at 250, 2,000 and 8,000 synthetic bars and found two-animation-frame first-draw medians of 48.3, 130.3 and 459.2 ms respectively. The test excluded app, network, data decoding, real market semantics, indicators and browser/plugin overhead. This motivates a controlled candidate evaluation but says nothing about Lightweight Charts or TradingView relative speed.

For a later authorized comparison, hold browser, device, DPR, viewport, data seed, data semantics, visible bars and interaction script constant. Measure cold first correct paint, warm restore, p50/p95/p99 input-to-paint, dropped frames, steady and burst updates, 1/4/8 panes, memory, CPU, bundle transfer and reconnect recovery. Include session gaps, duplicates, out-of-order corrections, partial bars, indicators and accessibility. Do not publish a single throughput number without the fixture and environment.
