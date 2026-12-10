"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useTransactions } from "@/context/TransactionContext";

export default function AddTransactionForm() {
  const { addTransaction } = useTransactions();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState(new Date().toLocaleDateString("en-CA"));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const value = Number(amount);
    if (!title.trim() || !Number.isFinite(value) || value <= 0) return;
    setSaving(true);
    setError("");
    try {
      await addTransaction({ title: title.trim(), amount: value, category, type, date });
      setTitle("");
      setAmount("");
      setCategory("Food");
      setType("expense");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const inputClass = "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-blue-500";
  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2"><Plus className="text-blue-600" size={21} /><h2 className="text-lg font-semibold text-slate-900">Add Transaction</h2></div>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="text-sm font-medium text-slate-700">Title<input required maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Grocery shopping" className={inputClass} /></label>
        <label className="text-sm font-medium text-slate-700">Amount (₹)<input required type="number" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1500" className={inputClass} /></label>
        <label className="text-sm font-medium text-slate-700">Category<select value={category} onChange={(e) => { setCategory(e.target.value); if (e.target.value === "Salary") setType("income"); }} className={inputClass}>{["Food","Transport","Shopping","Bills","Entertainment","Health","Education","Salary","Income","Other"].map((v) => <option key={v}>{v}</option>)}</select></label>
        <label className="text-sm font-medium text-slate-700">Type<select value={type} disabled={category === "Salary"} onChange={(e) => setType(e.target.value)} className={inputClass}><option value="expense">Expense</option><option value="income">Income</option></select></label>
        <label className="text-sm font-medium text-slate-700">Date<input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} /></label>
      </div>
      <button disabled={saving} type="submit" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"><Plus size={17} />{saving ? "Saving..." : "Add Transaction"}</button>
    </form>
  );
}
