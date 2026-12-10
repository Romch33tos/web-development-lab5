import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks.js';
import { selectHistoryPending } from './historySlice.js';
import { undo, redo } from './historyThunks.js';

function isTextInput(target) {
  if (!target) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return false;
}

export function useHistoryHotkeys() {
  const dispatch = useAppDispatch();
  const isPending = useAppSelector(selectHistoryPending);

  useEffect(() => {
    function handleKeyDown(event) {
      if (isTextInput(event.target)) return;
      if (!event.ctrlKey && !event.metaKey) return;

      if (event.code === 'KeyZ' && !event.shiftKey) {
        event.preventDefault();
        if (!isPending) dispatch(undo());
      } else if (event.code === 'KeyZ' && event.shiftKey) {
        event.preventDefault();
        if (!isPending) dispatch(redo());
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch, isPending]);
}
