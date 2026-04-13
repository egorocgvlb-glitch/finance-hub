import { Budget, formatCurrency, Transaction } from "@/lib/storage";
import { AlertTriangle, CheckCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { LOCALE_MAP } from "@/lib/i18n";

interface BudgetCardProps {
  budget: Budget;
  transactions: Transaction[];
  month: number;
  year: number;
}

export function BudgetCard({ budget, transactions, month, year }: BudgetCardProps) {
  const { t, language } = useLanguage();
  const monthStr = String(month + 1).padStart(2, "0");
  const prefix = `${year}-${monthStr}`;

  const totalSpent = transactions
    .filter((tr) => tr.type === "expense" && tr.date.startsWith(prefix))
    .reduce((sum, tr) => sum + tr.amount, 0);

  if (budget.monthly <= 0) {
    return (
      <div
        data-testid="budget-card"
        className="bg-card rounded-2xl border border-card-border shadow-sm p-4"
      >
        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
          {t.monthlyBudget}
        </div>
        <div className="text-sm text-muted-foreground">{t.noBudgetSet}</div>
      </div>
    );
  }

  const percent = Math.min((totalSpent / budget.monthly) * 100, 100);
  const remaining = Math.max(budget.monthly - totalSpent, 0);
  const isOver = totalSpent > budget.monthly;
  const isWarning = percent >= 80 && !isOver;

  const locale = LOCALE_MAP[language];
  const monthLabel = new Date(year, month).toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });

  return (
    <div
      data-testid="budget-card"
      className="bg-card rounded-2xl border border-card-border shadow-sm p-4"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
            {t.monthlyBudget}
          </div>
          <div className="font-semibold text-sm">{monthLabel}</div>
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
            {t.ofAmount(formatCurrency(budget.monthly))}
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
          <span>{t.percentUsed(Math.round(percent))}</span>
          {isOver ? (
            <span className="text-destructive font-medium">
              {t.overBudget(formatCurrency(totalSpent - budget.monthly))}
            </span>
          ) : (
            <span>{t.leftBudget(formatCurrency(remaining))}</span>
          )}
        </div>
      </div>
    </div>
  );
}
