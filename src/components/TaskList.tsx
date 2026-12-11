import { TaskItem } from './TaskItem';
import type { Task } from '../types/schemas';

type TaskListProps = {
  tasks: readonly Task[];
};

export function TaskList({ tasks }: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
