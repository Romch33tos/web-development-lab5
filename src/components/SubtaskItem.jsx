import { useAppDispatch } from '../app/hooks.js';
import { executeCommand } from '../features/history/historyThunks.js';
import {
  makeToggleSubtaskCommand,
  makeRemoveSubtaskCommand,
} from '../features/history/commands.js';

export function SubtaskItem({ task, subtask }) {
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
