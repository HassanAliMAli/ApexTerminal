---
draft: true
---

# Performance baseline

Measurements were taken on 2026-11-30 Asia/Karachi from committed product source `9d3134f28a8505166dfabd735d102885c4f763be` in an isolated native Linux fixture. The machine was an Intel Core i5-1235U with 12 logical CPUs and 7,147 MiB available to Linux, running Ubuntu 26.04.1 x86-64 and kernel `7.0.0-44-generic`. Node 26.12.1, Python 3.13.14 and headless Chromium 151.0.7922.34 were used. The benchmark reused the existing installed frontend and agent dependencies and built the lockfile-pinned Plotly example in the isolated checkout. No live data, brokers, hosted models or production systems participated.

This is a shared workstation sample with no CPU pinning, cold filesystem cache eviction or control over background load. Each native launch used new MySQL and Valkey state, generated test credentials, local TLS and a stub model. Timing uses wall clocks. Values are median and min–max unless specified. Quantiles beyond the median are omitted for these small samples.

## Startup

The readiness mark occurs when the [native fixture](../../../backend-api/backend/tests/run_browser.py) has verified the HTTPS web root, API `/health` and agent `/status`, just before it would start Playwright. The measured span starts after importing the fixture modules, before provisioning. It includes database initialization, migrations, test-account setup and service startup. It excludes the package install, frontend build, subsequent browser launch and shutdown. MySQL's individual readiness measurement starts after that fixture's initialization command, though the total includes initialization. The worker is launched before the readiness mark and has no independent ready probe in this fixture.

| Scope | Launch samples, s | Median, s |
|---|---|---:|
| Fresh fixture through HTTPS readiness probes | 46.104, 46.933, 42.744 | 46.104 |
| Alembic upgrade on the disposable database | 8.934, 8.842, 7.964 | 8.842 |
| API child launch to direct TCP readiness | 10.972, 12.603, 11.371 | 11.371 |
| Frontend production runtime build, single timed run | 10.50 wall, including the npm wrapper | 10.50 |

The build's reporting process peaked at 1,045,748 KiB RSS by GNU time. This is a build measurement rather than runtime memory. A normal restart with a populated database and warmed filesystem requires a separate sample.

## Process resources

RSS is the summed `VmRSS` of a service process subtree at the end of each window. It can count shared resident pages in multiple processes. CPU is the change in procfs user plus system ticks divided by window seconds, with 100% equal to one core. It excludes the fixture supervisor and Chromium. Exited processes can remove accrued ticks from the endpoint sums and bias CPU deltas. Reused kernel file cache is outside RSS.

| Process group | Settled idle RSS range, MiB | Settled CPU range, % of one core | End-of-workload RSS, MiB | Mixed-workload CPU, % of one core |
|---|---:|---:|---:|---:|
| MySQL | 209.0–428.8 | 1.25–1.50 | 91.5 | 4.77 |
| Valkey | 7.4–8.5 | 0.50 | 6.2 | 0.66 |
| FastAPI | 180.9–184.6 | 0.25–0.50 | 183.2 | 20.42 |
| RQ worker subtree | 573.5–573.8 | 0.00–0.25 | 572.5 | 7.63 |
| Agent | 155.9–156.5 | 0.00 | 124.2 | 0.91 |
| Agent MCP sidecar | 200.9–212.5 | 0.00 | 170.5 | 2.83 |
| Nginx web and TLS | 36.1–36.3 | 0.00 | 37.2 | 16.18 |
| Model stub | 75.6–75.8 | 0.00 | 51.2 | 0.00 |
| **Total from individual samples** | **1,450.8–1,665.4** | **2.00–2.75** | **1,236.5** | **53.40** |

