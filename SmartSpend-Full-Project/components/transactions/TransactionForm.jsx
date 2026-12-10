"use client";
import { useState } from "react";
import { useTransactions } from "@/context/TransactionContext";
const categories=["Food","Transport","Shopping","Bills","Entertainment","Health","Salary","Other"];
export default function TransactionForm({onDone}) {
 const {addTransaction}=useTransactions();
 const [form,setForm]=useState({title:"",amount:"",category:"Food",type:"expense",date:new Date().toISOString().slice(0,10)});
 const [error,setError]=useState("");
 function submit(e){e.preventDefault(); if(!form.title.trim()||Number(form.amount)<=0){setError("Enter a description and an amount greater than zero.");return;} addTransaction({...form,title:form.title.trim(),amount:Number(form.amount)});setForm({...form,title:"",amount:""});setError("");onDone?.();}
 return <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
  <input className="field" placeholder="Description" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
  <input className="field" type="number" min="0.01" step="0.01" placeholder="Amount" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
  <select className="field" value={form.type} disabled={form.category==="Salary"} onChange={e=>setForm({...form,type:e.target.value})}><option value="expense">Expense</option><option value="income">Income</option></select>
  <select className="field" value={form.category} onChange={e=>setForm({...form,category:e.target.value,type:e.target.value==="Salary"?"income":form.type})}>{categories.map(c=><option key={c}>{c}</option>)}</select>
  <input className="field" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
  <button className="btn" type="submit">Save transaction</button>
  {error&&<p className="text-sm text-rose-600 md:col-span-2">{error}</p>}
 </form>;
}
