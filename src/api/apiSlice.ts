import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { z } from 'zod';
import { taskSchema, listSchema, type Task, type List } from '../types/schemas';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ['List', 'Task'],
  endpoints: (build) => ({
    getLists: build.query<List[], void>({
      query: () => '/lists',
      transformResponse: (raw: unknown) => z.array(listSchema).parse(raw),
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: 'List' as const, id })), { type: 'List', id: 'ALL' }]
          : [{ type: 'List', id: 'ALL' }],
    }),

    addList: build.mutation<List, List>({
      query: (list) => ({ url: '/lists', method: 'POST', body: list }),
      transformResponse: (raw: unknown) => listSchema.parse(raw),
      invalidatesTags: [{ type: 'List', id: 'ALL' }],
    }),

    renameList: build.mutation<List, { id: string; title: string }>({
      query: ({ id, title }) => ({
        url: `/lists/${id}`,
        method: 'PATCH',
        body: { title },
      }),
      transformResponse: (raw: unknown) => listSchema.parse(raw),
      invalidatesTags: (result, error, { id }) => [
        { type: 'List', id },
        { type: 'List', id: 'ALL' },
      ],
    }),

    deleteList: build.mutation<void, { id: string }>({
      query: ({ id }) => ({ url: `/lists/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'List', id: 'ALL' }, { type: 'Task', id: 'ALL' }],
    }),

    getTasks: build.query<Task[], string>({
      query: (listId) => `/tasks?listId=${listId}&_sort=createdAt`,
      transformResponse: (raw: unknown) => z.array(taskSchema).parse(raw),
      providesTags: (result, error, listId) =>
        result
          ? [...result.map(({ id }) => ({ type: 'Task' as const, id })), { type: 'Task', id: listId }, { type: 'Task', id: 'ALL' }]
          : [{ type: 'Task', id: listId }],
    }),

    getAllTasks: build.query<Task[], void>({
      query: () => '/tasks',
      transformResponse: (raw: unknown) => z.array(taskSchema).parse(raw),
      providesTags: [{ type: 'Task', id: 'ALL' }],
    }),

    addTask: build.mutation<Task, Task>({
      query: (task) => ({ url: '/tasks', method: 'POST', body: task }),
      transformResponse: (raw: unknown) => taskSchema.parse(raw),
      async onQueryStarted(task, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          apiSlice.util.updateQueryData('getTasks', task.listId, (draft) => {
            draft.push(task);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: (result, error, { listId }) => [
        { type: 'Task', id: listId },
        { type: 'Task', id: 'ALL' },
      ],
    }),

    updateTask: build.mutation<Task, { id: string; listId: string; changes: Partial<Task> }>({
      query: ({ id, changes }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body: changes,
      }),
      transformResponse: (raw: unknown) => taskSchema.parse(raw),
      async onQueryStarted({ id, listId, changes }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          apiSlice.util.updateQueryData('getTasks', listId, (draft) => {
            const task = draft.find((t) => t.id === id);
            if (task) Object.assign(task, changes);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: (result, error, { listId }) => [
        { type: 'Task', id: listId },
        { type: 'Task', id: 'ALL' },
      ],
    }),

    deleteTask: build.mutation<void, { id: string; listId: string }>({
      query: ({ id }) => ({ url: `/tasks/${id}`, method: 'DELETE' }),
      async onQueryStarted({ id, listId }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          apiSlice.util.updateQueryData('getTasks', listId, (draft) => {
            const index = draft.findIndex((t) => t.id === id);
            if (index !== -1) draft.splice(index, 1);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: (result, error, { listId }) => [
        { type: 'Task', id: listId },
        { type: 'Task', id: 'ALL' },
      ],
    }),
  }),
});

export const {
  useGetListsQuery,
  useAddListMutation,
  useRenameListMutation,
  useDeleteListMutation,
  useGetTasksQuery,
  useGetAllTasksQuery,
  useAddTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = apiSlice;