The settled rows are two fresh launches with eight seconds of settling and a four-second measurement window. The mixed window includes five browser workflows and the isolated chart probe. Run 1's immediate post-readiness window showed 164.56% worker CPU while worker startup was still underway. That sample is excluded from settled idle. The reduced RSS sample under workload does not establish that load reduces memory. The runs had different working sets and system memory pressure. No browser RSS, GPU utilization, concurrency saturation, prolonged memory growth or worker cold-cache PSS was measured.

## Browser operations

Five sequential Chromium contexts, 1440×900 with device scale factor 1, reused the same browser and test account. Localhost-only Playwright page request routing disables browser HTTP cache. Service worker and direct APIRequestContext traffic are outside those route handlers. First health request per context is separated from subsequent requests. An alert or dialog appearing is not confused with completion: operations end when the intended route or element becomes visible. The reload case verifies that the dashboard tab and inserted iframe card return. It does not open a real external iframe target or measure multi-tab writes.

| Operation | n | Median, ms | Range, ms |
|---|---:|---:|---:|
| Login navigation through visible Login button | 5 | 1,103 | 887–1,572 |
| Login first contentful paint | 5 | 1,100 | 880–1,564 |
| Login DOMContentLoaded end | 5 | 625 | 460–944 |
| Submit sign-in through visible authenticated tabs | 5 | 2,565 | 2,221–3,156 |
| HTTPS API health, first per context | 5 | 75 | 17–401 |
| HTTPS API health, subsequent requests | 15 | 25 | 14–115 |
| Create dashboard through its route | 5 | 1,159 | 1,087–1,237 |
| Add iframe card through its visible mount | 5 | 1,556 | 965–1,763 |
| Reload through restored dashboard tab and card | 5 | 2,203 | 2,066–2,447 |

## Renderer probe

The exact `plotly.js-strict-dist-min` 4.1.2 input bundle used by the example was injected into an isolated browser document. A single 1000×480 chart contained a deterministic candlestick series with integer sample indexes and synthetic prices. The probe excludes app network, plugin approval, sandbox and bridge overhead, data decode time, initial script loading, volume panes, indicators and real market semantics. The `relayout` call is a programmatic range change. The `react` call changes the final close and reapplies the initial layout. The two-animation-frame proxy is measured from the API call start to two scheduled animation frames after its promise resolves. It is not a physical display-presentation timestamp.

| Bars | `newPlot` API / two RAF median, ms | `relayout` API / two RAF median, ms | `react` API / two RAF median, ms | Two RAF first draw range, ms |
|---:|---:|---:|---:|---:|
| 250 | 39.2 / 48.3 | 18.9 / 33.2 | 29.1 / 49.9 | 47.9–219.9 |
| 2,000 | 89.1 / 130.3 | 73.8 / 99.9 | 84.4 / 116.6 | 129.7–190.4 |
| 8,000 | 324.9 / 459.2 | 293.1 / 368.2 | 298.4 / 364.3 | 405.8–522.2 |

Each row contains three repetitions with a fresh graph created by `newPlot` and purged at each repetition. The first 250-bar draw includes first renderer use after loading JavaScript. These results justify benchmarking a specialized chart path. They do not establish comparative speed against TradingView, performance of the approved plugin inside ApexTerminal, sustained updates per second or a hard maximum bar count. [Plotly package](../../../docs/examples/plotly-charts/package.json) · [Example adapter](../../../docs/examples/plotly-charts/src/entry.js) · [Independent adapter timings](CHARTING_CAPABILITIES.md).

## Distribution size

Counts are output files. Raw bytes are file contents, not disk allocation. Gzip sizes sum individually compressed files with gzip level 9 and a fixed timestamp. They are capacity indicators independent of server compression, cache policy and which files a route requests.

| Artifact | Files | Raw bytes | Gzip bytes in measured group |
|---|---:|---:|---:|
| Frontend runtime output, all files | 239 | 13,101,108 | — |
| Frontend JS and MJS | 147 | 9,705,875 | 2,764,044 |
| Frontend CSS | 6 | 267,036 | 47,188 |
| Frontend entry named in `index.html` | 1 | 330,605 | 104,247 |
| Optional Plotly example distribution, all files | 21 | 11,030,009 | — |
| Optional Plotly entry and MathJax JS | 2 | 7,157,755 | 2,206,999 |

