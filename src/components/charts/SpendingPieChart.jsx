import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore }               from '../../store/useStore';
import { getCategoryBreakdown, formatINR } from '../../utils/helpers';

function Tip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, fill } = payload[0].payload;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-3 py-2 shadow-lg text-xs">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="w-2 h-2 rounded-full inline-block" style={{ background: fill }} />
        <span className="font-medium text-gray-700">{name}</span>
      </div>
      <p className="font-semibold text-gray-900">{formatINR(value)}</p>
    </div>
  );
}

export default function SpendingPieChart() {
  const transactions = useStore((s) => s.transactions);
  const data         = getCategoryBreakdown(transactions, 0);
  const total        = data.reduce((s, d) => s + d.value, 0);

  if (!data.length) {
    return (
      <div className="chart-card flex items-center justify-center h-52">
        <p className="text-sm text-gray-400">No spending data this month</p>
      </div>
    );
  }

  return (
    <div className="chart-card">
      <h3 className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-widest">Breakdown</h3>
      <ResponsiveContainer width="100%" height={120}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={38} outerRadius={56} paddingAngle={3} dataKey="value">
            {data.map((entry, i) => <Cell key={i} fill={entry.fill} stroke="none" />)}
          </Pie>
          <Tooltip content={<Tip />} />
        </PieChart>
      </ResponsiveContainer>
      {/* legend */}
      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <span className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: d.fill }} />
            <span className="truncate">{d.name}</span>
            <span className="ml-auto font-medium text-gray-700">{Math.round((d.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
