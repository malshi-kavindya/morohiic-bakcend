import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, ShieldCheck, Activity, Zap } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { TransformationFlow } from '@/components/dashboard/TransformationFlow';
import { ProcessingChart } from '@/components/dashboard/ProcessingChart';
import { PipelineHealth } from '@/components/dashboard/PipelineHealth';
import { QualityScore } from '@/components/dashboard/QualityScore';
import { ActiveJobs } from '@/components/dashboard/ActiveJobs';
import { mockStages, mockJobs } from '@/data/mockData';
import { useAuth } from '@/context/AuthContext';
import type { TransformationStage, TransformationJob } from '@/types';

export default function Dashboard() {
  const { user } = useAuth();
  const [stages, setStages] = useState<TransformationStage[]>(mockStages);
  const [jobs, setJobs] = useState<TransformationJob[]>(mockJobs);
  const [metrics, setMetrics] = useState({
    activeJobs: 24,
    volume: 12.8,
    quality: 97.8,
    health: 98.4,
    performance: 1.42,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        activeJobs: prev.activeJobs + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3),
        volume: Math.max(10, Math.min(15, prev.volume + (Math.random() - 0.5) * 0.4)),
        quality: Math.max(95, Math.min(99.5, prev.quality + (Math.random() - 0.5) * 0.3)),
        health: Math.max(95, Math.min(99.9, prev.health + (Math.random() - 0.5) * 0.2)),
        performance: Math.max(1.0, Math.min(2.0, prev.performance + (Math.random() - 0.5) * 0.1)),
      }));

      setJobs((prev) =>
        prev.map((job) => {
          if (job.status === 'processing' || job.status === 'warning') {
            const newProgress = Math.min(100, job.progress + Math.floor(Math.random() * 5));
            return {
              ...job,
              progress: newProgress,
              status: newProgress >= 100 ? 'completed' as const : job.status,
            };
          }
          return job;
        }),
      );

      setStages((prev) =>
        prev.map((stage) => {
          if (stage.status === 'processing') {
            return {
              ...stage,
              records: stage.records + Math.floor(Math.random() * 50000),
              success: Math.min(99.9, stage.success + Math.random() * 0.1),
            };
          }
          return stage;
        }),
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div>
      <PageHeader
        title="Data Operations"
        subtitle="Monitor enterprise data transformation, processing, and quality in real time."
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary">
          {greeting}, <span className="font-medium text-text-primary">{user?.name}</span>
        </p>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5">
          <span className="text-xs text-text-secondary">SYSTEM STATUS</span>
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          <span className="text-xs font-medium text-success">All systems operational</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Active Transformation Jobs"
          value={metrics.activeJobs.toString()}
          trend={8.4}
          trendLabel="vs last hour"
          icon={Cpu}
          delay={0}
        />
        <MetricCard
          label="Processing Volume"
          value={metrics.volume.toFixed(1)}
          unit="M records"
          icon={Database}
          delay={0.1}
        />
        <MetricCard
          label="Data Quality"
          value={metrics.quality.toFixed(1)}
          unit="%"
          trend={2.1}
          trendLabel="vs yesterday"
          icon={ShieldCheck}
          delay={0.2}
        />
        <MetricCard
          label="Pipeline Health"
          value={metrics.health.toFixed(1)}
          unit="%"
          status="Healthy"
          icon={Activity}
          delay={0.3}
        />
      </div>

      <div className="mt-6">
        <TransformationFlow stages={stages} />
      </div>

      <div className="mt-6">
        <ProcessingChart />
      </div>

      <div className="mt-6">
        <ActiveJobs jobs={jobs} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <QualityScore />
        <PipelineHealth />
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-xs text-text-secondary">
        <Zap className="h-3.5 w-3.5 text-accent" />
        Morphiic Transform • Enrich • Validate • Optimize
      </div>
    </div>
  );
}
