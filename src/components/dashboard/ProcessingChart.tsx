import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { generateProcessingData } from '@/data/mockData';

const timeframes = ['1H', '24H', '7D', '30D'] as const;

export function ProcessingChart() {
  const [timeframe, setTimeframe] = useState<(typeof timeframes)[number]>('24H');
  const data = generateProcessingData(timeframe);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-text-primary">Data Processing Volume</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Records processed through the pipeline</p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-border bg-bg/50 p-1">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`relative rounded-md px-3 py-1 text-xs font-medium transition ${
                timeframe === tf ? 'text-bg' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {timeframe === tf && (
                <motion.div
                  layoutId="tf-active"
                  className="absolute inset-0 rounded-md bg-accent"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tf}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-4 text-xs">
        {[
          { label: 'Processed', color: '#00D4FF' },
          { label: 'Transformed', color: '#7C5CFF' },
          { label: 'Enriched', color: '#22C55E' },
          { label: 'Validated', color: '#F59E0B' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
            <span className="text-text-secondary">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="grad-processed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="grad-transformed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7C5CFF" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#7C5CFF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="grad-enriched" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="grad-validated" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1D2630" vertical={false} />
            <XAxis
              dataKey="label"
              stroke="#8B95A5"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#8B95A5"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => (v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}M` : `${(v / 1000).toFixed(0)}K`)}
            />
            <Tooltip
              contentStyle={{
                background: '#0A0D12',
                border: '1px solid #1D2630',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              labelStyle={{ color: '#F5F7FA' }}
            />
            <Area type="monotone" dataKey="processed" stroke="#00D4FF" strokeWidth={2} fill="url(#grad-processed)" animationDuration={800} />
            <Area type="monotone" dataKey="transformed" stroke="#7C5CFF" strokeWidth={2} fill="url(#grad-transformed)" animationDuration={1000} />
            <Area type="monotone" dataKey="enriched" stroke="#22C55E" strokeWidth={2} fill="url(#grad-enriched)" animationDuration={1200} />
            <Area type="monotone" dataKey="validated" stroke="#F59E0B" strokeWidth={2} fill="url(#grad-validated)" animationDuration={1400} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
