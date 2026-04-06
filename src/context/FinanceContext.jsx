import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createTransaction as apiCreateTransaction,
  listTransactions,
  patchTransaction as apiPatchTransaction,
  removeTransaction as apiRemoveTransaction,
} from "../api/transactionsApi.js";
import { loadPersisted, savePersisted } from "../lib/financeStorage.js";

const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const persisted = loadPersisted();
  const [transactions, setTransactions] = useState(persisted.transactions);
  const [role, setRole] = useState(persisted.role);
  const [darkMode, setDarkMode] = useState(persisted.darkMode);

  const [filterCategory, setFilterCategory] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");

  const [balanceTrendLoading] = useState(false);
  const [refreshTransactionsBusy, setRefreshTransactionsBusy] = useState(false);

  useEffect(() => {
    savePersisted({ transactions, role, darkMode });
  }, [transactions, role, darkMode]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const addTransaction = useCallback((tx) => {
    const row = { ...tx, id: tx.id || `t-${Date.now()}` };
    setTransactions((prev) => [row, ...prev.filter((t) => t.id !== row.id)]);
    void apiCreateTransaction(row);
  }, []);

  const updateTransaction = useCallback((id, patch) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
    );
    void apiPatchTransaction(id, patch);
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    void apiRemoveTransaction(id);
  }, []);

  const refreshTransactionsFromApi = useCallback(() => {
    setRefreshTransactionsBusy(true);
    return listTransactions()
      .then((txs) => setTransactions(txs))
      .finally(() => setRefreshTransactionsBusy(false));
  }, []);

  const summary = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  const spendingByCategory = useMemo(() => {
    const map = new Map();
    for (const t of transactions) {
      if (t.type !== "expense") continue;
      map.set(t.category, (map.get(t.category) || 0) + t.amount);
    }
    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let list = [...transactions];
    if (filterCategory !== "all") {
      list = list.filter((t) => t.category === filterCategory);
    }
    if (filterType !== "all") {
      list = list.filter((t) => t.type === filterType);
    }
    if (filterDateFrom) {
      list = list.filter((t) => t.date >= filterDateFrom);
    }
    if (filterDateTo) {
      list = list.filter((t) => t.date <= filterDateTo);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.category.toLowerCase().includes(q) ||
          (t.note && t.note.toLowerCase().includes(q)) ||
          t.amount.toString().includes(q)
      );
    }
    const [key, dir] = sortBy.split("-");
    list.sort((a, b) => {
      let cmp = 0;
      if (key === "date") {
        cmp = a.date.localeCompare(b.date);
      } else if (key === "amount") {
        cmp = a.amount - b.amount;
      } else if (key === "category") {
        cmp = a.category.localeCompare(b.category);
      }
      return dir === "desc" ? -cmp : cmp;
    });
    return list;
  }, [
    transactions,
    filterCategory,
    filterType,
    filterDateFrom,
    filterDateTo,
    searchQuery,
    sortBy,
  ]);

  const insights = useMemo(() => {
    const highest =
      spendingByCategory.length > 0 ? spendingByCategory[0] : null;

    const byMonth = (label, pred) => {
      const inc = transactions
        .filter((t) => t.type === "income" && pred(t.date))
        .reduce((s, t) => s + t.amount, 0);
      const exp = transactions
        .filter((t) => t.type === "expense" && pred(t.date))
        .reduce((s, t) => s + t.amount, 0);
      return { label, income: inc, expenses: exp, net: inc - exp };
    };

    const march = byMonth("March 2026", (d) => d.startsWith("2026-03"));
    const feb = byMonth("February 2026", (d) => d.startsWith("2026-02"));

    const expenseDelta =
      feb.expenses > 0
        ? ((march.expenses - feb.expenses) / feb.expenses) * 100
        : null;

    const savingsRate =
      summary.income > 0
        ? ((summary.income - summary.expenses) / summary.income) * 100
        : 0;

    return {
      highestCategory: highest,
      monthly: { current: march, previous: feb, expenseDelta },
      savingsRate,
      transactionCount: transactions.length,
    };
  }, [transactions, spendingByCategory, summary]);

  const balanceTrend = useMemo(() => {
    if (!transactions.length) return [];

    const monthlyNet = new Map();
    for (const t of transactions) {
      if (!t?.date || typeof t.amount !== "number") continue;
      const monthKey = t.date.slice(0, 7);
      const signedAmount = t.type === "income" ? t.amount : -t.amount;
      monthlyNet.set(monthKey, (monthlyNet.get(monthKey) || 0) + signedAmount);
    }

    const orderedMonths = Array.from(monthlyNet.keys()).sort((a, b) =>
      a.localeCompare(b)
    );

    let runningBalance = 0;
    return orderedMonths.map((monthKey) => {
      runningBalance += monthlyNet.get(monthKey) || 0;
      const [year, month] = monthKey.split("-");
      const label = new Date(
        Number(year),
        Number(month) - 1,
        1
      ).toLocaleString("en-US", { month: "short" });
      return { month: label, balance: Number(runningBalance.toFixed(2)) };
    });
  }, [transactions]);

  const value = useMemo(
    () => ({
      transactions,
      setTransactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      role,
      setRole,
      isAdmin: role === "admin",
      darkMode,
      setDarkMode,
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
      summary,
      spendingByCategory,
      filteredTransactions,
      insights,
      balanceTrend,
      balanceTrendLoading,
      refreshTransactionsFromApi,
      refreshTransactionsBusy,
      exportJson: () =>
        JSON.stringify(
          { exportedAt: new Date().toISOString(), transactions },
          null,
          2
        ),
      exportCsv: () => {
        const headers = ["date", "amount", "category", "type", "note"];
        const rows = transactions.map((t) =>
          headers
            .map((h) => {
              const v = t[h] ?? "";
              const s = String(v).replace(/"/g, '""');
              return `"${s}"`;
            })
            .join(",")
        );
        return [headers.join(","), ...rows].join("\n");
      },
    }),
    [
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      role,
      darkMode,
      filterCategory,
      filterType,
      filterDateFrom,
      filterDateTo,
      searchQuery,
      sortBy,
      summary,
      spendingByCategory,
      filteredTransactions,
      insights,
      balanceTrend,
      balanceTrendLoading,
      refreshTransactionsFromApi,
      refreshTransactionsBusy,
    ]
  );

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used within FinanceProvider");
  return ctx;
}
