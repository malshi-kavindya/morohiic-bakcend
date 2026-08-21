import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Bell, Menu, ChevronDown, User, Settings, LogOut, CheckCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import { NotificationPanel } from '@/components/layout/NotificationPanel';

const searchData = [
  { type: 'Pipelines', label: 'Customer Data Pipeline', path: '/pipelines' },
  { type: 'Pipelines', label: 'Transaction Pipeline', path: '/pipelines' },
  { type: 'Pipelines', label: 'Product Pipeline', path: '/pipelines' },
  { type: 'Data Sources', label: 'Snowflake Production', path: '/data-sources' },
  { type: 'Data Sources', label: 'PostgreSQL Production', path: '/data-sources' },
  { type: 'Data Sources', label: 'Amazon S3 Data Lake', path: '/data-sources' },
  { type: 'Jobs', label: 'Transaction Normalization', path: '/transformations' },
  { type: 'Jobs', label: 'Customer Transformation', path: '/transformations' },
  { type: 'Jobs', label: 'Product Enrichment', path: '/transformations' },
  { type: 'Notifications', label: 'Quality Warning', path: '/notifications' },
  { type: 'Notifications', label: 'Pipeline Completed', path: '/notifications' },
];

interface TopbarProps {
  onMobileMenu: () => void;
}

export function Topbar({ onMobileMenu }: TopbarProps) {
  const { user, logout } = useAuth();
  const { unreadCount, notifications, markAllRead } = useNotifications();
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pulse, setPulse] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const filteredResults = searchQuery
    ? searchData.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : searchData;

  useEffect(() => {
    if (unreadCount > 0) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 1000);
      return () => clearTimeout(t);
    }
  }, [unreadCount]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearch(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur-md lg:px-6">
      <button
        onClick={onMobileMenu}
        className="rounded-lg p-2 text-text-secondary hover:text-text-primary lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div ref={searchRef} className="relative flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSearch(true)}
            placeholder="Search pipelines, datasets, jobs..."
            className="w-full rounded-lg border border-border bg-bg/60 py-2 pl-10 pr-4 text-sm text-text-primary outline-none transition focus:border-accent/40 focus:ring-1 focus:ring-accent/20"
          />
        </div>

        <AnimatePresence>
          {showSearch && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
            >
              {filteredResults.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-text-secondary">
                  No results found
                </div>
              ) : (
                <div className="max-h-80 overflow-y-auto p-2">
                  {Object.entries(
                    filteredResults.reduce<Record<string, typeof searchData>>((acc, item) => {
                      (acc[item.type] ??= []).push(item);
                      return acc;
                    }, {}),
                  ).map(([type, items]) => (
                    <div key={type} className="mb-2">
                      <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-text-secondary/60">
                        {type}
                      </p>
                      {items.map((item) => (
                        <button
                          key={item.label}
                          onClick={() => {
                            navigate(item.path);
                            setShowSearch(false);
                            setSearchQuery('');
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-text-primary transition hover:bg-bg"
                        >
                          <Search className="h-3.5 w-3.5 text-text-secondary" />
                          {item.label}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className={`relative rounded-lg p-2 text-text-secondary transition hover:bg-bg hover:text-text-primary ${pulse ? 'animate-pulse-ring' : ''}`}
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-bg">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotif && (
              <NotificationPanel
                notifications={notifications}
                onClose={() => setShowNotif(false)}
                onMarkAllRead={markAllRead}
              />
            )}
          </AnimatePresence>
        </div>

        <div ref={profileRef} className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-bg"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xs font-bold text-bg">
              {user?.name?.charAt(0) ?? 'U'}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-medium text-text-primary">{user?.name}</p>
              <p className="text-[10px] text-text-secondary">{user?.company}</p>
            </div>
            <ChevronDown className="hidden h-3.5 w-3.5 text-text-secondary sm:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
              >
                <div className="border-b border-border p-3">
                  <p className="text-sm font-medium text-text-primary">{user?.name}</p>
                  <p className="text-xs text-text-secondary">{user?.email}</p>
                </div>
                <div className="p-1.5">
                  <button
                    onClick={() => { setShowProfile(false); navigate('/settings'); }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-text-secondary transition hover:bg-bg hover:text-text-primary"
                  >
                    <User className="h-4 w-4" /> Profile
                  </button>
                  <button
                    onClick={() => { setShowProfile(false); navigate('/settings'); }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-text-secondary transition hover:bg-bg hover:text-text-primary"
                  >
                    <Settings className="h-4 w-4" /> Settings
                  </button>
                  <button
                    onClick={() => { setShowProfile(false); navigate('/notifications'); }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-text-secondary transition hover:bg-bg hover:text-text-primary"
                  >
                    <Bell className="h-4 w-4" /> Notifications
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-error transition hover:bg-error/10"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
