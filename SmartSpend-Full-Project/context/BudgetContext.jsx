"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const BudgetContext = createContext(null);
const LEGACY_KEY = "smartspend-budgets";
const MIGRATION_KEY = "smartspend-budgets-migrated-to-mongodb";

function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function BudgetProvider({ children }) {
  const [budgets, setBudgets] = useState([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  const loadBudgets = useCallback(async () => {
    const response = await fetch("/api/budgets", { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load budgets.");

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
          category: String(item.category || "").trim(),
          limit: Number(item.limit),
          month: /^\d{4}-\d{2}$/.test(String(item.month)) ? item.month : currentMonth(),
        };
        if (!payload.category || !Number.isFinite(payload.limit) || payload.limit <= 0) continue;
        const migrated = await fetch("/api/budgets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!migrated.ok) {
          const result = await migrated.json().catch(() => ({}));
          throw new Error(result.error || "Could not migrate an existing budget.");
        }
      }
      localStorage.setItem(MIGRATION_KEY, "true");
      if (legacy.length) {
        const refreshed = await fetch("/api/budgets", { cache: "no-store" });
        const refreshedData = await refreshed.json();
        if (!refreshed.ok) throw new Error(refreshedData.error || "Could not reload migrated budgets.");
        return refreshedData;
      }
    }

    if (typeof window !== "undefined") localStorage.setItem(MIGRATION_KEY, "true");
    return data;
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await loadBudgets();
        if (active) setBudgets(data);
      } catch (err) {
        if (active) setError(err.message || "Could not connect to cloud storage.");
      } finally {
        if (active) setReady(true);
      }
    })();
    return () => { active = false; };
  }, [loadBudgets]);

  const addBudget = useCallback(async (budget) => {
    const payload = { ...budget, month: budget.month || currentMonth() };
    const response = await fetch("/api/budgets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not save budget.");
    setBudgets((current) => [data, ...current.filter((item) =>
      !(item.category === data.category && item.month === data.month)
    )]);
    setError("");
    return data;
  }, []);

  const deleteBudget = useCallback(async (id) => {
    const response = await fetch(`/api/budgets?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not delete budget.");
    setBudgets((current) => current.filter((item) => item.id !== id));
    return data;
  }, []);

  return (
    <BudgetContext.Provider value={{ budgets, addBudget, deleteBudget, ready, error }}>
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudgets() {
  const value = useContext(BudgetContext);
  if (!value) throw new Error("useBudgets must be used inside BudgetProvider");
  return value;
}
