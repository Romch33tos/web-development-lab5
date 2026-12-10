import { NavLink } from 'react-router';
import { useGetListsQuery, useGetAllTasksQuery } from '../api/apiSlice.js';

export function ListNav() {
  const { data: lists = [], isLoading: listsLoading } = useGetListsQuery();
  const { data: allTasks = [], isLoading: tasksLoading } = useGetAllTasksQuery();

  if (listsLoading || tasksLoading) {
    return (
      <nav className="list-nav">
        <p className="list-nav__loading">Загрузка…</p>
      </nav>
    );
  }

  return (
    <nav className="list-nav">
      <h2 className="visually-hidden">Списки задач</h2>
      <ul className="list-nav__list">
        {lists.map((list) => {
          const activeCount = allTasks.filter(
            (task) => task.listId === list.id && !task.done
          ).length;

          return (
            <li key={list.id} className="list-nav__item">
              <NavLink
                to={`/lists/${list.id}`}
                className={({ isActive }) =>
                  isActive ? 'list-nav__link list-nav__link--active' : 'list-nav__link'
                }
              >
                <span className="list-nav__name">{list.title}</span>
                <span className="list-nav__count">{activeCount}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
