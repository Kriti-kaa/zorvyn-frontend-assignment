import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateMockTransactions } from '../data/transactions';

export const useStore = create(
  persist(
    (set, get) => ({
      transactions: generateMockTransactions(),
      role: "viewer",
      filters: {
        search: "",
        category: "All",
        type: "All",
        sortBy: "date",
        sortDir: "desc",
        dateRange: "all",
      },

      setRole: (role) => set({ role }),
      darkMode: false,
      toggleDarkMode: () =>
        set((s) => {
          const next = !s.darkMode;
          if (next) document.documentElement.classList.add("dark");
          else document.documentElement.classList.remove("dark");
          return { darkMode: next };
        }),
      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      resetFilters: () =>
        set({
          filters: {
            search: "",
            category: "All",
            type: "All",
            sortBy: "date",
            sortDir: "desc",
            dateRange: "all",
          },
        }),

      addTransaction: (txn) =>
        set((s) => ({
          transactions: [
            { ...txn, id: `txn_${Date.now()}` },
            ...s.transactions,
          ],
        })),

      editTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t,
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        const { search, category, type, sortBy, sortDir, dateRange } = filters;
        let r = [...transactions];

        if (dateRange !== "all") {
          const cutoff = new Date();
          cutoff.setDate(cutoff.getDate() - parseInt(dateRange));
          r = r.filter((t) => new Date(t.date) >= cutoff);
        }
        if (search.trim()) {
          const q = search.toLowerCase();
          r = r.filter(
            (t) =>
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q),
          );
        }
        if (category !== "All") r = r.filter((t) => t.category === category);
        if (type !== "All") r = r.filter((t) => t.type === type);

        r.sort((a, b) => {
          const dir = sortDir === "desc" ? -1 : 1;
          if (sortBy === "date")
            return dir * (new Date(b.date) - new Date(a.date));
          if (sortBy === "amount") return dir * (b.amount - a.amount);
          return 0;
        });
        return r;
      },

      getSummary: () => {
        const { transactions } = get();
        const now = new Date();
        const mo = now.getMonth();
        const yr = now.getFullYear();
        const prevMo = mo === 0 ? 11 : mo - 1;
        const prevYr = mo === 0 ? yr - 1 : yr;

        const thisMonth = transactions.filter((t) => {
          const d = new Date(t.date);
          return d.getMonth() === mo && d.getFullYear() === yr;
        });
        const lastMonth = transactions.filter((t) => {
          const d = new Date(t.date);
          return d.getMonth() === prevMo && d.getFullYear() === prevYr;
        });

        const sum = (arr, type) =>
          arr.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0);

        const income = sum(thisMonth, "income");
        const expenses = sum(thisMonth, "expense");
        const lIncome = sum(lastMonth, "income");
        const lExpenses = sum(lastMonth, "expense");
        const allInc = sum(transactions, "income");
        const allExp = sum(transactions, "expense");

        return {
          balance: allInc - allExp,
          income,
          expenses,
          savings: income - expenses,
          incomeChange: lIncome ? ((income - lIncome) / lIncome) * 100 : 0,
          expenseChange: lExpenses
            ? ((expenses - lExpenses) / lExpenses) * 100
            : 0,
        };
      },
    }),
    {
      name: "finance-os-store",
      partialize: (s) => ({ transactions: s.transactions, role: s.role , darkMode: s.darkMode}),
    },
  ),
);
