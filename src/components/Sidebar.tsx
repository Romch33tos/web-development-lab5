import { ListNav } from './ListNav';
import { AddListForm } from './AddListForm';
import { ThemeToggle } from './ThemeToggle';

export function Sidebar() {
  return (
    <aside className="sidebar">
      <h1 className="sidebar__title">Task Manager</h1>
      <AddListForm />
      <ListNav />
      <ThemeToggle />
    </aside>
  );
}
