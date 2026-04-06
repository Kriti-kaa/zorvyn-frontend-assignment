import { useState, useEffect } from 'react';
import { format }              from 'date-fns';
import { useStore }            from '../../store/useStore';
import { ALL_CATEGORIES }      from '../../data/transactions';

const BLANK = {
  description: '',
  amount:      '',
  category:    'Food',
  type:        'expense',
  date:        format(new Date(), 'yyyy-MM-dd'),
};

export default function TransactionModal({ open, onClose, editData }) {
  const { addTransaction, editTransaction } = useStore();
  const [form, setForm]   = useState(BLANK);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) { setForm(editData ? { ...editData, amount: String(editData.amount) } : BLANK); setError(''); }
  }, [open, editData]);

  if (!open) return null;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v,
    ...(k === 'category' ? { type: v === 'Income' ? 'income' : 'expense' } : {}),
  }));

  const save = () => {
    if (!form.description.trim()) return setError('Description is required');
    if (!form.amount || isNaN(+form.amount) || +form.amount <= 0) return setError('Enter a valid amount');
    const txn = { ...form, amount: Math.round(+form.amount) };
    editData ? editTransaction(editData.id, txn) : addTransaction(txn);
    onClose();
  };

  const inp = 'w-full text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">

        {/* header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-sm font-semibold text-gray-900">
            {editData ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-lg leading-none">✕</button>
        </div>

        {/* fields */}
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-medium text-gray-500 mb-1">Description</label>
            <input className={inp} placeholder="e.g. Swiggy order"
              value={form.description} onChange={(e) => set('description', e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1">Amount (₹)</label>
              <input className={inp} type="number" placeholder="0"
                value={form.amount} onChange={(e) => set('amount', e.target.value)} />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1">Date</label>
              <input className={inp} type="date"
                value={form.date} onChange={(e) => set('date', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1">Category</label>
              <select className={inp} value={form.category} onChange={(e) => set('category', e.target.value)}>
                {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-500 mb-1">Type</label>
              <select className={inp} value={form.type} onChange={(e) => set('type', e.target.value)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}
        </div>

        {/* footer */}
        <div className="flex gap-3 mt-5">
          <button onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={save} className="flex-1 btn-primary py-2.5">
            {editData ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
