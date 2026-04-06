import { initialTransactions } from "../data/mockData.js";

export const STORAGE_KEY = "finance-dashboard-state-v1";

/** @typedef {'viewer' | 'admin'} Role */

export function defaultPersisted() {
  return {
    transactions: initialTransactions,
    /** @type {Role} */
    role: "viewer",
    darkMode: false,
  };
}

export function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPersisted();
    const parsed = JSON.parse(raw);
    return {
      transactions: Array.isArray(parsed.transactions)
        ? parsed.transactions
        : initialTransactions,
      role: parsed.role === "admin" ? "admin" : "viewer",
      darkMode: Boolean(parsed.darkMode),
    };
  } catch {
    return defaultPersisted();
  }
}

export function savePersisted(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* ignore quota */
  }
}
