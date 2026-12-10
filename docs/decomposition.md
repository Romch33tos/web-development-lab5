# Декомпозиция и оценка трудоёмкости работ (Л4)

**Формула расчёта ожидаемого времени (Expected):**
E = (O + 4M + P) / 6

## Таблица декомпозиции и плановых оценок

| № | Задача / Компонент | O (Опт.), ч | M (Реал.), ч | P (Песс.), ч | E (Ожид.), ч |
|---|---|---|---|---|---|
| 1 | **Учебный REST-сервер (`json-server`)**<br>Установка `json-server@0.17.4` и `cross-env`. Настройка `json-server.json` (порт 3001, delay 400, watch, middleware). Файл `.env.development` с `VITE_API_URL`. Скрипты `server`, `server:chaos`, `db:reset` в `package.json`. | 0.5 | 1.0 | 2.0 | **1.1** |
| 2 | **База данных и chaos-middleware**<br>Создание `server/db.seed.json` с ресурсами `lists` и `tasks` (вложенный `subtasks`). Скрипт `server/reset.cjs` (копирование seed → `db.json`). Middleware `server/chaos.cjs` для имитации 500 при `CHAOS_RATE`. Исключение `db.json` в `.gitignore`. | 0.5 | 1.0 | 2.0 | **1.1** |
| 3 | **Ядро Redux Toolkit**<br>Установка `@reduxjs/toolkit` и `react-redux`. Создание `src/app/store.js` с `configureStore` и `setupListeners`. Подключение `api.reducerPath`, `notifications`, `history`. | 0.5 | 1.0 | 1.5 | **1.0** |
| 4 | **RTK Query API и теги**<br>Создание `src/api/api.js` через `createApi` + `fetchBaseQuery`. Описание тегов `List`, `Task`, `COUNTS`. Эндпоинты `getLists` (`?_embed=tasks`), `getTasks` (`?listId=&_sort=createdAt`), `addList`, `renameList`, `deleteList`, `addTask`, `updateTask`, `deleteTask`. Генерация id через `crypto.randomUUID()`. | 1.5 | 2.0 | 3.5 | **2.2** |
| 5 | **Оптимистичные обновления и откаты**<br>`onQueryStarted` + `api.util.updateQueryData` для `addTask`, `updateTask`, `deleteTask`, `renameList`. Откат через `patch.undo()` в `catch`, уведомление об ошибке. Пессимистичный `deleteList` с каскадным удалением задач. | 1.5 | 2.5 | 4.0 | **2.4** |
| 6 | **Слайс уведомлений (`uiSlice`)**<br>Создание `src/features/notifications/uiSlice.js`. Типы `success`/`error`/`info`, поддержка `action` (кнопка «Отменить»/«Повторить»), `sticky` для ошибок. Лимит 5 уведомлений. Хелперы `notifySuccess`, `notifyError`, `notifyInfo`. | 0.5 | 1.0 | 1.5 | **1.0** |
| 7 | **Компонент уведомлений**<br>`Notifications.jsx` с `role="status"`, `aria-live="polite"`. Автоскрытие через 5 с, пауза при фокусе/наведении. Кнопка действия (undo/retry) и кнопка закрытия. Стили `notifications.css`. | 0.5 | 1.0 | 1.5 | **1.0** |
| 8 | **Слайс истории команд**<br>`historySlice.js` со стеками `past`, `future`, `pending`. Лимит `past` — 50. Редьюсеры `historyStepPushed`, `historyUndone`, `historyRedone`, `historyPendingSet`, `historyCleared`. Селекторы `selectCanUndo`, `selectCanRedo`, `selectHistoryPending`. | 0.5 | 1.0 | 1.5 | **1.0** |
| 9 | **Санки `perform`, `undo`, `redo`**<br>`commands.js`: вызов `api.endpoints[step.endpoint].initiate(step.arg)`, блокировка через `pending`, откат меняет данные на сервере. Дополнительный `retryCommand` для кнопки «Повторить» в уведомлении. | 1.0 | 1.5 | 2.5 | **1.6** |
| 10 | **Хук горячих клавиш**<br>`useUndoHotkeys.js`: `Ctrl+Z`, `Ctrl+Shift+Z`, `Ctrl+Y` по `event.code`. Игнорирование `input`, `textarea`, `select`, `[contenteditable="true"]`. Блокировка при `pending === true`. Подключение в `RootLayout`. | 0.5 | 1.0 | 1.5 | **1.0** |
| 11 | **Кнопки Undo/Redo**<br>`UndoRedoControls.jsx` с `disabled` при пустых стеках или `pending`. Стили `undo-redo.css`. Размещение в `Sidebar`. | 0.5 | 1.0 | 1.5 | **1.0** |
| 12 | **Интеграция в списки**<br>`ListNav` на `useGetListsQuery`, `AddListForm` на `useAddListMutation`, `ListHeader` на `renameList`/`deleteList`. Состояния `isLoading`/`isFetching`/`isError` с кнопкой `refetch`. `HomePage` на `useGetListsQuery`. | 1.0 | 1.5 | 2.5 | **1.6** |
| 13 | **Интеграция в задачи и карточку**<br>`ListPage` на `useGetTasksQuery`, `AddTaskForm` на `addTask`, `TaskItem` на `updateTask`/`deleteTask` с уведомлением «Отменить». `TaskCard` на `useGetTasksQuery(listId)`, `TaskTitleField`/`TaskDescriptionField`/`SubtaskList`/`AddSubtaskForm` на `updateTask`. | 1.5 | 2.5 | 4.0 | **2.4** |
| 14 | **Точка входа и роутинг**<br>`main.jsx` с `<Provider store={store}>`. `RootLayout` с `useUndoHotkeys` и `<Notifications />`. Удаление `TodoContext`. Проверка, что ручные `fetch` и копирование серверных данных в обычные слайсы не остались. | 0.5 | 1.0 | 1.5 | **1.0** |
| 15 | **Проектная документация**<br>`docs/api-map.md` (карта эндпоинтов), `docs/store.md` (структура хранилища), `docs/decomposition.md` (этот файл). Обновление `README.md` с запуском сервера и chaos-режима. | 0.5 | 1.0 | 2.0 | **1.1** |
| 16 | **Сценарии ручной проверки**<br>`docs/test-cases.md` в виде таблицы: списки, задачи, подзадачи, undo/redo, состояния загрузки, a11y, фильтры. Отдельные кейсы с `server:chaos` (откат оптимистичных обновлений). | 1.0 | 1.5 | 2.5 | **1.6** |
| 17 | **Отладка и журнал проблем**<br>`docs/debug-report.md` в виде таблицы: 12 найденных проблем (chaos.cjs ESM, db.json в git, потеря задачи в карточке, неоткатывающийся patch, потеря подзадач при undo, Ctrl+Z в полях, StrictMode, автоскрытие уведомлений, a11y пустого role=status, кнопка «Отменить», isLoading vs isFetching, гонка в deleteList). | 1.0 | 2.0 | 3.5 | **2.1** |
| | **Итого ожидаемая трудоёмкость (E)** | | | | **23.2 ч** |
| | **Резерв на непредвиденные работы (15%)** | | | | **3.5 ч** |
| | **Полный плановый объём работ** | | | | **26.7 ч** |
