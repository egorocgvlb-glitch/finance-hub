import { Budget, formatCurrency, Transaction } from "@/lib/storage";
import { AlertTriangle, CheckCircle } from "lucide-react";

interface BudgetCardProps {
  budget: Budget;
  transactions: Transaction[];
  month: number;
  year: number;
}

export function BudgetCard({ budget, transactions, month, year }: BudgetCardProps) {
  const monthStr = String(month + 1).padStart(2, "0");
  const prefix = `${year}-${monthStr}`;

  const totalSpent = transactions
    .filter((t) => t.type === "expense" && t.date.startsWith(prefix))
    .reduce((sum, t) => sum + t.amount, 0);

  if (budget.monthly <= 0) {
    return (
      <div
        data-testid="budget-card"
        className="bg-card rounded-2xl border border-card-border shadow-sm p-4"
      >
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
          Monthly Budget
        </div>
        <div className="text-sm text-muted-foreground">
          No budget set. Tap settings to add one.
        </div>
      </div>
    );
  }

  const percent = Math.min((totalSpent / budget.monthly) * 100, 100);
  const remaining = Math.max(budget.monthly - totalSpent, 0);
  const isOver = totalSpent > budget.monthly;
  const isWarning = percent >= 80 && !isOver;

  return (
    <div
      data-testid="budget-card"
      className="bg-card rounded-2xl border border-card-border shadow-sm p-4"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
            Monthly Budget
          </div>
          <div className="font-semibold text-sm">
            {new Date(year, month).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </div>
        </div>
        {isOver ? (
          <AlertTriangle size={18} className="text-destructive mt-0.5" />
        ) : isWarning ? (
          <AlertTriangle size={18} className="text-yellow-500 mt-0.5" />
        ) : (
          <CheckCircle size={18} className="text-emerald-500 mt-0.5" />
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-baseline">
          <span
            data-testid="budget-spent"
            className={`text-xl font-bold ${isOver ? "text-destructive" : isWarning ? "text-yellow-600 dark:text-yellow-400" : "text-foreground"}`}
          >
            {formatCurrency(totalSpent)}
          </span>
          <span className="text-sm text-muted-foreground">
            of {formatCurrency(budget.monthly)}
          </span>
        </div>

        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            data-testid="budget-progress-bar"
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${percent}%`,
              background: isOver
                ? "linear-gradient(90deg, #ef4444, #f87171)"
                : isWarning
                ? "linear-gradient(90deg, #eab308, #fbbf24)"
                : "linear-gradient(90deg, #10b981, #34d399)",
            }}
          />
        </div>

        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{Math.round(percent)}% used</span>
          {isOver ? (
            <span className="text-destructive font-medium">
              {formatCurrency(totalSpent - budget.monthly)} over
            </span>
          ) : (
            <span>{formatCurrency(remaining)} left</span>
          )}
        </div>
      </div>
    </div>
  );
}
