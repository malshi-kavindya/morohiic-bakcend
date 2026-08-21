import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, PolarRadiusAxis } from 'recharts';
import { mockQualityMetrics } from '@/data/mockData';

export function QualityScore() {
  const overall = Math.round(
    mockQualityMetrics.reduce((sum, m) => sum + m.value, 0) / mockQualityMetrics.length * 10,
  ) / 10;

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-text-primary">Data Quality</h3>
          <p className="mt-0.5 text-xs text-text-secondary">Quality dimensions overview</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-text-primary">{overall}%</p>
          <p className="text-xs text-success">+2.1%</p>
        </div>
      </div>

      <div className="mt-4 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={mockQualityMetrics} outerRadius="70%">
            <PolarGrid stroke="#1D2630" />
            <PolarAngleAxis dataKey="label" tick={{ fill: '#8B95A5', fontSize: 10 }} />
            <PolarRadiusAxis angle={90} domain={[90, 100]} tick={false} axisLine={false} />
            <Radar
              dataKey="value"
              stroke="#00D4FF"
              strokeWidth={2}
              fill="#00D4FF"
              fillOpacity={0.2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {mockQualityMetrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-bg/50 px-2.5 py-1.5">
            <p className="text-[10px] text-text-secondary">{m.label}</p>
            <p className="text-sm font-semibold text-text-primary">{m.value}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}
