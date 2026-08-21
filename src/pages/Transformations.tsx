import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Cpu, Sparkles, CheckCircle2, AlertCircle, Loader2, Circle } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Drawer } from '@/components/ui/Drawer';
import { mockJobs } from '@/data/mockData';
import { formatRecords, formatNumber } from '@/utils/format';
import type { TransformationJob } from '@/types';

const statusConfig = {
  processing: { color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/30', label: 'Processing', icon: Loader2 },
  completed: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/30', label: 'Completed', icon: CheckCircle2 },
  queued: { color: 'text-text-secondary', bg: 'bg-surface-2', border: 'border-border', label: 'Queued', icon: Circle },
  error: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/30', label: 'Error', icon: AlertCircle },
  warning: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/30', label: 'Warning', icon: AlertCircle },
};

export default function Transformations() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<TransformationJob | null>(null);

  const filtered = mockJobs.filter(
    (j) =>
      (statusFilter === 'all' || j.status === statusFilter) &&
      j.name.toLowerCase().includes(search.toLowerCase()),
  );

  const stats = [
    { label: 'Total Jobs', value: mockJobs.length, color: 'text-text-primary' },
    { label: 'Processing', value: mockJobs.filter((j) => j.status === 'processing').length, color: 'text-accent' },
    { label: 'Completed', value: mockJobs.filter((j) => j.status === 'completed').length, color: 'text-success' },
    { label: 'Issues', value: mockJobs.filter((j) => j.status === 'error' || j.status === 'warning').length, color: 'text-warning' },
  ];

  return (
    <div>
      <PageHeader
        title="Transformations"
        subtitle="Monitor and manage AI data transformation jobs across all pipelines."
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-surface px-4 py-3">
            <p className="text-xs text-text-secondary">{stat.label}</p>
            <p className={`mt-1 text-xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transformation jobs..."
            className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none transition focus:border-accent/40"
          />
        </div>
        <div className="flex items-center gap-2">
          {['all', 'processing', 'completed', 'queued', 'error'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium capitalize transition ${
                statusFilter === status
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full min-w-[700px] text-left">
          <thead>
            <tr className="border-b border-border text-xs text-text-secondary">
              <th className="px-5 py-3 font-medium">Job</th>
              <th className="px-5 py-3 font-medium">Pipeline</th>
              <th className="px-5 py-3 font-medium">Records</th>
              <th className="px-5 py-3 font-medium">Progress</th>
              <th className="px-5 py-3 font-medium">Success Rate</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Started</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((job, i) => {
              const config = statusConfig[job.status];
              const Icon = config.icon;
              return (
                <motion.tr
                  key={job.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(job)}
                  className="cursor-pointer border-b border-border/50 transition hover:bg-bg/50"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-accent" />
                      <span className="text-sm font-medium text-text-primary">{job.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{job.pipeline}</td>
                  <td className="px-5 py-3.5 text-sm text-text-primary">{formatRecords(job.records)}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-border">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${job.progress}%` }}
                          transition={{ delay: i * 0.05 + 0.2, duration: 0.6 }}
                          className={`h-full rounded-full ${
                            job.status === 'error' ? 'bg-error' : job.status === 'warning' ? 'bg-warning' : job.status === 'completed' ? 'bg-success' : 'bg-accent'
                          }`}
                        />
                      </div>
                      <span className="text-xs text-text-secondary">{job.progress}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-primary">{job.successRate}%</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${config.border} ${config.bg} ${config.color}`}>
                      <Icon className={`h-3 w-3 ${job.status === 'processing' ? 'animate-spin' : ''}`} />
                      {config.label}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{job.started}</td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="px-5 py-12 text-center text-sm text-text-secondary">
            No transformation jobs found
          </div>
        )}
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
      >
        {selected && (
          <div className="space-y-5">
            <div className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${statusConfig[selected.status].border} ${statusConfig[selected.status].bg} ${statusConfig[selected.status].color}`}>
              {(() => {
                const Icon = statusConfig[selected.status].icon;
                return <Icon className={`h-3.5 w-3.5 ${selected.status === 'processing' ? 'animate-spin' : ''}`} />;
              })()}
              {statusConfig[selected.status].label}
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-text-secondary">Progress</span>
                <span className="font-medium text-text-primary">{selected.progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-border">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${selected.progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <DetailItem label="Pipeline" value={selected.pipeline} />
              <DetailItem label="Records" value={formatNumber(selected.records)} />
              <DetailItem label="Success Rate" value={`${selected.successRate}%`} />
              <DetailItem label="Started" value={selected.started} />
            </div>

            <div className="rounded-lg border border-border bg-bg/50 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-text-primary">Transformation Rules</span>
              </div>
              <div className="space-y-1.5">
                {['Field normalization', 'Type casting', 'Null handling', 'Format standardization', 'Reference lookup'].map((rule) => (
                  <div key={rule} className="flex items-center gap-2 text-xs text-text-secondary">
                    <CheckCircle2 className="h-3 w-3 text-success" />
                    {rule}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-bg/50 p-3">
      <p className="text-xs text-text-secondary">{label}</p>
      <p className="mt-1 text-sm font-semibold text-text-primary">{value}</p>
    </div>
  );
}
