# Карта API (RTK Query)

Базовый адрес: `import.meta.env.VITE_API_URL` (по умолчанию `http://localhost:3001`)

## Списки

| Имя эндпоинта | Тип | Метод | URL | Аргумент | providesTags | invalidatesTags |
|---|---|---|---|---|---|---|
| `getLists` | query | GET | `/lists` | — | `[{ type: 'List', id: 'ALL' }]` | — |
| `addList` | mutation | POST | `/lists` | `{ id, title }` | — | `[{ type: 'List', id: 'ALL' }]` |
| `renameList` | mutation | PATCH | `/lists/:id` | `{ id, title }` | — | `[{ type: 'List', id: 'ALL' }]` |
| `deleteList` | mutation | DELETE | `/lists/:id` | `{ id }` | — | `[{ type: 'List', id: 'ALL' }, { type: 'Task', id: 'ALL' }]` |

## Задачи

| Имя эндпоинта | Тип | Метод | URL | Аргумент | providesTags | invalidatesTags |
|---|---|---|---|---|---|---|
| `getTasks` | query | GET | `/tasks?listId=:listId&_sort=createdAt` | `listId` | `[{ type: 'Task', id: listId }]` | — |
| `addTask` | mutation | POST | `/tasks` | `task` (полный объект) | — | `[{ type: 'Task', id: listId }, { type: 'List', id: 'COUNTS' }]` |
| `updateTask` | mutation | PATCH | `/tasks/:id` | `{ id, listId, changes }` | — | `[{ type: 'Task', id: listId }, { type: 'List', id: 'COUNTS' }]` |
| `deleteTask` | mutation | DELETE | `/tasks/:id` | `{ id, listId }` | — | `[{ type: 'Task', id: listId }, { type: 'List', id: 'COUNTS' }]` |

## Теги и инвалидация

- `Task` с `id=listId` — задачи конкретного списка
- `List` с `id='ALL'` — все списки (боковая панель)
- `List` с `id='COUNTS'` — счётчики активных задач (инвалидируются после мутаций задач)

Счётчики в боковой панели **не обновляются оптимистично** — согласуются инвалидацией тега `List/COUNTS` после ответа сервера (как в методичке).
