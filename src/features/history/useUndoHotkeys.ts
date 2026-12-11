import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { undo, redo } from './commands.js';
import { selectHistoryPending } from './historySlice.js';

const isEditableTarget = (target) => {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
};

export const useUndoHotkeys = () => {
  const dispatch = useDispatch();
  const pending = useSelector(selectHistoryPending);

  useEffect(() => {
    const onKeyDown = (event) => {
      const isUndo = event.code === 'KeyZ' && (event.ctrlKey || event.metaKey) && !event.shiftKey;
      const isRedoShift = event.code === 'KeyZ' && (event.ctrlKey || event.metaKey) && event.shiftKey;
      const isRedoY = event.code === 'KeyY' && (event.ctrlKey || event.metaKey) && !event.shiftKey;

      if (!isUndo && !isRedoShift && !isRedoY) return;
      if (isEditableTarget(event.target)) return;
      if (pending) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      if (isUndo) dispatch(undo());
      if (isRedoShift || isRedoY) dispatch(redo());
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dispatch, pending]);
};
