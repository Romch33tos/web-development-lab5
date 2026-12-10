import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAppDispatch } from '../app/hooks.js';
import { useAddListMutation } from '../api/apiSlice.js';
import { notify } from '../features/notifications/uiSlice.js';

export function AddListForm() {
  const [title, setTitle] = useState('');
  const [addList, { isLoading }] = useAddListMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  async function handleSubmit(event) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;

    const newList = {
      id: crypto.randomUUID(),
      title: value,
    };

    setTitle('');
    try {
      await addList(newList).unwrap();
      navigate(`/lists/${newList.id}`);
    } catch {
      dispatch(notify({ type: 'error', message: 'Не удалось создать список' }));
    }
  }

  return (
    <form className="add-list-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="new-list-title">
        New list title
      </label>
      <input
        id="new-list-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New list..."
        maxLength={100}
        disabled={isLoading}
      />
      <button type="submit" className="add-list-form__button" disabled={isLoading}>
        Add
      </button>
    </form>
  );
}
