import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCheck, ArrowRight, Trash2, AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import type { AppNotification } from '@/types';
import { useNotifications } from '@/context/NotificationContext';

const severityConfig = {
  success: { icon: CheckCircle2, color: 'text-success', dot: 'bg-success' },
  warning: { icon: AlertTriangle, color: 'text-warning', dot: 'bg-warning' },
  error: { icon: XCircle, color: 'text-error', dot: 'bg-error' },
  info: { icon: Info, color: 'text-accent', dot: 'bg-accent' },
};

interface NotificationPanelProps {
  notifications: AppNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
}

export function NotificationPanel({ notifications, onClose, onMarkAllRead }: NotificationPanelProps) {
  const { markRead, deleteNotification } = useNotifications();
  const navigate = useNavigate();
  const recent = notifications.slice(0, 6);

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        className="fixed inset-x-2 top-20 z-50 flex max-h-[calc(100dvh-5.5rem)] flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:max-h-none sm:w-96"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold text-text-primary">Notifications</h3>
          <button
            onClick={onMarkAllRead}
            className="flex items-center gap-1 text-xs text-accent hover:text-accent/80"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all read
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto sm:flex-none">
          {recent.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-text-secondary">
              No notifications
            </div>
          ) : (
            recent.map((notif) => {
              const config = severityConfig[notif.severity];
              const Icon = config.icon;
              return (
                <div
                  key={notif.id}
                  className={`group relative flex gap-3 border-b border-border/50 px-4 py-3 transition hover:bg-bg/50 ${!notif.read ? 'bg-accent/[0.03]' : ''}`}
                >
                  <div className="relative mt-0.5">
                    <Icon className={`h-4 w-4 ${config.color}`} />
                    {!notif.read && (
                      <span className={`absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full ${config.dot}`} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-text-primary">{notif.title}</p>
                      <button
                        onClick={() => deleteNotification(notif.id)}
                        className="text-text-secondary opacity-100 transition hover:text-error sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-text-secondary">{notif.message}</p>
                    <p className="mt-1 text-[10px] text-text-secondary/60">{notif.timestamp}</p>
                  </div>
                  {!notif.read && (
                    <button
                      onClick={() => markRead(notif.id)}
                      className="absolute right-8 top-3 text-text-secondary opacity-100 transition hover:text-accent sm:opacity-0 sm:group-hover:opacity-100"
                      title="Mark as read"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-2.5">
          <span className="text-xs text-text-secondary">
            {notifications.filter((n) => !n.read).length} unread
          </span>
          <button
            onClick={() => { onClose(); navigate('/notifications'); }}
            className="flex items-center gap-1 text-xs text-accent hover:text-accent/80"
          >
            View all
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </motion.div>
    </>
  );
}
