import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { HistoryControls } from '../features/history/HistoryControls';
import { Notifications } from '../features/notifications/Notifications';
import { useHistoryHotkeys } from '../features/history/useHistoryHotkeys';

export function Layout() {
  useHistoryHotkeys();

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <HistoryControls />
        <Outlet />
      </main>
      <Notifications />
    </div>
  );
}