Largest frontend JS assets were syntax highlighting (1,327,933 B), PDF worker (1,035,022 B), export table code (949,454 B), connector validation worker (831,264 B), and MCP authorization code (769,785 B). The optional Plotly entry alone was 5,308,130 B and its MathJax asset 1,849,625 B. Entry assets can import other chunks. These data do not establish initial transfer size or whether a particular chunk is fetched by a given journey.

## Reproduction

Use a disposable source export of the audited revision. Follow the [native source instructions](../../../docs/tutorials/build-from-source/run-the-stack-from-source.md), [CI native binaries](../../../scripts/ci/native-test-tools.sh) and [browser test instructions](../../../frontend/TESTING.md). The fixture refuses existing generated application settings or occupied ports. Install the locked frontend and agent dependencies and Playwright Chromium. Install the optional Plotly example with its own `npm ci --ignore-scripts` and build it with `npm run build`. Build the frontend with `/usr/bin/time -f 'BUILD_WALL_S=%e BUILD_PEAK_RSS_KIB=%M' npm run build:runtime`. Run no other audit browsers at the same time.

Save the Python wrapper and JS probe below in the disposable checkout. Run from `backend-api/backend`, setting `PYTHONPATH=$PWD` and putting the pinned Node executable on PATH. Set `APEX_TEST_MYSQLD`, `APEX_TEST_VALKEY`, `APEX_TEST_NGINX`, `APEX_NGINX_JS_MODULE`, `APEX_NGINX_MIME_TYPES` and optionally `PLAYWRIGHT_BROWSERS_PATH` for local tooling. Use an environment without application credentials. Set `APEX_AUDIT_BROWSER_SCRIPT` to the absolute path of the JS file inside the isolated frontend directory, and `APEX_AUDIT_PLOTLY_BUNDLE` to the locked dependency's `plotly-strict.min.js`. Execute the wrapper with the locked Python environment. Rerun twice with `APEX_AUDIT_STARTUP_ONLY=1 APEX_AUDIT_SETTLE_SECONDS=8`. The default runner tears down its services, and the browser fixtures use a disposable account.

For size aggregation, scan files recursively in `frontend/dist` and `docs/examples/plotly-charts/dist/plotly-charts/2.4.0`, sum file sizes by extension and use Python's `gzip.compress(contents, compresslevel=9, mtime=0)` for JS, MJS and CSS. Match the entry filename from the built HTML's module script `src` before computing the entry gzip size. Report the raw records prefixed with `AUDIT_READY_MS`, `AUDIT_PHASE`, `AUDIT_RESOURCE`, `AUDIT_WEB` and `AUDIT_CHART`. Classify absent FCP as missing in a failed run. Keep unsuccessful samples and report why they were excluded.

<details>
<summary>Native metric wrapper</summary>

