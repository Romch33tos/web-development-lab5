import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar.jsx';
import { HistoryControls } from '../features/history/HistoryControls.jsx';
import { Notifications } from '../features/notifications/Notifications.jsx';
import { useHistoryHotkeys } from '../features/history/useHistoryHotkeys.js';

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
