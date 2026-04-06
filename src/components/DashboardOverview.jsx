import { BalanceTrendChart } from "./BalanceTrendChart.jsx";
import { SpendingBreakdownChart } from "./SpendingBreakdownChart.jsx";
import { SummaryCards } from "./SummaryCards.jsx";

export function DashboardOverview() {
  return (
    <section className="space-y-6">
      <SummaryCards />
      <div className="grid gap-6 lg:grid-cols-2">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
    </section>
  );
}
