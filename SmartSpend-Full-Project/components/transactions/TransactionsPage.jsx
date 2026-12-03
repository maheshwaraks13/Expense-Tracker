"use client";
import { useState } from "react";
import PageHeader from "@/components/common/PageHeader";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
export default function TransactionsPage(){const [show,setShow]=useState(true);return <><PageHeader title="Transactions" subtitle="Add, review and manage your income and expenses." action={<button className="btn" onClick={()=>setShow(v=>!v)}>{show?"Hide form":"Add transaction"}</button>}/>{show&&<section className="panel mb-6 p-5"><h2 className="mb-4 font-bold">New transaction</h2><TransactionForm/></section>}<section className="panel p-5"><h2 className="mb-2 font-bold">All transactions</h2><TransactionList/></section></>;}
