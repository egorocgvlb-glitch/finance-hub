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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, Category, TransactionType } from "@/lib/storage";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface AddTransactionModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (data: {
    date: string;
    type: TransactionType;
    amount: number;
    category?: Category;
    description: string;
  }) => void;
  defaultDate: string;
  defaultType?: TransactionType;
}

export function AddTransactionModal({
  open,
  onClose,
  onAdd,
  defaultDate,
  defaultType = "expense",
}: AddTransactionModalProps) {
  const { t } = useLanguage();
  const [type, setType] = useState<TransactionType>(defaultType);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("Other");
  const [date, setDate] = useState(defaultDate);

  const handleSubmit = () => {
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0 || !description.trim() || !date) {
      return;
    }
    onAdd({
      date,
      type,
      amount: parsedAmount,
      category: type === "expense" ? category : undefined,
      description: description.trim(),
    });
    setAmount("");
    setDescription("");
    setCategory("Other");
    setDate(defaultDate);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            {t.addTransaction}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex rounded-xl bg-muted p-1 gap-1">
            <button
              data-testid="btn-type-expense"
              onClick={() => setType("expense")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                type === "expense"
                  ? "bg-destructive text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingDown size={15} />
              {t.expense}
            </button>
            <button
              data-testid="btn-type-income"
              onClick={() => setType("income")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                type === "income"
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp size={15} />
              {t.income}
            </button>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="amount">{t.amount}</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                $
              </span>
              <Input
                id="amount"
                data-testid="input-amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-7"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">{t.description}</Label>
            <Input
              id="description"
              data-testid="input-description"
              placeholder={t.descriptionPlaceholder}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {type === "expense" && (
            <div className="space-y-1.5">
              <Label>{t.category}</Label>
              <Select
                value={category}
                onValueChange={(v) => setCategory(v as Category)}
              >
                <SelectTrigger data-testid="select-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {t.categories[c] ?? c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="date">{t.date}</Label>
            <Input
              id="date"
              data-testid="input-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="flex gap-2 pt-1">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-testid="btn-cancel"
            >
              {t.cancel}
            </Button>
            <Button
              className={`flex-1 ${type === "income" ? "bg-emerald-500 hover:bg-emerald-600" : ""}`}
              onClick={handleSubmit}
              data-testid="btn-submit-transaction"
            >
              {type === "income" ? t.addIncome : t.addExpense}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
