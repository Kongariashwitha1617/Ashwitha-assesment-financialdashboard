import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useFinance } from "../context/FinanceContext.jsx";

export function BalanceTrendChart() {
  const { balanceTrend, balanceTrendLoading } = useFinance();

  if (!balanceTrend.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-slate-200 text-sm text-slate-500 dark:border-slate-600 dark:text-slate-400">
        No trend data to display.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-900 sm:p-5">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Balance trend
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monthly running balance derived directly from transaction dates.
          </p>
        </div>
        {balanceTrendLoading && (
          <span className="text-xs font-medium text-teal-600 dark:text-teal-400">
            Syncing chart…
          </span>
        )}
      </div>
      <div className="h-64 w-full min-w-0 transition-opacity duration-300">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={balanceTrend}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d9488" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#0d9488" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-slate-200 dark:stroke-slate-700"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "currentColor" }}
              className="text-slate-500"
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "currentColor" }}
              className="text-slate-500"
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid rgb(226 232 240)",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.08)",
              }}
              formatter={(value) => [
                new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                }).format(value),
                "Balance",
              ]}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#0d9488"
              strokeWidth={2}
              fill="url(#balFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
