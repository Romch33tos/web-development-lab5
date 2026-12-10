import { z } from 'zod';

export const PRIORITIES = ['low', 'medium', 'high'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const subtaskSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  done: z.boolean(),
});

export const taskSchema = z.object({
  id: z.string().min(1),
  listId: z.string().min(1),
  title: z.string(),
  body: z.string().default(''),
  done: z.boolean(),
  createdAt: z.number(),
  subtasks: z.array(subtaskSchema).default([]),
  priority: z.enum(PRIORITIES).default('medium'),
  dueDate: z.string().nullable().default(null),
});

export const listSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
});

export type Task = z.infer<typeof taskSchema>;
export type Subtask = z.infer<typeof subtaskSchema>;
export type List = z.infer<typeof listSchema>;
