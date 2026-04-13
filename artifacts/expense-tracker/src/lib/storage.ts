export type TransactionType = "income" | "expense";

export type Category =
  | "Groceries"
  | "Bills"
  | "Eating Out"
  | "Entertainment"
  | "Transport"
  | "Health"
  | "Shopping"
  | "Education"
  | "Travel"
  | "Other";

export const CATEGORIES: Category[] = [
  "Groceries",
  "Bills",
  "Eating Out",
  "Entertainment",
  "Transport",
  "Health",
  "Shopping",
  "Education",
  "Travel",
  "Other",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Groceries: "#8b5cf6",
  Bills: "#ef4444",
  "Eating Out": "#f97316",
  Entertainment: "#eab308",
  Transport: "#3b82f6",
  Health: "#10b981",
  Shopping: "#ec4899",
  Education: "#6366f1",
  Travel: "#14b8a6",
  Other: "#94a3b8",
};

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  amount: number;
  category?: Category;
  description: string;
  createdAt: string;
}

export interface Budget {
  monthly: number;
}

export interface SavingsJar {
  goal: number;
  current: number;
  name: string;
}

const KEYS = {
  transactions: "expense_tracker_transactions",
  budget: "expense_tracker_budget",
  savingsJar: "expense_tracker_savings_jar",
};

export function getTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(KEYS.transactions);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  localStorage.setItem(KEYS.transactions, JSON.stringify(transactions));
}

export function addTransaction(
  t: Omit<Transaction, "id" | "createdAt">
): Transaction {
  const transactions = getTransactions();
  const newT: Transaction = {
    ...t,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  transactions.push(newT);
  saveTransactions(transactions);
  return newT;
}

export function deleteTransaction(id: string): void {
  const transactions = getTransactions().filter((t) => t.id !== id);
  saveTransactions(transactions);
}

export function getBudget(): Budget {
  try {
    const raw = localStorage.getItem(KEYS.budget);
    return raw ? JSON.parse(raw) : { monthly: 0 };
  } catch {
    return { monthly: 0 };
  }
}

export function saveBudget(budget: Budget): void {
  localStorage.setItem(KEYS.budget, JSON.stringify(budget));
}

export function getSavingsJar(): SavingsJar {
  try {
    const raw = localStorage.getItem(KEYS.savingsJar);
    return raw
      ? JSON.parse(raw)
      : { goal: 1000, current: 0, name: "Savings Goal" };
  } catch {
    return { goal: 1000, current: 0, name: "Savings Goal" };
  }
}

export function saveSavingsJar(jar: SavingsJar): void {
  localStorage.setItem(KEYS.savingsJar, JSON.stringify(jar));
}

export function getTransactionsByDate(date: string): Transaction[] {
  return getTransactions().filter((t) => t.date === date);
}

export function getTransactionsByDateRange(
  startDate: string,
  endDate: string
): Transaction[] {
  return getTransactions().filter(
    (t) => t.date >= startDate && t.date <= endDate
  );
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getCategorySpending(
  transactions: Transaction[]
): Record<string, number> {
  const result: Record<string, number> = {};
  for (const t of transactions) {
    if (t.type === "expense" && t.category) {
      result[t.category] = (result[t.category] || 0) + t.amount;
    }
  }
  return result;
}
