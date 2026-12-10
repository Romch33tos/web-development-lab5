import type { ChangeEvent } from 'react';
import { useAppDispatch } from '../app/hooks';
import { executeCommand } from '../features/history/historyThunks';
import {
  makeToggleSubtaskCommand,
  makeRemoveSubtaskCommand,
} from '../features/history/commands';
import type { Task, Subtask } from '../types/schemas';

type SubtaskItemProps = {
  task: Task;
  subtask: Subtask;
};

export function SubtaskItem({ task, subtask }: SubtaskItemProps) {
  const dispatch = useAppDispatch();

  function handleToggle() {
    dispatch(executeCommand(makeToggleSubtaskCommand(task, subtask)));
  }

  function handleRemove() {
    dispatch(executeCommand(makeRemoveSubtaskCommand(task, subtask)));
  }

  return (
    <li className="subtask-item">
      <input
        type="checkbox"
        checked={subtask.done}
        onChange={handleToggle}
        aria-label={`Отметить подзадачу «${subtask.title}»`}
      />
      <span className={subtask.done ? 'subtask-title subtask-title--done' : 'subtask-title'}>
        {subtask.title}
      </span>
      <button
        type="button"
        onClick={handleRemove}
        aria-label={`Удалить подзадачу «${subtask.title}»`}
      >
        ✕
      </button>
    </li>
  );
}
