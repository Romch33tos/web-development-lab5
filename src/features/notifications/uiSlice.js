import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  notifications: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    notify: {
      reducer(state, action) {
        state.notifications.push(action.payload);
      },
      prepare({ type = 'info', message, action = null, persistent = false }) {
        return {
          payload: {
            id: nanoid(),
            type,
            message,
            action,
            persistent,
          },
        };
      },
    },
    dismissNotification(state, action) {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },
    clearNotifications(state) {
      state.notifications = [];
    },
  },
});

export const { notify, dismissNotification, clearNotifications } = uiSlice.actions;

export const selectNotifications = (state) => state.ui.notifications;

export default uiSlice.reducer;
