import { Link, useSearchParams, useNavigate } from 'react-router';
import { useAppDispatch } from '../app/hooks';
import { executeCommand } from '../features/history/historyThunks';
import {
  makeToggleTaskCommand,
  makeDeleteTaskCommand,
} from '../features/history/commands';
import { notify } from '../features/notifications/uiSlice';
import { isOverdue, formatDue } from '../utils/date';
import type { Task } from '../types/schemas';

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const doneSubtasks = task.subtasks.filter((s) => s.done).length;
  const totalSubtasks = task.subtasks.length;
  const overdue = isOverdue(task);

  function handleToggle(e: React.MouseEvent) {
    e.stopPropagation();
    dispatch(executeCommand(makeToggleTaskCommand(task)));
  }

  function handleRemove(e: React.MouseEvent) {
    e.stopPropagation();
    dispatch(executeCommand(makeDeleteTaskCommand(task)));
    dispatch(
      notify({
        type: 'info',
        message: `Задача «${task.title}» удалена`,
        action: { label: 'Отменить', type: 'undo' },
        persistent: true,
      })
    );
  }

  const queryString = searchParams.toString();
  const taskLink = `/lists/${task.listId}/tasks/${task.id}${queryString ? `?${queryString}` : ''}`;

  return (
    <li className={task.done ? 'task task--done' : 'task'}>
      <div className="task" onClick={() => navigate(taskLink)} style={{ cursor: 'pointer' }}>
        <input
          className="task__check"
          type="checkbox"
          checked={task.done}
          onChange={handleToggle}
          onClick={(e) => e.stopPropagation()}
          aria-label={`Отметить «${task.title}» выполненной`}
        />
        <div className="task__content">
          <h3 className="task__title">
            {task.title}
            {task.priority === 'high' && <span className="task__priority" title="Высокий приоритет"> 🔴</span>}
            {task.priority === 'medium' && <span className="task__priority" title="Средний приоритет"> 🟡</span>}
            {task.priority === 'low' && <span className="task__priority" title="Низкий приоритет"> 🟢</span>}
          </h3>
          {task.body && <p className="task__body">{task.body}</p>}
          
          <div className="task__meta">
             {task.dueDate && (
              <time dateTime={task.dueDate} className={overdue ? 'task__due task__due--overdue' : 'task__due'}>
                до {formatDue(task.dueDate)} {overdue && <strong>(просрочено)</strong>}
              </time>
            )}
            {totalSubtasks > 0 && (
              <p className="task__progress">
                Подзадачи: {doneSubtasks}/{totalSubtasks}
              </p>
            )}
          </div>
        </div>

        <div className="task__actions" onClick={(e) => e.stopPropagation()}>
          <Link to={taskLink} className="tool-btn" aria-label={`Редактировать задачу «${task.title}»`}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </Link>

          <button
            className="task__delete"
            type="button"
            onClick={handleRemove}
            aria-label={`Удалить задачу «${task.title}»`}
          >
            <svg className="task__delete-icon" viewBox="0 0 32 32" aria-hidden="true">
              <line x1="10" y1="10" x2="22" y2="22" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
              <line x1="22" y1="10" x2="10" y2="22" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </li>
  );
}
