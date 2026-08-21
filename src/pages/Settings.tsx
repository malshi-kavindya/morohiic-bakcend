import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Settings as SettingsIcon,
  Shield,
  Building2,
  Moon,
  Globe,
  Bell,
  Lock,
  Smartphone,
  Check,
  Loader2,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

type Tab = 'account' | 'preferences' | 'security' | 'workspace';

const tabs: { id: Tab; label: string; icon: typeof User }[] = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'preferences', label: 'Preferences', icon: SettingsIcon },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'workspace', label: 'Workspace', icon: Building2 },
];

export default function Settings() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>('account');
  const [saving, setSaving] = useState(false);
  const [account, setAccount] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    company: user?.company ?? '',
  });
  const [prefs, setPrefs] = useState({
    theme: 'dark',
    timezone: 'UTC-8 (Pacific)',
    emailNotifs: true,
    pushNotifs: true,
    pipelineAlerts: true,
    qualityAlerts: true,
  });
  const [security, setSecurity] = useState({
    twoFactor: false,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [workspace, setWorkspace] = useState({
    name: 'Acme Data Operations',
    apiKey: 'mk_live_••••••••••••••••',
    apiRegion: 'us-east-1',
  });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast('Settings saved successfully');
    }, 800);
  };

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your account, preferences, security, and workspace configuration." />

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="lg:w-56">
          <div className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 scrollbar-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    activeTab === tab.id ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="settings-active"
                      className="absolute inset-0 rounded-lg border border-accent/20 bg-accent/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1">
          {activeTab === 'account' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 rounded-2xl border border-border bg-surface p-6">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Account Information</h3>
                <p className="mt-0.5 text-xs text-text-secondary">Update your personal account details</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xl font-bold text-bg">
                  {account.name.charAt(0) || 'U'}
                </div>
                <button className="rounded-lg border border-border px-3 py-1.5 text-xs text-text-secondary transition hover:border-accent/30 hover:text-text-primary">
                  Change Avatar
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full Name" value={account.name} onChange={(v) => setAccount({ ...account, name: v })} />
                <Field label="Email" value={account.email} onChange={(v) => setAccount({ ...account, email: v })} />
                <Field label="Company" value={account.company} onChange={(v) => setAccount({ ...account, company: v })} />
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">Role</label>
                  <input value={user?.role ?? ''} disabled className="w-full cursor-not-allowed rounded-lg border border-border bg-bg/30 px-3 py-2.5 text-sm text-text-secondary" />
                </div>
              </div>
              <SaveButton onClick={handleSave} saving={saving} />
            </motion.div>
          )}

          {activeTab === 'preferences' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 rounded-2xl border border-border bg-surface p-6">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Preferences</h3>
                <p className="mt-0.5 text-xs text-text-secondary">Customize your dashboard experience</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-text-secondary">
                    <Moon className="h-3.5 w-3.5" /> Theme
                  </label>
                  <select value={prefs.theme} onChange={(e) => setPrefs({ ...prefs, theme: e.target.value })} className="w-full rounded-lg border border-border bg-bg/50 px-3 py-2.5 text-sm text-text-primary outline-none focus:border-accent/40">
                    <option value="dark">Dark (Default)</option>
                    <option value="light">Light</option>
                    <option value="system">System</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-text-secondary">
                    <Globe className="h-3.5 w-3.5" /> Timezone
                  </label>
                  <select value={prefs.timezone} onChange={(e) => setPrefs({ ...prefs, timezone: e.target.value })} className="w-full rounded-lg border border-border bg-bg/50 px-3 py-2.5 text-sm text-text-primary outline-none focus:border-accent/40">
                    <option>UTC-8 (Pacific)</option>
                    <option>UTC-5 (Eastern)</option>
                    <option>UTC+0 (London)</option>
                    <option>UTC+1 (Central Europe)</option>
                    <option>UTC+8 (Singapore)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <p className="flex items-center gap-2 text-sm font-medium text-text-primary">
                  <Bell className="h-4 w-4 text-accent" /> Notification Preferences
                </p>
                <Toggle label="Email notifications" checked={prefs.emailNotifs} onChange={(v) => setPrefs({ ...prefs, emailNotifs: v })} />
                <Toggle label="Push notifications" checked={prefs.pushNotifs} onChange={(v) => setPrefs({ ...prefs, pushNotifs: v })} />
                <Toggle label="Pipeline alerts" checked={prefs.pipelineAlerts} onChange={(v) => setPrefs({ ...prefs, pipelineAlerts: v })} />
                <Toggle label="Quality alerts" checked={prefs.qualityAlerts} onChange={(v) => setPrefs({ ...prefs, qualityAlerts: v })} />
              </div>
              <SaveButton onClick={handleSave} saving={saving} />
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 rounded-2xl border border-border bg-surface p-6">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Security</h3>
                <p className="mt-0.5 text-xs text-text-secondary">Manage password and authentication settings</p>
              </div>

              <div className="space-y-4">
                <p className="flex items-center gap-2 text-sm font-medium text-text-primary">
                  <Lock className="h-4 w-4 text-accent" /> Change Password
                </p>
                <Field label="Current Password" value={security.currentPassword} onChange={(v) => setSecurity({ ...security, currentPassword: v })} type="password" placeholder="••••••••" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="New Password" value={security.newPassword} onChange={(v) => setSecurity({ ...security, newPassword: v })} type="password" placeholder="••••••••" />
                  <Field label="Confirm Password" value={security.confirmPassword} onChange={(v) => setSecurity({ ...security, confirmPassword: v })} type="password" placeholder="••••••••" />
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <p className="flex items-center gap-2 text-sm font-medium text-text-primary">
                  <Smartphone className="h-4 w-4 text-accent" /> Two-Factor Authentication
                </p>
                <div className="flex items-center justify-between rounded-lg border border-border bg-bg/50 p-4">
                  <div>
                    <p className="text-sm text-text-primary">Authenticator App</p>
                    <p className="text-xs text-text-secondary">Add an extra layer of security to your account</p>
                  </div>
                  <button
                    onClick={() => { setSecurity({ ...security, twoFactor: !security.twoFactor }); toast(security.twoFactor ? 'Two-factor authentication disabled' : 'Two-factor authentication enabled'); }}
                    className={`relative h-6 w-11 rounded-full transition ${security.twoFactor ? 'bg-accent' : 'bg-border'}`}
                  >
                    <motion.div layout className={`absolute top-0.5 h-5 w-5 rounded-full bg-white ${security.twoFactor ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <p className="text-sm font-medium text-text-primary">Active Sessions</p>
                {[
                  { device: 'Chrome on macOS', location: 'San Francisco, CA', current: true },
                  { device: 'Safari on iPhone', location: 'San Francisco, CA', current: false },
                ].map((session) => (
                  <div key={session.device} className="flex items-center justify-between rounded-lg border border-border bg-bg/50 p-3">
                    <div>
                      <p className="text-sm text-text-primary">{session.device}</p>
                      <p className="text-xs text-text-secondary">{session.location}</p>
                    </div>
                    {session.current ? (
                      <span className="rounded-md border border-success/30 bg-success/10 px-2 py-0.5 text-xs text-success">Current</span>
                    ) : (
                      <button onClick={() => toast('Session revoked')} className="text-xs text-error hover:text-error/80">Revoke</button>
                    )}
                  </div>
                ))}
              </div>
              <SaveButton onClick={handleSave} saving={saving} />
            </motion.div>
          )}

          {activeTab === 'workspace' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 rounded-2xl border border-border bg-surface p-6">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Workspace</h3>
                <p className="mt-0.5 text-xs text-text-secondary">Configure your workspace and API settings</p>
              </div>
              <Field label="Workspace Name" value={workspace.name} onChange={(v) => setWorkspace({ ...workspace, name: v })} />
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">API Key</label>
                <div className="flex items-center gap-2">
                  <input value={workspace.apiKey} disabled className="flex-1 cursor-not-allowed rounded-lg border border-border bg-bg/30 px-3 py-2.5 font-mono text-sm text-text-secondary" />
                  <button onClick={() => toast('API key copied to clipboard')} className="rounded-lg border border-border px-3 py-2.5 text-xs text-text-secondary transition hover:border-accent/30 hover:text-text-primary">
                    Copy
                  </button>
                  <button onClick={() => toast('New API key generated')} className="rounded-lg border border-border px-3 py-2.5 text-xs text-text-secondary transition hover:border-accent/30 hover:text-text-primary">
                    Regenerate
                  </button>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">API Region</label>
                <select value={workspace.apiRegion} onChange={(e) => setWorkspace({ ...workspace, apiRegion: e.target.value })} className="w-full rounded-lg border border-border bg-bg/50 px-3 py-2.5 text-sm text-text-primary outline-none focus:border-accent/40">
                  <option value="us-east-1">US East (N. Virginia)</option>
                  <option value="us-west-2">US West (Oregon)</option>
                  <option value="eu-west-1">Europe (Ireland)</option>
                  <option value="ap-southeast-1">Asia Pacific (Singapore)</option>
                </select>
              </div>
              <SaveButton onClick={handleSave} saving={saving} />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-text-secondary">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-bg/50 px-3 py-2.5 text-sm text-text-primary outline-none transition focus:border-accent/40 focus:ring-1 focus:ring-accent/20"
      />
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-text-secondary">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-accent' : 'bg-border'}`}
      >
        <motion.div layout className={`absolute top-0.5 h-5 w-5 rounded-full bg-white ${checked ? 'left-[22px]' : 'left-0.5'}`} />
      </button>
    </div>
  );
}

function SaveButton({ onClick, saving }: { onClick: () => void; saving: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90 disabled:opacity-50"
    >
      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
      {saving ? 'Saving...' : 'Save Changes'}
    </button>
  );
}
