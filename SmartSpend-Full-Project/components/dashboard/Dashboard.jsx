"use client";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { useTransactions } from "@/context/TransactionContext";
import PageHeader from "@/components/common/PageHeader";
import SummaryCard from "@/components/common/SummaryCard";
import TransactionList from "@/components/transactions/TransactionList";
import { money } from "@/components/common/format";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useMemo } from "react";
export default function Dashboard(){
 const {transactions,income,expenses,balance,ready}=useTransactions();
 const chart=useMemo(()=>{const months=[];for(let i=5;i>=0;i--){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;months.push({month:d.toLocaleString("en-US",{month:"short"}),income:0,expenses:0,key});}transactions.forEach(t=>{const m=months.find(x=>x.key===String(t.date).slice(0,7));if(m)m[t.type==="income"?"income":"expenses"]+=Number(t.amount);});return months;},[transactions]);
 return <><PageHeader title="Dashboard" subtitle="Your financial overview at a glance."/><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"><SummaryCard label="Total balance" value={balance} icon={Wallet}/><SummaryCard label="Total income" value={income} icon={ArrowUpRight} tone="green"/><SummaryCard label="Total expenses" value={expenses} icon={ArrowDownRight} tone="red"/></div><div className="mt-6 grid gap-6 xl:grid-cols-5"><section className="panel p-5 xl:col-span-3"><h2 className="font-bold">Income vs expenses</h2><p className="mb-4 mt-1 text-sm text-slate-500">Last six months</p><div className="h-72">{ready&&<ResponsiveContainer width="100%" height="100%"><BarChart data={chart}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month"/><YAxis/><Tooltip formatter={v=>money(v)}/><Bar dataKey="income" fill="#16a37a" radius={[5,5,0,0]}/><Bar dataKey="expenses" fill="#7567ed" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer>}</div></section><section className="panel p-5 xl:col-span-2"><div className="mb-2 flex items-center justify-between"><h2 className="font-bold">Recent transactions</h2><a href="/transactions" className="text-sm font-semibold text-violet-600">View all</a></div><TransactionList limit={5}/></section></div></>;
}
