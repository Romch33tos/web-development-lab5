import { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks.js';
import {
  selectNotifications,
  dismissNotification,
} from './uiSlice.js';
import { undo } from '../history/historyThunks.js';

function NotificationItem({ notification }) {
  const dispatch = useAppDispatch();
  const ref = useRef(null);

  useEffect(() => {
    if (notification.persistent) return;
    const timer = setTimeout(() => {
      dispatch(dismissNotification(notification.id));
    }, 5000);
    return () => clearTimeout(timer);
  }, [dispatch, notification.id, notification.persistent]);

  function handleAction() {
    if (!notification.action) return;
    if (notification.action.type === 'undo') {
      dispatch(undo());
    }
    dispatch(dismissNotification(notification.id));
  }

  return (
    <div
      ref={ref}
      className={`toast toast--${notification.type}`}
      role="status"
      aria-live="polite"
      onMouseEnter={() => {
        if (notification.persistent) return;
      }}
    >
      <p className="toast__message">{notification.message}</p>
      <div className="toast__actions">
        {notification.action && (
          <button
            type="button"
            className="toast__btn toast__btn--accent"
            onClick={handleAction}
          >
            {notification.action.label}
          </button>
        )}
        <button
          type="button"
          className="toast__btn"
          onClick={() => dispatch(dismissNotification(notification.id))}
          aria-label="Закрыть уведомление"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export function Notifications() {
  const notifications = useAppSelector(selectNotifications);

  if (notifications.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {notifications.map((n) => (
        <NotificationItem key={n.id} notification={n} />
      ))}
    </div>
  );
}
