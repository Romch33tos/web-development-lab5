# План миграции Л3 → Л4

## Шаг 0. Артефакты (этот коммит)
- docs/*, README.md — до кода

## Шаг 1. Сервер
- `server/db.seed.json` (lists + tasks, ~2 списка, 5 задач)
- `server/reset-db.cjs` (копирует seed → db.json)
- `server/json-server.config.json`
- `server/chaos.cjs` (500 с вероятностью 30%, задержка 500–1500 мс)
- npm-скрипты `server`, `db:reset`, `server:chaos`
- `.gitignore`: `server/db.json`, `node_modules`, `dist`

## Шаг 2. RTK Query
- `app/store.js` (configureStore: api, history, ui)
- `app/hooks.js` (useAppDispatch, useAppSelector)
- `api/apiSlice.js` (createApi, все эндпоинты из карты API)
- `main.jsx`: `<Provider store={store}>` вместо `<TodoProvider>`

## Шаг 3. Перевод чтения на RTK Query
- `HomePage`: `useGetListsQuery` → редирект на первый
- `ListNav`: `useGetListsQuery` + `useGetTasksQuery` для счётчиков (или отдельный селектор)
- `ListPage`: `useGetTasksQuery(listId)` + `isLoading`/`isFetching`/`isError`/`refetch`
- `TaskCard`: `useGetTasksQuery(listId, { selectFromResult })` — задача из кеша
- Удалить `TodoContext`, `todoReducer`, `storage.js`; выпилить `useTodos()` из всех

## Шаг 4. Перевод записи на мутации (пессимистично)
- AddListForm → addList
- ListHeader → renameList, deleteList
- AddTaskForm → addTask
- TaskItem → updateTask, deleteTask
- TaskTitleField/Desc → updateTask
- AddSubtaskForm/SubtaskItem → updateTask (subtasks)
- Пока без оптимистичности — проверяем, что работает

## Шаг 5. Оптимистичные обновления
- В каждой мутации — `onQueryStarted` + `api.util.updateQueryData` + `patch.undo()` в catch + `notify(...)`
- `invalidatesTags` оставляем как страховку (счётчики, согласование)

## Шаг 6. История команд
- `features/history/historySlice.js` (past/future/isPending, limit 50)
- `features/history/thunks.js` (executeCommand, undo, redo через `api.endpoints[name].initiate`)
- Кнопки «Отменить/Повторить» в Layout + Ctrl+Z/Ctrl+Shift+Z
- Уведомление об удалении с кнопкой «Отменить»

## Шаг 7. Уведомления
- `features/notifications/uiSlice.js` + `<Notifications />` в Layout
- role="status", aria-live="polite", persistent при фокусе

## Шаг 8. Отладка и отчёт
- Redux DevTools: успешный и неуспешный кейс оптимистичного toggle
- React DevTools Profiler: какие компоненты перерисовались
- README + отчёт
