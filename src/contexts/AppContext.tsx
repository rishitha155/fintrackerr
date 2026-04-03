import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Transaction, generateTransactions, TransactionType, Category } from "@/data/mockData";

export type Role = "admin" | "viewer";

interface Filters {
  search: string;
  type: TransactionType | "all";
  category: Category | "all";
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
}

interface AppState {
  transactions: Transaction[];
  role: Role;
  filters: Filters;
  darkMode: boolean;
}

interface AppContextType extends AppState {
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<Filters>) => void;
  addTransaction: (txn: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  toggleDarkMode: () => void;
  filteredTransactions: Transaction[];
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEY = "fintrack-data";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...parsed, darkMode: parsed.darkMode ?? false };
      } catch { /* ignore */ }
    }
    return {
      transactions: generateTransactions(),
      role: "admin" as Role,
      filters: { search: "", type: "all", category: "all", sortBy: "date", sortOrder: "desc" } as Filters,
      darkMode: false,
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  const setRole = useCallback((role: Role) => setState(s => ({ ...s, role })), []);
  const setFilters = useCallback((f: Partial<Filters>) => setState(s => ({ ...s, filters: { ...s.filters, ...f } })), []);
  const toggleDarkMode = useCallback(() => setState(s => ({ ...s, darkMode: !s.darkMode })), []);

  const addTransaction = useCallback((txn: Omit<Transaction, "id">) => {
    setState(s => ({
      ...s,
      transactions: [{ ...txn, id: `txn-${Date.now()}` }, ...s.transactions],
    }));
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setState(s => ({ ...s, transactions: s.transactions.filter(t => t.id !== id) }));
  }, []);

  const filteredTransactions = React.useMemo(() => {
    let result = [...state.transactions];
    const { search, type, category, sortBy, sortOrder } = state.filters;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (type !== "all") result = result.filter(t => t.type === type);
    if (category !== "all") result = result.filter(t => t.category === category);

    result.sort((a, b) => {
      const mul = sortOrder === "asc" ? 1 : -1;
      if (sortBy === "date") return mul * a.date.localeCompare(b.date);
      return mul * (a.amount - b.amount);
    });

    return result;
  }, [state.transactions, state.filters]);

  const totalIncome = state.transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = state.transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalBalance = totalIncome - totalExpenses;

  return (
    <AppContext.Provider value={{
      ...state, setRole, setFilters, addTransaction, deleteTransaction, toggleDarkMode,
      filteredTransactions, totalBalance, totalIncome, totalExpenses,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
