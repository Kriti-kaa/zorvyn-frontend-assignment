import { useState }         from 'react';
import { useStore }         from '../../store/useStore';
import { formatINR, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS, ALL_CATEGORIES } from '../../data/transactions';
import TransactionModal     from './TransactionModal';

export default function TransactionsTable() {
  const { role, filters, setFilter, resetFilters, deleteTransaction, getFilteredTransactions } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData,  setEditData]  = useState(null);

  const txns    = getFilteredTransactions();
  const isAdmin = role === 'admin';

  const toggleSort = (col) => {
    if (filters.sortBy === col) setFilter('sortDir', filters.sortDir === 'desc' ? 'asc' : 'desc');
    else { setFilter('sortBy', col); setFilter('sortDir', 'desc'); }
  };

  const SortIcon = ({ col }) =>
    filters.sortBy === col
      ? <span className="ml-1 text-indigo-500">{filters.sortDir === 'desc' ? '↓' : '↑'}</span>
      : <span className="ml-1 text-gray-300">↕</span>;

  const openAdd  = () => { setEditData(null);  setModalOpen(true); };
  const openEdit = (t) => { setEditData(t);    setModalOpen(true); };
  const close    = () => { setModalOpen(false); setEditData(null); };

  return (
    <>
      {/* header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h2 className="text-base font-semibold text-gray-900">
          Transactions
          <span className="ml-2 text-xs font-normal text-gray-400">({txns.length})</span>
        </h2>
        <div className="flex items-center gap-2">
          <button onClick={resetFilters} className="btn-ghost text-xs py-1.5">Reset filters</button>
          {isAdmin && (
            <button onClick={openAdd} className="btn-primary flex items-center gap-1.5">
              + Add
            </button>
          )}
        </div>
      </div>

      {/* filters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <input
          className="col-span-2 sm:col-span-1 input-base"
          placeholder="Search…"
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
        />
        <select className="input-base" value={filters.category} onChange={(e) => setFilter('category', e.target.value)}>
          <option value="All">All categories</option>
          {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="input-base" value={filters.type} onChange={(e) => setFilter('type', e.target.value)}>
          <option value="All">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className="input-base" value={filters.dateRange} onChange={(e) => setFilter('dateRange', e.target.value)}>
          <option value="all">All time</option>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>

      {/* table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {txns.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <span className="text-3xl mb-3">🔍</span>
            <p className="text-sm font-medium">No transactions found</p>
            <p className="text-xs mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-4 py-3 text-[10px] font-semibold text-gray-400 uppercase tracking-widest cursor-pointer hover:text-gray-600"
                    onClick={() => toggleSort('date')}>
                    Date <SortIcon col="date" />
                  </th>
                  <th className="text-left px-4 py-3 text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Description</th>
                  <th className="text-left px-4 py-3 text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Category</th>
                  <th className="text-right px-4 py-3 text-[10px] font-semibold text-gray-400 uppercase tracking-widest cursor-pointer hover:text-gray-600"
                    onClick={() => toggleSort('amount')}>
                    Amount <SortIcon col="amount" />
                  </th>
                  {isAdmin && (
                    <th className="text-right px-4 py-3 text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {txns.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{formatDate(t.date)}</td>
                    <td className="px-4 py-3 font-medium text-gray-800">{t.description}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{ background: (CATEGORY_COLORS[t.category] || '#888') + '20', color: CATEGORY_COLORS[t.category] || '#888' }}>
                        {t.category}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold text-sm ${t.type === 'income' ? 'text-emerald-500' : 'text-gray-800'}`}>
                      {t.type === 'income' ? '+' : '-'}{formatINR(t.amount)}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => openEdit(t)} className="text-xs text-indigo-500 hover:text-indigo-700 font-medium mr-3">Edit</button>
                        <button onClick={() => deleteTransaction(t.id)} className="text-xs text-red-400 hover:text-red-600 font-medium">Delete</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <TransactionModal open={modalOpen} onClose={close} editData={editData} />
    </>
  );
}
