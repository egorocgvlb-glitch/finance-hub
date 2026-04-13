import { useState, useCallback } from "react";
import {
  getTransactions,
  addTransaction,
  deleteTransaction,
  Transaction,
  TransactionType,
  Category,
} from "@/lib/storage";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(
    () => getTransactions()
  );

  const refresh = useCallback(() => {
    setTransactions(getTransactions());
  }, []);

  const add = useCallback(
    (data: {
      date: string;
      type: TransactionType;
      amount: number;
      category?: Category;
      description: string;
    }) => {
      addTransaction(data);
      refresh();
    },
    [refresh]
  );

  const remove = useCallback(
    (id: string) => {
      deleteTransaction(id);
      refresh();
    },
    [refresh]
  );

  return { transactions, add, remove, refresh };
}
