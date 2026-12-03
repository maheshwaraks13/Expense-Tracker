"use client";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import SummaryCard from "@/components/dashboard/SummaryCard";
import ExpenseChart from "@/components/dashboard/ExpenseChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import AddTransactionForm from "@/components/transactions/AddTransactionForm";
import { useTransactions } from "@/context/TransactionContext";

const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export default function DashboardPage() {
  const { income, expenses, balance, transactions, databaseError, loading } = useTransactions();
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Navbar />
        <div className="space-y-6 p-4 sm:p-6 lg:p-8">
          <div><h2 className="text-2xl font-bold text-slate-900">Dashboard</h2><p className="mt-1 text-sm text-slate-500">Here's an overview of your money.</p></div>
          {databaseError && <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><strong>Database connection needed:</strong> {databaseError} Follow the MongoDB setup instructions in README.md, then restart the development server.</div>}
          <AddTransactionForm />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard title="Total Balance" amount={loading ? "Loading..." : money(balance)} description="Income minus expenses" type="balance" />
            <SummaryCard title="Total Income" amount={loading ? "Loading..." : money(income)} description="All recorded income" type="income" />
            <SummaryCard title="Total Expenses" amount={loading ? "Loading..." : money(expenses)} description="All recorded expenses" type="expense" />
            <SummaryCard title="Transactions" amount={loading ? "..." : transactions.length.toString()} description="Saved in MongoDB" type="balance" />
          </div>
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2"><ExpenseChart /><RecentTransactions /></div>
        </div>
      </main>
    </div>
  );
}
