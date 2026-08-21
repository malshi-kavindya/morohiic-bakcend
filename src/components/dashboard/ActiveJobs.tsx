import { useState } from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontal, ChevronRight } from 'lucide-react';
import type { TransformationJob } from '@/types';
import { formatRecords } from '@/utils/format';
import { Drawer } from '@/components/ui/Drawer';

const statusConfig = {
  processing: { color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/30', label: 'Processing' },
  completed: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/30', label: 'Completed' },
  queued: { color: 'text-text-secondary', bg: 'bg-surface-2', border: 'border-border', label: 'Queued' },
  error: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/30', label: 'Error' },
  warning: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/30', label: 'Warning' },
};

interface ActiveJobsProps {
  jobs: TransformationJob[];
}

export function ActiveJobs({ jobs }: ActiveJobsProps) {
  const [selected, setSelected] = useState<TransformationJob | null>(null);

  return (
    <>
      <div className="rounded-2xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-text-primary">Active Transformation Jobs</h3>
            <p className="mt-0.5 text-xs text-text-secondary">{jobs.length} jobs running</p>
          </div>
          <button className="rounded-lg border border-border px-3 py-1.5 text-xs text-text-secondary transition hover:border-accent/30 hover:text-text-primary">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-border text-xs text-text-secondary">
                <th className="px-5 py-3 font-medium">Job</th>
                <th className="px-5 py-3 font-medium">Pipeline</th>
                <th className="px-5 py-3 font-medium">Records</th>
                <th className="px-5 py-3 font-medium">Progress</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Started</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, i) => {
                const config = statusConfig[job.status];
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
                      <span className="text-sm font-medium text-text-primary">{job.name}</span>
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
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${config.border} ${config.bg} ${config.color}`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-text-secondary">{job.started}</td>
                    <td className="px-5 py-3.5">
                      <ChevronRight className="h-4 w-4 text-text-secondary" />
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
      >
        {selected && (
          <div className="space-y-5">
            <div className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${statusConfig[selected.status].border} ${statusConfig[selected.status].bg} ${statusConfig[selected.status].color}`}>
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
              <DetailItem label="Records" value={formatRecords(selected.records)} />
              <DetailItem label="Success Rate" value={`${selected.successRate}%`} />
              <DetailItem label="Started" value={selected.started} />
            </div>
          </div>
        )}
      </Drawer>
    </>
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
