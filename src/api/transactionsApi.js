/**
 * Mock finance API with simulated latency and HTTP-style reads.
 * Writes are idempotent and use the same data shape already persisted by the UI.
 */
import { balanceTrendSeed } from "../data/mockData.js";
import { loadPersisted, savePersisted } from "../lib/financeStorage.js";

const MOCK_DELAY_MS = 280;
const MOCK_DELAY_SHORT_MS = 200;

function delay(ms = MOCK_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** @param {unknown} data */
function stableStringify(data) {
  return JSON.stringify(data);
}

/**
 * GET /api/transactions — reads transactions from the same persisted snapshot used by the app.
 */
export async function listTransactions() {
  await delay();
  return loadPersisted().transactions;
}

/**
 * POST /api/transactions — idempotent create (upsert by id).
 */
export async function createTransaction(tx) {
  await delay(MOCK_DELAY_SHORT_MS);
  const s = loadPersisted();
  const row = { ...tx, id: tx.id || `t-${Date.now()}` };
  const without = s.transactions.filter((t) => t.id !== row.id);
  savePersisted({ ...s, transactions: [row, ...without] });
  return row;
}

/**
 * PATCH /api/transactions/:id
 */
export async function patchTransaction(id, patch) {
  await delay(MOCK_DELAY_SHORT_MS);
  const s = loadPersisted();
  let updated = null;
  const next = s.transactions.map((t) => {
    if (t.id !== id) return t;
    updated = { ...t, ...patch };
    return updated;
  });
  if (updated) savePersisted({ ...s, transactions: next });
  return updated;
}

/**
 * DELETE /api/transactions/:id
 */
export async function removeTransaction(id) {
  await delay(MOCK_DELAY_SHORT_MS);
  const s = loadPersisted();
  savePersisted({
    ...s,
    transactions: s.transactions.filter((t) => t.id !== id),
  });
}

/**
 * GET /mock/balance-trend.json — reads a static asset via fetch, then falls back to in-app seed data.
 */
export async function fetchBalanceTrendRemote() {
  await delay(MOCK_DELAY_SHORT_MS);
  try {
    const res = await fetch("/mock/balance-trend.json", { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (Array.isArray(data) && data.length) return data;
  } catch {
    /* use seed */
  }
  return balanceTrendSeed;
}

export function balanceTrendEquals(a, b) {
  return stableStringify(a) === stableStringify(b);
}
