import { useState } from "react";
import { useTransactions } from "@/hooks/useTransactions";
import { SpendingPieChart } from "@/components/SpendingPieChart";
import { formatCurrency, toDateString } from "@/lib/storage";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

function getMonthRange(year: number, month: number) {
  const start = `${year}-${String(month + 1).padStart(2, "0")}-01`;
  const end = `${year}-${String(month + 1).padStart(2, "0")}-${new Date(year, month + 1, 0).getDate().toString().padStart(2, "0")}`;
  return { start, end };
}

export default function InsightsPage() {
  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());

  const { transactions } = useTransactions();

  const { start, end } = getMonthRange(selectedYear, selectedMonth);
  const monthTransactions = transactions.filter(
    (t) => t.date >= start && t.date <= end
  );

  const totalIncome = monthTransactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const totalExpense = monthTransactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
  const net = totalIncome - totalExpense;

  const prevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear((y) => y - 1);
    } else {
      setSelectedMonth((m) => m - 1);
    }
  };
  const nextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear((y) => y + 1);
    } else {
      setSelectedMonth((m) => m + 1);
    }
  };

  const monthLabel = new Date(selectedYear, selectedMonth).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  );

  const isFuture =
    selectedYear > today.getFullYear() ||
    (selectedYear === today.getFullYear() && selectedMonth > today.getMonth());

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto pb-24">
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
          <h1 className="text-lg font-bold">Insights</h1>
        </div>

        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between bg-card rounded-2xl border border-card-border p-3">
            <button
              onClick={prevMonth}
              data-testid="btn-prev-month-insights"
              className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            >
              ←
            </button>
            <span className="font-semibold text-sm">{monthLabel}</span>
            <button
              onClick={nextMonth}
              data-testid="btn-next-month-insights"
              disabled={isFuture}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground disabled:opacity-30"
            >
              →
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl border border-emerald-200 dark:border-emerald-500/20 p-3">
              <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 mb-1.5">
                <TrendingUp size={13} />
                <span className="text-xs font-medium">Income</span>
              </div>
              <div
                data-testid="insights-total-income"
                className="text-base font-bold text-emerald-600 dark:text-emerald-400"
              >
                {formatCurrency(totalIncome)}
              </div>
            </div>
            <div className="bg-red-50 dark:bg-red-500/10 rounded-2xl border border-red-200 dark:border-red-500/20 p-3">
              <div className="flex items-center gap-1 text-red-500 mb-1.5">
                <TrendingDown size={13} />
                <span className="text-xs font-medium">Spent</span>
              </div>
              <div
                data-testid="insights-total-expense"
                className="text-base font-bold text-red-500"
              >
                {formatCurrency(totalExpense)}
              </div>
            </div>
            <div
              className={`rounded-2xl border p-3 ${
                net >= 0
                  ? "bg-primary/5 border-primary/20"
                  : "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20"
              }`}
            >
              <div className={`flex items-center gap-1 mb-1.5 ${net >= 0 ? "text-primary" : "text-red-500"}`}>
                <DollarSign size={13} />
                <span className="text-xs font-medium">Net</span>
              </div>
              <div
                data-testid="insights-net"
                className={`text-base font-bold ${net >= 0 ? "text-primary" : "text-red-500"}`}
              >
                {net >= 0 ? "+" : ""}{formatCurrency(net)}
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-card-border shadow-sm p-4">
            <h2 className="font-semibold text-sm mb-4">Spending by Category</h2>
            <SpendingPieChart transactions={monthTransactions} />
          </div>

          {monthTransactions.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No transactions for this month
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
