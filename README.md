# Менеджер задач на React + Redux Toolkit + RTK Query

Учебный проект по изучению React, React Router, Redux Toolkit и RTK Query.
Функциональный таск-менеджер с поддержкой нескольких списков, подзадач,
фильтрации, поиска, тёмной/светлой темы, оптимистичных обновлений,
истории команд (undo/redo) и учебного REST-сервера (`json-server`).

## Ресурсы проекта

- Декомпозиция задач: `docs/decomposition.md`
- Сценарии ручной проверки: `docs/test-cases.md`
- Карта REST-эндпоинтов: `docs/api-map.md`
- Устройство Redux-хранилища: `docs/store.md`
- Журнал отладки: `docs/debug-report.md`

## Запуск проекта

```bash
# Установка зависимостей
npm install

# Подготовка базы данных (копирование db.seed.json -> db.json)
npm run db:reset

# Терминал 1: учебный REST-сервер json-server (порт 3001)
npm run server

# Терминал 2: Vite dev-сервер
npm run dev
```

### Запуск со сбоями сервера (chaos)

Чтобы проверить оптимистичные обновления и откаты, запустите сервер
в режиме имитации случайных сбоев на не-GET запросах:

```bash
npm run server:chaos
```

Вероятность сбоя — 30% (`CHAOS_RATE=0.3`). Изменить можно, запустив
`cross-env CHAOS_RATE=0.5 json-server db.json` вручную.

### Сброс базы данных

```bash
npm run db:reset
```

Скрипт `server/reset.cjs` копирует `server/db.seed.json` в `db.json`.
Файл `db.json` в `.gitignore` и не коммитится.

## Возможности

- Управление списками: создание, переименование и удаление нескольких
  независимых списков задач.
- Продвинутые задачи: подзадачи, прогресс выполнения, детальная карточка.
- Синхронизация фильтра с URL (`?filter=active|done|all`).
- Поиск с debounce 300 мс.
- Светлая и тёмная темы с сохранением между сессиями.
- **Оптимистичные обновления** для `addTask`, `updateTask`, `deleteTask`,
  `renameList` с откатом при ошибке.
- **История команд** (undo/redo) с горячими клавишами
  `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y`.
- **Уведомления** (`role="status"`, `aria-live`) с кнопкой «Отменить»
  после удаления задачи.

## Скрипты

| Скрипт              | Назначение                                              |
|---------------------|---------------------------------------------------------|
| `npm run dev`       | Vite dev-сервер                                         |
| `npm run build`     | Сборка production-бандла                                |
| `npm run preview`   | Предпросмотр production-сборки                          |
| `npm run lint`      | ESLint                                                  |
| `npm run server`    | json-server на `http://localhost:3001` (delay 400 мс)  |
| `npm run server:chaos` | json-server с имитацией сбоев (`CHAOS_RATE=0.3`)     |
| `npm run db:reset`  | Восстановление `db.json` из `server/db.seed.json`       |
