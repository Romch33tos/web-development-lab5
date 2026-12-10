import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ['List', 'Task'],
  endpoints: (build) => ({
    getLists: build.query({
      query: () => '/lists',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'List', id })),
              { type: 'List', id: 'ALL' },
            ]
          : [{ type: 'List', id: 'ALL' }],
    }),

    addList: build.mutation({
      query: (list) => ({
        url: '/lists',
        method: 'POST',
        body: list,
      }),
      async onQueryStarted(list, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          apiSlice.util.updateQueryData('getLists', undefined, (draft) => {
            draft.push(list);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: [{ type: 'List', id: 'ALL' }],
    }),

    renameList: build.mutation({
      query: ({ id, title }) => ({
        url: `/lists/${id}`,
        method: 'PATCH',
        body: { title },
      }),
      async onQueryStarted({ id, title }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          apiSlice.util.updateQueryData('getLists', undefined, (draft) => {
            const list = draft.find((l) => l.id === id);
            if (list) list.title = title;
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: (result, error, { id }) => [
        { type: 'List', id },
        { type: 'List', id: 'ALL' },
      ],
    }),

    deleteList: build.mutation({
      query: ({ id }) => ({
        url: `/lists/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        { type: 'List', id: 'ALL' },
        { type: 'Task', id: 'ALL' },
      ],
    }),

    getTasks: build.query({
      query: (listId) => `/tasks?listId=${listId}&_sort=createdAt`,
      providesTags: (result, error, listId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Task', id })),
              { type: 'Task', id: listId },
              { type: 'Task', id: 'ALL' },
            ]
          : [{ type: 'Task', id: listId }],
    }),

    getAllTasks: build.query({
      query: () => '/tasks',
      providesTags: [{ type: 'Task', id: 'ALL' }],
    }),

    addTask: build.mutation({
      query: (task) => ({
        url: '/tasks',
        method: 'POST',
        body: task,
      }),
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
        { type: 'List', id: 'COUNTS' },
      ],
    }),

    updateTask: build.mutation({
      query: ({ id, changes }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body: changes,
      }),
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
        { type: 'List', id: 'COUNTS' },
      ],
    }),

    deleteTask: build.mutation({
      query: ({ id }) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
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
        { type: 'List', id: 'COUNTS' },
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
