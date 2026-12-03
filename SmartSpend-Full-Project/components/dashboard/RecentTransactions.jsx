"use client";

import { ArrowDownLeft, ArrowUpRight, Trash2 } from "lucide-react";
import { useTransactions } from "@/context/TransactionContext";

export default function RecentTransactions() {
  const { transactions, deleteTransaction, loading } = useTransactions();

  async function handleDelete(id) {
    try {
      await deleteTransaction(id);
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Recent Transactions</h2>
        <span className="text-sm text-slate-500">{transactions.length} total</span>
      </div>
      {loading ? <p className="py-6 text-center text-sm text-slate-500">Loading transactions...</p> : (
        <div className="space-y-4">
          {transactions.slice(0, 6).map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className={`rounded-full p-3 ${item.type === "income" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                  {item.type === "income" ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-800">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.category} · {item.date}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className={`text-sm font-semibold ${item.type === "income" ? "text-green-600" : "text-red-600"}`}>
                  {item.type === "income" ? "+" : "-"}₹{Number(item.amount).toLocaleString("en-IN")}
                </span>
                <button type="button" onClick={() => handleDelete(item.id)} aria-label={`Delete ${item.title}`} className="text-slate-400 hover:text-red-600"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
          {transactions.length === 0 && <p className="py-6 text-center text-sm text-slate-500">No transactions yet. Add your first transaction above.</p>}
        </div>
      )}
    </section>
  );
}
