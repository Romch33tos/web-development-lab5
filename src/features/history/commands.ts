export function makeToggleTaskCommand(task) {
  return {
    id: crypto.randomUUID(),
    label: `Отметка задачи «${task.title}»`,
    do: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { done: !task.done } },
    },
    undo: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { done: task.done } },
    },
  };
}

export function makeRenameTaskCommand(task, newTitle) {
  return {
    id: crypto.randomUUID(),
    label: `Переименование задачи «${task.title}»`,
    do: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { title: newTitle } },
    },
    undo: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { title: task.title } },
    },
  };
}

export function makeUpdateBodyCommand(task, newBody) {
  return {
    id: crypto.randomUUID(),
    label: `Изменение описания задачи «${task.title}»`,
    do: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { body: newBody } },
    },
    undo: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { body: task.body || '' } },
    },
  };
}

export function makeAddTaskCommand(task) {
  return {
    id: crypto.randomUUID(),
    label: `Добавление задачи «${task.title}»`,
    do: { endpoint: 'addTask', arg: task },
    undo: { endpoint: 'deleteTask', arg: { id: task.id, listId: task.listId } },
  };
}

export function makeDeleteTaskCommand(task) {
  return {
    id: crypto.randomUUID(),
    label: `Удаление задачи «${task.title}»`,
    do: { endpoint: 'deleteTask', arg: { id: task.id, listId: task.listId } },
    undo: { endpoint: 'addTask', arg: task },
  };
}

export function makeAddSubtaskCommand(task, newSubtask) {
  return {
    id: crypto.randomUUID(),
    label: `Добавление подзадачи «${newSubtask.title}»`,
    do: {
      endpoint: 'updateTask',
      arg: {
        id: task.id,
        listId: task.listId,
        changes: { subtasks: [...task.subtasks, newSubtask] },
      },
    },
    undo: {
      endpoint: 'updateTask',
      arg: {
        id: task.id,
        listId: task.listId,
        changes: { subtasks: task.subtasks },
      },
    },
  };
}

export function makeToggleSubtaskCommand(task, subtask) {
  const nextSubtasks = task.subtasks.map((s) =>
    s.id === subtask.id ? { ...s, done: !s.done } : s
  );
  return {
    id: crypto.randomUUID(),
    label: `Отметка подзадачи «${subtask.title}»`,
    do: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { subtasks: nextSubtasks } },
    },
    undo: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { subtasks: task.subtasks } },
    },
  };
}

export function makeRemoveSubtaskCommand(task, subtask) {
  const nextSubtasks = task.subtasks.filter((s) => s.id !== subtask.id);
  return {
    id: crypto.randomUUID(),
    label: `Удаление подзадачи «${subtask.title}»`,
    do: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { subtasks: nextSubtasks } },
    },
    undo: {
      endpoint: 'updateTask',
      arg: { id: task.id, listId: task.listId, changes: { subtasks: task.subtasks } },
    },
  };
}

export function makeRenameListCommand(list, newTitle) {
  return {
    id: crypto.randomUUID(),
    label: `Переименование списка «${list.title}»`,
    do: { endpoint: 'renameList', arg: { id: list.id, title: newTitle } },
    undo: { endpoint: 'renameList', arg: { id: list.id, title: list.title } },
  };
}
