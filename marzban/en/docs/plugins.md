# Plugin System

Marzeta implements a modular **Plugin Engine** (`/#/plugins`, `./plugins/`). Each plugin lives in its own subdirectory and can expose a FastAPI backend, configuration schema, background jobs, and custom UI.

## Capability Levels

| Level | `type` | Capabilities |
|---|---|---|
| **Level 0** | `theme` | Custom CSS palettes (`theme.css`) and Light/Dark Chakra UI tokens |
| **Level 1** | `module` | Theme + FastAPI `api/router.py`, `config.json`, auto-generated settings UI, custom pages |
| **Level 2** | `core` | Module + `jobs.py` (APScheduler), Xray-core gRPC access, header actions, `setup()` hooks |

## Directory Structure

```text
plugins/
└── <plugin_id>/
    ├── manifest.json       # Required: plugin metadata (id, name, version, level, type, enabled)
    ├── config.json         # Optional: persisted parameters edited via the Dashboard
    └── api/                # Optional: FastAPI router
        ├── __init__.py
        └── router.py
```

## API Mounting & UI

- All plugin routes are mounted automatically under `/api/plugins/<plugin_id>/`.
- The Dashboard automatically renders Chakra UI controls (`Switch`, `Input`) from `config.json` and includes a built-in **Raw JSON Editor**.
- Plugins can be enabled, disabled, reloaded, or imported as `.zip` archives directly from `/#/plugins`.
