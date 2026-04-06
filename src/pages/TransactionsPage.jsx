import TransactionsTable from '../components/transactions/TransactionsTable';

export default function TransactionsPage() {
  return (
    <div className="space-y-1">
      <div className="mb-5">
        <h1 className="text-xl font-semibold text-gray-900">Transactions</h1>
        <p className="text-sm text-gray-400 mt-0.5">Browse, filter, and manage your transactions</p>
      </div>
      <TransactionsTable />
    </div>
  );
}
