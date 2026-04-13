import { Transaction, formatCurrency, CATEGORY_COLORS } from "@/lib/storage";
import { Trash2, TrendingUp, TrendingDown } from "lucide-react";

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
  if (transactions.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        No transactions yet
      </div>
    );
  }

  const sorted = [...transactions].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  return (
    <div className="space-y-2">
      {sorted.map((t) => (
        <div
          key={t.id}
          data-testid={`transaction-${t.id}`}
          className="flex items-center gap-3 p-3 bg-card rounded-xl border border-card-border group"
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              backgroundColor:
                t.type === "income"
                  ? "#10b98120"
                  : t.category
                  ? `${CATEGORY_COLORS[t.category]}20`
                  : "#ef444420",
            }}
          >
            {t.type === "income" ? (
              <TrendingUp
                size={16}
                className="text-emerald-500"
              />
            ) : (
              <TrendingDown
                size={16}
                style={{
                  color:
                    t.category
                      ? CATEGORY_COLORS[t.category]
                      : "#ef4444",
                }}
              />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm truncate">{t.description}</div>
            <div className="flex items-center gap-2 mt-0.5">
              {t.category && (
                <span
                  className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                  style={{
                    backgroundColor: `${CATEGORY_COLORS[t.category]}15`,
                    color: CATEGORY_COLORS[t.category],
                  }}
                >
                  {t.category}
                </span>
              )}
              {showDate && (
                <span className="text-xs text-muted-foreground">{t.date}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`font-semibold text-sm ${
                t.type === "income" ? "text-emerald-500" : "text-destructive"
              }`}
            >
              {t.type === "income" ? "+" : "-"}
              {formatCurrency(t.amount)}
            </span>
            <button
              data-testid={`btn-delete-${t.id}`}
              onClick={() => onDelete(t.id)}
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
