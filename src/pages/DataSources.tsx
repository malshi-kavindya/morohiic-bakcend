import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  Warehouse,
  Layers,
  Globe,
  AppWindow,
  FileText,
  GitBranch,
  Plus,
  Loader2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { Drawer } from '@/components/ui/Drawer';
import { useToast } from '@/context/ToastContext';
import { useNotifications } from '@/context/NotificationContext';
import { mockSources } from '@/data/mockData';
import { formatRecords } from '@/utils/format';
import type { SourceType, DataSource } from '@/types';

const sourceTypeIcons: Record<string, typeof Database> = {
  database: Database,
  warehouse: Warehouse,
  datalake: Layers,
  api: Globe,
  application: AppWindow,
  files: FileText,
  pipeline: GitBranch,
};

const statusConfig = {
  connected: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/30', label: 'Connected', dot: 'bg-success' },
  syncing: { color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/30', label: 'Syncing', dot: 'bg-accent' },
  error: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/30', label: 'Error', dot: 'bg-error' },
  disconnected: { color: 'text-text-secondary', bg: 'bg-surface-2', border: 'border-border', label: 'Disconnected', dot: 'bg-text-secondary' },
};

const sourceTypes: { type: SourceType; label: string; icon: typeof Database; desc: string }[] = [
  { type: 'database', label: 'Database', icon: Database, desc: 'PostgreSQL, MySQL, etc.' },
  { type: 'warehouse', label: 'Data Warehouse', icon: Warehouse, desc: 'Snowflake, BigQuery' },
  { type: 'datalake', label: 'Data Lake', icon: Layers, desc: 'S3, Azure Data Lake' },
  { type: 'api', label: 'API', icon: Globe, desc: 'REST, GraphQL' },
  { type: 'application', label: 'Business App', icon: AppWindow, desc: 'CRM, ERP' },
  { type: 'files', label: 'Files', icon: FileText, desc: 'CSV, JSON, Parquet' },
  { type: 'pipeline', label: 'Pipeline', icon: GitBranch, desc: 'Data pipeline source' },
];

export default function DataSources() {
  const { toast } = useToast();
  const { addNotification } = useNotifications();
  const [sources, setSources] = useState<DataSource[]>(mockSources);
  const [viewSource, setViewSource] = useState<DataSource | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<SourceType | null>(null);
  const [connectionState, setConnectionState] = useState<'idle' | 'testing' | 'success'>('idle');
  const [form, setForm] = useState({ name: '', host: '', port: '', database: '', username: '', password: '', ssl: false, apiUrl: '', apiKey: '', authType: 'bearer', location: '', fileFormat: 'csv' });

  const resetModal = () => {
    setStep(1);
    setSelectedType(null);
    setConnectionState('idle');
    setForm({ name: '', host: '', port: '', database: '', username: '', password: '', ssl: false, apiUrl: '', apiKey: '', authType: 'bearer', location: '', fileFormat: 'csv' });
  };

  const handleClose = () => {
    setModalOpen(false);
    setTimeout(resetModal, 300);
  };

  const handleTestConnection = async () => {
    setConnectionState('testing');
    await new Promise((r) => setTimeout(r, 1500));
    setConnectionState('success');
  };

  const handleConnect = () => {
    if (!selectedType) return;
    const typeLabel = sourceTypes.find((t) => t.type === selectedType)?.label ?? 'Source';
    const newSource: DataSource = {
      id: `s-${Date.now()}`,
      name: form.name || `${typeLabel} Source`,
      type: selectedType,
      status: 'connected',
      sources: Math.floor(Math.random() * 10) + 1,
      lastSync: 'just now',
      records: Math.floor(Math.random() * 5_000_000),
      icon: selectedType,
    };
    setSources((prev) => [newSource, ...prev]);
    addNotification({
      title: 'New Data Source Connected',
      message: `${newSource.name} has been connected successfully.`,
      category: 'source',
      severity: 'success',
      meta: newSource.name,
    });
    toast('Data source connected successfully');
    handleClose();
  };

  return (
    <div>
      <PageHeader
        title="Enterprise Data Sources"
        subtitle="Connect and manage your enterprise data sources for AI transformation."
        actions={
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-bg transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Connect Source
          </button>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Total Sources" value={sources.length.toString()} />
        <StatCard label="Connected" value={sources.filter((s) => s.status === 'connected').length.toString()} />
        <StatCard label="Syncing" value={sources.filter((s) => s.status === 'syncing').length.toString()} />
        <StatCard label="Errors" value={sources.filter((s) => s.status === 'error').length.toString()} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sources.map((source, i) => {
          const Icon = sourceTypeIcons[source.type] ?? Database;
          const config = statusConfig[source.status];
          return (
            <motion.div
              key={source.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-surface p-5 transition hover:border-accent/20"
            >
              <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-accent/5 blur-2xl transition group-hover:bg-accent/10" />
              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${config.border} ${config.bg} ${config.color}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${config.dot} ${source.status === 'syncing' ? 'animate-pulse' : ''}`} />
                    {config.label}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-text-primary">{source.name}</h3>
                <p className="text-xs capitalize text-text-secondary">{source.type}</p>

                <div className="mt-4 space-y-2 border-t border-border pt-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary">Sources</span>
                    <span className="font-medium text-text-primary">{source.sources}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary">Last Sync</span>
                    <span className="font-medium text-text-primary">{source.lastSync}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary">Records</span>
                    <span className="font-medium text-text-primary">{formatRecords(source.records)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setViewSource(source)}
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-border py-2 text-xs font-medium text-text-secondary transition hover:border-accent/30 hover:text-accent"
                >
                  View
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <Modal
        open={modalOpen}
        onClose={handleClose}
        title="Connect Data Source"
        subtitle={step === 1 ? 'Select the type of source you want to connect' : 'Configure your connection'}
        maxWidth="max-w-2xl"
      >
        {step === 1 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {sourceTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.type}
                  onClick={() => {
                    setSelectedType(type.type);
                    setStep(2);
                  }}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition hover:border-accent/40 hover:bg-accent/5 ${
                    selectedType === type.type ? 'border-accent bg-accent/10' : 'border-border bg-bg/50'
                  }`}
                >
                  <Icon className="h-6 w-6 text-accent" />
                  <span className="text-sm font-medium text-text-primary">{type.label}</span>
                  <span className="text-[10px] text-text-secondary">{type.desc}</span>
                </button>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-bg/50 px-3 py-2 text-xs text-text-secondary">
              <span>Source Type:</span>
              <span className="font-medium text-text-primary">
                {sourceTypes.find((t) => t.type === selectedType)?.label}
              </span>
              <button
                onClick={() => setStep(1)}
                className="ml-auto text-accent hover:text-accent/80"
              >
                Change
              </button>
            </div>

            {(selectedType === 'database' || selectedType === 'warehouse') && (
              <div className="grid grid-cols-2 gap-3">
                <Input label="Source Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Production Database" />
                <Input label="Host" value={form.host} onChange={(v) => setForm({ ...form, host: v })} placeholder="db.example.com" />
                <Input label="Port" value={form.port} onChange={(v) => setForm({ ...form, port: v })} placeholder="5432" />
                <Input label="Database" value={form.database} onChange={(v) => setForm({ ...form, database: v })} placeholder="production" />
                <Input label="Username" value={form.username} onChange={(v) => setForm({ ...form, username: v })} placeholder="admin" />
                <Input label="Password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} placeholder="••••••••" type="password" />
                <label className="flex items-center gap-2 text-xs text-text-secondary">
                  <input type="checkbox" checked={form.ssl} onChange={(e) => setForm({ ...form, ssl: e.target.checked })} className="h-4 w-4 accent-accent" />
                  Use SSL
                </label>
              </div>
            )}

            {selectedType === 'api' && (
              <div className="grid grid-cols-2 gap-3">
                <Input label="Source Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="REST API" />
                <Input label="API URL" value={form.apiUrl} onChange={(v) => setForm({ ...form, apiUrl: v })} placeholder="https://api.example.com" />
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">Auth Type</label>
                  <select
                    value={form.authType}
                    onChange={(e) => setForm({ ...form, authType: e.target.value })}
                    className="w-full rounded-lg border border-border bg-bg/50 px-3 py-2.5 text-sm text-text-primary outline-none focus:border-accent/40"
                  >
                    <option value="bearer">Bearer Token</option>
                    <option value="basic">Basic Auth</option>
                    <option value="apikey">API Key</option>
                  </select>
                </div>
                <Input label="API Key" value={form.apiKey} onChange={(v) => setForm({ ...form, apiKey: v })} placeholder="••••••••" type="password" />
              </div>
            )}

            {selectedType === 'files' && (
              <div className="grid grid-cols-2 gap-3">
                <Input label="Source Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="File Repository" />
                <Input label="Storage Location" value={form.location} onChange={(v) => setForm({ ...form, location: v })} placeholder="s3://bucket/path" />
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">File Format</label>
                  <select
                    value={form.fileFormat}
                    onChange={(e) => setForm({ ...form, fileFormat: e.target.value })}
                    className="w-full rounded-lg border border-border bg-bg/50 px-3 py-2.5 text-sm text-text-primary outline-none focus:border-accent/40"
                  >
                    <option value="csv">CSV</option>
                    <option value="json">JSON</option>
                    <option value="parquet">Parquet</option>
                    <option value="xml">XML</option>
                  </select>
                </div>
              </div>
            )}

            {(selectedType === 'datalake' || selectedType === 'application' || selectedType === 'pipeline') && (
              <div className="grid grid-cols-2 gap-3">
                <Input label="Source Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Data Source" />
                <Input label="Endpoint / Location" value={form.host} onChange={(v) => setForm({ ...form, host: v })} placeholder="URL or path" />
                <Input label="Access Key" value={form.apiKey} onChange={(v) => setForm({ ...form, apiKey: v })} placeholder="••••••••" type="password" />
              </div>
            )}

            {connectionState === 'success' && (
              <div className="flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
                <CheckCircle2 className="h-4 w-4" />
                Connection successful
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                onClick={() => setStep(1)}
                className="rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition hover:text-text-primary"
              >
                Back
              </button>
              {connectionState !== 'success' ? (
                <div className="flex gap-2">
                  <button
                    onClick={handleTestConnection}
                    disabled={connectionState === 'testing'}
                    className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-text-primary transition hover:border-accent/30"
                  >
                    {connectionState === 'testing' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Testing connection...
                      </>
                    ) : (
                      'Test Connection'
                    )}
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleConnect}
                  className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-bg transition hover:opacity-90"
                >
                  Connect Source
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>

      <Drawer open={!!viewSource} onClose={() => setViewSource(null)} title="Source Details">
        {viewSource && <SourceDetails source={viewSource} />}
      </Drawer>
    </div>
  );
}

function SourceDetails({ source }: { source: DataSource }) {
  const Icon = sourceTypeIcons[source.type] ?? Database;
  const config = statusConfig[source.status];
  const activity = [
    { label: 'Data synced successfully', time: source.lastSync },
    { label: 'Schema validation passed', time: '1 hour ago' },
    { label: 'Connection established', time: 'today' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-bg">
          <Icon className="h-6 w-6 text-accent" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-text-primary">{source.name}</p>
          <span className={`mt-1 inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${config.border} ${config.bg} ${config.color}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${config.dot} ${source.status === 'syncing' ? 'animate-pulse' : ''}`} />
            {config.label}
          </span>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-bg/50 p-4">
        <DetailRow label="Type" value={<span className="capitalize">{source.type}</span>} />
        <DetailRow label="Connected Tables / Feeds" value={source.sources} />
        <DetailRow label="Last Sync" value={source.lastSync} />
        <DetailRow label="Records Processed" value={formatRecords(source.records)} />
        <DetailRow label="Source ID" value={source.id} />
      </div>

      <div className="rounded-xl border border-border bg-bg/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary/70">Recent Activity</p>
        <div className="mt-3 space-y-3">
          {activity.map((item) => (
            <div key={item.label} className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />
                <span className="text-xs text-text-primary">{item.label}</span>
              </div>
              <span className="shrink-0 text-[10px] text-text-secondary">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 text-xs">
      <span className="shrink-0 text-text-secondary">{label}</span>
      <span className="truncate text-right font-medium text-text-primary">{value}</span>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface px-4 py-3">
      <p className="text-xs text-text-secondary">{label}</p>
      <p className="mt-1 text-xl font-bold text-text-primary">{value}</p>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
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
