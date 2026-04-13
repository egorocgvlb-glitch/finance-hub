import { Transaction, formatCurrency, CATEGORY_COLORS } from "@/lib/storage";
import { Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  showDate?: boolean;
}

export function TransactionList({
  transactions,
  onDelete,
  showDate = false,
}: TransactionListProps) {
  const { t } = useLanguage();

  if (transactions.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        {t.noTransactions}
      </div>
    );
  }

  const sorted = [...transactions].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  return (
    <div className="space-y-2">
      {sorted.map((tr) => (
        <div
          key={tr.id}
          data-testid={`transaction-${tr.id}`}
          className="flex items-center gap-3 p-3 bg-card rounded-xl border border-card-border group"
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              backgroundColor:
                tr.type === "income"
                  ? "#10b98120"
                  : tr.category
                  ? `${CATEGORY_COLORS[tr.category]}20`
                  : "#ef444420",
            }}
          >
            {tr.type === "income" ? (
              <TrendingUp size={16} className="text-emerald-500" />
            ) : (
              <TrendingDown
                size={16}
                style={{
                  color: tr.category ? CATEGORY_COLORS[tr.category] : "#ef4444",
                }}
              />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm truncate">{tr.description}</div>
            <div className="flex items-center gap-2 mt-0.5">
              {tr.category && (
                <span
                  className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                  style={{
                    backgroundColor: `${CATEGORY_COLORS[tr.category]}15`,
                    color: CATEGORY_COLORS[tr.category],
                  }}
                >
                  {t.categories[tr.category] ?? tr.category}
                </span>
              )}
              {showDate && (
                <span className="text-xs text-muted-foreground">{tr.date}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`font-semibold text-sm ${
                tr.type === "income" ? "text-emerald-500" : "text-destructive"
              }`}
            >
              {tr.type === "income" ? "+" : "-"}
              {formatCurrency(tr.amount)}
            </span>
            <button
              data-testid={`btn-delete-${tr.id}`}
              onClick={() => onDelete(tr.id)}
              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
