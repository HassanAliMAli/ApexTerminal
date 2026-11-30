---
draft: true
---

# System architecture

This map describes committed source at `9d3134f`. The counts enumerate declarations in the audited tree. Settings determine which routes and integrations are available to a deployment. Executed evidence appears in [Performance baseline](PERFORMANCE_BASELINE.md) and [Feature inventory](FEATURE_INVENTORY.md).

```mermaid
flowchart LR
    Browser[React workspace] -->|HTTPS session cookie| API[FastAPI]
    Browser -->|Bearer HTTP and SSE| Agent[Node Copilot]
    External[External MCP client] -->|HTTP MCP with PAT| API
    API <-->|Companion WebSocket| Browser
    Browser <-->|MessageChannel| Frame[Sandboxed widget frame]
    Agent <-->|Authorization and metering| API
    Agent --> Model[Configured model]
    API --> SQL[(Workspace SQL)]
    API <-->|Transient state and RQ| Cache[(Valkey)]
    Agent --> Cache
    Cache --> Worker[RQ workers]
    API --> Store[(Folder or object storage)]
    Worker --> SQL
    Worker --> Store
    API -->|Scoped HTTP and WS| Backend[Configured data backend]
    API -->|MCP forwarding| Tools[Configured MCP or Node sidecar]
    API -->|Signed RPC| PluginBackend[Registered plugin backend]
```

## Process and module map

