import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Budget, SavingsJar } from "@/lib/storage";

interface BudgetSettingsProps {
  open: boolean;
  onClose: () => void;
  budget: Budget;
  savingsJar: SavingsJar;
  onSaveBudget: (b: Budget) => void;
  onSaveSavingsJar: (s: SavingsJar) => void;
}

export function BudgetSettings({
  open,
  onClose,
  budget,
  savingsJar,
  onSaveBudget,
  onSaveSavingsJar,
}: BudgetSettingsProps) {
  const [monthlyBudget, setMonthlyBudget] = useState(String(budget.monthly || ""));
  const [jarName, setJarName] = useState(savingsJar.name);
  const [jarGoal, setJarGoal] = useState(String(savingsJar.goal || ""));
  const [jarCurrent, setJarCurrent] = useState(String(savingsJar.current || ""));

  const handleSave = () => {
    onSaveBudget({ monthly: parseFloat(monthlyBudget) || 0 });
    onSaveSavingsJar({
      name: jarName.trim() || "Savings Goal",
      goal: parseFloat(jarGoal) || 0,
      current: parseFloat(jarCurrent) || 0,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Settings</DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground uppercase tracking-wide">
              Monthly Budget
            </h3>
            <div className="space-y-1.5">
              <Label htmlFor="monthly-budget">Spending Limit</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                <Input
                  id="monthly-budget"
                  data-testid="input-monthly-budget"
                  type="number"
                  min="0"
                  placeholder="0.00"
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(e.target.value)}
                  className="pl-7"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-border" />

          <div>
            <h3 className="text-sm font-medium mb-3 text-muted-foreground uppercase tracking-wide">
              Savings Jar
            </h3>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="jar-name">Jar Name</Label>
                <Input
                  id="jar-name"
                  data-testid="input-jar-name"
                  placeholder="e.g. Vacation Fund"
                  value={jarName}
                  onChange={(e) => setJarName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="jar-goal">Goal Amount</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                  <Input
                    id="jar-goal"
                    data-testid="input-jar-goal"
                    type="number"
                    min="0"
                    placeholder="0.00"
                    value={jarGoal}
                    onChange={(e) => setJarGoal(e.target.value)}
                    className="pl-7"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="jar-current">Current Amount Saved</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                  <Input
                    id="jar-current"
                    data-testid="input-jar-current"
                    type="number"
                    min="0"
                    placeholder="0.00"
                    value={jarCurrent}
                    onChange={(e) => setJarCurrent(e.target.value)}
                    className="pl-7"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <Button variant="outline" className="flex-1" onClick={onClose} data-testid="btn-settings-cancel">
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleSave} data-testid="btn-settings-save">
              Save Settings
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