```python
from contextlib import contextmanager
from pathlib import Path
import json
import os
import sys
import time

from tests import run_browser as runner
from tests.fixtures import native_services

started = time.monotonic()
original_run = runner.run
original_running = runner.running
clock_ticks = os.sysconf("SC_CLK_TCK")
groups = {}

def children(pid):
    try:
        return [int(child) for child in (Path("/proc") / str(pid) / f"task/{pid}/children").read_text().split()]
    except FileNotFoundError:
        return []

def snapshot(roots):
    totals = [0, 0, 0]
    todo = list(roots)
    seen = set()
    while todo:
        pid = todo.pop()
        if pid in seen:
            continue
        seen.add(pid)
        try:
            path = Path("/proc") / str(pid)
            fields = (path / "stat").read_text().rsplit(") ", 1)[1].split()
            rss = next(int(line.split()[1]) for line in (path / "status").read_text().splitlines() if line.startswith("VmRSS:"))
        except (FileNotFoundError, ProcessLookupError, StopIteration):
            continue
        totals[0] += 1
        totals[1] += rss
        totals[2] += int(fields[11]) + int(fields[12])
        todo.extend(children(pid))
    return totals

@contextmanager
def measured_running(args, log, ready, **kwargs):
    before = set(children(os.getpid()))
    begin = time.monotonic()
    with original_running(args, log, ready, **kwargs):
        name = Path(log).stem
        groups[name] = sorted(set(children(os.getpid())) - before)
        print("AUDIT_PHASE", name, round((time.monotonic() - begin) * 1000), flush=True)
        yield

def report_window(label, first, second, elapsed):
    for name in first:
        processes, rss, ticks = second[name]
        cpu = (ticks - first[name][2]) / clock_ticks / elapsed * 100
        print("AUDIT_RESOURCE", json.dumps(dict(window=label, service=name,
              processes=processes, rss_kib=rss, cpu_pct_one_core=round(cpu, 2))), flush=True)

def instrumented_run(command, *, cwd=runner.BACKEND, env=None, stdin=None):
    if command[0] == "npm":
        print("AUDIT_READY_MS", round((time.monotonic() - started) * 1000), flush=True)
        time.sleep(float(os.environ.get("APEX_AUDIT_SETTLE_SECONDS", "0")))
        idle_start = {name: snapshot(pids) for name, pids in groups.items()}
        begin = time.monotonic()
        time.sleep(4)
        idle_end = {name: snapshot(pids) for name, pids in groups.items()}
        report_window("idle", idle_start, idle_end, time.monotonic() - begin)
        if os.environ.get("APEX_AUDIT_STARTUP_ONLY") == "1":
            return
        begin = time.monotonic()
        original_run(["node", os.environ["APEX_AUDIT_BROWSER_SCRIPT"]], cwd=cwd, env=env)
        report_window("browser-workload", idle_end,
                      {name: snapshot(pids) for name, pids in groups.items()}, time.monotonic() - begin)
        return
    before = time.monotonic()
    original_run(command, cwd=cwd, env=env, stdin=stdin)
    if "-m" in command:
        label = command[command.index("-m") + 1]
    else:
        label = Path(command[1]).stem
    print("AUDIT_PHASE", label, round((time.monotonic() - before) * 1000), flush=True)

native_services.running = measured_running
runner.running = measured_running
runner.run = instrumented_run
sys.argv = ["audit-native"]
runner.main()
```

</details>

<details>
<summary>Chromium and Plotly probes</summary>

