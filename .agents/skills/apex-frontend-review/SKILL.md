---
name: apex-frontend-review
description: Use when implementing or reviewing ApexTerminal tables, charts, navigation, forms, layout, or other accessible React UI.
---

- Inspect adjacent components, tokens and stories. Reuse the app's table, chart and filter behaviors. Design around the primary decision or action and include loading, empty, error and disconnected states where the data can enter them.
- For dense data, preserve meaningful headings, units and visible focus. Verify scroll and resize behavior at a narrow and wide viewport. Measure rendering on representative row counts before adding virtualization.
- When the owner requests visual inspection, use the interactive Playwright MCP or browser tools to inspect screenshots, console messages, network failures, keyboard navigation, focus recovery and chart text alternatives. Do not invoke Playwright Test or automated test suites.
- Follow the [engineering setup](../../../docs/ai-engineering/AI_ENGINEERING_SETUP.md) and the no-test policy in `AGENTS.md`.