| Layer | Ownership, boundaries and dependencies | Source |
|---|---|---|
| Web shell | Vite-built React SPA, React Router, React Query, Zustand, React Grid Layout and Axios. Screen code spans app and dashboard surfaces, auth/admin, Copilot, sharing, connectors and plugin host. AJV/Zod validation covers structured payloads. Connector validation also has a worker path. | [Manifest](../../../frontend/package.json) · [Entry and routing](../../../frontend/src/main.tsx#L132) · [Query client](../../../frontend/src/queryClient.ts) · [Connector worker](../../../frontend/src/apiSource.worker.ts) · [Runtime config](../../../frontend/src/lib/runtimeConfig.ts) |
| API and asynchronous jobs | FastAPI/Starlette, Pydantic, SQLAlchemy/Alembic, FastMCP, HTTPX/aiohttp, Valkey and RQ. The deployment entrypoint runs migrations before starting the configured service. A separate worker supervisor launches RQ consumers. Recurring jobs sweep provider tokens, update usage, and clean old dashboard saves and unconfirmed files. | [API entry](../../../backend-api/backend/main.py) · [Dependencies](../../../backend-api/backend/pyproject.toml) · [Startup](../../../backend-api/backend/api_entrypoint.py) · [Server](../../../backend-api/backend/run.py) · [Workers](../../../backend-api/backend/base_workers.py) · [Job registration](../../../backend-api/backend/api/worker_tasks.py#L273) |
| Agent and model tooling | Node 26.12.1, TypeScript, Hono, Vercel AI SDK, Zod, ioredis and provider adapters. The agent runs an SSE protocol, accepts scoped continuation state, and can isolate heavy local operations in child processes. The Node MCP sidecar is separately launched. | [Agent manifest](../../../agent/package.json) · [Server](../../../agent/src/server.ts) · [Loop](../../../agent/src/agent/loop.ts) · [State](../../../agent/src/lib/store.ts) · [Sidecar](../../../agent/mcp-server/src/server.ts) |
| Data and storage | Workspace SQL and Valkey serve API and background processes. Uploaded files use the folder adapter or AWS S3, Azure Blob or GCS. Example data backends and widget packages run separately, with their own manifests and optional databases. | [SQL sessions](../../../backend-api/backend/api/database.py) · [Storage selection](../../../backend-api/backend/api/storage/__init__.py) · [Examples](../../../docs/examples/README.md) |
| Distribution and tooling | Runtime frontend, API, worker and optional agent services run natively. The docs site uses Docusaurus and generated reference data. CI, engineering playbooks and SBOM snapshots are repository tooling. Installed widgets and local native state are outside the tracked product boundary. | [Native topology](../../../docs/tutorials/build-from-source/run-the-stack-from-source.md) · [Reference export](../../../docs/tutorials/contribute/regenerate-reference-data.md) · [Workflows](../../../.github/workflows) · [License](../../../LICENSE) · [Notices](../../../NOTICE) |

## API domains

The router declarations total 193 HTTP and WebSocket decorators across nonempty groups, 190 HTTP and 3 WebSocket. The count excludes direct health and conditional metrics routes and the mounted MCP ASGI app. It is reproducible with Python AST by visiting tracked `backend-api/backend/routers/**/*.py` and counting decorated functions by HTTP method or `websocket`.

| Domain | Count | Owning source |
|---|---:|---|
| App bootstrap, authentication/session entry, user settings, Copilot permissions and usage, discovery and forwarding | 42 | [App router](../../../backend-api/backend/routers/app/index.py) |
| Dashboards, snapshot/version reads and shares | 14 | [Dashboard router](../../../backend-api/backend/routers/app/dash.py) |
| Sources, validation, scoped proxy and WebSocket relay | 13 | [Connector router](../../../backend-api/backend/routers/app/data_connectors.py) |
| Upload and retrieval, signed files, deletion | 7 | [Storage router](../../../backend-api/backend/routers/app/file_storage.py) |
| User apps and sharing | 10 | [App sharing](../../../backend-api/backend/routers/app/user_apps.py) |
| MCP OAuth, Companion session and PAT management, workspace tools | 3 / 5 / 2 | [OAuth](../../../backend-api/backend/routers/app/mcp_oauth.py) · [Companion](../../../backend-api/backend/routers/app/workspace_mcp/router.py) · [Workspace tools](../../../backend-api/backend/routers/app/workspace_tools.py) |
| Account mutation and TOTP, identity keys | 4 / 1 | [Auth](../../../backend-api/backend/routers/auth.py) · [Identity](../../../backend-api/backend/routers/identity.py) |
| Platform admin, organization/roles, widget plugin operations | 34 / 21 / 37 | [Admin](../../../backend-api/backend/routers/admin.py) · [Entity](../../../backend-api/backend/routers/entity.py) · [Plugins](../../../backend-api/backend/routers/widget_plugins.py) |

## Persistence and authorization

The five model modules declare 47 SQL tables, grouped below. The audited revision has 32 migration modules. Pydantic settings choose SQL dialect and the API uses separate read and write sessions. MySQL was exercised for the new baseline. PostgreSQL and SQLite are implemented configuration choices with dialect-specific migrations and search indexes. Production equivalence across these backends was outside the measured workload. [Configuration](../../../backend-api/backend/utilities/config.py#L177) · [Sessions](../../../backend-api/backend/api/database.py) · [Migrations](../../../backend-api/backend/alembic/versions) · [Dialect tests](../../../backend-api/backend/tests/test_migration_dialects.py).

| Schema ownership | Declared tables |
|---|---|
| [Identity and accounts](../../../backend-api/backend/api/models/user_models.py) | `user`, `session`, `provider_session`, `signing_key`, `personal_access_token`, `login`, `user_invite`, `user_prompts`, `user_skills`, `user_role`, `user_usage`. |
| [Organizations and grants](../../../backend-api/backend/api/models/entity_models.py) | `entity`, `permissions_entity_map`, `audit_entity_roles_permissions`, `role`, `role_backend`, `role_file`, `role_prompt`, `role_copilot_model`, `role_mcp_access`, `entity_theme_settings`. |
| [Workspace](../../../backend-api/backend/api/models/workspace_models.py) | `dashboard_item`, `dashboard_save`, `dashboard_share`, `api_source`, `file_widget`, `copilot_chat`, `copilot_messages`, `stored_file`, `stored_file_share`, `widget_metadata`, `user_app`, `user_app_share`, `share_request`, `custom_copilot`, `mcp_servers`, `mcp_oauth_grant`. |
| [Plugins](../../../backend-api/backend/api/models/widget_plugin_models.py) | `widget_plugin`, `widget_plugin_version`, `entity_widget_plugin`, `entity_viz_handler`, `role_widget_plugin`, `widget_plugin_event`, `widget_plugin_csp_report`, `widget_plugin_secret`, `widget_plugin_preset`. |
| [Application log](../../../backend-api/backend/api/models/general_models.py) | `log`. |

Browser requests include the workspace-client header and credentialed cookies. Sign-in can use password, TOTP and configured external identity providers. The API looks up the opaque session token by hash with expiry. Resource access is derived from the authenticated principal and server-side ownership or grants. Provider credentials and configured secrets use encrypted column types where defined. Agent initiation uses short-lived Valkey grants tied to user and workspace session. External Companion PATs are separate from browser credentials and agent grants. [Browser client](../../../frontend/src/api/api.ts) · [Authentication](../../../backend-api/backend/api/auth_helpers.py) · [Sign-in providers](../../../backend-api/backend/api/sign_in_providers.py) · [Encryption](../../../backend-api/backend/api/crypto.py) · [Companion verifier](../../../backend-api/backend/routers/app/workspace_mcp/asgi.py).

## Representative data flows

1. **Open and edit a workspace.** React Query caches lists and API responses. Zustand holds dashboard, connector, Copilot and other client state. Selected stores persist into IndexedDB or browser storage. Edits produce debounced snapshots and share-aware reads. The API checks ownership and writes compressed JSON content in workspace SQL. Separate saved-version reads and cleanup are present, but no corresponding tracked version-history writer surfaced. A market stream would have a very different update rate and conflict model from these snapshots. [Workspace store](../../../frontend/src/lib/state/app.ts#L279) · [Browser sync](../../../frontend/src/components/LayoutAuth/useSyncItems.tsx) · [Dashboard write path](../../../backend-api/backend/api/crud.py#L59) · [Version reads](../../../backend-api/backend/routers/app/dash.py#L194) · [Version cleanup](../../../backend-api/backend/api/worker_tasks.py#L36).
2. **Display data.** Discovery validates `widgets.json` against the composed core and plugin schema. The API authorizes a source and builds a same-origin request using configured credentials and identity. Role-granted, nonowned sources also pass a catalog/widget route allowlist. Egress and resource controls apply before content returns through the proxy. Stream widgets use a browser bridge and authorized data relay. Scoped sockets and generic JSON preserve the transport, while completeness and market ordering would need a separate contract. [Schema validation](../../../frontend/src/lib/utils/widgetsSchemaValidation.ts) · [Connector routes](../../../backend-api/backend/routers/app/data_connectors.py) · [Relay and limits](../../../backend-api/backend/api/ws_relay.py) · [Egress](../../../backend-api/backend/utilities/egress.py).
3. **Render a plugin.** The API scans packages and associates approval, digest, entity enablement and role visibility with versions. A widget chooses a native renderer or a plugin frame. Frame policy governs CSP, messaging, permissions and message sizes. The dispatcher verifies backend identity and sends signed RPC. The separate dataset broker validates the call token and scopes referenced data. Examples and third-party packages remain behind these boundaries even when their renderer is used for finance. [Plugin service](../../../backend-api/backend/api/widget_plugins/service.py) · [Renderer dispatch](../../../frontend/src/components/Widget.tsx) · [Frame](../../../frontend/src/plugins/PluginFrame.tsx) · [Authority](../../../frontend/src/plugins/authority.ts) · [RPC dispatcher](../../../backend-api/backend/api/widget_plugins/calls.py#L205) · [Dataset broker](../../../backend-api/backend/api/widget_plugins/broker.py#L84).
4. **Ask Copilot.** Hono validates the API request, checks scope and selects configured models and tools. The agent loop emits typed SSE events. A continuation can ask the signed-in tab to execute scoped operations and return results. Local child execution bounds heavy tool work. Provider or MCP connections are deployment choices. The audit used a local stub and did not exercise a hosted model in the application. [Query endpoint](../../../agent/src/routes/query.ts) · [Scope](../../../agent/src/lib/scope.ts) · [Providers](../../../agent/src/lib/providers.ts) · [Isolation](../../../agent/src/lib/isolate.ts).
5. **Use external tools.** The integrated FastMCP mount verifies the PAT and relays tab commands via session-bound WebSockets. Valkey coordinates presence and delivery across processes. The standalone Python bridge uses local session management and origin checks. The Node MCP sidecar advertises its own catalog and has a separate exposure model. [Mount](../../../backend-api/backend/main.py#L236) · [Integrated bridge](../../../backend-api/backend/routers/app/workspace_mcp/bridge.py) · [Browser bridge](../../../frontend/src/components/AI/WorkspaceBridgeConnectionManager.tsx) · [Standalone Python](../../../backend-api/backend/workspace_mcp/app.py) · [Node sidecar](../../../docs/reference/mcp/agent-mcp.mdx).

## Constraints for financial charting

The mapped schema does not define instruments, bar history, drawings, entitlement-aware market partitions or replay cursors. Extend workspace authorization and persistence through documented interfaces while giving market events and viewport updates narrower typed boundaries and independent cadence. Validate financial precision, time alignment, deterministic replay, revocation propagation and frame cost before picking a renderer or storage engine. The API's health route is process liveness and the agent's readiness probe calls it when the Workspace authorization client is configured. Measure actual dependency readiness separately. [API health](../../../backend-api/backend/main.py#L187) · [Agent readiness](../../../agent/src/app.ts#L34) · [Charting audit](CHARTING_CAPABILITIES.md) · [Component decisions](COMPONENT_DECISIONS.md).
