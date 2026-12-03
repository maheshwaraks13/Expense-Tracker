"use client";
import { Trash2 } from "lucide-react";
import { useTransactions } from "@/context/TransactionContext";
import { money } from "@/components/common/format";
export default function TransactionList({limit}) {
 const {transactions,deleteTransaction}=useTransactions();
 const items=limit?transactions.slice(0,limit):transactions;
 if(!items.length)return <p className="py-8 text-center text-sm text-slate-500">No transactions yet. Add your first transaction above.</p>;
 return <div className="divide-y divide-slate-100">{items.map(t=><div key={t.id} className="flex items-center justify-between gap-3 py-4"><div className="min-w-0"><p className="truncate font-semibold text-slate-800">{t.title}</p><p className="mt-1 text-xs text-slate-500">{t.category} · {t.date}</p></div><div className="flex items-center gap-3"><span className={`whitespace-nowrap font-semibold ${t.type==="income"?"text-emerald-600":"text-slate-800"}`}>{t.type==="income"?"+":"−"}{money(t.amount)}</span><button aria-label="Delete transaction" onClick={()=>deleteTransaction(t.id)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16}/></button></div></div>)}</div>;
}
