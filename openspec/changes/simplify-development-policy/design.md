# Design

Remove automation by ownership rather than broad text matching: retain production handlers and documentation exporters, move the backend MCP contract source out of the test tree, and replace frontend test-backed reference exports with dedicated scripts. Keep security scans, linting, type checks and builds in CI on `main`.

GitHub rulesets can be inspected through the connected repository integration. Branch protection may require repository-administration permission. Change only controls proven to block authorized direct pushes; preserve all other controls.

Direct push does not authorize history rewriting or deletion of unrelated branches. If GitHub blocks the push and no narrow authorized control can be adjusted, report the exact limitation rather than bypassing it.
