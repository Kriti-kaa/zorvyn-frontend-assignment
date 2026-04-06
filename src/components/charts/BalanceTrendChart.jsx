import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { useStore }            from '../../store/useStore';
import { getBalanceTrendData, formatINR } from '../../utils/helpers';

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-lg text-sm">
      <p className="font-medium text-gray-500 mb-1.5">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold text-xs">
          {p.name}: {formatINR(p.value)}
        </p>
      ))}
    </div>
  );
}

export default function BalanceTrendChart() {
  const transactions = useStore((s) => s.transactions);
  const data         = getBalanceTrendData(transactions);

  return (
    <div className="chart-card">
      <h3 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-widest">6-Month Trend</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gIncome"  x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10B981" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0}    />
            </linearGradient>
            <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#EF4444" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0}    />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<Tip />} />
          <Legend formatter={(v) => <span style={{ fontSize: 11, color: '#6B7280' }}>{v}</span>} />
          <Area type="monotone" dataKey="income"   name="Income"   stroke="#10B981" strokeWidth={2} fill="url(#gIncome)"  dot={{ fill: '#10B981', r: 3, strokeWidth: 0 }} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#EF4444" strokeWidth={2} fill="url(#gExpense)" dot={{ fill: '#EF4444', r: 3, strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
