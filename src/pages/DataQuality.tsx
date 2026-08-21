import { motion } from 'framer-motion';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  PolarRadiusAxis,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { ShieldCheck, AlertTriangle, AlertCircle, Database } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { mockQualityMetrics, mockQualityIssues, generateQualityTrend } from '@/data/mockData';

export default function DataQuality() {
  const overall = Math.round(
    (mockQualityMetrics.reduce((sum, m) => sum + m.value, 0) / mockQualityMetrics.length) * 10,
  ) / 10;
  const trendData = generateQualityTrend();
  const criticalCount = mockQualityIssues.filter((i) => i.type === 'critical').length;
  const warningCount = mockQualityIssues.filter((i) => i.type === 'warning').length;

  return (
    <div>
      <PageHeader
        title="Data Quality"
        subtitle="Monitor data quality metrics, validation failures, and quality alerts."
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-success" />
            <span className="text-xs text-text-secondary">Overall Quality</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-text-primary">{overall}%</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-error" />
            <span className="text-xs text-text-secondary">Issues Detected</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-text-primary">{mockQualityIssues.length * 23}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-error" />
            <span className="text-xs text-text-secondary">Critical</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-error">{criticalCount * 4}</p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <span className="text-xs text-text-secondary">Warnings</span>
          </div>
          <p className="mt-2 text-2xl font-bold text-warning">{warningCount * 22}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-base font-semibold text-text-primary">Quality Dimensions</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Breakdown across data quality pillars</p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={mockQualityMetrics} outerRadius="70%">
                <PolarGrid stroke="#1D2630" />
                <PolarAngleAxis dataKey="label" tick={{ fill: '#8B95A5', fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[90, 100]} tick={false} axisLine={false} />
                <Radar dataKey="value" stroke="#00D4FF" strokeWidth={2} fill="#00D4FF" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 space-y-2">
            {mockQualityMetrics.map((m) => (
              <div key={m.label} className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">{m.label}</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-border">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${m.value}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                    />
                  </div>
                  <span className="font-medium text-text-primary">{m.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5">
          <h3 className="text-base font-semibold text-text-primary">Quality Trend</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Overall quality score over last 14 days</p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1D2630" vertical={false} />
                <XAxis dataKey="day" stroke="#8B95A5" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#8B95A5" fontSize={11} tickLine={false} axisLine={false} domain={[94, 100]} />
                <Tooltip
                  contentStyle={{ background: '#0A0D12', border: '1px solid #1D2630', borderRadius: '8px', fontSize: '12px' }}
                  labelStyle={{ color: '#F5F7FA' }}
                />
                <Line type="monotone" dataKey="score" stroke="#00D4FF" strokeWidth={2} dot={{ fill: '#00D4FF', r: 3 }} animationDuration={800} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-base font-semibold text-text-primary">Validation Issues</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Detected data quality issues across datasets</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-border text-xs text-text-secondary">
                <th className="px-5 py-3 font-medium">Severity</th>
                <th className="px-5 py-3 font-medium">Dataset</th>
                <th className="px-5 py-3 font-medium">Field</th>
                <th className="px-5 py-3 font-medium">Description</th>
                <th className="px-5 py-3 font-medium">Count</th>
                <th className="px-5 py-3 font-medium">Detected</th>
              </tr>
            </thead>
            <tbody>
              {mockQualityIssues.map((issue, i) => (
                <motion.tr
                  key={issue.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border/50 transition hover:bg-bg/50"
                >
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${
                      issue.type === 'critical'
                        ? 'border-error/30 bg-error/10 text-error'
                        : 'border-warning/30 bg-warning/10 text-warning'
                    }`}>
                      {issue.type === 'critical' ? <AlertCircle className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
                      {issue.type}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <Database className="h-3.5 w-3.5 text-text-secondary" />
                      <span className="text-sm text-text-primary">{issue.dataset}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{issue.field}</td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{issue.description}</td>
                  <td className="px-5 py-3.5 text-sm font-medium text-text-primary">{issue.count}</td>
                  <td className="px-5 py-3.5 text-sm text-text-secondary">{issue.detected}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
