"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jul", expenses: 12000 }, { month: "Aug", expenses: 15000 },
  { month: "Sep", expenses: 11000 }, { month: "Oct", expenses: 18000 },
  { month: "Nov", expenses: 14000 }, { month: "Dec", expenses: 16000 },
];

export default function ExpenseChart() {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-semibold text-slate-900">Monthly Expenses</h2>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" /><YAxis /><Tooltip />
            <Bar dataKey="expenses" fill="#3B82F6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
