# Декомпозиция и оценка трудоёмкости работ (Л5: TypeScript + Zod)

**Формула расчёта ожидаемого времени (Expected):**
E = (O + 4M + P) / 6

## Таблица декомпозиции и плановых оценок

| № | Задача / Компонент | O (Опт.), ч | M (Реал.), ч | P (Песс.), ч | E (Ожид.), ч |
|---|---|---|---|---|---|
| 1 | **Настройка TypeScript и ESLint**<br>Установка `typescript`, `@types/react`, `@types/react-dom`, `zod`, `typescript-eslint`. Создание `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` (строгий режим, `noUncheckedIndexedAccess`). Переименование всех файлов `src` в `.ts` и `.tsx`. Настройка скрипта `typecheck`. | 1.0 | 1.5 | 2.5 | **1.6** |
| 2 | **Zod-схемы и базовые типы**<br>Создание `src/types/schemas.ts`. Описание `subtaskSchema`, `taskSchema`, `listSchema`. Добавление `.default('medium')` и `.default(null)` для полей `priority` и `dueDate` (для совместимости со старыми данными Л4). Вывод типов через `z.infer`. | 1.5 | 2.0 | 3.0 | **2.1** |
| 3 | **Типизация RTK Query**<br>Типизация эндпоинтов: `build.query<Result, Arg>` и `build.mutation<Result, Arg>`. Внедрение Zod в `transformResponse` (`z.array(taskSchema).parse(raw)`). Типизация ошибок `FetchBaseQueryError | SerializedError`, создание функции `errorMessage`. | 2.0 | 3.0 | 4.5 | **2.9** |
| 4 | **Типизация Redux Store**<br>Вывод типов `RootState` и `AppDispatch`. Создание типизированных хуков `useAppDispatch` и `useAppSelector` через `.withTypes()`. Типизация `configureStore` и срезов (`PayloadAction`). | 1.0 | 1.5 | 2.5 | **1.6** |
| 5 | **История команд (Discriminated Unions)**<br>Описание типа `Step` (размеченное объединение с `endpoint` и `arg`). Написание исчерпывающей проверки в `runStep` через `switch` и `never`. Типизация санков (`ThunkAction`, `AppDispatch`). | 1.5 | 2.0 | 3.0 | **2.1** |
| 6 | **Утилиты (Даты и Сортировка)**<br>Создание `src/utils/date.ts` (функция `todayIso` без `toISOString`, `isOverdue`, `formatDue` через `Intl.DateTimeFormat`). Создание `src/utils/sortTasks.ts` (тип `SortKey`, компараторы, функция `sortTasks` с `toSorted`, предикат `isSortKey`). | 1.5 | 2.0 | 3.5 | **2.3** |
| 7 | **Новые поля (Приоритет и Срок)**<br>Добавление UI в `AddTaskForm` (селект приоритета, инпут даты) и `TaskCard` (редактирование). Отображение в `TaskItem` (иконки приоритета, метка «просрочено» текстом и цветом). | 2.0 | 2.5 | 4.0 | **2.7** |
| 8 | **Сортировка в UI**<br>Добавление `<select>` для сортировки в `ListPage`. Синхронизация выбранного ключа с URL-параметром `?sort=...`. Связка сортировки с фильтрами и поиском. | 1.0 | 1.5 | 2.5 | **1.6** |
| 9 | **Типизация компонентов (Props и Events)**<br>Описание типов `Props` для всех компонентов. Типизация событий (`ChangeEvent`, `FormEvent`, `KeyboardEvent`, `MouseEvent`). Обработка `undefined` из-за `noUncheckedIndexedAccess` (опциональная цепочка `?.`). | 2.0 | 3.0 | 4.5 | **2.9** |
| 10 | **Документация и отладка**<br>Создание `docs/ts-migration-plan.md`. Обновление `README.md` (описание решений Л5, план/факт). Отладка `npm run typecheck` и `npm run lint` (устранение ошибок без использования `any`). | 1.5 | 2.0 | 3.0 | **2.1** |
| | **Итого ожидаемая трудоёмкость (E)** | | | | **21.9 ч** |
| | **Резерв на непредвиденные работы (15%)** | | | | **3.3 ч** |
| | **Полный плановый объём работ** | | | | **25.2 ч** |
