import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Transaction, toDateString, formatCurrency } from "@/lib/storage";
import { useLanguage } from "@/lib/LanguageContext";
import { LOCALE_MAP } from "@/lib/i18n";

interface CalendarViewProps {
  transactions: Transaction[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function CalendarView({ transactions, selectedDate, onSelectDate }: CalendarViewProps) {
  const { language } = useLanguage();
  const locale = LOCALE_MAP[language];

  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = viewDate.toLocaleDateString(locale, { month: "long", year: "numeric" });

  // Generate locale-aware weekday abbreviations using Intl — no hardcoded strings
  // Jan 7, 2024 is a Sunday, so Jan 7-13 covers Su through Sa
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(2024, 0, 7 + i);
    return date.toLocaleDateString(locale, { weekday: "short" });
  });

  const transactionsByDate: Record<string, { income: number; expense: number }> = {};
  for (const t of transactions) {
    const [ty, tm] = t.date.split("-").map(Number);
    if (ty === year && tm - 1 === month) {
      if (!transactionsByDate[t.date]) transactionsByDate[t.date] = { income: 0, expense: 0 };
      if (t.type === "income") transactionsByDate[t.date].income += t.amount;
      else transactionsByDate[t.date].expense += t.amount;
    }
  }

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="bg-card rounded-2xl border border-card-border shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <button
          onClick={prevMonth}
          data-testid="btn-prev-month"
          className="p-1.5 rounded-lg hover:bg-muted transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-semibold text-sm">{monthName}</span>
        <button
          onClick={nextMonth}
          data-testid="btn-next-month"
          className="p-1.5 rounded-lg hover:bg-muted transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 border-b border-border">
        {days.map((d, i) => (
          <div key={i} className="text-center py-2 text-xs font-medium text-muted-foreground truncate px-0.5">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }

          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isToday = dateStr === toDateString(today);
          const isSelected = dateStr === selectedDate;
          const dayData = transactionsByDate[dateStr];
          const hasIncome = dayData && dayData.income > 0;
          const hasExpense = dayData && dayData.expense > 0;

          return (
            <button
              key={dateStr}
              data-testid={`day-${dateStr}`}
              onClick={() => onSelectDate(dateStr)}
              className={`aspect-square flex flex-col items-center justify-center relative transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : isToday
                  ? "bg-accent text-accent-foreground"
                  : "hover:bg-muted"
              }`}
            >
              <span className="text-xs font-medium">{day}</span>
              {(hasIncome || hasExpense) && (
                <div className="flex gap-0.5 mt-0.5">
                  {hasIncome && (
                    <span className={`w-1 h-1 rounded-full ${isSelected ? "bg-white/70" : "bg-emerald-500"}`} />
                  )}
                  {hasExpense && (
                    <span className={`w-1 h-1 rounded-full ${isSelected ? "bg-white/70" : "bg-red-400"}`} />
                  )}
                </div>
              )}
              {dayData && dayData.expense > 0 && (
                <div className="absolute bottom-0 left-0 right-0 px-0.5">
                  <div className={`text-[8px] truncate text-center leading-tight ${isSelected ? "text-white/70" : "text-red-500"}`}>
                    -{formatCurrency(dayData.expense)}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
