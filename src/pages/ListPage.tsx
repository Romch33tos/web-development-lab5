import { useMemo, useState } from 'react';
import { Link, Outlet, useParams, useSearchParams } from 'react-router';
import { useGetListsQuery, useGetTasksQuery } from '../api/apiSlice';
import { useDebounce } from '../hooks/useDebounce';
import { AddTaskForm } from '../components/AddTaskForm';
import { TaskFilters } from '../components/TaskFilters';
import { TaskSearch } from '../components/TaskSearch';
import { TaskList } from '../components/TaskList';
import { ListHeader } from '../components/ListHeader';
import { sortTasks, isSortKey, SORT_KEYS } from '../utils/sortTasks';
import type { Task } from '../types/schemas';

const FILTERS = {
  all: () => true,
  active: (t: Task) => !t.done,
  done: (t: Task) => t.done,
};

const SORT_LABELS: Record<string, string> = {
  created: 'По дате',
  priority: 'По приоритету',
  due: 'По сроку',
  title: 'По названию',
};

export function ListPage({ listId }: { listId?: string }) {
  const params = useParams();
  const id = listId || params.listId || '';
  const [searchParams, setSearchParams] = useSearchParams();
  
  const filterKey = searchParams.get('filter') || 'all';
  const filter = filterKey in FILTERS ? filterKey : 'all';
  const sortParam = searchParams.get('sort');
  const sort = isSortKey(sortParam) ? sortParam : 'created';

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const { data: lists = [], isLoading: listsLoading, isError: listsError, refetch: refetchLists } = useGetListsQuery();
  const { data: listTasks = [], isLoading: tasksLoading, isFetching, isError: tasksError, refetch: refetchTasks } = useGetTasksQuery(id);

  const list = lists.find((l) => l.id === id);

  const visibleTasks = useMemo(() => {
    const filterFn = FILTERS[filter as keyof typeof FILTERS] ?? FILTERS.all;
    const needle = debouncedQuery.trim().toLowerCase();

    const filtered = listTasks
      .filter(filterFn)
      .filter((t) => t.title.toLowerCase().includes(needle));
      
    return sortTasks(filtered, sort);
  }, [listTasks, filter, debouncedQuery, sort]);

  function handleSortChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = new URLSearchParams(searchParams);
    next.set('sort', e.target.value);
    setSearchParams(next);
  }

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
        <div className="task-sort">
          <label className="visually-hidden" htmlFor="task-sort-select">Сортировка</label>
          <select id="task-sort-select" value={sort} onChange={handleSortChange} className="add-list-form__input">
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>{SORT_LABELS[key]}</option>
            ))}
          </select>
        </div>
        <TaskSearch value={query} onChange={setQuery} resultCount={visibleTasks.length} />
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
