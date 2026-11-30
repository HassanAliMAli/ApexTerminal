---
title: Regenerate the reference data
sidebar_position: 6
---

# Regenerate the reference data

The reference pages use generated data from the backend, agent and web app. Generated data folders are ignored by Git. Run the exporters when a source contract or setting changes.

## Backend data

Use the backend's locked Python environment and run the exporter from `backend-api/backend`:

```bash
python -m scripts.export_reference
```

The exporter writes OpenAPI, widget, plugin, database, settings, admin CLI, bridge and metrics references to `backend-api/backend/reference-data`. The MCP surface documentation input is maintained at `backend-api/backend/reference-inputs/workspace_mcp_sidecar_surface.json` and can be refreshed with:

```bash
python scripts/export_workspace_mcp_surface.py
```

## Agent data

From `agent`, run:

```bash
npm run reference
```

This exports the agent environment-variable reference to `agent/reference-data`.

## Web app data

From `frontend`, run:

```bash
npm run reference
```

This exports plugin, bridge, web-app, schema, request and protocol references to `frontend/reference-data`.

## Site data

From `website`, run:

```bash
npm run generate
```

The generator writes site component data to the ignored `website/src/generated` directory and checks reference consistency. The docs workflow runs the same exporters before it builds the site.
