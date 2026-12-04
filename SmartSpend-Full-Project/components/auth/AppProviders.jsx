"use client";
import { useAuth } from "@/context/AuthContext";
import { TransactionProvider } from "@/context/TransactionContext";
import { BudgetProvider } from "@/context/BudgetContext";
import AppShell from "@/components/layout/AppShell";
import AuthScreen from "@/components/auth/AuthScreen";
function SignedInApp({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">Loading SmartSpend...</div>;
  if (!user) return <AuthScreen/>;
  return <TransactionProvider><BudgetProvider><AppShell>{children}</AppShell></BudgetProvider></TransactionProvider>;
}
export default function AppProviders({ children }) {
  return <SignedInApp>{children}</SignedInApp>;
}
