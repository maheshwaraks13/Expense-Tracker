import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

export default function SummaryCard({ title, amount, description, type }) {
  const isIncome = type === "income";
  const isExpense = type === "expense";
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <span className="rounded-full bg-blue-50 p-2 text-blue-600">
          {isIncome ? <ArrowDownLeft size={20} /> : isExpense ? <ArrowUpRight size={20} /> : <Wallet size={20} />}
        </span>
      </div>
      <h2 className="mt-4 text-2xl font-bold text-slate-900">{amount}</h2>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </section>
  );
}
