import { Navigate, Link } from 'react-router';
import { useGetListsQuery } from '../api/apiSlice.js';

export function HomePage() {
  const { data: lists = [], isLoading, isError, refetch } = useGetListsQuery();

  if (isLoading) {
    return (
      <section className="home-page">
        <p>Загрузка списков…</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="home-page">
        <h2>Не удалось загрузить списки</h2>
        <p>Проверьте соединение с сервером.</p>
        <button type="button" className="alert__btn" onClick={() => refetch()}>
          Повторить
        </button>
      </section>
    );
  }

  if (lists.length > 0) {
    return <Navigate to={`/lists/${lists[0].id}`} replace />;
  }

  return (
    <section className="home-page">
      <h2>Welcome!</h2>
      <p>You don't have any task lists yet.</p>
      <p>Create your first list in the sidebar to get started.</p>
      <Link to="/" className="home-page__link">Refresh</Link>
    </section>
  );
}
