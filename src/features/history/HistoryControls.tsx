import { useAppDispatch, useAppSelector } from '../../app/hooks.js';
import {
  selectCanUndo,
  selectCanRedo,
  selectHistoryPending,
  selectLastPastLabel,
  selectLastFutureLabel,
} from './historySlice.js';
import { undo, redo } from './historyThunks.js';

export function HistoryControls() {
  const dispatch = useAppDispatch();
  const canUndo = useAppSelector(selectCanUndo);
  const canRedo = useAppSelector(selectCanRedo);
  const isPending = useAppSelector(selectHistoryPending);
  const undoLabel = useAppSelector(selectLastPastLabel);
  const redoLabel = useAppSelector(selectLastFutureLabel);

  return (
    <div className="history-controls" role="group" aria-label="Отмена и повтор">
      <button
        type="button"
        className="history-controls__btn"
        onClick={() => dispatch(undo())}
        disabled={!canUndo || isPending}
        aria-label={undoLabel ? `Отменить: ${undoLabel}` : 'Отменить'}
        title={undoLabel ? `Отменить: ${undoLabel}` : 'Отменить'}
      >
        ↶ Отменить
      </button>
      <button
        type="button"
        className="history-controls__btn"
        onClick={() => dispatch(redo())}
        disabled={!canRedo || isPending}
        aria-label={redoLabel ? `Повторить: ${redoLabel}` : 'Повторить'}
        title={redoLabel ? `Повторить: ${redoLabel}` : 'Повторить'}
      >
        ↷ Повторить
      </button>
    </div>
  );
}
