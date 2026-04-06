import { DashboardOverview } from "./components/DashboardOverview.jsx";
import { Header } from "./components/Header.jsx";
import { InsightsSection } from "./components/InsightsSection.jsx";
import { TransactionsSection } from "./components/TransactionsSection.jsx";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <DashboardOverview />
        <TransactionsSection />
        <InsightsSection />
      </main>
      <footer className="border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        Demo dashboard — mock data and simulated roles for evaluation.
      </footer>
    </div>
  );
}
