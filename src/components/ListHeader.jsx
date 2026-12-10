import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAppDispatch } from '../app/hooks.js';
import { useDeleteListMutation } from '../api/apiSlice.js';
import { executeCommand } from '../features/history/historyThunks.js';
import { makeRenameListCommand } from '../features/history/commands.js';
import { ConfirmDialog } from './ConfirmDialog.jsx';
import { usePageFocus } from '../hooks/usePageFocus.js';

export function ListHeader({ list }) {
  const dispatch = useAppDispatch();
  const [deleteList, { isLoading: isDeleting }] = useDeleteListMutation();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(list.title);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const headingRef = usePageFocus();

  function handleRename(event) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    if (value !== list.title) {
      dispatch(executeCommand(makeRenameListCommand(list, value)));
    }
    setIsEditing(false);
  }

  async function handleRemove() {
    try {
      await deleteList({ id: list.id }).unwrap();
      setIsConfirmOpen(false);
      navigate('/');
    } catch {
      setIsConfirmOpen(false);
    }
  }

  if (isEditing) {
    return (
      <form className="list-header" onSubmit={handleRename}>
        <label className="visually-hidden" htmlFor="list-title-input">
          List title
        </label>
        <input
          id="list-title-input"
          className="add-list-form__input"
          type="text"
          value={title}
          maxLength={100}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
        <button type="submit" className="alert__btn alert__btn--accent">Save</button>
        <button type="button" className="alert__btn" onClick={() => setIsEditing(false)}>Cancel</button>
      </form>
    );
  }

  return (
    <>
      <header className="list-header">
        <h2 className="list-header__title" tabIndex={-1} ref={headingRef}>
          {list.title}
        </h2>
        <div className="list-header__actions">
          <button type="button" className="alert__btn" onClick={() => setIsEditing(true)} disabled={isDeleting}>Rename</button>
          <button type="button" className="alert__btn" onClick={() => setIsConfirmOpen(true)} disabled={isDeleting}>Delete</button>
        </div>
      </header>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title={`Delete list "${list.title}" and all its tasks?`}
        onConfirm={handleRemove}
        onCancel={() => setIsConfirmOpen(false)}
      />
    </>
  );
}
