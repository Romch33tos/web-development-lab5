import { SubtaskItem } from './SubtaskItem';
import type { Task } from '../types/schemas';

type SubtaskListProps = {
  task: Task;
};

export function SubtaskList({ task }: SubtaskListProps) {
  if (task.subtasks.length === 0) return null;

  return (
    <ul className="subtask-list">
      {task.subtasks.map((subtask) => (
        <SubtaskItem key={subtask.id} task={task} subtask={subtask} />
      ))}
    </ul>
  );
}
