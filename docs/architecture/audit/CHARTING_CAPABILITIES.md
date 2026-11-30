---
draft: true
---

# Charting capabilities

**Audited revision:** `9d3134f28a8505166dfabd735d102885c4f763be`. This assessment covers first-party source and tracked examples. Source evidence establishes implemented paths, the tests below establish behavior only for their fixtures, and the performance report defines the scope of runtime measurements. Installed third-party widget packages are outside the tracked audit surface.

## Current chart surfaces

| Surface | Evidence and capability | Boundary |
|---|---|---|
| Core dashboard widgets | The renderer map includes Markdown, HTML, PDF, news, iframe and navigation. React mounts visualization types from the plugin registry through `PluginWidget`. | The core renderer map contains no first-party financial chart. HTML and iframe views display analytics authored by their own backends. [Renderer map](../../../frontend/src/components/Widgets/index.ts#L1-L26) · [Widget dispatch](../../../frontend/src/components/Widget.tsx#L101-L150) · [Built-in backend contract](../../../frontend/src/lib/types/widgetsContract.ts#L535-L604) |
| Optional Plotly widget | `plotly-charts` 2.4.0 pins `plotly.js-strict-dist-min` 4.1.2, MathJax 4.1.3 and `sane-topojson` 4.0.0. It accepts a backend-authored Plotly figure and hands its traces and layout to `Plotly.react`. The adapter understands candle OHLC fields for CSV and range summaries. | A candle is a backend figure in an approved example plugin. The included Starlette examples produce bars, lines, signal and heatmap figures. See the performance report for the standalone rendering measurements. Full dashboard and chart workflow capacity remain unverified. [Package](../../../docs/examples/plotly-charts/package.json) · [Manifest](../../../docs/examples/plotly-charts/src/plugin.json#L10-L26) · [Render path](../../../docs/examples/plotly-charts/src/entry.js#L409-L479) · [Example figures](../../../docs/examples/backend/charts.py#L9-L50) |
| Optional AG Grid | The example supplies table, live grid, PostgreSQL server-side tables and SQL result views. Its grid option helper enables integrated charts. It pins AG Grid Community and Enterprise 32.3.9. | The chart toggle is source evidence for grid-linked visualization. The example relies on external license terms for Enterprise features and documents trial watermark behavior. It is unsuitable as a dependency for the proposed no-paid-dependency chart core. [Package](../../../docs/examples/ag-grid/package.json) · [Grid features and options](../../../docs/examples/ag-grid/src/grid.js#L218-L247) · [License behavior](../../../docs/examples/ag-grid/README.md#L266) |
| Copilot | A manifest can expose a visualization artifact schema. `show_plugin_artifact` validates catalog entries and puts an artifact on the agent response stream. The browser renders the artifact in the plugin frame under a reduced permission set. The Plotly adapter also exposes figure summary context and exports to a dashboard widget. | The Plotly artifact schema accepts only `bar`, `scatter`, and `pie`, capped at eight traces and up to 500 `x` or `y` entries on an individual trace. A chat screenshot or a prompt about candlesticks does not prove the Plotly artifact supports them. [Artifact contract](../../../docs/examples/plotly-charts/src/plugin.json#L26-L65) · [Agent tool](../../../agent/src/agent/tools/plugin-artifact.ts#L91-L161) · [Chat rendering scope](../../../frontend/src/plugins/PluginArtifactFrame.tsx#L43-L73) · [HTML chart instructions](../../../agent/src/skills/html-chart.md) |

The Plotly example is a reusable general visualization surface. Its package embeds the strict Plotly bundle into the entry module, checks the exact packaging assumptions during the build, and ships notices for bundled dependencies. The lockfile lists Plotly and `sane-topojson` as MIT and MathJax as Apache-2.0. The frame loads the bundle via a Blob script. TopoJSON and MathJax assets load on demand, and `ResizeObserver` handles zero-size mounts and subsequent resize. Changes to data or a followed theme draw through `Plotly.react`. Aborting a frame disconnects the observer and purges the graph. No app-owned incremental candle update, visible-range data loader, chart interaction state writer, or renderer-level instrumentation was found in this adapter. Treat renderer-level behavior exposed through arbitrary backend layout values as configurable by that backend. [Locked metadata](../../../docs/examples/plotly-charts/package-lock.json#L25-L44) · [Build inputs, checks, and notices](../../../docs/examples/plotly-charts/build.mjs#L11-L54) · [Bundle loading](../../../docs/examples/plotly-charts/src/entry.js#L1-L38) · [Render and cleanup](../../../docs/examples/plotly-charts/src/entry.js#L409-L479)

## Data and rendering paths

```mermaid
flowchart LR
  W[Dashboard widget and parameters] --> H[React PluginWidget]
  H -->|HTTP figure or initial rows| A[Workspace API data connector proxy]
  H -->|permission-gated WebSocket| S[Workspace API WebSocket relay]
  A --> E[External or sample data backend]
  S --> E
  A -->|JSON response and dataKey| H
  S -->|browser batches JSON messages| H
  H -->|data traits and stream events| F[Approved sandboxed plugin frame]
  F --> P[Plotly figure renderer]
  F --> G[AG Grid live row reducer]
  C[Copilot plugin artifact] -->|bounded artifact schema| F
```

1. The dashboard host builds a request from the backend definition, widget parameters and theme. The JSON path can use `dataKey`, while `raw=true`, `rawDataKey` and `rawType` support a separate rows representation. The default plugin `staleTime` is 15 minutes when a widget does not specify one. It is a cache threshold and should not be interpreted as the age of the latest financial observation. Refetch scheduling has separate configuration. [Plugin request construction](../../../frontend/src/plugins/PluginWidget.tsx#L218-L242) · [Data and raw rows contract](../../../frontend/src/lib/types/widgetsContract.ts#L475-L516) · [Query scheduling](../../../frontend/src/lib/api.tsx#L181-L210)
2. Optional streaming requires a manifest permission and a `data.streamEndpoint`. A running widget frame gets events from its host browser socket through the Workspace source route. That route checks the session, resource and widget access and builds an upstream request with server-side connection headers. The relay enforces process and per-user socket bounds and periodically checks authorization. Plugin JSON processing is a separate limit from the relay's frame size. [Plugin stream lifecycle](../../../frontend/src/plugins/PluginWidget.tsx#L244-L289) · [WebSocket route](../../../backend-api/backend/routers/app/data_connectors.py#L449-L490) · [Relay limits](../../../backend-api/backend/api/ws_relay.py#L26-L36) · [Authorization recheck](../../../backend-api/backend/api/ws_relay.py#L140-L149)
3. The browser host accepts JSON text up to 256,000 JavaScript string characters, flushes every 100 ms or after 200 accepted messages, and retries on failure from 1 second to a 15-second cap. The host labels a socket `live` on `onopen`, ahead of any validated data snapshot. The AG Grid example adds a 150 ms flush interval. Those two intervals imply a nominal batching wait of up to about 250 ms at low message counts before grid work and paint, assuming on-time timers. The total is arithmetic from source and can grow under browser load or tab throttling. The examples do not demonstrate a chart throughput, latency or freshness SLA. [Browser stream rules](../../../frontend/src/plugins/stream.ts#L1-L6) · [Message and retry handling](../../../frontend/src/plugins/stream.ts#L40-L114) · [Grid transaction loop](../../../docs/examples/ag-grid/src/livegrid.js#L78-L130)
4. The AG Grid consumer applies snapshot, upsert and remove messages by string-normalized row ID. The sample backend simulates a 24-row quote board with a snapshot per connection and four synthetic row changes every 400 ms. Its price is a rounded float. The row's `ticks` counter resets in the sample, so it is neither a delivery sequence nor a venue timestamp. The generic plugin host does not interpret duplicates, replay, gaps, stale data, or sequence semantics. The Plotly manifest does not declare `core:data:stream`, and the renderer subscribes to data and theme updates. [Grid message reducer](../../../docs/examples/ag-grid/src/livegrid.js#L19-L44) · [Simulated quote generator](../../../docs/examples/backend/ticks.py#L5-L49) · [Plotly permissions](../../../docs/examples/plotly-charts/src/plugin.json#L65-L66) · [Renderer subscriptions](../../../docs/examples/plotly-charts/src/entry.js#L470-L479)

The plugin boundary has integration value. The API installs and serves approved packages by digest, and the host uses a sandbox, scoped permissions, typed frame messages and export limits. Generic widget and preset state can carry a component's versioned settings, provided a future component defines and validates its own domain contract. Plugin children can unmount when they move outside the dashboard visibility boundary, which closes the widget socket and discards mutable frame state. Measure transfer, memory, reconnect and remount costs before making this path the main chart surface. [Digest approval](../../../backend-api/backend/routers/widget_plugins.py#L285-L311) · [Approved file serving](../../../backend-api/backend/routers/widget_plugins.py#L890-L913) · [Frame validation](../../../frontend/src/plugins/PluginFrame.tsx#L410-L435) · [Frame sandbox](../../../frontend/src/plugins/PluginFrame.tsx#L519-L531) · [Widget preset handling](../../../frontend/src/plugins/PluginWidget.tsx#L663-L704) · [Plugin visibility policy](../../../frontend/src/components/Widget.tsx#L55-L63) · [Intersection observer](../../../frontend/src/components/RenderIfVisible.tsx#L36-L56)

## Financial semantics and capability gaps

| Area | Status and consequence | Evidence or verification edge |
|---|---|---|
| Instruments and units | **Domain contract missing.** Generic parameters and rows can carry IDs, currencies and prices, but no first-party chart contract defines instrument identity, venue, price scale, tick size, quote currency, provenance or feed health. Local example `demo.trades` is seeded SQL with date, currency and fixed decimal price/notional, suitable for demo analytics. | [Widget and parameter schema](../../../frontend/src/lib/types/widgetsContract.ts#L384-L473) · [Seeded trade table](../../../docs/examples/backend/postgres/10-explorer.sh#L44-L68) |
| Time and sessions | **Backend-defined.** A figure provides its own `x` values or implicit indexes. CSV joins the common x-axis by strict equality of the complete arrays. An ISO instant, formatted date, seconds or milliseconds can identify the same bar yet export differently. There is no chart contract for UTC normalization, exchange calendars, interval anchors, DST, half-days, session breaks or transport timestamps. | [CSV alignment](../../../docs/examples/plotly-charts/src/entry.js#L302-L338) · [Synthetic quote payload](../../../docs/examples/backend/ticks.py#L11-L28) |
| Missing and revised bars | **Backend-defined.** There is no first-party history pagination or bar revision model, including the distinction between raw and corporate-action-adjusted series. The adapter does not validate field length alignment, duplicate timestamps, monotonicity, OHLC invariants, partial bars or negative volume. A renderer-input shape can pass its generic check without satisfying a financially valid bar contract. | [Figure gate](../../../docs/examples/plotly-charts/src/entry.js#L40-L45) · [OHLC array export](../../../docs/examples/plotly-charts/src/entry.js#L300-L338) |
| Precision | **Display and export only.** Typed-array decoding handles common integer and float types, and the range summary filters finite JavaScript numbers. The adapter does not enforce a rounding policy or preserve exact market price semantics. Price or quantity coercion must be explicit for instrument-aware use. | [Array decoding and allowed dtypes](../../../docs/examples/plotly-charts/src/entry.js#L47-L81) · [Summary calculation](../../../docs/examples/plotly-charts/src/entry.js#L342-L358) · [Example ticks](../../../docs/examples/backend/ticks.py#L24-L29) |
| Studies and indicators | **Backend-computed series can render.** Plotly consumes authored traces and layouts, including technical studies represented as data. Tracked source has no first-party indicator catalog, parameter model, deterministic calculation runtime, warm-up or missing-value policy, dependency graph, or live recalculation contract. | [Figure contract](../../../docs/examples/plotly-charts/src/plugin.json#L17-L23) · [Renderer adapter](../../../docs/examples/plotly-charts/src/entry.js#L426-L449) |
| Drawings and chart navigation | **Renderer or external page features may apply.** The wrapper uses Plotly's responsive default rendering and accepts authored layouts. It implements no chart-specific draw/edit/save lifecycle, undo stack, time and price anchors, persisted crosshair, linked chart panes, or drawing collaboration. The agent prompt assigns indicator, drawing and chart-type controls of iframe widgets to that widget's external backend tools. | [Renderer configuration and subscriptions](../../../docs/examples/plotly-charts/src/entry.js#L442-L479) · [Agent prompt contract](../../../agent/src/agent/prompt.ts#L30-L34) |
| Accessibility | **Needs trace-specific validation.** The example creates chart and message elements, and supports data export and a separate raw-rows surface. Keyboard pan/zoom, chart-equivalent screen-reader access, focus on remount, high-contrast candle direction and announcements are unverified. The live grid's status uses `aria-live`, but represents transport connectivity. | [Plotly frame elements](../../../docs/examples/plotly-charts/src/entry.js#L409-L435) · [Live grid status](../../../docs/examples/ag-grid/src/livegrid.js#L65-L74) |

Negative findings are based on the renderer map, plugin manifests, widget schemas, agent chart surface and targeted tracked-source searches for chart libraries, OHLCV, candles, indicators, drawings, instrument metadata and market sessions. A string mentioned in a prompt, a test fixture, or a README screenshot is not enough to classify it as shipped first-party charting.

## Executed checks

- Node 26.12.1 passed both Plotly manifest tests and all 17 Plotly helper tests. These cover theme mapping, typed arrays, figure JSON, CSV, OHLC export, aligned candle/volume rows, source-derived ranges and when SVG export becomes available. The tests mock `document` and do not execute the embedded renderer. [Manifest tests](../../../docs/examples/plotly-charts/test/manifest.test.mjs) · [OHLC and volume fixtures](../../../docs/examples/plotly-charts/test/widget.test.mjs#L114-L149)
- Vitest 4.1.12 passed all 13 browser host-stream unit tests using test sockets and timers. The suite covers URL conversion, message validation, bounded batching, retry and disposal. The reported results used the frontend working directory so Vite loaded its aliases. [Host-stream unit tests](../../../frontend/tests/unit/plugins/stream.test.ts)
- The example AG Grid live-grid DOM suite did not execute because the isolated example lacked its local `jsdom` dependency. The live-grid behavior above is source evidence. Browser candle interactions, cross-browser performance and mixed chart/widget layouts remain unverified in this review. [AG Grid live-grid tests](../../../docs/examples/ag-grid/test/livegrid.test.mjs)

```sh
repo="$PWD"
"$repo/.native/runtime/node/bin/node" docs/examples/plotly-charts/test/manifest.test.mjs
"$repo/.native/runtime/node/bin/node" docs/examples/plotly-charts/test/widget.test.mjs
(cd frontend && PATH="$repo/.native/runtime/node/bin:$PATH" ./node_modules/.bin/vitest run tests/unit/plugins/stream.test.ts)
```

## Foundations and constraints for the next architecture phase

| Priority | Decision for charting scope | Dependency and migration risk |
|---|---|---|
| P1 | **RETAIN** dashboard embedding, data connection authorization, tenant isolation and optional visualization through the approved plugin lifecycle. | Keep existing widget types, manifests, public contracts and exports working. Add a distinct chart surface or an additive widget type once the new domain contract is proven. |
| P1 | **IMPROVE** the generic streaming and freshness contract if reused for charts. Require recoverable snapshots, explicit `eventTime` and receipt time, message sequence or stable event identity, overload policy and stale/degraded states. | Shared connections need permission-safe scoping. Adapters need ordered handover from historical snapshot to live data and a clean restart on gaps. The current demo row topology is useful for early experiments within its existing limits. |
| P1 | **REFACTOR** only the proposed chart-facing contract into three separable components: deterministic financial series, chart state and a renderer adapter. Define exact units, timezone, calendar and bar validity before choosing a drawing engine. | Ingestion/delivery and renderer timing should be measured independently. Persist settings and drawings by stable IDs and version the schema. Dashboard and existing plugin payloads should remain compatible during any rollout. |
| P2 | **RETAIN** Plotly for general analytics and as the existing renderer baseline. **REPLACE** its roles for the proposed primary financial surface only if a benchmark candidate measurably improves the agreed workloads. | Compare cold cost, sustained updates, interaction precision, accessibility, cross-browser behavior and license obligations. Keep optional charts and their current exports available. No new dependency or licensing decision is taken here. |
| P2 | **RETAIN** iframe support for external charts and **IMPROVE** the semantics of chart mentions and Copilot-generated artifacts. | Keep an external chart's controls and provenance clear. Validate any future agent-generated indicator or drawing against the same domain contract and user scope as manual edits. |

## Measured adapter baseline

This is a CPU-side microbenchmark of the existing Plotly adapter. The deterministic fixture sends one candle trace and a bar trace over the same minute timestamps. The adapter is initialized with a minimal document stub and a direct in-memory model. Timing excludes fixture generation, browser drawing, chart library startup, bridge transfer and HTTP decode. Elapsed samples can vary with host contention. Run from the repository root with Node 26.12.1. The recorded sample ran on Linux x86-64, Intel Core i5-1235U, 12 logical CPUs, and approximately 7 GiB RAM, with no CPU affinity and no forced garbage collection. Three warm-ups and 11 observations were collected for each operation. The nearest-rank p95 of 11 values is the maximum of that sample and is descriptive rather than a stable quality threshold.

| Synthetic bars | Figure JSON bytes | Exported CSV bytes | Summary median / p95 | Export options median / p95 | CSV export median / p95 |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 70,647 | 56,578 | 1.009 / 2.730 ms | 4.866 / 8.488 ms | 2.998 / 6.630 ms |
| 10,000 | 705,237 | 565,168 | 3.133 / 9.452 ms | 55.329 / 72.296 ms | 42.086 / 47.905 ms |
| 100,000 | 7,051,137 | 5,651,068 | 52.341 / 124.641 ms | 509.880 / 650.156 ms | 405.223 / 548.540 ms |

At 100,000 bars, merely listing export formats took a median of roughly half a second in the first run. A rerun from the command below reproduced all six byte counts and measured a 434.225 ms export-options median at 100,000 bars. The adapter calls `csvOf` and discards its full string to decide whether CSV is available. Selecting CSV then computes it again. This is a concrete optimization opportunity if dense research charts need CSV. Preserve current shape handling and output lines, and verify menu latency and CSV output parity before changing the adapter. [Export listing and execution](../../../docs/examples/plotly-charts/src/entry.js#L374-L400) · [CSV assembly](../../../docs/examples/plotly-charts/src/entry.js#L302-L339)

```sh
.native/runtime/node/bin/node --input-type=module <<'JS'
import { performance } from 'node:perf_hooks';
globalThis.document = { querySelector: () => null };
const { default: chart } = await import('./docs/examples/plotly-charts/src/entry.js');
for (const count of [1_000, 10_000, 100_000]) {
  const open = Array.from({ length: count }, (_, i) => 100 + i % 100 / 100);
  const x = open.map((_, i) => 1_700_000_000_000 + 60_000 * i);
  const data = { data: [
    { type: 'candlestick', name: 'Synthetic', x, open,
      high: open.map(v => v + .02), low: open.map(v => v - .02),
      close: open.map(v => v + .01) },
    { type: 'bar', name: 'Volume', x, y: open.map((_, i) => i % 1_000) }
  ] };
  const api = chart.initialize({ model: { get: () => data } });
  console.log(count, Buffer.byteLength(JSON.stringify(data)),
    Buffer.byteLength(await api.exportData('csv')));
  for (const [name, run] of [
    ['summary', () => api.copilotContext()],
    ['export options', () => api.exportOptions()],
    ['CSV export', () => api.exportData('csv')]
  ]) {
    for (let i = 0; i < 3; i += 1) await run();
    const times = [];
    for (let i = 0; i < 11; i += 1) {
      const started = performance.now();
      await run();
      times.push(performance.now() - started);
    }
    times.sort((a, b) => a - b);
    console.log(name, times[5].toFixed(3), times[10].toFixed(3), 'ms');
  }
}
JS
```

## Reproducible comparison criteria

Define a fixed synthetic replay covering 1k, 10k and 100k bars, multiple volumes and timeframes, ordinary and shortened sessions, DST transitions, missing buckets, duplicate/out-of-order updates and an interrupted stream. Use explicit fixtures for malformed OHLC, incomplete bars and rounding at the smallest supported tick. Run a cold load and repeated warm trials on identical hardware, viewport, browser and device-pixel ratio. Record browser and renderer versions, visible bars, indicator count, number of mounted charts, refresh rate, seed, and trial counts. Any competitor comparison needs matched data, settings, hardware and an authorized manual test method. This audit did not run a head-to-head benchmark.

| Dimension | Observable baseline for an acceptance decision |
|---|---|
| Cold and warm readiness | Measure request start to first correctly painted chart and response decode to paint separately. Record p50/p95, chart bundle raw and compressed size, cache state and scripted interaction readiness. |
| Time to visible updates | Timestamp deterministic input, host receipt, accepted model update and first paint. Record p50/p95/p99 for steady and burst rates. Track long tasks, dropped frames, propagation of stale state, and time to recover a known replay snapshot after reconnect. |
| Interaction | Measure p95 frame time while panning, zooming and moving the crosshair in charts with realistic visible-bar counts. A 60 Hz frame is approximately 16.7 ms for all work. Compare against observed refresh rate and budget input handling, model calculation, bridge transfer and rendering separately. |
| Resource cost | Compare peak and steady renderer-process and page memory, CPU, and optional GPU cost for 1, 4 and 8 charts. Check after a fixed number of pane changes and unmounts. Use viewport and browser the same way across all candidates. |
| Correctness | Verify exact bar partitioning, range invariants, no unreported loss of accepted sequence IDs, deterministic study values, missing-data treatment, and rendering only after a valid snapshot. Functional conformance precedes performance ranking. |
| Workflow and access | Verify drawing and study changes survive reload, undo and workspace navigation. Check desktop and narrow keyboard interactions, active focus, screen-reader summaries, raw values, and meaningful chart errors. |

See [performance baseline](PERFORMANCE_BASELINE.md) for measurements actually collected. The baseline describes ApexTerminal's current paths. The comparison workloads above are proposed acceptance dimensions for a later renderer evaluation.
