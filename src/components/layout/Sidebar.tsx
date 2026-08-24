import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Database,
  GitBranch,
  Sparkles,
  ShieldCheck,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import logo from '@/assets/Morphiic Logo.png';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const sections = [
  {
    label: 'Overview',
    items: [{ to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Data Operations',
    items: [
      { to: '/data-sources', label: 'Data Sources', icon: Database },
      { to: '/pipelines', label: 'Pipelines', icon: GitBranch },
      { to: '/transformations', label: 'Transformations', icon: Sparkles },
      { to: '/data-quality', label: 'Data Quality', icon: ShieldCheck },
    ],
  },
  {
    label: 'Intelligence',
    items: [{ to: '/analytics', label: 'Analytics', icon: BarChart3 }],
  },
  {
    label: 'System',
    items: [
      { to: '/notifications', label: 'Notifications', icon: Bell },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isCollapsed = collapsed && isDesktop;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-border bg-surface transition-all duration-300 lg:static lg:z-0 ${
          isCollapsed ? 'w-16' : 'w-60'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div
          className={`flex h-16 shrink-0 items-center border-b border-border ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          {!isCollapsed && (
            <div className="flex h-24 shrink-0 items-center justify-center overflow-hidden p-1">
              <img src={logo} alt="Morphiic logo" className="h-full w-full object-contain" />
            </div>
          )}
          <button
            onClick={onToggle}
            className="hidden rounded-md p-1 text-text-secondary hover:text-text-primary lg:block"
          >
            <ChevronLeft
              className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 scrollbar-none">
          {sections.map((section) => (
            <div key={section.label} className="mb-6">
              {!isCollapsed && (
                <p className="mb-2 px-4 text-[10px] font-semibold uppercase tracking-wider text-text-secondary/60">
                  {section.label}
                </p>
              )}
              <div className="space-y-1 px-2">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onMobileClose}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition ${
                          isActive
                            ? 'text-text-primary'
                            : 'text-text-secondary hover:text-text-primary'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <motion.div
                              layoutId="sidebar-active"
                              className="absolute inset-0 rounded-lg border border-accent/20 bg-accent/10"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            />
                          )}
                          {isActive && (
                            <motion.div
                              layoutId="sidebar-indicator"
                              className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-accent"
                            />
                          )}
                          <Icon className="relative z-10 h-4 w-4 shrink-0" />
                          {!isCollapsed && (
                            <span className="relative z-10">{item.label}</span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <div
            className={`flex items-center gap-3 rounded-lg p-2 ${isCollapsed ? 'justify-center' : ''}`}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xs font-bold text-bg">
              {user?.name?.charAt(0) ?? 'U'}
            </div>
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-text-primary">
                  {user?.name}
                </p>
                <p className="truncate text-[10px] text-text-secondary">
                  {user?.company}
                </p>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button
              onClick={handleLogout}
              className="mt-2 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-text-secondary transition hover:bg-error/10 hover:text-error"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
