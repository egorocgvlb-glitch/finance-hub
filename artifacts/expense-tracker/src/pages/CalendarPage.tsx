import { useState } from "react";
import { CalendarView } from "@/components/CalendarView";
import { TransactionList } from "@/components/TransactionList";
import { AddTransactionModal } from "@/components/AddTransactionModal";
import { BudgetCard } from "@/components/BudgetCard";
import { useTransactions } from "@/hooks/useTransactions";
import {
  formatCurrency,
  toDateString,
  getBudget,
  saveBudget,
  getSavingsJar,
  saveSavingsJar,
} from "@/lib/storage";
import { Plus, Settings, TrendingUp, TrendingDown } from "lucide-react";
import { BudgetSettings } from "@/components/BudgetSettings";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/LanguageContext";
import { LOCALE_MAP } from "@/lib/i18n";

export default function CalendarPage() {
  const { t, language } = useLanguage();
  const today = toDateString(new Date());
  const [selectedDate, setSelectedDate] = useState(today);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [budget, setBudget] = useState(getBudget);
  const [savingsJar, setSavingsJar] = useState(getSavingsJar);

  const { transactions, add, remove } = useTransactions();

  const dayTransactions = transactions.filter((tr) => tr.date === selectedDate);
  const dayIncome = dayTransactions
    .filter((tr) => tr.type === "income")
    .reduce((s, tr) => s + tr.amount, 0);
  const dayExpense = dayTransactions
    .filter((tr) => tr.type === "expense")
    .reduce((s, tr) => s + tr.amount, 0);

  const viewMonth = selectedDate
    ? new Date(selectedDate + "T00:00:00").getMonth()
    : new Date().getMonth();
  const viewYear = selectedDate
    ? new Date(selectedDate + "T00:00:00").getFullYear()
    : new Date().getFullYear();

  const handleSaveBudget = (b: typeof budget) => {
    saveBudget(b);
    setBudget(b);
  };

  const handleSaveSavingsJar = (s: typeof savingsJar) => {
    saveSavingsJar(s);
    setSavingsJar(s);
  };

  const locale = LOCALE_MAP[language];
  const formattedDate = selectedDate
    ? (() => {
        const [y, m, d] = selectedDate.split("-").map(Number);
        return new Date(y, m - 1, d).toLocaleDateString(locale, {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      })()
    : "";

  const headerMonthYear = new Date().toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto pb-24">
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold">{t.appTitle}</h1>
            <p className="text-xs text-muted-foreground">{headerMonthYear}</p>
          </div>
          <div className="flex gap-1 items-center">
            <LanguageSwitcher />
            <button
              data-testid="btn-open-settings"
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
            >
              <Settings size={19} />
            </button>
            <button
              data-testid="btn-add-transaction"
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Plus size={16} />
              {t.add}
            </button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <CalendarView
            transactions={transactions}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            locale={locale}
          />

          <BudgetCard
            budget={budget}
            transactions={transactions}
            month={viewMonth}
            year={viewYear}
          />

          {selectedDate && (
            <div className="bg-card rounded-2xl border border-card-border shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <div className="font-semibold text-sm mb-1">{formattedDate}</div>
                {dayTransactions.length > 0 && (
                  <div className="flex gap-4">
                    {dayIncome > 0 && (
                      <div className="flex items-center gap-1 text-xs text-emerald-500">
                        <TrendingUp size={13} />
                        <span className="font-medium">+{formatCurrency(dayIncome)}</span>
                      </div>
                    )}
                    {dayExpense > 0 && (
                      <div className="flex items-center gap-1 text-xs text-destructive">
                        <TrendingDown size={13} />
                        <span className="font-medium">-{formatCurrency(dayExpense)}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="p-4">
                <TransactionList
                  transactions={dayTransactions}
                  onDelete={remove}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <AddTransactionModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={add}
        defaultDate={selectedDate}
      />

      <BudgetSettings
        open={showSettings}
        onClose={() => setShowSettings(false)}
        budget={budget}
        savingsJar={savingsJar}
        onSaveBudget={handleSaveBudget}
        onSaveSavingsJar={handleSaveSavingsJar}
      />
    </div>
  );
}
