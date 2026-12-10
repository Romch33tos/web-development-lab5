import { apiSlice } from '../../api/apiSlice.js';
import { notify } from '../notifications/uiSlice.js';
import {
  commandExecuted,
  commandUndone,
  commandRedone,
  historyPending,
  historyFailed,
} from './historySlice.js';

async function runStep(dispatch, step) {
  const { endpoint, arg } = step;
  const promise = dispatch(apiSlice.endpoints[endpoint].initiate(arg));
  try {
    await promise.unwrap();
  } finally {
    promise.reset();
  }
}

export function executeCommand(command) {
  return async (dispatch, getState) => {
    if (getState().history.isPending) return;
    dispatch(historyPending());
    try {
      await runStep(dispatch, command.do);
      dispatch(commandExecuted(command));
    } catch {
      dispatch(historyFailed());
      dispatch(notify({ type: 'error', message: 'Не удалось выполнить операцию' }));
    }
  };
}

export function undo() {
  return async (dispatch, getState) => {
    const state = getState();
    if (state.history.isPending) return;
    const command = state.history.past[state.history.past.length - 1];
    if (!command) return;

    dispatch(historyPending());
    try {
      await runStep(dispatch, command.undo);
      dispatch(commandUndone());
    } catch {
      dispatch(historyFailed());
      dispatch(notify({ type: 'error', message: 'Не удалось отменить операцию' }));
    }
  };
}

export function redo() {
  return async (dispatch, getState) => {
    const state = getState();
    if (state.history.isPending) return;
    const command = state.history.future[state.history.future.length - 1];
    if (!command) return;

    dispatch(historyPending());
    try {
      await runStep(dispatch, command.do);
      dispatch(commandRedone());
    } catch {
      dispatch(historyFailed());
      dispatch(notify({ type: 'error', message: 'Не удалось повторить операцию' }));
    }
  };
}
