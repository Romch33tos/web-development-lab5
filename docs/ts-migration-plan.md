# План перевода проекта на TypeScript (Л5)

## 1. Порядок перевода
1. **Настройка:** установка зависимостей, конфигурация `tsconfig.json` (strict, noUncheckedIndexedAccess), переименование файлов.
2. **Модель данных:** создание Zod-схем (`src/types/schemas.ts`) и вывод типов через `z.infer`.
3. **Инфраструктура:** типизация `store` (RootState, AppDispatch), настройка `errorMessage` и утилит для дат.
4. **API-срез:** типизация эндпоинтов RTK Query, внедрение Zod в `transformResponse`.
5. **История команд:** создание размеченного объединения `Step` и исчерпывающая проверка в `historyThunks`.
6. **Компоненты:** типизация Props, событий и хуков (от листьев дерева к корню).
7. **Новые фичи:** поля `priority` и `dueDate`, логика просроченных задач, сортировка.

## 2. Перечень основных типов
- `Priority`: `'low' | 'medium' | 'high'` (строковые литералы).
- `Task`: `{ id, listId, title, body, done, createdAt, subtasks, priority, dueDate }`.
- `Subtask`: `{ id, title, done }`.
- `List`: `{ id, title }`.
- `Step`: размеченное объединение для истории (`{ endpoint: 'addTask', arg: Task } | ...`).
- `SortKey`: `'created' | 'priority' | 'due' | 'title'`.

## 3. Оценка работ
| Задача | Оценка (ч) |
| :--- | :---: |
| Настройка TS (tsconfig, eslint, скрипты) | 1.5 |
| Zod-схемы и типы | 2.0 |
| Типизация RTK Query и Store | 3.0 |
| Типизация истории команд (Step, switch) | 2.0 |
| Перевод компонентов (Props, события) | 4.0 |
| Новые поля (приоритет, срок) и сортировка | 4.5 |
| Отладка `typecheck` и `lint` | 3.0 |
| Документация и тесты | 1.0 |
| **Итого** | **21.0** |
