# Техническая спецификация: Платформа импорта авто (spec.md)

## 1. Архитектура и технологический стек
* **Frontend/Мета-фреймворк:** Next.js 14 (App Router, Server Components + Client Components).
* **BaaS / База данных:** Supabase (PostgreSQL 15+, Supabase Auth, Storage, Edge Functions).
* **ORM / Типизация:** `@supabase/supabase-js` с автогенерацией типов (`npx supabase gen types`).
* **UI-кит:** Tailwind CSS, shadcn/ui, `lucide-react` (иконки).
* **Стейт-менеджмент:** Zustand (для калькулятора), React Hook Form + Zod (валидация).

## 2. Схема базы данных (PostgreSQL / Supabase)

Реализация требует настройки **Row Level Security (RLS)** для изоляции данных клиентов.

### Основные таблицы
* `profiles` (Расширение Supabase Auth `auth.users`)
  * `id` (uuid, PK, refs `auth.users`)
  * `role` (enum: `admin`, `manager`, `client`)
  * `phone` (varchar)
  * `full_name` (varchar)
* `lots` (Каталог авто с аукционов)
  * `vin` (varchar, PK)
  * `make`, `model`, `year` (varchar/int)
  * `auction_source` (enum: `copart`, `iaai`)
  * `current_bid` (numeric)
  * `images` (text[]) — ссылки на бакеты или внешний CDN.
* `orders` (Заказы клиентов)
  * `id` (uuid, PK)
  * `client_id` (uuid, FK `profiles.id`)
  * `vin` (varchar, FK `lots.vin`)
  * `status` (enum: `bidding`, `won`, `shipping_usa`, `ocean_transit`, `customs_kz`, `delivered_almaty`)
  * `total_price_kzt` (numeric) — итоговая цена в тенге.

### Политики RLS (Примеры)
* `profiles`: `SELECT` — текущий пользователь может видеть только свой профиль. `UPDATE` — только свой профиль.
* `lots`: `SELECT` — доступно всем (анонимным и авторизованным). `INSERT/UPDATE` — только роль `admin` или `manager`.
* `orders`: `SELECT` — клиент видит только свои заказы (`auth.uid() = client_id`), `admin` видит всё.

## 3. Структура проекта Next.js (App Router)

    src/
    ├── app/
    │   ├── (auth)/             # Группа роутов авторизации
    │   │   ├── login/page.tsx
    │   │   └── callback/route.ts # Обработчик сессий Supabase Auth
    │   ├── (catalog)/          # Публичный каталог
    │   │   ├── cars/page.tsx   # SSR каталог с фильтрами (searchParams)
    │   │   └── cars/[vin]/page.tsx # Детальная страница лота
    │   ├── dashboard/          # Защищенная зона (layout с проверкой сессии)
    │   │   ├── orders/page.tsx # Трекинг статуса доставки в Алматы
    │   │   └── settings/page.tsx
    │   ├── api/                # Route Handlers (вебхуки от платежек/аукционов)
    │   └── layout.tsx          # Корневой layout (провайдеры, хедер, футер)
    ├── components/
    │   ├── ui/                 # shadcn компоненты
    │   ├── calculator/         # Client Components калькулятора таможни
    │   └── tracking/           # Визуализация статуса контейнера
    ├── lib/
    │   ├── supabase/
    │   │   ├── server.ts       # Утилита инициализации клиента для Server Components
    │   │   └── client.ts       # Утилита инициализации клиента для Client Components
    │   └── utils.ts            # Форматирование валют (KZT, USD), дат
    └── actions/                # Next.js Server Actions (мутации данных)
        ├── auth.ts
        └── orders.ts

## 4. Ключевые модули и бизнес-логика

### 4.1. Калькулятор доставки и растаможки
* **Расположение:** Client Component (`src/components/calculator/`).
* **Логика:** Запрашивает через Server Action актуальные ставки фрахта и таможенные коэффициенты из таблицы `calculator_configs`.
* **Формула:** Считает логистику по США -> Морской фрахт -> Таможенная пошлина РК -> НДС 12% -> Утильсбор -> Первичная регистрация (с учетом года выпуска). Итог конвертируется в тенге по API Нацбанка РК.

### 4.2. Авторизация (Supabase Auth)
* Использование SSR-friendly флоу. Токены хранятся в `cookies`.
* Реализация OAuth (Google) + Magic Links для снижения барьера входа.

### 4.3. Фоновые задачи (Supabase Edge Functions)
* Взаимодействие со сторонними API аукционов (Copart/IAAI) переносится на **Edge Functions** (Deno), чтобы не нагружать Vercel. Функция запускается по cron-расписанию (через pg_cron в Supabase), парсит лоты и обновляет таблицу `lots`.

## 5. Инженерные промпты для Nanobanana Pro

**Промпт 1: Инициализация БД и RLS (SQL)**
> "Сгенерируй SQL-миграцию для Supabase. Создай таблицы `profiles` (связь с auth.users), `lots` и `orders`. Настрой Row Level Security (RLS) для таблицы `orders`: клиент (auth.uid()) должен иметь права только на `SELECT` своих записей. Менеджер (проверка роли в таблице profiles) должен иметь `SELECT`, `UPDATE`. Напиши триггер на PL/pgSQL, который автоматически создает запись в `profiles` при успешной регистрации нового пользователя в `auth.users`."

**Промпт 2: Настройка безопасного клиента Supabase SSR (Next.js)**
> "Напиши утилиту `lib/supabase/server.ts` для Next.js 14 App Router, используя пакет `@supabase/ssr`. Реализуй функцию `createClient`, которая корректно работает с cookies в контексте Server Components. Также напиши Server Action `getUser()` в файле `actions/auth.ts`, который безопасно извлекает сессию текущего пользователя и его роль из таблицы `profiles` для проверки доступа к роуту `/dashboard`."

**Промпт 3: Server Action калькулятора с Zod-валидацией**
> "Разработай Server Action на Next.js (`actions/calculate.ts`) для расчета стоимости доставки и растаможки авто. 
> Входные данные: объект `formData`. Используй `zod` для строгой валидации: `year` (от 2010 до текущего), `volume_cm3` (число), `price_usd` (число). 
> Логика: Запроси константы ставок из Supabase (таблица `tariffs`). Вычисли НДС (12%) и утильсбор. Верни типизированный объект `{ status: 'success' | 'error', data: { total_usd, total_kzt, breakdown: {...} }, message? }`. Код должен быть готов к вызову из Client Component формы."