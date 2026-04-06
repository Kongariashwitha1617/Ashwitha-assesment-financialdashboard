import { useFinance } from "../context/FinanceContext.jsx";

export function Header() {
  const {
    darkMode,
    setDarkMode,
    role,
    setRole,
    isAdmin,
    exportCsv,
    exportJson,
    refreshTransactionsFromApi,
    refreshTransactionsBusy,
  } = useFinance();

  const download = (filename, content, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur-md transition-colors duration-200 dark:border-slate-700/80 dark:bg-slate-900/80 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <div>
        <p className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Finance Dashboard
        </p>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Track balances, spending, and activity at a glance.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="hidden sm:inline">Role</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="viewer">Viewer (read-only)</option>
            <option value="admin">Admin (edit)</option>
          </select>
        </label>
        <button
          type="button"
          disabled={refreshTransactionsBusy}
          onClick={() => refreshTransactionsFromApi()}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          title="Re-load transactions via mock API (same source as local storage)"
        >
          {refreshTransactionsBusy ? "Refreshing…" : "Refresh data"}
        </button>
        {isAdmin && (
          <div className="flex gap-1 rounded-lg border border-slate-200 p-0.5 dark:border-slate-600">
            <button
              type="button"
              onClick={() =>
                download(
                  "transactions.csv",
                  exportCsv(),
                  "text/csv;charset=utf-8"
                )
              }
              className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              CSV
            </button>
            <button
              type="button"
              onClick={() =>
                download(
                  "transactions.json",
                  exportJson(),
                  "application/json"
                )
              }
              className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              JSON
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => setDarkMode((d) => !d)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors duration-200 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          aria-label="Toggle dark mode"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}
