import type { Task, Subtask } from '../../types/schemas';

export type Step =
  | { endpoint: 'addTask'; arg: Task }
  | { endpoint: 'deleteTask'; arg: { id: string; listId: string } }
  | { endpoint: 'updateTask'; arg: { id: string; listId: string; changes: Partial<Task> } }
  | { endpoint: 'renameList'; arg: { id: string; title: string } };

export type Command = {
  id: string;
  label: string;
  do: Step;
  undo: Step;
};

export function makeToggleTaskCommand(task: Task): Command {
  return {
    id: crypto.randomUUID(),
    label: `Отметка задачи «${task.title}»`,
    do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { done: !task.done } } },
    undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { done: task.done } } },
  };
}

export function makeRenameTaskCommand(task: Task, newTitle: string): Command {
  return {
    id: crypto.randomUUID(),
    label: `Переименование задачи «${task.title}»`,
    do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { title: newTitle } } },
    undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { title: task.title } } },
  };
}

export function makeUpdateBodyCommand(task: Task, newBody: string): Command {
  return {
    id: crypto.randomUUID(),
    label: `Изменение описания задачи «${task.title}»`,
    do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { body: newBody } } },
    undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { body: task.body || '' } } },
  };
}

export function makeAddTaskCommand(task: Task): Command {
  return {
    id: crypto.randomUUID(),
    label: `Добавление задачи «${task.title}»`,
    do: { endpoint: 'addTask', arg: task },
    undo: { endpoint: 'deleteTask', arg: { id: task.id, listId: task.listId } },
  };
}

export function makeDeleteTaskCommand(task: Task): Command {
  return {
    id: crypto.randomUUID(),
    label: `Удаление задачи «${task.title}»`,
    do: { endpoint: 'deleteTask', arg: { id: task.id, listId: task.listId } },
    undo: { endpoint: 'addTask', arg: task },
  };
}

export function makeAddSubtaskCommand(task: Task, newSubtask: Subtask): Command {
  return {
    id: crypto.randomUUID(),
    label: `Добавление подзадачи «${newSubtask.title}»`,
    do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { subtasks: [...task.subtasks, newSubtask] } } },
    undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { subtasks: task.subtasks } } },
  };
}

export function makeToggleSubtaskCommand(task: Task, subtask: Subtask): Command {
  const nextSubtasks = task.subtasks.map((s) => (s.id === subtask.id ? { ...s, done: !s.done } : s));
  return {
    id: crypto.randomUUID(),
    label: `Отметка подзадачи «${subtask.title}»`,
    do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { subtasks: nextSubtasks } } },
    undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { subtasks: task.subtasks } } },
  };
}

export function makeRemoveSubtaskCommand(task: Task, subtask: Subtask): Command {
  const nextSubtasks = task.subtasks.filter((s) => s.id !== subtask.id);
  return {
    id: crypto.randomUUID(),
    label: `Удаление подзадачи «${subtask.title}»`,
    do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { subtasks: nextSubtasks } } },
    undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { subtasks: task.subtasks } } },
  };
}

export function makeRenameListCommand(list: { id: string; title: string }, newTitle: string): Command {
  return {
    id: crypto.randomUUID(),
    label: `Переименование списка «${list.title}»`,
    do: { endpoint: 'renameList', arg: { id: list.id, title: newTitle } },
    undo: { endpoint: 'renameList', arg: { id: list.id, title: list.title } },
  };
}
