"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const TransactionContext = createContext(null);
const LEGACY_KEY = "smartspend-transactions";
const MIGRATION_KEY = "smartspend-transactions-migrated-to-mongodb";

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  const loadTransactions = useCallback(async () => {
    const response = await fetch("/api/transactions", { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load transactions.");

    // Import existing browser data once, but only when the cloud database is empty.
    if (data.length === 0 && typeof window !== "undefined" &&
        !localStorage.getItem(MIGRATION_KEY)) {
      let legacy = [];
      try {
        legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "[]");
        if (!Array.isArray(legacy)) legacy = [];
      } catch {
        legacy = [];
      }

      for (const item of legacy) {
        const payload = {
          title: String(item.title || "").trim(),
          amount: Number(item.amount),
          category: String(item.category || "Other"),
          type: item.type === "income" ? "income" : "expense",
          date: /^\d{4}-\d{2}-\d{2}$/.test(String(item.date))
            ? String(item.date)
            : new Date().toISOString().slice(0, 10),
        };
        if (!payload.title || !Number.isFinite(payload.amount) || payload.amount <= 0) continue;
        const migrated = await fetch("/api/transactions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!migrated.ok) {
          const result = await migrated.json().catch(() => ({}));
          throw new Error(result.error || "Could not migrate an existing transaction.");
        }
      }
      localStorage.setItem(MIGRATION_KEY, "true");
      if (legacy.length) {
        const refreshed = await fetch("/api/transactions", { cache: "no-store" });
        const refreshedData = await refreshed.json();
        if (!refreshed.ok) throw new Error(refreshedData.error || "Could not reload migrated transactions.");
        return refreshedData;
      }
    }

    if (typeof window !== "undefined") localStorage.setItem(MIGRATION_KEY, "true");
    return data;
  }, []);

  const refreshTransactions = useCallback(async () => {
    setError("");
    try {
      const data = await loadTransactions();
      setTransactions(data);
      return data;
    } catch (err) {
      setError(err.message || "Could not connect to cloud storage.");
      throw err;
    }
  }, [loadTransactions]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await loadTransactions();
        if (active) setTransactions(data);
      } catch (err) {
        if (active) setError(err.message || "Could not connect to cloud storage.");
      } finally {
        if (active) setReady(true);
      }
    })();
    return () => { active = false; };
  }, [loadTransactions]);

  const addTransaction = useCallback(async (transaction) => {
    const response = await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(transaction),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not save transaction.");
    setTransactions((current) => [data, ...current]);
    setError("");
    return data;
  }, []);

  const deleteTransaction = useCallback(async (id) => {
    const response = await fetch(`/api/transactions?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not delete transaction.");
    setTransactions((current) => current.filter((item) => item.id !== id));
    return data;
  }, []);

  const totals = useMemo(() => {
    const income = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + Number(t.amount), 0);
    const expenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + Number(t.amount), 0);
    return { income, expenses, balance: income - expenses };
  }, [transactions]);

  return (
    <TransactionContext.Provider value={{
      transactions, addTransaction, deleteTransaction, refreshTransactions,
      ready, error, ...totals,
    }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const value = useContext(TransactionContext);
  if (!value) throw new Error("useTransactions must be used inside TransactionProvider");
  return value;
}
