import { useMemo, useState } from 'react';
import { Link, Outlet, useParams, useSearchParams } from 'react-router';
import { useGetListsQuery, useGetTasksQuery } from '../api/apiSlice.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { AddTaskForm } from '../components/AddTaskForm.jsx';
import { TaskFilters } from '../components/TaskFilters.jsx';
import { TaskSearch } from '../components/TaskSearch.jsx';
import { TaskList } from '../components/TaskList.jsx';
import { ListHeader } from '../components/ListHeader.jsx';

const FILTERS = {
  all: () => true,
  active: (t) => !t.done,
  done: (t) => t.done,
};

export function ListPage({ listId }) {
  const params = useParams();
  const id = listId || params.listId;
  const [searchParams] = useSearchParams();
  const filter = searchParams.get('filter') || 'all';
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const { data: lists = [], isLoading: listsLoading, isError: listsError, refetch: refetchLists } = useGetListsQuery();
  const { data: listTasks = [], isLoading: tasksLoading, isFetching, isError: tasksError, refetch: refetchTasks } = useGetTasksQuery(id);

  const list = lists.find((l) => l.id === id);

  const visibleTasks = useMemo(() => {
    const filterFn = FILTERS[filter] ?? FILTERS.all;
    const needle = debouncedQuery.trim().toLowerCase();

    return listTasks
      .filter(filterFn)
      .filter((t) => t.title.toLowerCase().includes(needle));
  }, [listTasks, filter, debouncedQuery]);

  if (listsLoading || tasksLoading) {
    return (
      <section className="list-page">
        <p>Загрузка списка…</p>
      </section>
    );
  }

  if (listsError || tasksError) {
    return (
      <section className="list-page">
        <h2>Не удалось загрузить данные</h2>
        <button type="button" className="alert__btn" onClick={() => { refetchLists(); refetchTasks(); }}>
          Повторить
        </button>
      </section>
    );
  }

  if (!list) {
    return (
      <section className="not-found">
        <h2>List not found</h2>
        <p>It might have been deleted.</p>
        <Link to="/">Go to Home Page</Link>
      </section>
    );
  }

  const isEmptyList = listTasks.length === 0;
  const isSearchEmpty = !isEmptyList && visibleTasks.length === 0 && debouncedQuery.trim() !== '';

  return (
    <section className="list-page">
      <ListHeader list={list} />

      {isFetching && <p className="list-page__refreshing" aria-live="polite">Обновление…</p>}

      <AddTaskForm listId={id} />
      <div className="list-toolbar">
        <TaskFilters />
        <TaskSearch
          value={query}
          onChange={setQuery}
          resultCount={visibleTasks.length}
        />
      </div>

      {isEmptyList && (
        <div className="empty">
          <span className="empty__line"></span>
          <p className="empty__text">No tasks</p>
          <span className="empty__line"></span>
        </div>
      )}

      {isSearchEmpty && (
        <div className="search-empty">
          <p>No tasks found for "{debouncedQuery}".</p>
          <button type="button" onClick={() => setQuery('')}>
            Clear search
          </button>
        </div>
      )}

      {!isEmptyList && !isSearchEmpty && <TaskList tasks={visibleTasks} />}

      <Outlet />
    </section>
  );
}