import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  Play,
  Pause,
  ArrowRight,
  Download,
  GitBranch,
  Sparkles,
  Filter,
  Map,
  Layers,
  ShieldCheck,
  Upload,
  X,
  ChevronDown,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { Drawer } from '@/components/ui/Drawer';
import { useToast } from '@/context/ToastContext';
import { useNotifications } from '@/context/NotificationContext';
import { mockPipelines } from '@/data/mockData';
import { formatRecords } from '@/utils/format';
import type { Pipeline, PipelineStep, PipelineStatus } from '@/types';

const statusConfig: Record<PipelineStatus, { color: string; bg: string; border: string; label: string; dot: string }> = {
  healthy: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/30', label: 'Healthy', dot: 'bg-success' },
  processing: { color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/30', label: 'Processing', dot: 'bg-accent' },
  warning: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/30', label: 'Warning', dot: 'bg-warning' },
  failed: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/30', label: 'Failed', dot: 'bg-error' },
  queued: { color: 'text-text-secondary', bg: 'bg-surface-2', border: 'border-border', label: 'Queued', dot: 'bg-text-secondary' },
};

const stepIcons: Record<string, typeof Download> = {
  ingestion: Download,
  transformation: Sparkles,
  filter: Filter,
  mapping: Map,
  enrichment: Layers,
  validation: ShieldCheck,
  output: Upload,
};

const stepTypes = [
  { type: 'ingestion', label: 'Ingestion', icon: Download },
  { type: 'transformation', label: 'Transformation', icon: Sparkles },
  { type: 'filter', label: 'Filter', icon: Filter },
  { type: 'mapping', label: 'Mapping', icon: Map },
  { type: 'enrichment', label: 'Enrichment', icon: Layers },
  { type: 'validation', label: 'Validation', icon: ShieldCheck },
  { type: 'output', label: 'Output', icon: Upload },
];

export default function Pipelines() {
  const { toast } = useToast();
  const { addNotification } = useNotifications();
  const [pipelines, setPipelines] = useState<Pipeline[]>(mockPipelines);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Pipeline | null>(null);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderSteps, setBuilderSteps] = useState<PipelineStep[]>([]);
  const [builderName, setBuilderName] = useState('');
  const [showStepMenu, setShowStepMenu] = useState(false);

  const filtered = pipelines.filter(
    (p) =>
      (statusFilter === 'all' || p.status === statusFilter) &&
      p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handlePauseResume = (pipeline: Pipeline) => {
    const isRunning = pipeline.status === 'processing' || pipeline.status === 'healthy';
    setPipelines((prev) =>
      prev.map((p) =>
        p.id === pipeline.id
          ? { ...p, status: isRunning ? 'warning' : 'processing' }
          : p,
      ),
    );
    toast(isRunning ? 'Pipeline paused' : 'Pipeline resumed');
  };

  const handleAddStep = (type: string) => {
    const stepType = stepTypes.find((s) => s.type === type)!;
    const newStep: PipelineStep = {
      id: `step-${Date.now()}`,
      type: type as PipelineStep['type'],
      name: stepType.label,
      status: 'queued',
    };
    setBuilderSteps((prev) => [...prev, newStep]);
    setShowStepMenu(false);
  };

  const handleRemoveStep = (id: string) => {
    setBuilderSteps((prev) => prev.filter((s) => s.id !== id));
  };

  const handleCreatePipeline = () => {
    if (!builderName || builderSteps.length === 0) return;
    const newPipeline: Pipeline = {
      id: `p-${Date.now()}`,
      name: builderName,
      source: 'Manual Configuration',
      destination: 'AI-Ready Output',
      status: 'healthy',
      records: 0,
      lastRun: '—',
      successRate: 100,
      steps: builderSteps,
    };
    setPipelines((prev) => [newPipeline, ...prev]);
    addNotification({
      title: 'Pipeline Created',
      message: `${builderName} pipeline has been created successfully.`,
      category: 'pipeline',
      severity: 'success',
      meta: builderName,
    });
    toast('Pipeline created successfully');
    setBuilderOpen(false);
    setBuilderSteps([]);
    setBuilderName('');
  };

  return (
    <div>
      <PageHeader
        title="Pipelines"
        subtitle="Create, monitor, and manage your data transformation pipelines."
        actions={
          <button
            onClick={() => setBuilderOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-bg transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Create Pipeline
          </button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pipelines..."
            className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-text-primary outline-none transition focus:border-accent/40"
          />
        </div>
        <div className="flex items-center gap-2">
          {['all', 'healthy', 'processing', 'warning', 'failed', 'queued'].map((status) => (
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
        <table className="w-full min-w-[800px] text-left">
          <thead>
            <tr className="border-b border-border text-xs text-text-secondary">
              <th className="px-5 py-3 font-medium">Pipeline Name</th>
              <th className="px-5 py-3 font-medium">Source</th>
              <th className="px-5 py-3 font-medium">Destination</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Records</th>
              <th className="px-5 py-3 font-medium">Last Run</th>
              <th className="px-5 py-3 font-medium">Success</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((pipeline, i) => {
              const config = statusConfig[pipeline.status];
              const isRunning = pipeline.status === 'processing' || pipeline.status === 'healthy';
              return (
                <motion.tr
                  key={pipeline.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(pipeline)}
                  className="cursor-pointer border-b border-border/50 transition hover:bg-bg/50"
                >
                  <td className="px-5 py-3.5">
                    <span className="text-sm font-medium text-text-primary">{pipeline.name}</span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{pipeline.source}</td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{pipeline.destination}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${config.border} ${config.bg} ${config.color}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${config.dot} ${pipeline.status === 'processing' ? 'animate-pulse' : ''}`} />
                      {config.label}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-primary">{formatRecords(pipeline.records)}</td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{pipeline.lastRun}</td>
                  <td className="px-5 py-3.5 text-sm text-text-primary">{pipeline.successRate}%</td>
                  <td className="px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => handlePauseResume(pipeline)}
                      className="rounded-lg border border-border p-1.5 text-text-secondary transition hover:border-accent/30 hover:text-accent"
                    >
                      {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="px-5 py-12 text-center text-sm text-text-secondary">
            No pipelines found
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
              {statusConfig[selected.status].label}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <DetailItem label="Source" value={selected.source} />
              <DetailItem label="Destination" value={selected.destination} />
              <DetailItem label="Records" value={formatRecords(selected.records)} />
              <DetailItem label="Success Rate" value={`${selected.successRate}%`} />
              <DetailItem label="Last Run" value={selected.lastRun} />
            </div>

            <div>
              <p className="mb-3 text-xs font-medium text-text-secondary">Pipeline Steps</p>
              <div className="space-y-2">
                {selected.steps.map((step, i) => {
                  const Icon = stepIcons[step.type] ?? GitBranch;
                  const stepConfig = statusConfig[step.status as PipelineStatus] ?? statusConfig.healthy;
                  return (
                    <div key={step.id}>
                      <div className="flex items-center gap-3 rounded-lg border border-border bg-bg/50 p-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface">
                          <Icon className="h-4 w-4 text-accent" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-text-primary">{step.name}</p>
                          <p className="text-xs capitalize text-text-secondary">{step.type}</p>
                        </div>
                        <span className={`text-xs font-medium ${stepConfig.color}`}>{stepConfig.label}</span>
                      </div>
                      {i < selected.steps.length - 1 && (
                        <div className="ml-6 h-3 w-px bg-border" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        open={builderOpen}
        onClose={() => { setBuilderOpen(false); setBuilderSteps([]); setBuilderName(''); }}
        title="Pipeline Builder"
        subtitle="Build your data transformation pipeline step by step"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">Pipeline Name</label>
            <input
              value={builderName}
              onChange={(e) => setBuilderName(e.target.value)}
              placeholder="My Data Pipeline"
              className="w-full rounded-lg border border-border bg-bg/50 px-3 py-2.5 text-sm text-text-primary outline-none transition focus:border-accent/40"
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-text-secondary">Pipeline Flow</p>
            <div className="rounded-xl border border-border bg-bg/50 p-4">
              {builderSteps.length === 0 ? (
                <p className="py-6 text-center text-sm text-text-secondary">
                  Add steps to build your pipeline
                </p>
              ) : (
                <div className="space-y-1">
                  {builderSteps.map((step, i) => {
                    const Icon = stepIcons[step.type] ?? GitBranch;
                    return (
                      <div key={step.id}>
                        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-2.5">
                          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent/10 text-xs font-bold text-accent">
                            {i + 1}
                          </span>
                          <Icon className="h-4 w-4 text-accent" />
                          <span className="flex-1 text-sm text-text-primary">{step.name}</span>
                          <button
                            onClick={() => handleRemoveStep(step.id)}
                            className="text-text-secondary hover:text-error"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        {i < builderSteps.length - 1 && (
                          <div className="ml-5 h-3 w-px bg-border" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowStepMenu(!showStepMenu)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-border py-2.5 text-sm text-text-secondary transition hover:border-accent/30 hover:text-text-primary"
            >
              <Plus className="h-4 w-4" />
              Add Step
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <AnimatePresence>
              {showStepMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute z-10 mt-2 grid w-full grid-cols-2 gap-2 rounded-xl border border-border bg-surface p-2 shadow-xl sm:grid-cols-3"
                >
                  {stepTypes.map((stepType) => {
                    const Icon = stepType.icon;
                    return (
                      <button
                        key={stepType.type}
                        onClick={() => handleAddStep(stepType.type)}
                        className="flex items-center gap-2 rounded-lg border border-border bg-bg/50 p-2.5 text-left text-xs transition hover:border-accent/30"
                      >
                        <Icon className="h-4 w-4 text-accent" />
                        {stepType.label}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => { setBuilderOpen(false); setBuilderSteps([]); setBuilderName(''); }}
              className="rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition hover:text-text-primary"
            >
              Cancel
            </button>
            <button
              onClick={handleCreatePipeline}
              disabled={!builderName || builderSteps.length === 0}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 py-2 text-sm font-semibold text-bg transition hover:opacity-90 disabled:opacity-50"
            >
              Create Pipeline
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Modal>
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
