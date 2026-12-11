import type { Task } from '../types/schemas';

export const SORT_KEYS = ['created', 'priority', 'due', 'title'] as const;
export type SortKey = (typeof SORT_KEYS)[number];

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

type Compare = (a: Task, b: Task) => number;

const comparators: Record<SortKey, Compare> = {
  created: (a, b) => a.createdAt - b.createdAt,
  priority: (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
  due: (a, b) => compareDue(a.dueDate, b.dueDate),
  title: (a, b) => a.title.localeCompare(b.title, 'ru'),
};

function compareDue(a: string | null, b: string | null): number {
  if (a === b) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return a < b ? -1 : 1;
}

export function sortTasks(tasks: readonly Task[], key: SortKey): Task[] {
  const compare = comparators[key];
  return tasks.toSorted(
    (a, b) => compare(a, b) || a.createdAt - b.createdAt
  );
}

export function isSortKey(v: string | null): v is SortKey {
  return SORT_KEYS.some((key) => key === v);
}
