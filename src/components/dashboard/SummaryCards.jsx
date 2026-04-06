import { useStore } from '../../store/useStore';
import { formatINR } from '../../utils/helpers';

function Card({ label, value, change, accent, icon }) {
  const up = change >= 0;
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">{label}</span>
        <span className={`text-lg ${accent}`}>{icon}</span>
      </div>
      <p className="text-2xl font-semibold text-gray-900 tracking-tight">{value}</p>
      {change !== undefined && (
        <p className={`text-[11px] mt-1 ${up ? 'text-emerald-500' : 'text-red-500'}`}>
          {up ? '↑' : '↓'} {Math.abs(change).toFixed(1)}% vs last month
        </p>
      )}
    </div>
  );
}

export default function SummaryCards() {
  const { balance, income, expenses, savings, incomeChange, expenseChange } = useStore((s) => s.getSummary());
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <Card label="Total Balance" value={formatINR(balance)}    accent="text-indigo-500" />
      <Card label="Income"        value={formatINR(income)}     accent="text-emerald-500" change={incomeChange} />
      <Card label="Expenses"      value={formatINR(expenses)}   accent="text-red-400"     change={expenseChange} />
      <Card label="Savings"       value={formatINR(savings)}    accent="text-amber-500" />
    </div>
  );
}
