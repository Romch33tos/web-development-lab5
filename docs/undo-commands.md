# Команды отмены и повтора

| Операция | Прямой шаг (do) | Обратный шаг (undo) | В историю? | Оптимистично? |
|---|---|---|---|---|
| Отметка задачи | `updateTask { changes: { done: true } }` | `updateTask { changes: { done: false } }` | ✅ | ✅ |
| Изменение названия задачи | `updateTask { changes: { title } }` | `updateTask { changes: { title: old } }` | ✅ | ✅ |
| Изменение описания | `updateTask { changes: { body } }` | `updateTask { changes: { body: old } }` | ✅ | ✅ |
| Добавление задачи | `addTask { ...task }` | `deleteTask { id, listId }` | ✅ | ✅ |
| Удаление задачи | `deleteTask { id, listId }` | `addTask { ...task }` (тот же id + подзадачи) | ✅ | ✅ |
| Добавление подзадачи | `updateTask { subtasks: [...old, new] }` | `updateTask { subtasks: old }` | ✅ | ✅ |
| Отметка подзадачи | `updateTask { subtasks: new }` | `updateTask { subtasks: old }` | ✅ | ✅ |
| Удаление подзадачи | `updateTask { subtasks: new }` | `updateTask { subtasks: old }` | ✅ | ✅ |
| Переименование списка | `renameList { id, title }` | `renameList { id, title: old }` | ✅ | ✅ |
| Удаление списка | `deleteList { id }` | — | ❌ | ❌ (ждёт сервер) |

## Правила

1. Команда попадает в историю **только после успешного ответа сервера**
2. Пока выполняется прямой/обратный запрос — кнопки и Ctrl+Z/Ctrl+Shift+Z **заблокированы** (`isPending`)
3. Ошибка обратной операции → команда остаётся на месте + уведомление
4. Глубина истории — **50** команд
5. Ctrl+Z в текстовом поле **не перехватывается** (родная отмена браузера)
6. Клавиши определяются по `event.code` (работает при русской раскладке)
7. После отмены результат объявляется в `aria-live`
