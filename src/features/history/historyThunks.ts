import { apiSlice } from '../../api/apiSlice.js';
import { notify } from '../notifications/uiSlice.js';
import {
  commandExecuted,
  commandUndone,
  commandRedone,
  historyPending,
  historyFailed,
} from './historySlice.js';
import type { AppDispatch, RootState } from '../../app/hooks';
import type { Step, Command } from './commands';

async function runStep(dispatch: AppDispatch, step: Step) {
  let promise;

  switch (step.endpoint) {
    case 'addTask':
      promise = dispatch(apiSlice.endpoints.addTask.initiate(step.arg));
      break;
    case 'deleteTask':
      promise = dispatch(apiSlice.endpoints.deleteTask.initiate(step.arg));
      break;
    case 'updateTask':
      promise = dispatch(apiSlice.endpoints.updateTask.initiate(step.arg));
      break;
    case 'renameList':
      promise = dispatch(apiSlice.endpoints.renameList.initiate(step.arg));
      break;
    default: {
      const _exhaustiveCheck: never = step;
      return _exhaustiveCheck;
    }
  }

  try {
    await promise.unwrap();
  } finally {
    promise.reset();
  }
}

export function executeCommand(command: Command) {
  return async (dispatch: AppDispatch, getState: () => RootState) => {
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
  return async (dispatch: AppDispatch, getState: () => RootState) => {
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
  return async (dispatch: AppDispatch, getState: () => RootState) => {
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
