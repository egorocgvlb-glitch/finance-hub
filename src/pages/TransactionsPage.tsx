import { useState } from "react";
import { useTransactions } from "@/hooks/useTransactions";
import { TransactionList } from "@/components/TransactionList";
import { AddTransactionModal } from "@/components/AddTransactionModal";
import { toDateString, formatCurrency } from "@/lib/storage";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/LanguageContext";

export default function TransactionsPage() {
  const { t } = useLanguage();
  const today = toDateString(new Date());
  const { transactions, add, remove } = useTransactions();
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = transactions.filter(
    (tr) =>
      tr.description.toLowerCase().includes(search.toLowerCase()) ||
      (tr.category || "").toLowerCase().includes(search.toLowerCase())
  );

  const totalIncome = filtered
    .filter((tr) => tr.type === "income")
    .reduce((s, tr) => s + tr.amount, 0);
  const totalExpense = filtered
    .filter((tr) => tr.type === "expense")
    .reduce((s, tr) => s + tr.amount, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto pb-24">
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold">{t.allTransactions}</h1>
          <button
            data-testid="btn-add-transaction-all"
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={16} />
            {t.add}
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl border border-emerald-200 dark:border-emerald-500/20 p-4">
              <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mb-1">
                {t.totalIncome}
              </div>
              <div
                data-testid="total-income"
                className="text-lg font-bold text-emerald-600 dark:text-emerald-400"
              >
                {formatCurrency(totalIncome)}
              </div>
            </div>
            <div className="bg-red-50 dark:bg-red-500/10 rounded-2xl border border-red-200 dark:border-red-500/20 p-4">
              <div className="text-xs font-medium text-red-500 mb-1">
                {t.totalExpenses}
              </div>
              <div
                data-testid="total-expense"
                className="text-lg font-bold text-red-500"
              >
                {formatCurrency(totalExpense)}
              </div>
            </div>
          </div>

          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              data-testid="input-search"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <TransactionList
            transactions={filtered}
            onDelete={remove}
            showDate={true}
          />
        </div>
      </div>

      <AddTransactionModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={add}
        defaultDate={today}
      />
    </div>
  );
}
