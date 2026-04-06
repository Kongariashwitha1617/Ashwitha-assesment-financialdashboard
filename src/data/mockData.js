/** @typedef {{ id: string; date: string; amount: number; category: string; type: 'income' | 'expense'; note?: string }} Transaction */

/** @type {Transaction[]} */
export const initialTransactions = [
  {
    id: "t1",
    date: "2026-03-28",
    amount: 4200,
    category: "Salary",
    type: "income",
    note: "Monthly payroll",
  },
  {
    id: "t2",
    date: "2026-03-27",
    amount: 89.5,
    category: "Groceries",
    type: "expense",
    note: "Weekly shop",
  },
  {
    id: "t3",
    date: "2026-03-25",
    amount: 45,
    category: "Transport",
    type: "expense",
  },
  {
    id: "t4",
    date: "2026-03-22",
    amount: 120,
    category: "Utilities",
    type: "expense",
    note: "Electricity",
  },
  {
    id: "t5",
    date: "2026-03-20",
    amount: 350,
    category: "Freelance",
    type: "income",
  },
  {
    id: "t6",
    date: "2026-03-18",
    amount: 64.99,
    category: "Entertainment",
    type: "expense",
  },
  {
    id: "t7",
    date: "2026-03-15",
    amount: 210,
    category: "Shopping",
    type: "expense",
  },
  {
    id: "t8",
    date: "2026-03-12",
    amount: 55,
    category: "Health",
    type: "expense",
  },
  {
    id: "t9",
    date: "2026-03-10",
    amount: 180,
    category: "Dining",
    type: "expense",
  },
  {
    id: "t10",
    date: "2026-03-08",
    amount: 25,
    category: "Transport",
    type: "expense",
  },
  {
    id: "t11",
    date: "2026-03-05",
    amount: 95,
    category: "Groceries",
    type: "expense",
  },
  {
    id: "t12",
    date: "2026-03-01",
    amount: 4200,
    category: "Salary",
    type: "income",
  },
  {
    id: "t13",
    date: "2026-02-26",
    amount: 310,
    category: "Shopping",
    type: "expense",
  },
  {
    id: "t14",
    date: "2026-02-20",
    amount: 142,
    category: "Utilities",
    type: "expense",
  },
  {
    id: "t15",
    date: "2026-02-14",
    amount: 72,
    category: "Dining",
    type: "expense",
  },
];

/** Mock month-end balance points used by the trend chart. */
export const balanceTrendSeed = [
  { month: "Oct", balance: 8200 },
  { month: "Nov", balance: 9100 },
  { month: "Dec", balance: 9800 },
  { month: "Jan", balance: 10400 },
  { month: "Feb", balance: 11120 },
  { month: "Mar", balance: 11850 },
];

export const CATEGORIES = [
  "Salary",
  "Freelance",
  "Groceries",
  "Transport",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Health",
  "Dining",
];
