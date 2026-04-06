# FinanceOS — Finance Dashboard

A clean, interactive finance dashboard built with React + Vite + Tailwind CSS.

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | UI framework & dev server |
| Tailwind CSS | Styling |
| Zustand + persist | State management (persists to localStorage) |
| Recharts | Charts (area, donut, bar) |
| React Router v6 | Client-side routing |
| date-fns | Date formatting & manipulation |

## Features

- **Dashboard** — Summary cards (balance, income, expenses, savings), 6-month area trend chart, spending donut chart, recent transactions
- **Transactions** — Full table with search, category/type/date filters, sortable columns
- **Insights** — Top category, avg daily spend, biggest monthly shift, month-over-month bar chart, per-category budget progress bars
- **Role-Based UI** — Viewer (read-only) vs Admin (add / edit / delete transactions). Switched via sidebar dropdown. Admin controls are removed from DOM in Viewer mode, not just hidden.
- **Persistent state** — Transactions and role survive page refreshes via localStorage
- **Responsive** — Works on mobile (collapsible sidebar), tablet, and desktop

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── layout/         Layout.jsx (sidebar, mobile header)
│   ├── dashboard/      SummaryCards.jsx
│   ├── charts/         BalanceTrendChart.jsx, SpendingPieChart.jsx
│   ├── transactions/   TransactionsTable.jsx, TransactionModal.jsx
│   └── insights/       InsightsSection.jsx
├── pages/              DashboardPage, TransactionsPage, InsightsPage
├── store/              useStore.js (Zustand)
├── data/               transactions.js (mock data + constants)
└── utils/              helpers.js (formatters, chart data)
```

## State Management

Zustand is used with the `persist` middleware. The store holds:
- `transactions[]` — all transaction records
- `role` — 'viewer' | 'admin'
- `filters` — search, category, type, sortBy, sortDir, dateRange

Selectors (`getFilteredTransactions`, `getSummary`) live inside the store and are called directly from components — no prop drilling.

## RBAC Approach

Role is stored in global state. Components read `role` from the store and conditionally render admin controls. The actions column in the table, the Add button, and Edit/Delete buttons are not rendered at all for Viewer — they are not present in the DOM.
