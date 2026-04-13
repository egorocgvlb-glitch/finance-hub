import { useState } from "react";
import { SavingsJarCard } from "@/components/SavingsJarCard";
import { BudgetSettings } from "@/components/BudgetSettings";
import { getSavingsJar, saveSavingsJar, getBudget, saveBudget, SavingsJar, Budget, formatCurrency } from "@/lib/storage";
import { Settings, Plus, Minus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/lib/LanguageContext";

export default function SavingsPage() {
  const { t } = useLanguage();
  const [jar, setJar] = useState<SavingsJar>(getSavingsJar);
  const [budget, setBudget] = useState<Budget>(getBudget);
  const [showSettings, setShowSettings] = useState(false);
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [addAmount, setAddAmount] = useState("");
  const [addMode, setAddMode] = useState<"add" | "withdraw">("add");

  const handleSaveSavingsJar = (s: SavingsJar) => {
    saveSavingsJar(s);
    setJar(s);
  };

  const handleSaveBudget = (b: Budget) => {
    saveBudget(b);
    setBudget(b);
  };

  const handleAddFunds = () => {
    const amount = parseFloat(addAmount);
    if (!amount || amount <= 0) return;
    const newCurrent =
      addMode === "add"
        ? jar.current + amount
        : Math.max(jar.current - amount, 0);
    const updated = { ...jar, current: newCurrent };
    saveSavingsJar(updated);
    setJar(updated);
    setAddAmount("");
    setShowAddFunds(false);
  };

  const percent = jar.goal > 0 ? Math.min((jar.current / jar.goal) * 100, 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto pb-24">
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold">{t.savings}</h1>
          <button
            data-testid="btn-savings-settings"
            onClick={() => setShowSettings(true)}
            className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
          >
            <Settings size={19} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <SavingsJarCard jar={jar} />

          <div className="grid grid-cols-2 gap-3">
            <button
              data-testid="btn-add-funds"
              onClick={() => { setAddMode("add"); setShowAddFunds(true); }}
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground p-3 rounded-2xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Plus size={16} />
              {t.addFunds}
            </button>
            <button
              data-testid="btn-withdraw-funds"
              onClick={() => { setAddMode("withdraw"); setShowAddFunds(true); }}
              className="flex items-center justify-center gap-2 bg-muted text-foreground p-3 rounded-2xl text-sm font-medium hover:bg-muted/80 transition-colors"
            >
              <Minus size={16} />
              {t.withdraw}
            </button>
          </div>

          <div className="bg-card rounded-2xl border border-card-border shadow-sm p-4 space-y-4">
            <h2 className="font-semibold text-sm">{t.progressOverview}</h2>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t.savedSoFar}</span>
                <span className="font-semibold text-primary">{formatCurrency(jar.current)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t.goal}</span>
                <span className="font-semibold">{formatCurrency(jar.goal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t.remaining}</span>
                <span className="font-semibold">{formatCurrency(Math.max(jar.goal - jar.current, 0))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t.completion}</span>
                <span className="font-semibold">{Math.round(percent)}%</span>
              </div>
            </div>

            {jar.goal > 0 && jar.current < jar.goal && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-3">
                <p className="text-xs text-primary font-medium">
                  {t.saveTip(formatCurrency((jar.goal - jar.current) / 12))}
                </p>
              </div>
            )}

            {jar.current >= jar.goal && jar.goal > 0 && (
              <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl p-3">
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  {t.goalReached}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={showAddFunds} onOpenChange={setShowAddFunds}>
        <DialogContent className="max-w-sm mx-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle>
              {addMode === "add" ? t.addFundsTitle : t.withdrawFundsTitle}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label>{t.amount}</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                <Input
                  data-testid="input-fund-amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  className="pl-7"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowAddFunds(false)} data-testid="btn-fund-cancel">
                {t.cancel}
              </Button>
              <Button className="flex-1" onClick={handleAddFunds} data-testid="btn-fund-confirm">
                {addMode === "add" ? t.addFunds : t.withdraw}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <BudgetSettings
        open={showSettings}
        onClose={() => setShowSettings(false)}
        budget={budget}
        savingsJar={jar}
        onSaveBudget={handleSaveBudget}
        onSaveSavingsJar={handleSaveSavingsJar}
      />
    </div>
  );
}
