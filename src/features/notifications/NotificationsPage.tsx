import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../shared/api/client';
import { useAuth } from '../auth/auth-context';

interface Notification {
  id: string;
  text: string;
  path: string | null;
  createdAt: string;
  isRead: boolean;
}

export function NotificationsPage() {
  const { authState, reloadUser } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [readError, setReadError] = useState(false);
  // IDs that were already read before the page opened — shown dimmed
  const alreadyReadIds = useRef<Set<string>>(new Set());

  const isAuthenticated = authState === 'authenticated';
  const isPending = authState === 'refreshing' || authState === 'authenticating';

  useEffect(() => {
    if (!isAuthenticated) return;
    let active = true;
    setLoading(true);
    setLoadError(false);
    setReadError(false);

    apiClient
      .get<Notification[]>('/api/my/notifications')
      .then(data => {
        if (!active) return;
        alreadyReadIds.current = new Set(data.filter(n => n.isRead).map(n => n.id));
        setNotifications(data);

        const unread = data.filter(n => !n.isRead);
        if (unread.length === 0) return;

        void apiClient
          .put('/api/my/notifications/read', { ids: unread.map(n => n.id) })
          .then(() => reloadUser())
          .catch(() => { if (active) setReadError(true); });
      })
      .catch(() => { if (active) setLoadError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [isAuthenticated, reloadUser, loadAttempt]);

  if (isPending) return <p role="status">Loading your notifications…</p>;
  if (!isAuthenticated) return <p className="status-banner">Sign in to view your notifications.</p>;

  return (
    <div className="page-stack">
      <div className="section-heading">
        <h1>Notifications</h1>
      </div>

      {readError && <p className="status-banner" role="status">Your notifications loaded, but we couldn’t mark them as read.</p>}
      {loadError ? (
        <div className="load-error" role="alert">
          <p>We couldn’t load your notifications. Please try again.</p>
          <button className="ghost-button" type="button" onClick={() => setLoadAttempt(value => value + 1)}>Try again</button>
        </div>
      ) : loading ? (
        <p>Loading...</p>
      ) : notifications.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No notifications yet.</p>
      ) : (
        <div className="notification-list">
          {notifications.map(n => (
            <div
              key={n.id}
              className={`notification-row${alreadyReadIds.current.has(n.id) ? ' notification-row--read' : ''}`}
            >
              <div className="notification-body">
                <p className="notification-text">{n.text}</p>
                <span className="notification-meta">
                  {new Date(n.createdAt).toLocaleString()}
                </span>
              </div>
              {n.path && (
                <button
                  type="button"
                  className="ghost-button"
                  style={{ whiteSpace: 'nowrap' }}
                  onClick={() => navigate(n.path!)}
                >
                  View
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
