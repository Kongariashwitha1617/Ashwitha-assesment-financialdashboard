# Finance Dashboard UI

A simple React dashboard for tracking finances with summary cards, trend and category charts, a filterable transactions table, role-based UI (Viewer vs Admin), and an insights panel. State is managed with React Context, with optional **localStorage** persistence and a **dark mode** toggle.

## Tech stack

- **React 18** + **Vite**
- **Tailwind CSS** for layout and theming
- **Recharts** for the balance trend (area) and spending breakdown (donut)

## Prerequisites

- **Node.js** 18+ (LTS recommended) and **npm** (comes with Node)

## Install dependencies

From the project root:

```bash
npm install
```

This installs:

| Package            | Role                          |
|--------------------|-------------------------------|
| `react`, `react-dom` | UI                            |
| `recharts`         | Charts                        |
| `vite`             | Dev server and production build |
| `@vitejs/plugin-react` | JSX in Vite                |
| `tailwindcss`, `postcss`, `autoprefixer` | Styling pipeline |

## Run the app

**Development** (hot reload):

```bash
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

**Production build** (optional):

```bash
npm run build
npm run preview
```

## Features (assignment mapping)

1. **Dashboard overview** — Total balance, income, and expenses; plus a balance **trend** chart and **spending by category** pie chart.
2. **Transactions** — Date, amount, category, type, and note; with **search**, **category/type filters**, **date range**, and **sort**; includes empty states for no data or no matches.
3. **Role-based UI** — **Viewer** is read-only (no add/edit/delete or export). **Admin** can add/edit/delete transactions and export **CSV/JSON**.
4. **Insights** — Highest spending category, month-over-month expense comparison (using mock months), savings rate vs income, and activity count.
5. **State** — `FinanceContext` manages transactions, filters, sort, role, and dark mode, and persists state under `finance-dashboard-state-v1` in **localStorage**.

### Mock API layer

- **`src/api/transactionsApi.js`** — Async helpers with simulated latency: `listTransactions`, `createTransaction`, `patchTransaction`, and `removeTransaction`.
- The UI still updates **immediately** on add/edit/delete. The mock API runs right after and writes an **idempotent** snapshot to the same **localStorage** key, so behavior stays consistent.
- **Refresh data** in the header re-runs `listTransactions()` (a delayed read from storage) to demonstrate a GET-style flow.

### Optional polish

- Light **CSS transitions** on cards, table rows, and modal open.
- **Date range** filters on the transactions table (inclusive `from` / `to` on ISO date strings).

## Project structure

```
public/mock/
  balance-trend.json      # Served as static JSON for the trend chart fetch
src/
  App.jsx
  main.jsx
  index.css
  api/
    transactionsApi.js    # Mock API (delay + fetch + storage sync)
  lib/
    financeStorage.js     # localStorage read/write (shared with API)
  context/
    FinanceContext.jsx
  data/
    mockData.js
  components/
    ...
```

## Assumptions

- Currency is **USD** for display only.
- Balance **trend** is computed from transaction dates as a month-by-month running balance.
- **RBAC** is simulated on the client only; there is no backend.
