import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { generatePipelineHealth } from '@/data/mockData';

const healthData = generatePipelineHealth();

export function PipelineHealth() {
  const total = healthData.reduce((sum, d) => sum + d.value, 0);
  const healthyPct = Math.round((healthData[0].value / total) * 100);

  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <h3 className="text-base font-semibold text-text-primary">Pipeline Health</h3>
      <p className="mt-0.5 text-xs text-text-secondary">Current pipeline status distribution</p>

      <div className="relative mt-4 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={healthData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {healthData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-text-primary">{healthyPct}%</span>
          <span className="text-xs text-text-secondary">Healthy</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {healthData.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
              <span className="text-text-secondary">{item.name}</span>
            </div>
            <span className="font-medium text-text-primary">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
