# مرکز کنترل Marzeta

**مرکز کنترل Marzeta** (`/#/marzeta`) یک رابط وب یکپارچه برای مدیریت تنظیمات اصلی پنل بدون نیاز به ویرایش دستی `.env` یا راه‌اندازی مجدد سرور است.

## بخش‌ها

1. **اشتراک‌ها (Subscriptions)**:
   - `url_prefix` — پیشوند آدرس اشتراک (مثلاً `https://sub.domain.com`)
   - `path` — مسیر اشتراک (پیش‌فرض: `sub`)
   - `update_interval` — بازه به‌روزرسانی پروفایل به ساعت
   - `profile_title` — عنوان پروفایل نمایش‌داده‌شده در اپلیکیشن‌ها
   - `support_url` — لینک پشتیبانی در کلاینت‌ها
   - `page_theme` — قالب صفحه اشتراک: `classic`، `modern_dark`، `minimal_glass` یا `aurora_nord`
2. **نودها (Nodes)**:
   - افزودن و مدیریت سرورهای توزیع‌شده **Marzeta Node**.
3. **اعلان‌ها (Telegram و Webhook)**:
   - تنظیم توکن ربات تلگرام، شناسه ادمین‌ها، کانال لاگ، پروکسی ربات، آدرس‌های Webhook و `x-webhook-secret`.
4. **Xray Core (ضدسانسور)**:
   - مقادیر پیش‌فرض `default_vless_flow` (`xtls-rprx-vision`)، `fragment_setting`، `noise_setting`، `ech_setting` و `finalmask_setting`.
5. **سیستم و امنیت**:
   - `jwt_expire_minutes`، `allowed_origins`، `docs_enabled` (`/docs` و `/redoc`) و `users_autodelete_days`.

## ذخیره‌سازی و API

تنظیمات در `marzeta_settings.json` ذخیره می‌شوند و از طریق مسیرهای زیر در دسترس هستند:

- `GET /api/marzeta/settings`
- `PUT /api/marzeta/settings` (نیازمند دسترسی مدیر sudo)
