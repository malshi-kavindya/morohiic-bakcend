import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, DollarSign, Zap, Gauge } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { generateProcessingData, generatePipelineHealth } from '@/data/mockData';

const timeRanges = ['24H', '7D', '30D'] as const;

const efficiencyData = [
  { name: 'Customer', efficiency: 98.7 },
  { name: 'Transaction', efficiency: 99.4 },
  { name: 'Product', efficiency: 97.2 },
  { name: 'Inventory', efficiency: 99.8 },
  { name: 'Identity', efficiency: 94.1 },
  { name: 'Finance', efficiency: 88.3 },
];

const costData = [
  { name: 'Compute', value: 42, color: '#00D4FF' },
  { name: 'Storage', value: 28, color: '#7C5CFF' },
  { name: 'API Calls', value: 18, color: '#22C55E' },
  { name: 'Enrichment', value: 12, color: '#F59E0B' },
];

const throughputData = Array.from({ length: 12 }, (_, i) => ({
  time: `${i * 2}h`,
  throughput: Math.round(40_000 + Math.sin(i / 2) * 15_000 + Math.random() * 10_000),
}));

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<(typeof timeRanges)[number]>('24H');
  const [pipeline, setPipeline] = useState('all');
  const [source, setSource] = useState('all');
  const [transformType, setTransformType] = useState('all');

  const volumeData = generateProcessingData(timeRange);
  const healthData = generatePipelineHealth();

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Deep insights into processing performance, pipeline efficiency, and data quality trends."
      />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
          {timeRanges.map((tr) => (
            <button
              key={tr}
              onClick={() => setTimeRange(tr)}
              className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition ${
                timeRange === tr ? 'text-bg' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {timeRange === tr && (
                <motion.div layoutId="analytics-tr" className="absolute inset-0 rounded-md bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
              <span className="relative z-10">{tr}</span>
            </button>
          ))}
        </div>
        <Select label="Pipeline" value={pipeline} onChange={setPipeline} options={['all', 'Customer Data', 'Transaction', 'Product', 'Inventory', 'Identity', 'Finance']} />
        <Select label="Source" value={source} onChange={setSource} options={['all', 'PostgreSQL', 'Snowflake', 'S3 Data Lake', 'REST API', 'CRM', 'ERP']} />
        <Select label="Transform" value={transformType} onChange={setTransformType} options={['all', 'Normalization', 'Enrichment', 'Validation', 'Mapping', 'Filter']} />
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={TrendingUp} label="Avg Processing" value="1.42s" trend="+3.2%" />
        <StatCard icon={Gauge} label="Pipeline Efficiency" value="96.3%" trend="+1.4%" />
        <StatCard icon={DollarSign} label="Processing Cost" value="$2,840" trend="-5.1%" />
        <StatCard icon={Zap} label="Throughput" value="48K/s" trend="+12.7%" />
      </div>

      <div className="rounded-2xl border border-border bg-surface p-5">
        <h3 className="text-base font-semibold text-text-primary">Processing Volume</h3>
        <p className="mt-0.5 text-xs text-text-secondary">Records processed, transformed, enriched, and validated</p>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={volumeData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="a-processed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="a-transformed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C5CFF" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#7C5CFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1D2630" vertical={false} />
              <XAxis dataKey="label" stroke="#8B95A5" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#8B95A5" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => (v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}M` : `${(v / 1000).toFixed(0)}K`)} />
              <Tooltip contentStyle={{ background: '#0A0D12', border: '1px solid #1D2630', borderRadius: '8px', fontSize: '12px' }} labelStyle={{ color: '#F5F7FA' }} />
              <Area type="monotone" dataKey="processed" stroke="#00D4FF" strokeWidth={2} fill="url(#a-processed)" animationDuration={800} />
              <Area type="monotone" dataKey="transformed" stroke="#7C5CFF" strokeWidth={2} fill="url(#a-transformed)" animationDuration={1000} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-base font-semibold text-text-primary">Pipeline Efficiency</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Success rate by pipeline</p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={efficiencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1D2630" vertical={false} />
                <XAxis dataKey="name" stroke="#8B95A5" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#8B95A5" fontSize={11} tickLine={false} axisLine={false} domain={[80, 100]} />
                <Tooltip contentStyle={{ background: '#0A0D12', border: '1px solid #1D2630', borderRadius: '8px', fontSize: '12px' }} cursor={{ fill: 'rgba(0, 212, 255, 0.05)' }} />
                <Bar dataKey="efficiency" fill="#00D4FF" radius={[4, 4, 0, 0]} animationDuration={800} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-base font-semibold text-text-primary">Processing Cost Distribution</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Cost breakdown by category</p>
          <div className="relative mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={costData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={3} dataKey="value" stroke="none">
                  {costData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0A0D12', border: '1px solid #1D2630', borderRadius: '8px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-text-secondary">Total</span>
              <span className="text-xl font-bold text-text-primary">$2,840</span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {costData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                  <span className="text-text-secondary">{item.name}</span>
                </div>
                <span className="font-medium text-text-primary">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-base font-semibold text-text-primary">Throughput</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Records processed per second</p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={throughputData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1D2630" vertical={false} />
                <XAxis dataKey="time" stroke="#8B95A5" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#8B95A5" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#0A0D12', border: '1px solid #1D2630', borderRadius: '8px', fontSize: '12px' }} labelStyle={{ color: '#F5F7FA' }} />
                <Line type="monotone" dataKey="throughput" stroke="#7C5CFF" strokeWidth={2} dot={{ fill: '#7C5CFF', r: 3 }} animationDuration={800} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-base font-semibold text-text-primary">Pipeline Status Distribution</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Current health across all pipelines</p>
          <div className="relative mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={healthData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={3} dataKey="value" stroke="none">
                  {healthData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0A0D12', border: '1px solid #1D2630', borderRadius: '8px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-text-primary">25</span>
              <span className="text-xs text-text-secondary">Total Pipelines</span>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {healthData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                  <span className="text-text-secondary">{item.name}</span>
                </div>
                <span className="font-medium text-text-primary">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, trend }: { icon: typeof TrendingUp; label: string; value: string; trend: string }) {
  const positive = trend.startsWith('+');
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-accent" />
        <span className="text-xs text-text-secondary">{label}</span>
      </div>
      <p className="mt-2 text-xl font-bold text-text-primary">{value}</p>
      <p className={`mt-0.5 text-xs ${positive ? 'text-success' : 'text-error'}`}>{trend}</p>
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-text-secondary">{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-text-primary outline-none transition focus:border-accent/40"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt === 'all' ? 'All' : opt}</option>
        ))}
      </select>
    </div>
  );
}
