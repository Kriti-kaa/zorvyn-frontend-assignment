import { format, subMonths } from 'date-fns';
import { CATEGORY_COLORS, BUDGET_LIMITS } from '../data/transactions';

export const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export const formatDate = (s) =>
  format(new Date(s), 'dd MMM yyyy');

export function getBalanceTrendData(transactions) {
  return Array.from({ length: 6 }, (_, i) => {
    const d    = subMonths(new Date(), 5 - i);
    const mo   = d.getMonth();
    const yr   = d.getFullYear();
    const txns = transactions.filter((t) => { const td = new Date(t.date); return td.getMonth()===mo && td.getFullYear()===yr; });
    const income   = txns.filter((t)=>t.type==='income' ).reduce((s,t)=>s+t.amount, 0);
    const expenses = txns.filter((t)=>t.type==='expense').reduce((s,t)=>s+t.amount, 0);
    return { month: format(d, 'MMM yy'), income, expenses, savings: income - expenses };
  });
}

export function getCategoryBreakdown(transactions, monthOffset = 0) {
  const d    = subMonths(new Date(), monthOffset);
  const mo   = d.getMonth();
  const yr   = d.getFullYear();
  const totals = {};
  transactions
    .filter((t) => { const td = new Date(t.date); return td.getMonth()===mo && td.getFullYear()===yr && t.type==='expense'; })
    .forEach((t) => { totals[t.category] = (totals[t.category] || 0) + t.amount; });
  return Object.entries(totals)
    .map(([name, value]) => ({ name, value, fill: CATEGORY_COLORS[name] || '#888' }))
    .sort((a, b) => b.value - a.value);
}

export function getMonthComparison(transactions) {
  const cats = Object.keys(BUDGET_LIMITS);
  const now  = new Date();
  const mo   = now.getMonth();
  const yr   = now.getFullYear();
  const pmo  = mo === 0 ? 11 : mo - 1;
  const pyr  = mo === 0 ? yr - 1 : yr;

  return cats.map((cat) => {
    const thisMonth = transactions.filter((t)=>{ const d=new Date(t.date); return d.getMonth()===mo && d.getFullYear()===yr  && t.category===cat && t.type==='expense'; }).reduce((s,t)=>s+t.amount,0);
    const lastMonth = transactions.filter((t)=>{ const d=new Date(t.date); return d.getMonth()===pmo && d.getFullYear()===pyr && t.category===cat && t.type==='expense'; }).reduce((s,t)=>s+t.amount,0);
    const change = lastMonth ? ((thisMonth - lastMonth) / lastMonth) * 100 : 0;
    return { category: cat, thisMonth, lastMonth, change, fill: CATEGORY_COLORS[cat] };
  });
}

export function getTopCategory(transactions) {
  return getCategoryBreakdown(transactions, 0)[0] || null;
}

export function getBudgetProgress(transactions) {
  const breakdown = getCategoryBreakdown(transactions, 0);
  return Object.entries(BUDGET_LIMITS).map(([cat, limit]) => {
    const spent = breakdown.find((b) => b.name === cat)?.value || 0;
    return { category: cat, spent, limit, pct: Math.min(100, (spent / limit) * 100), over: spent > limit, fill: CATEGORY_COLORS[cat] };
  });
}
