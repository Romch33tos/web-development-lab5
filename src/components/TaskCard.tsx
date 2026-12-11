import { Link, useParams, useSearchParams } from 'react-router';
import { useGetTasksQuery } from '../api/apiSlice';
import { TaskTitleField } from './TaskTitleField';
import { TaskDescriptionField } from './TaskDescriptionField';
import { SubtaskList } from './SubtaskList';
import { AddSubtaskForm } from './AddSubtaskForm';
import { usePageFocus } from '../hooks/usePageFocus';
import { useAppDispatch } from '../app/hooks';
import { executeCommand } from '../features/history/historyThunks';
import type { Priority } from '../types/schemas';

export function TaskCard() {
  const { listId = '', taskId = '' } = useParams();
  const [searchParams] = useSearchParams();
  const headingRef = usePageFocus();
  const dispatch = useAppDispatch();

  const { task, isLoading, isError } = useGetTasksQuery(listId, {
    selectFromResult: ({ data, isLoading, isError }) => ({
      task: data?.find((t) => t.id === taskId && t.listId === listId),
      isLoading,
      isError,
    }),
  });

  const queryString = searchParams.toString();
  const backLink = `/lists/${listId}${queryString ? `?${queryString}` : ''}`;

  if (isLoading) {
    return (
      <section className="task-card">
        <p>Загрузка задачи…</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="task-card">
        <h2 tabIndex={-1} ref={headingRef}>Ошибка загрузки</h2>
        <Link to={backLink}>Back to list</Link>
      </section>
    );
  }

  if (!task) {
    return (
      <section className="task-card">
        <h2 tabIndex={-1} ref={headingRef}>Task not found</h2>
        <p>It might have been deleted.</p>
        <Link to={backLink}>Back to list</Link>
      </section>
    );
  }

  const done = task.subtasks.filter((s) => s.done).length;
  const total = task.subtasks.length;

  function handlePriorityChange(e: React.ChangeEvent<HTMLSelectElement>) {
    if (!task) return;
    const newPriority = e.target.value as Priority;
    dispatch(executeCommand({
      id: crypto.randomUUID(),
      label: `Изменение приоритета «${task.title}»`,
      do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { priority: newPriority } } },
      undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { priority: task.priority } } },
    }));
  }

  function handleDueDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!task) return;
    const newDate = e.target.value || null;
    dispatch(executeCommand({
      id: crypto.randomUUID(),
      label: `Изменение срока «${task.title}»`,
      do: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { dueDate: newDate } } },
      undo: { endpoint: 'updateTask', arg: { id: task.id, listId: task.listId, changes: { dueDate: task.dueDate } } },
    }));
  }

  return (
    <section className="task-card" aria-labelledby="task-card-title">
      <h2 id="task-card-title" className="visually-hidden" tabIndex={-1} ref={headingRef}>
        Task Card: {task.title}
      </h2>
      <TaskTitleField task={task} />
      <TaskDescriptionField task={task} />

      <div className="task-card__meta-controls">
        <div>
          <label htmlFor="task-priority">Приоритет:</label>
          <select id="task-priority" value={task.priority} onChange={handlePriorityChange}>
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>
        </div>
        <div>
          <label htmlFor="task-due">Срок:</label>
          <input
            id="task-due"
            type="date"
            value={task.dueDate || ''}
            onChange={handleDueDateChange}
          />
        </div>
      </div>

      <h3 className="task-card__subtitle">Subtasks</h3>
      {total > 0 && (
        <p className="task-card__progress">
          <progress value={done} max={total} />
          Completed {done} of {total}
        </p>
      )}

      <SubtaskList task={task} />
      <AddSubtaskForm task={task} />

      <Link to={backLink} className="task-card__close">
        Close card
      </Link>
    </section>
  );
}
