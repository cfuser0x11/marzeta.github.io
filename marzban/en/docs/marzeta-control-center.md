# Marzeta Control Center

The **Marzeta Control Center** (`/#/marzeta`) provides a unified web interface to manage core panel settings without manually editing `.env` files or restarting the server.

## Sections

1. **Subscriptions**:
   - `url_prefix` — Base subscription URL prefix (e.g. `https://sub.domain.com`)
   - `path` — Subscription route path (default: `sub`)
   - `update_interval` — Profile update interval in hours
   - `profile_title` — Profile title shown in client apps
   - `support_url` — Support link shown in client apps
   - `page_theme` — Landing page theme: `classic`, `modern_dark`, `minimal_glass`, or `aurora_nord`
2. **Nodes**:
   - Add, inspect, and manage distributed **Marzeta Node** instances.
3. **Notifications (Telegram & Webhook)**:
   - Configure Telegram Bot token, Admin IDs, Logger channel ID, Bot proxy URL, Webhook endpoints, and `x-webhook-secret`.
4. **Xray Core (Anti-Censorship)**:
   - Default `xtls-rprx-vision` VLESS flow, `fragment_setting`, `noise_setting`, `ech_setting`, and `finalmask_setting`.
5. **System & Security**:
   - `jwt_expire_minutes`, `allowed_origins`, `docs_enabled` (`/docs` & `/redoc`), and `users_autodelete_days`.

## Persistence & API

Settings are stored in `marzeta_settings.json` (under `/var/lib/marzban/` if present, or `./marzeta_settings.json`) and exposed via:

- `GET /api/marzeta/settings`
- `PUT /api/marzeta/settings` (requires sudo admin privileges)
