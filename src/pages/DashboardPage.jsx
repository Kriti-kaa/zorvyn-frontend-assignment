import { Link }               from 'react-router-dom';
import SummaryCards           from '../components/dashboard/SummaryCards';
import BalanceTrendChart      from '../components/charts/BalanceTrendChart';
import SpendingPieChart       from '../components/charts/SpendingPieChart';
import { useStore }           from '../store/useStore';
import { formatINR, formatDate } from '../utils/helpers';
import { CATEGORY_COLORS, CATEGORY_EMOJI } from '../data/transactions';

export default function DashboardPage() {
  const transactions = useStore((s) => s.transactions);
  const recent       = transactions.slice(0, 6);

  return (
    <div className="space-y-5">
      {/* page heading */}
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Overview</h1>
        <p className="text-sm text-gray-400 mt-0.5">Your financial summary at a glance</p>
      </div>

      {/* stat cards */}
      <SummaryCards />

      {/* charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><BalanceTrendChart /></div>
        <SpendingPieChart />
      </div>

      {/* recent transactions */}
      <div className="chart-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Recent Transactions</h3>
          <Link to="/transactions" className="text-xs text-indigo-500 hover:text-indigo-700 font-medium">View all →</Link>
        </div>
        <div className="space-y-2">
          {recent.map((t) => (
            <div key={t.id} className="flex items-center justify-between py-1.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                  style={{ background: (CATEGORY_COLORS[t.category] || '#888') + '20' }}>
                  {CATEGORY_EMOJI[t.category] || '💰'}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{t.description}</p>
                  <p className="text-[11px] text-gray-400">{formatDate(t.date)}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-500' : 'text-gray-700'}`}>
                {t.type === 'income' ? '+' : '-'}{formatINR(t.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
