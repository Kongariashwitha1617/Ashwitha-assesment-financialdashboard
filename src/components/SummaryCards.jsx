import { useFinance } from "../context/FinanceContext.jsx";

function formatMoney(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function SummaryCards() {
  const { summary } = useFinance();
  const cards = [
    {
      label: "Total balance",
      value: formatMoney(summary.balance),
      hint: "Income minus expenses (all time)",
      accent: "from-teal-500 to-emerald-600",
      text: "text-white",
    },
    {
      label: "Income",
      value: formatMoney(summary.income),
      hint: "Recorded inflows",
      accent: "from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-800/80",
      text: "text-slate-900 dark:text-white",
    },
    {
      label: "Expenses",
      value: formatMoney(summary.expenses),
      hint: "Recorded outflows",
      accent: "from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-800/80",
      text: "text-slate-900 dark:text-white",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <div
          key={c.label}
          className={`relative overflow-hidden rounded-2xl bg-gradient-to-br p-5 shadow-sm ring-1 ring-slate-900/5 transition-shadow duration-200 hover:shadow-md dark:ring-white/10 ${c.accent}`}
        >
          <p
            className={`text-sm font-medium opacity-80 ${c.text} ${
              c.label === "Total balance" ? "" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {c.label}
          </p>
          <p className={`mt-2 font-display text-2xl font-semibold ${c.text}`}>
            {c.value}
          </p>
          <p
            className={`mt-1 text-xs ${
              c.label === "Total balance"
                ? "text-white/80"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {c.hint}
          </p>
        </div>
      ))}
    </div>
  );
}
