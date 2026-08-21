import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Download,
  FileSearch,
  Sparkles,
  Layers,
  ShieldCheck,
  Wand2,
  Cpu,
  CheckCircle2,
  Loader2,
  Circle,
  AlertCircle,
} from 'lucide-react';
import type { TransformationStage } from '@/types';
import { formatNumber } from '@/utils/format';
import { Drawer } from '@/components/ui/Drawer';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

const stageIcons: Record<string, typeof Database> = {
  Input: Database,
  'Data Ingestion': Download,
  'Data Parsing': FileSearch,
  'AI Transformation': Sparkles,
  'Data Enrichment': Layers,
  'Quality Validation': ShieldCheck,
  'Output Optimization': Wand2,
  'AI-Ready Data': Cpu,
};

const statusConfig = {
  completed: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10', border: 'border-success/30', label: 'Completed' },
  processing: { icon: Loader2, color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/30', label: 'Processing' },
  queued: { icon: Circle, color: 'text-text-secondary', bg: 'bg-surface-2', border: 'border-border', label: 'Queued' },
  error: { icon: AlertCircle, color: 'text-error', bg: 'bg-error/10', border: 'border-error/30', label: 'Error' },
};

const activityData = Array.from({ length: 12 }, (_, i) => ({
  time: `${i * 5}m`,
  value: Math.round(80_000 + Math.sin(i / 2) * 30_000 + Math.random() * 20_000),
}));

interface TransformationFlowProps {
  stages: TransformationStage[];
}

export function TransformationFlow({ stages }: TransformationFlowProps) {
  const [selectedStage, setSelectedStage] = useState<TransformationStage | null>(null);

  return (
    <>
      <div className="rounded-2xl border border-border bg-surface p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-text-primary">AI Transformation Pipeline</h3>
            <p className="mt-0.5 text-xs text-text-secondary">Real-time data transformation workflow</p>
          </div>
          <div className="hidden items-center gap-3 text-xs text-text-secondary sm:flex">
            {Object.entries(statusConfig).map(([key, config]) => {
              const Icon = config.icon;
              return (
                <div key={key} className="flex items-center gap-1.5">
                  <Icon className={`h-3 w-3 ${config.color} ${key === 'processing' ? 'animate-spin' : ''}`} />
                  {config.label}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1 lg:flex-row lg:items-stretch lg:gap-0">
          {stages.map((stage, i) => {
            const config = statusConfig[stage.status];
            const Icon = stageIcons[stage.name] ?? Database;
            const StatusIcon = config.icon;
            const isProcessing = stage.status === 'processing';

            return (
              <div key={stage.id} className="flex flex-col items-center lg:flex-row lg:flex-1">
                <motion.button
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -2 }}
                  onClick={() => setSelectedStage(stage)}
                  className={`group relative w-full overflow-hidden rounded-xl border ${config.border} ${config.bg} p-4 text-left transition hover:border-accent/40 lg:flex-1`}
                >
                  {isProcessing && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent animate-shimmer" />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg">
                        <Icon className={`h-4 w-4 ${config.color}`} />
                      </div>
                      <div className={`flex items-center gap-1 text-xs font-medium ${config.color}`}>
                        <StatusIcon className={`h-3 w-3 ${isProcessing ? 'animate-spin' : ''}`} />
                        {config.label}
                      </div>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-text-primary">{stage.name}</p>
                    <div className="mt-2 space-y-0.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-text-secondary">Records</span>
                        <span className="font-medium text-text-primary">
                          {stage.records > 0 ? formatNumber(stage.records) : '—'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-text-secondary">Success</span>
                        <span className="font-medium text-text-primary">
                          {stage.success > 0 ? `${stage.success}%` : '—'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-text-secondary">Time</span>
                        <span className="font-medium text-text-primary">{stage.processingTime}</span>
                      </div>
                    </div>
                  </div>
                </motion.button>

                {i < stages.length - 1 && (
                  <div className="flex items-center justify-center py-1 lg:py-0 lg:px-0">
                    <div className="relative h-6 w-px lg:h-12 lg:w-px">
                      <div className="absolute inset-0 bg-border" />
                      {isProcessing && (
                        <>
                          <motion.div
                            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent"
                            animate={{ y: [-8, 40] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                          />
                          <motion.div
                            className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent/60"
                            animate={{ y: [-8, 40] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                          />
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Drawer
        open={!!selectedStage}
        onClose={() => setSelectedStage(null)}
        title={selectedStage?.name ?? ''}
      >
        {selectedStage && (
          <div className="space-y-5">
            <div className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${statusConfig[selectedStage.status].border} ${statusConfig[selectedStage.status].bg} ${statusConfig[selectedStage.status].color}`}>
              {(() => {
                const Icon = statusConfig[selectedStage.status].icon;
                return <Icon className={`h-3.5 w-3.5 ${selectedStage.status === 'processing' ? 'animate-spin' : ''}`} />;
              })()}
              {statusConfig[selectedStage.status].label}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <DetailItem label="Records Processed" value={selectedStage.records > 0 ? formatNumber(selectedStage.records) : '—'} />
              <DetailItem label="Success Rate" value={selectedStage.success > 0 ? `${selectedStage.success}%` : '—'} />
              <DetailItem label="Processing Time" value={selectedStage.processingTime} />
              <DetailItem label="Transformation Rules" value={selectedStage.rules?.toString() ?? '—'} />
              <DetailItem label="Started" value={selectedStage.started ?? '—'} />
              <DetailItem label="Est. Completion" value={selectedStage.estimatedCompletion ?? '—'} />
            </div>

            {selectedStage.status === 'processing' && (
              <div>
                <p className="mb-2 text-xs font-medium text-text-secondary">Activity (last 60 min)</p>
                <div className="h-32 rounded-lg border border-border bg-bg/50 p-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activityData}>
                      <defs>
                        <linearGradient id="activityGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" hide />
                      <YAxis hide />
                      <Tooltip
                        contentStyle={{
                          background: '#0A0D12',
                          border: '1px solid #1D2630',
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#00D4FF" strokeWidth={2} fill="url(#activityGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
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
