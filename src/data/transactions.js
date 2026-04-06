import { subDays, subMonths, format } from 'date-fns';

const merchants = {
  Food:          ['Swiggy', 'Zomato', 'BigBasket', 'DMart', "McDonald's", "Domino's", 'Starbucks'],
  Transport:     ['Ola', 'Uber', 'IRCTC', 'Indian Oil', 'MakeMyTrip', 'RedBus'],
  Bills:         ['Airtel', 'Netflix', 'Amazon Prime', 'Electricity Board', 'Jio', 'BSNL'],
  Entertainment: ['BookMyShow', 'PVR Cinemas', 'Spotify', 'YouTube Premium', 'Steam'],
  Health:        ['Apollo Pharmacy', 'Netmeds', 'MedPlus', 'Cult.fit', 'PharmEasy'],
  Shopping:      ['Flipkart', 'Amazon', 'Myntra', 'Ajio', 'Nykaa', 'Meesho'],
};

const INCOME_SOURCES = [
  { description: 'Monthly Salary',   amount: 85000 },
  { description: 'Freelance Payment', amount: 15000 },
  { description: 'Dividend Credit',  amount: 3200  },
  { description: 'Bonus Credit',     amount: 20000 },
];

let _id = 1;
const uid = () => `txn_${_id++}`;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rand = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;

export function generateMockTransactions() {
  const txns = [];
  const now  = new Date();
  const cats = Object.keys(merchants);

  for (let mo = 0; mo < 3; mo++) {
    const base = subMonths(now, mo);

    // salary on 1st
    txns.push({
      id: uid(), date: format(new Date(base.getFullYear(), base.getMonth(), 1), 'yyyy-MM-dd'),
      description: 'Monthly Salary', category: 'Income', type: 'income',
      amount: 85000 + rand(-3000, 3000),
    });

    // occasional extra income
    if (rand(0, 1)) {
      const src = INCOME_SOURCES[rand(1, INCOME_SOURCES.length - 1)];
      txns.push({
        id: uid(), date: format(subDays(base, rand(5, 20)), 'yyyy-MM-dd'),
        description: src.description, category: 'Income', type: 'income', amount: src.amount,
      });
    }

    // daily expenses
    for (let d = 0; d < 28; d++) {
      if (rand(0, 2) === 0) continue;
      const day = format(subDays(base, d), 'yyyy-MM-dd');
      const n   = rand(1, 3);
      for (let i = 0; i < n; i++) {
        const cat = pick(cats);
        txns.push({
          id: uid(), date: day,
          description: pick(merchants[cat]), category: cat, type: 'expense',
          amount: rand(100, 1200),
        });
      }
    }
  }

  return txns.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const CATEGORY_COLORS = {
  Food:          '#E8593C',
  Transport:     '#378ADD',
  Bills:         '#BA7517',
  Entertainment: '#8B5CF6',
  Health:        '#1D9E75',
  Shopping:      '#D4537E',
  Income:        '#639922',
};

export const CATEGORY_EMOJI = {
  Food:          '🍔',
  Transport:     '🚗',
  Bills:         '📋',
  Entertainment: '🎬',
  Health:        '💊',
  Shopping:      '🛍️',
  Income:        '💰',
};

export const BUDGET_LIMITS = {
  Food:          12000,
  Transport:     6000,
  Bills:         8000,
  Entertainment: 4000,
  Health:        5000,
  Shopping:      10000,
};

export const ALL_CATEGORIES = [...Object.keys(merchants), 'Income'];
