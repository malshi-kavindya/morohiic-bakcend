import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  trend?: number;
  trendLabel?: string;
  icon: LucideIcon;
  status?: string;
  delay?: number;
}

export function MetricCard({ label, value, unit, trend, trendLabel, icon: Icon, status, delay = 0 }: MetricCardProps) {
  const positive = (trend ?? 0) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -2 }}
      className="group relative overflow-hidden rounded-xl border border-border bg-surface p-5 transition hover:border-accent/20"
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/5 blur-2xl transition group-hover:bg-accent/10" />
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">{label}</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg">
            <Icon className="h-4 w-4 text-accent" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="text-2xl font-bold tracking-tight text-text-primary">{value}</span>
          {unit && <span className="text-xs text-text-secondary">{unit}</span>}
        </div>
        <div className="mt-2 flex items-center gap-2">
          {trend !== undefined && (
            <span className={`flex items-center gap-0.5 text-xs font-medium ${positive ? 'text-success' : 'text-error'}`}>
              {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {positive ? '+' : ''}{trend}%
            </span>
          )}
          {trendLabel && <span className="text-xs text-text-secondary">{trendLabel}</span>}
          {status && (
            <span className="text-xs font-medium text-success">{status}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
