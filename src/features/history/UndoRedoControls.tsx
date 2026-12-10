import { useDispatch, useSelector } from 'react-redux';
import { undo, redo } from './commands.js';
import {
  selectCanRedo,
  selectCanUndo,
  selectHistoryPending,
} from './historySlice.js';
import './undo-redo.css';

export function UndoRedoControls() {
  const dispatch = useDispatch();
  const canUndo = useSelector(selectCanUndo);
  const canRedo = useSelector(selectCanRedo);
  const pending = useSelector(selectHistoryPending);

  return (
    <div className="undo-redo" role="group" aria-label="История команд">
      <button
        type="button"
        className="undo-redo__btn"
        onClick={() => dispatch(undo())}
        disabled={!canUndo || pending}
        title="Отменить (Ctrl+Z)"
        aria-label="Отменить"
      >
        ↶
      </button>
      <button
        type="button"
        className="undo-redo__btn"
        onClick={() => dispatch(redo())}
        disabled={!canRedo || pending}
        title="Повторить (Ctrl+Shift+Z / Ctrl+Y)"
        aria-label="Повторить"
      >
        ↷
      </button>
    </div>
  );
}
