import { createSlice } from '@reduxjs/toolkit';

const HISTORY_LIMIT = 50;

const initialState = {
  past: [],
  future: [],
  isPending: false,
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    commandExecuted(state, action) {
      state.past.push(action.payload);
      if (state.past.length > HISTORY_LIMIT) {
        state.past.shift();
      }
      state.future = [];
      state.isPending = false;
    },
    commandUndone(state) {
      const command = state.past.pop();
      if (command) {
        state.future.push(command);
      }
      state.isPending = false;
    },
    commandRedone(state) {
      const command = state.future.pop();
      if (command) {
        state.past.push(command);
      }
      state.isPending = false;
    },
    historyPending(state) {
      state.isPending = true;
    },
    historyFailed(state) {
      state.isPending = false;
    },
    historyCleared(state) {
      state.past = [];
      state.future = [];
      state.isPending = false;
    },
  },
});

export const {
  commandExecuted,
  commandUndone,
  commandRedone,
  historyPending,
  historyFailed,
  historyCleared,
} = historySlice.actions;

export const selectCanUndo = (state) => state.history.past.length > 0;
export const selectCanRedo = (state) => state.history.future.length > 0;
export const selectHistoryPending = (state) => state.history.isPending;
export const selectLastPastLabel = (state) =>
  state.history.past[state.history.past.length - 1]?.label ?? '';
export const selectLastFutureLabel = (state) =>
  state.history.future[state.history.future.length - 1]?.label ?? '';

export default historySlice.reducer;