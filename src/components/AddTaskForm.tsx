import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../app/hooks';
import { executeCommand } from '../features/history/historyThunks';
import { makeAddTaskCommand } from '../features/history/commands';
import type { Priority } from '../types/schemas';

type AddTaskFormProps = {
  listId: string;
};

export function AddTaskForm({ listId }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = title.trim();
    if (!value) {
      setError('Введите название задачи');
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      listId,
      title: value,
      body: body.trim(),
      done: false,
      createdAt: Date.now(),
      subtasks: [],
      priority,
      dueDate: dueDate || null,
    };

    setTitle('');
    setBody('');
    setPriority('medium');
    setDueDate('');
    setError('');
    dispatch(executeCommand(makeAddTaskCommand(newTask)));
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <div className="add-form__inputs">
        <label className="visually-hidden" htmlFor="new-task-title">
          Заголовок задачи
        </label>
        <input
          id="new-task-title"
          type="text"
          value={title}
          maxLength={100}
          placeholder="Task Title..."
          aria-invalid={error ? 'true' : undefined}
          aria-describedby="new-task-error"
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
        />
        <label className="visually-hidden" htmlFor="new-task-body">
          Описание задачи
        </label>
        <input
          id="new-task-body"
          type="text"
          value={body}
          maxLength={200}
          placeholder="Task body about this task..."
          onChange={(e) => setBody(e.target.value)}
        />
        <div className="add-form__meta">
          <select 
            value={priority} 
            onChange={(e) => setPriority(e.target.value as Priority)}
            aria-label="Приоритет задачи"
          >
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Срок выполнения"
          />
        </div>
      </div>
      <button className="add-form__button" type="submit" aria-label="Добавить задачу">
        <span className="add-form__plus" aria-hidden="true"></span>
      </button>
      <p className="add-form__error" id="new-task-error" aria-live="polite">
        {error}
      </p>
    </form>
  );
}
