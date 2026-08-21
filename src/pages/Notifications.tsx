import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCheck,
  Trash2,
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  XCircle,
  Mail,
  MailOpen,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { useNotifications } from '@/context/NotificationContext';
import type { NotificationCategory, NotificationSeverity } from '@/types';

const severityConfig: Record<NotificationSeverity, { icon: typeof Info; color: string; dot: string }> = {
  success: { icon: CheckCircle2, color: 'text-success', dot: 'bg-success' },
  warning: { icon: AlertTriangle, color: 'text-warning', dot: 'bg-warning' },
  error: { icon: XCircle, color: 'text-error', dot: 'bg-error' },
  info: { icon: Info, color: 'text-accent', dot: 'bg-accent' },
};

const categoryLabels: Record<string, string> = {
  all: 'All',
  unread: 'Unread',
  pipeline: 'Pipeline',
  quality: 'Quality',
  processing: 'Processing',
  system: 'System',
  source: 'Source',
};

const filters: (NotificationCategory | 'all' | 'unread')[] = ['all', 'unread', 'pipeline', 'quality', 'processing', 'system', 'source'];

export default function Notifications() {
  const { notifications, unreadCount, markRead, markAllRead, deleteNotification } = useNotifications();
  const [filter, setFilter] = useState<string>('all');

  const filtered = notifications.filter((n) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !n.read;
    return n.category === filter;
  });

  return (
    <div>
      <PageHeader
        title="Notifications"
        subtitle="Full notification history with filtering and management tools."
        actions={
          <button
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition hover:border-accent/30 hover:text-text-primary disabled:opacity-50"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all read
          </button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
              filter === f
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border bg-surface text-text-secondary hover:text-text-primary'
            }`}
          >
            {categoryLabels[f] ?? f}
            {f === 'unread' && unreadCount > 0 && (
              <span className="ml-1.5 rounded-full bg-accent/20 px-1.5 py-0.5 text-[10px] text-accent">{unreadCount}</span>
            )}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-surface">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Bell className="h-10 w-10 text-text-secondary/40" />
            <p className="mt-4 text-sm text-text-secondary">No notifications found</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.map((notif, i) => {
              const config = severityConfig[notif.severity];
              const Icon = config.icon;
              return (
                <motion.div
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ delay: i * 0.03 }}
                  className={`group flex items-start gap-3 border-b border-border/50 px-5 py-4 transition hover:bg-bg/50 ${!notif.read ? 'bg-accent/[0.03]' : ''}`}
                >
                  <div className="mt-0.5">
                    <Icon className={`h-5 w-5 ${config.color}`} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text-primary">{notif.title}</p>
                      {!notif.read && <span className={`h-2 w-2 rounded-full ${config.dot}`} />}
                    </div>
                    <p className="mt-0.5 text-sm text-text-secondary">{notif.message}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-text-secondary/60">
                      <span>{notif.timestamp}</span>
                      <span className="capitalize">· {notif.category}</span>
                      {notif.meta && <span>· {notif.meta}</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
                    {!notif.read ? (
                      <button
                        onClick={() => markRead(notif.id)}
                        className="rounded-lg p-1.5 text-text-secondary transition hover:bg-bg hover:text-accent"
                        title="Mark as read"
                      >
                        <MailOpen className="h-4 w-4" />
                      </button>
                    ) : (
                      <span className="p-1.5 text-text-secondary/40">
                        <Mail className="h-4 w-4" />
                      </span>
                    )}
                    <button
                      onClick={() => deleteNotification(notif.id)}
                      className="rounded-lg p-1.5 text-text-secondary transition hover:bg-error/10 hover:text-error"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
