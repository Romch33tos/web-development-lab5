import { useState } from 'react';
import { useAppDispatch } from '../app/hooks.js';
import { executeCommand } from '../features/history/historyThunks.js';
import { makeAddSubtaskCommand } from '../features/history/commands.js';

export function AddSubtaskForm({ task }) {
  const [title, setTitle] = useState('');
  const dispatch = useAppDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const newSubtask = {
      id: crypto.randomUUID(),
      title: trimmed,
      done: false,
    };

    dispatch(executeCommand(makeAddSubtaskCommand(task, newSubtask)));
    setTitle('');
  }

  return (
    <form className="add-subtask-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="new-subtask">
        New subtask
      </label>
      <input
        id="new-subtask"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New subtask..."
        maxLength={100}
      />
      <button type="submit" className="alert__btn">Add</button>
    </form>
  );
}
