# Центр управления Marzeta

**Центр управления Marzeta** (`/#/marzeta`) — единый веб-интерфейс для настройки основных параметров панели без ручного редактирования `.env` и перезапуска сервера.

## Разделы

1. **Подписки (Subscriptions)**:
   - `url_prefix` — базовый префикс URL подписки (например, `https://sub.domain.com`)
   - `path` — путь маршрута подписки (по умолчанию: `sub`)
   - `update_interval` — интервал обновления профиля в часах
   - `profile_title` — название профиля в клиентских приложениях
   - `support_url` — ссылка поддержки в клиентах
   - `page_theme` — тема страницы подписки: `classic`, `modern_dark`, `minimal_glass` или `aurora_nord`
2. **Ноды (Nodes)**:
   - Добавление и управление распределёнными серверами **Marzeta Node**.
3. **Уведомления (Telegram и Webhook)**:
   - Токен Telegram-бота, ID администраторов, канал логов, прокси для бота, URL вебхуков и заголовок `x-webhook-secret`.
4. **Xray Core (Anti-Censorship)**:
   - Параметры по умолчанию: `default_vless_flow` (`xtls-rprx-vision`), `fragment_setting`, `noise_setting`, `ech_setting` и `finalmask_setting`.
5. **Система и безопасность (System & Security)**:
   - `jwt_expire_minutes`, `allowed_origins`, `docs_enabled` (`/docs` и `/redoc`) и `users_autodelete_days`.

## Хранение и API

Настройки сохраняются в `marzeta_settings.json` (в `/var/lib/marzban/` или `./marzeta_settings.json`) и доступны через REST API:

- `GET /api/marzeta/settings`
- `PUT /api/marzeta/settings` (требуются права sudo-администратора)
