import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../app/hooks';
import { executeCommand } from '../features/history/historyThunks';
import { makeAddSubtaskCommand } from '../features/history/commands';
import type { Task } from '../types/schemas';

type AddSubtaskFormProps = {
  task: Task;
};

export function AddSubtaskForm({ task }: AddSubtaskFormProps) {
  const [title, setTitle] = useState('');
  const dispatch = useAppDispatch();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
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