```javascript
import { chromium } from "playwright";
import { performance } from "node:perf_hooks";
import { existsSync } from "node:fs";

const elapsed = async (fn) => {
  const start = performance.now();
  await fn();
  return Math.round(performance.now() - start);
};
const browser = await chromium.launch();
const results = [];
try {
  for (let i = 0; i < 5; i++) {
    const context = await browser.newContext({
      ignoreHTTPSErrors: true,
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    await context.route("**/*", (route) => {
      const host = new URL(route.request().url()).hostname;
      return host === "localhost" || host === "127.0.0.1" ? route.continue() : route.abort();
    });
    const page = await context.newPage();
    const loginLoad = await elapsed(async () => {
      await page.goto("https://localhost:3000/login");
      await page.getByRole("button", { name: "Login", exact: true }).waitFor();
    });
    const navigation = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0];
      const firstPaint = performance.getEntriesByName("first-contentful-paint")[0];
      return { dom_ms: Math.round(nav.domContentLoadedEventEnd), fcp_ms: Math.round(firstPaint?.startTime ?? 0) };
    });
    await page.getByLabel("Email").fill(process.env.E2E_USER_EMAIL);
    await page.getByLabel("Password", { exact: true }).fill(process.env.E2E_USER_PASSWORD);
    const signIn = await elapsed(async () => {
      await page.getByRole("button", { name: "Login", exact: true }).click();
      await page.waitForURL(/\/app(?:\/|$)/);
      await page.locator("#tabs").waitFor();
    });
    const health = [];
    for (let j = 0; j < 4; j++) {
      health.push(await elapsed(async () => {
        const result = await context.request.get("https://localhost:8000/health");
        if (!result.ok()) throw new Error(`health returned ${result.status()}`);
      }));
    }
    const createDashboard = await elapsed(async () => {
      await page.locator("#tabs").getByRole("button").first().click();
      await page.getByRole("button", { name: /New Dashboard/ }).click();
      await page.waitForURL(/\/app\/[a-f0-9-]+/);
    });
    const id = new URL(page.url()).pathname.split("/").at(-1);
    const addWidget = await elapsed(async () => {
      await page.getByRole("button", { name: "Add widgets" }).click();
      const menu = page.getByRole("dialog");
      await menu.getByText("Iframe", { exact: true }).click();
      await menu.getByRole("button", { name: "Add widgets" }).click();
      await menu.waitFor({ state: "hidden" });
      await page.locator("div.group\\/widget").waitFor();
    });
    const reload = await elapsed(async () => {
      await page.reload();
      await page.locator(`#tab-${id}`).waitFor();
      await page.locator("div.group\\/widget").waitFor();
    });
    results.push({ loginLoad, ...navigation, signIn, health, createDashboard, addWidget, reload });
    await context.close();
  }
  console.log("AUDIT_WEB", JSON.stringify({ engine: browser.version(), samples: results }));

  const plotlyPath = process.env.APEX_AUDIT_PLOTLY_BUNDLE;
  if (plotlyPath && existsSync(plotlyPath)) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await page.setContent('<div id="chart" style="width:1000px;height:480px"></div>');
    await page.addScriptTag({ path: plotlyPath });
    const chart = await page.evaluate(async () => {
      const plotly = globalThis.Plotly;
      const div = document.getElementById("chart");
      const samples = [];
      const paint = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const measure = async (fn) => {
        const time = performance.now();
        await fn();
        const api = performance.now() - time;
        await paint();
        return { api_ms: +api.toFixed(1), two_raf_ms: +(performance.now() - time).toFixed(1) };
      };
      for (const n of [250, 2000, 8000]) {
        for (let j = 0; j < 3; j++) {
          const rows = Array.from({ length: n }, (_, i) => 100 + Math.sin(i / 21) * 5 + i / n);
          const trace = {
            type: "candlestick", x: rows.map((_, i) => i), open: rows,
            close: rows.map((v, i) => v + Math.sin(i / 3)),
            high: rows.map((v) => v + 2), low: rows.map((v) => v - 2),
          };
          const layout = { width: 1000, height: 480, xaxis: { rangeslider: { visible: false } } };
          const options = { displayModeBar: false, staticPlot: false };
          const first = await measure(() => plotly.newPlot(div, [trace], layout, options));
          const pan = await measure(() => plotly.relayout(div, { "xaxis.range": [n * .1, n * .9] }));
          const last = trace.close.slice();
          last[n - 1] += .5;
          const update = await measure(() => plotly.react(div, [{ ...trace, close: last }], layout, options));
          samples.push({ n, first, pan, update });
          plotly.purge(div);
        }
      }
      return { version: plotly.version, samples };
    });
    console.log("AUDIT_CHART", JSON.stringify(chart));
    await page.close();
  }
} finally {
  await browser.close();
}
```

</details>

## Next measurements

Measure an approved plugin's actual data-to-paint path, then exercise candidate chart renderers against the same deterministic event log. Add warm navigation with cache enabled, incremental rendering under sustained deltas, browser/GPU memory, frame pacing, 1/4/8 pane scaling, session-gap and correction recovery, and multi-client entitlement revocation. Keep the current single-user workload for regression comparisons without turning its small-sample numbers into production service-level commitments.
