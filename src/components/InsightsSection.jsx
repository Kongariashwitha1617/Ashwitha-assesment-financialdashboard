import { useFinance } from "../context/FinanceContext.jsx";

function formatMoney(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function InsightsSection() {
  const { insights, summary } = useFinance();
  const { highestCategory, monthly, savingsRate, transactionCount } = insights;

  const cards = [];

  if (highestCategory) {
    cards.push({
      title: "Highest spending category",
      body: (
        <>
          <span className="font-semibold text-slate-900 dark:text-white">
            {highestCategory.name}
          </span>{" "}
          leads expenses at{" "}
          <span className="font-medium text-teal-600 dark:text-teal-400">
            {formatMoney(highestCategory.value)}
          </span>{" "}
          total in the current dataset.
        </>
      ),
    });
  } else {
    cards.push({
      title: "Highest spending category",
      body: "No expense transactions yet — add expenses to see a leader.",
    });
  }

  const { current, previous, expenseDelta } = monthly;
  cards.push({
    title: "Monthly comparison",
    body: (
      <>
        <strong className="text-slate-900 dark:text-white">
          {current.label}
        </strong>
        : expenses {formatMoney(current.expenses)}, income{" "}
        {formatMoney(current.income)}, net {formatMoney(current.net)}.
        <br />
        <span className="mt-1 block text-slate-600 dark:text-slate-300">
          vs {previous.label}: expenses {formatMoney(previous.expenses)}.
          {expenseDelta !== null && (
            <>
              {" "}
              Month-over-month expense change:{" "}
              <span
                className={
                  expenseDelta > 0
                    ? "font-medium text-rose-600 dark:text-rose-400"
                    : expenseDelta < 0
                      ? "font-medium text-emerald-600 dark:text-emerald-400"
                      : ""
                }
              >
                {expenseDelta > 0 ? "+" : ""}
                {expenseDelta.toFixed(1)}%
              </span>
              .
            </>
          )}
        </span>
      </>
    ),
  });

  cards.push({
    title: "Savings signal",
    body: (
      <>
        With all recorded income at {formatMoney(summary.income)} and expenses
        at {formatMoney(summary.expenses)}, the implied savings rate is about{" "}
        <span className="font-semibold text-slate-900 dark:text-white">
          {savingsRate.toFixed(1)}%
        </span>{" "}
        of income (positive means you are spending less than you earn in this
        mock set).
      </>
    ),
  });

  cards.push({
    title: "Activity",
    body: (
      <>
        You have{" "}
        <strong className="text-slate-900 dark:text-white">
          {transactionCount}
        </strong>{" "}
        transactions on record. Use filters in the table to focus on a slice
        of your history.
      </>
    ),
  });

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-900 sm:p-5">
      <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
        Insights
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Quick takeaways derived from your current transaction list.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <li
            key={c.title}
            className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
              {c.title}
            </p>
            <p className="mt-2">{c.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
