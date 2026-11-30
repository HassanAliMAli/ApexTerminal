# User pain points and unmet needs

**Research date: 2026-11-30.** No Apex user interviews or structured survey were conducted. Pain points below are evidence-backed product hypotheses: official documentation exposes configuration/data constraints; selected public forum posts are anecdotal and self-selected. Do not interpret them as prevalence estimates.

| User job / pain hypothesis | Evidence | Apex implication / validation question |
|---|---|---|
| Understand whether footprint values reflect actual tick-level evidence | Sierra says Numbers Bars need one-tick intraday records for proper accuracy; NinjaTrader bid/ask volumetric classification needs historical bid/ask tick data | Make feed/source, event granularity and classification visible before order-flow visuals. Ask target users what evidence/provenance they need. |
| Keep chart and drawings synchronized predictably | TradingView provides separate symbol/interval/layout drawing synchronization controls; its docs note sync behavior depends on layout and symbol and autosave | Make sync axes independent and explain whether drawing is symbol-global, group-local, or chart-local. [TV layout docs](https://www.tradingview.com/support/solutions/43000629990-leveraging-multi-chart-layouts-in-your-analysis/) |
| Avoid long redraws or degradation with many panes/indicators | Some TradingView Reddit threads report slow redraws, memory growth or load delays; posts are anecdotes, lack reproducible environment and conflict with positive reports. [2025 post](https://www.reddit.com/r/TradingView/comments/1jw20x1/dont_want_to_leave_tradingview_but_it_has_become/) · [multi-chart thread](https://www.reddit.com/r/TradingView/comments/1w0daj1/memory_visibility_and_better_responsiveness/) | Establish measurable budgets on declared target hardware; include sustained sessions and multi-pane churn, not only first paint. Do not claim competitors have a universal performance defect. |
| Reproduce analysis without hidden assumptions | Replay tools require stored/available historical data, and replay/backtest fill models vary by platform and data. TrendSpider documents single-timeframe standard strategy testing constraints. | Define immutable data snapshots, event ordering, corporate action/fee assumptions and test settings in any future replay. |
| Move from signal idea to scan/alert/research without rewriting it | TrendSpider exposes shared visual conditions for scans, alerts and strategy workflows; NinjaTrader applies indicator values to chart and market analyzer | A single typed condition model may reduce divergent semantics. Validate with user workflows before implementing scanners. |
| Retain institutional context next to charts | Bloomberg/Koyfin document charts integrated with research, fundamentals, news, dashboards and comparison views | Apex's extensible dashboard is a foundation; design chart context slots and provenance but defer paid/proprietary data acquisition. |
| Work quickly without mouse-only workflows | Competitor docs expose many chart settings, object controls and shortcuts; this research did not establish comprehensive keyboard/screen-reader quality for any one product | Make keyboard access a product acceptance criterion; offer raw data/table/summary alternative to canvas-only chart detail. Conduct assistive-tech review before claiming accessibility. |
| Understand what an AI chart answer is based on | Existing workspace AI/plugin surfaces are generic; finance requires point-in-time context, data provenance and exact chart selection | AI outputs should cite instrument, timeframe, visible range, source timestamp and calculations; chart mutation must require explicit confirmation. |
| Avoid opaque licensing/data costs | Advanced chart products, exchange feeds and order-flow history have access/entitlement constraints; open-source renderer code does not grant market-data rights | Separate software license from exchange/vendor data rights, and support user-owned data only after entitlement design. |

## Research follow-up questions

1. Which first asset class, venues and chart workflows matter most: investor research, active equities, futures/order flow, FX/CFD or crypto?
2. What is the required chart count, visible bar count, history depth, update frequency and target hardware?
3. Which price adjustment, timezone/calendar, volume, contract roll and correction semantics must be supported?
4. Which workflow failures cause users to abandon existing tools: performance, data trust, layout complexity, script portability, collaboration, accessibility, or total cost?
5. How should read-only AI analysis coexist with user chart state and regulated/advisory boundaries?

## Source limits

Forum sources are individual Reddit posts; they are discoverable experience reports, not representative reviews. Vendor documentation demonstrates existence of settings/workflows, not that those flows are easy or difficult. Product direction should be revisited after interviews and observed task studies.
