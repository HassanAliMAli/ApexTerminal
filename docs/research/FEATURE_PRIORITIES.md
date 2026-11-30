# Feature priorities

**Research date: 2026-11-30.** Priorities are proposed; they are not implementation authorization. Numeric targets below are product acceptance targets to refine with hardware and user research, not claims about current performance.

## Roadmap sequence

| Order | Class | Capability / rationale | Dependencies and complexity | Proposed measurable acceptance criteria |
|---:|---|---|---|---|
| 1 | Foundational | Financial domain contract: instrument identity, venue, tick/scale, currency, timezone/calendar, bar type, source, units, adjustment, quality/freshness and correction semantics | High; product must select initial asset class and session rules | Every series is validated against versioned schema; malformed OHLC, non-monotonic timestamps, duplicates and gaps have deterministic explicit outcomes; displayed price respects tick precision. |
| 2 | Foundational | Renderer-independent chart model and first-party chart host; evaluate Lightweight Charts against 1-2 viable alternatives, retain Plotly for general figures | High; candidate integration, legal review and benchmark | 10k visible synthetic OHLC bars: first correct paint p95 < 500 ms on agreed baseline desktop; pan/zoom/crosshair p95 input-to-next-paint < 50 ms; sustained update workload has <1% frame deadline misses over 60 s. Set final targets after target-device selection. |
| 3 | Foundational | Navigation, crosshair, scales, session gaps, symbol/search, exact value readout, stale/error state and keyboard controls | High; time/price mapping and accessible host | All core actions keyboard accessible; exact timestamp/timezone and price readout agree with source row; zoom/pan preserve valid viewport; no hidden stale state. Assistive-tech review required before claiming conformance. |
| 4 | Foundational | Versioned drawing and study state, undo/redo, save/restore and explicit synchronization scope | High; persistence contract, migrations, conflict policy | Save/reload reproduces 100% drawing anchors/settings; undo/redo is deterministic; chart-local/layout/symbol-global scope is visible and independently controllable. |
| 5 | Foundational | Deterministic indicator engine and modest canonical catalog (SMA/EMA, VWAP variants, RSI, ATR, volume) | High; formula specs, decimals, missing/warm-up and partial bar rules | Golden numeric reference fixtures match specified tolerance/rounding for historical, incremental, correction and replay paths; formula/version and inputs inspectable. |
| 6 | Parity | Linked multi-chart groups, timeframes, crosshair/range and chart templates | High; connection fanout and memory budget | 1/4/8 pane workloads meet separately agreed memory/latency budgets; each sync dimension toggles independently and persists across reload. |
| 7 | Parity | Watchlists, alert condition model and simple scanner surfaces | High; instrument universe, background jobs and notification controls | Same condition definition yields same visible evaluation and alert decision; alert includes source/time/freshness; no duplicate alert for same event identity. |
| 8 | Differentiating | Reproducible replay of a versioned event log, beginning with bars and later ticks | Very high; immutable data, clock, gap/correction handling, storage | Identical fixture and starting cursor produce identical bar/study state across runs; seek/step/pause work; replay indicates data granularity and missing history. |
| 9 | Differentiating | Chart-context AI: read selected chart/study/range and cite source/formula provenance | High; secure context bridge, prompt-injection controls, permissions | 100% of answers identify context IDs and timestamps; unauthorized series are inaccessible; no chart mutation or execution without separate explicit user action. |
| 10 | Future | Footprint, volume profile, DOM and historical liquidity heatmaps | Very high; venue/event classification, depth source, retention and exchange rights | Before shipping: validated classifications on an independently sourced event sample; explicit missing-depth and aggregation status; bounded CPU/memory at declared update rates. |
| 11 | Future | Backtesting, strategy scripting, portfolio/fundamental analytics and broker workflows | Very high; point-in-time datasets, fill/cost model, corporate actions, permissions and integrations | Out-of-sample assumptions and data version disclosed; no lookahead; reproducible results; separate authorization and audit trail for any future execution surface. |

## Priority rubric

Prioritize correctness and interaction foundations over feature count. A requirement moves forward when a defined user task, source semantics, acceptance method, security boundary, operational cost and data entitlement are known. Defer feed-dependent or execution features if rights, freshness or reproducibility are unresolved.

## Measurement protocol

For renderer and multi-chart targets, record hardware/OS/browser/version, viewport/DPR, fixture checksum/seed, bar and study counts, visible range, warm/cold cache, sample count, p50/p95/p99, memory, CPU and dropped frames. Use deterministic synthetic data for the renderer contract; it does not establish feed latency. No benchmark is run or test suite created in this research phase.
