import { useEffect, useState } from "react";

const STORAGE_KEY = "expense-tracker.items.v2";

function normalizeExpense(item) {
  return {
    id: item.id ?? (typeof crypto !== "undefined" ? crypto.randomUUID() : Date.now()),
    title: item.title?.trim() || "Untitled",
    amount: Number(item.amount) || 0,
    category: item.category?.trim() || "General",
    date: item.date || new Date().toISOString().slice(0, 10),
  };
}

function getInitialExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeExpense);
  } catch {
    return [];
  }
}

export function usePersistentExpenses() {
  const [expenses, setExpenses] = useState(getInitialExpenses);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [normalizeExpense(expense), ...prev]);
  };

  const deleteExpense = (expenseId) => {
    setExpenses((prev) => prev.filter((item) => item.id !== expenseId));
  };

  return {
    expenses,
    addExpense,
    deleteExpense,
  };
}
