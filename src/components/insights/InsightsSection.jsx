import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useStore }       from '../../store/useStore';
import { getMonthComparison, getTopCategory, getBudgetProgress, formatINR } from '../../utils/helpers';

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-lg text-xs">
      <p className="font-medium text-gray-500 mb-1">{label}</p>
      {payload.map((p) => <p key={p.name} style={{ color: p.color }}>{p.name}: {formatINR(p.value)}</p>)}
    </div>
  );
}

function InsightCard({ emoji, title, value, sub, valueColor }) {
  return (
    <div className="stat-card">
      <div className="text-xl mb-3">{emoji}</div>
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1">{title}</p>
      <p className={`text-lg font-semibold ${valueColor || 'text-gray-900'}`}>{value}</p>
      {sub && <p className="text-[11px] text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}

export default function InsightsSection() {
  const transactions = useStore((s) => s.transactions);
  const top          = getTopCategory(transactions);
  const comparison   = getMonthComparison(transactions);
  const budget       = getBudgetProgress(transactions);
  const totalSpent   = budget.reduce((s, b) => s + b.spent, 0);
  const avgDaily     = Math.round(totalSpent / 30);

  const biggestShift = [...comparison]
    .filter((c) => c.lastMonth > 0)
    .sort((a, b) => Math.abs(b.change) - Math.abs(a.change))[0];

  return (
    <div className="space-y-5">

      {/* quick cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        <InsightCard emoji="🔥" title="Top Category"
          value={top ? top.name : '—'} sub={top ? `${formatINR(top.value)} this month` : 'No data'}
          valueColor="text-orange-500" />
        <InsightCard emoji="📅" title="Avg Daily Spend"
          value={formatINR(avgDaily)} sub="This month" />
        {biggestShift && (
          <InsightCard emoji={biggestShift.change > 0 ? '📈' : '📉'}
            title="Biggest Shift"
            value={`${biggestShift.category} ${biggestShift.change > 0 ? '+' : ''}${biggestShift.change.toFixed(0)}%`}
            sub="vs last month"
            valueColor={biggestShift.change > 0 ? 'text-red-500' : 'text-emerald-500'} />
        )}
      </div>

      {/* bar chart */}
      <div className="chart-card">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Month-over-Month Comparison</h3>
        <div className="flex items-center gap-4 mb-3 text-[11px] text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-gray-200 inline-block" />Last month</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />This month</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={comparison} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<Tip />} />
            <Bar dataKey="lastMonth" name="Last month" fill="#E5E7EB" radius={[4,4,0,0]} />
            <Bar dataKey="thisMonth" name="This month" fill="#6366F1" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* budget progress */}
      <div className="chart-card">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Budget Progress</h3>
        {budget.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">No spending data this month</p>
        ) : (
          <div className="space-y-4">
            {budget.map(({ category, spent, limit, pct, over, fill }) => (
              <div key={category}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-gray-700">{category}</span>
                  <span className={over ? 'text-red-500 font-semibold' : 'text-gray-400'}>
                    {formatINR(spent)} / {formatINR(limit)}
                    {over && <span className="ml-1 text-[10px] bg-red-50 text-red-500 px-1.5 py-0.5 rounded-full">over budget</span>}
                  </span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct.toFixed(1)}%`, background: over ? '#EF4444' : fill }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
