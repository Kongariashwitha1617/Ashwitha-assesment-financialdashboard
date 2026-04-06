import { useMemo, useState } from "react";
import { useFinance } from "../context/FinanceContext.jsx";
import { CATEGORIES } from "../data/mockData.js";
import { TransactionFormModal } from "./TransactionFormModal.jsx";

function formatMoney(n) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(n);
}

export function TransactionsSection() {
  const {
    filteredTransactions,
    transactions,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    filterDateFrom,
    setFilterDateFrom,
    filterDateTo,
    setFilterDateTo,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    isAdmin,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useFinance();

  const [addOpen, setAddOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);

  const categoryOptions = useMemo(() => {
    const set = new Set(CATEGORIES);
    for (const t of transactions) set.add(t.category);
    return ["all", ...Array.from(set).sort()];
  }, [transactions]);

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-900 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Transactions
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Filter by date range, sort, and search. Admins can add or edit rows.
          </p>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="shrink-0 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors duration-200 hover:bg-teal-700"
          >
            Add transaction
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
        <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7">
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Search
            <input
              type="search"
              placeholder="Category, note, amount…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 transition-colors dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            From date
            <input
              type="date"
              value={filterDateFrom}
              onChange={(e) => setFilterDateFrom(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            To date
            <input
              type="date"
              value={filterDateTo}
              onChange={(e) => setFilterDateTo(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Category
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            >
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c === "all" ? "All categories" : c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Type
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            Sort
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            >
              <option value="date-desc">Date (newest)</option>
              <option value="date-asc">Date (oldest)</option>
              <option value="amount-desc">Amount (high)</option>
              <option value="amount-asc">Amount (low)</option>
              <option value="category-asc">Category (A–Z)</option>
            </select>
          </label>
        </div>
        {(filterDateFrom || filterDateTo) && (
          <button
            type="button"
            onClick={() => {
              setFilterDateFrom("");
              setFilterDateTo("");
            }}
            className="shrink-0 text-sm font-medium text-teal-600 underline-offset-2 hover:underline dark:text-teal-400"
          >
            Clear dates
          </button>
        )}
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
        {transactions.length === 0 ? (
          <div className="px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            No transactions yet. Switch to{" "}
            <strong className="text-slate-700 dark:text-slate-200">Admin</strong>{" "}
            to add your first entry.
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            No transactions match your filters. Try clearing search, dates, or
            other filters.
          </div>
        ) : (
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="hidden px-4 py-3 md:table-cell">Note</th>
                {isAdmin && (
                  <th className="px-4 py-3 text-right">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredTransactions.map((t) => (
                <tr
                  key={t.id}
                  className="bg-white transition-colors duration-150 hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-slate-800/50"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-200">
                    {t.date}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">
                    {t.category}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        t.type === "income"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200"
                          : "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-medium tabular-nums ${
                      t.type === "income"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-slate-800 dark:text-slate-100"
                    }`}
                  >
                    {t.type === "income" ? "+" : "−"}
                    {formatMoney(t.amount)}
                  </td>
                  <td className="hidden max-w-xs truncate px-4 py-3 text-slate-500 dark:text-slate-400 md:table-cell">
                    {t.note || "—"}
                  </td>
                  {isAdmin && (
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setEditTx(t)}
                        className="mr-2 text-teal-600 hover:underline dark:text-teal-400"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            window.confirm(
                              "Delete this transaction permanently?"
                            )
                          )
                            deleteTransaction(t.id);
                        }}
                        className="text-rose-600 hover:underline dark:text-rose-400"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <TransactionFormModal
        open={addOpen}
        title="New transaction"
        onClose={() => setAddOpen(false)}
        onSubmit={(payload) => addTransaction(payload)}
      />
      <TransactionFormModal
        open={Boolean(editTx)}
        title="Edit transaction"
        initial={editTx}
        onClose={() => setEditTx(null)}
        onSubmit={(payload) => {
          const targetId = payload.id || editTx?.id;
          if (!targetId) return;
          updateTransaction(targetId, {
            date: payload.date,
            amount: payload.amount,
            category: payload.category,
            type: payload.type,
            note: payload.note,
          });
        }}
      />
    </section>
  );
}
