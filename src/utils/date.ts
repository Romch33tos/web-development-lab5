import type { Task } from '../types/schemas';

export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export const isOverdue = (task: Task): boolean =>
  !task.done &&
  task.dueDate != null &&
  task.dueDate < todayIso();

const dueFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
});

export const formatDue = (iso: string): string =>
  dueFormat.format(new Date(`${iso}T00:00:00`));
