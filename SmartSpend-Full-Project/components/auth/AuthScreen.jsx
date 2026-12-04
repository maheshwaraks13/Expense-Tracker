"use client";
import { useState } from "react";
import { Wallet, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
export default function AuthScreen() {
  const { login, register, error, setError } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError("");
    try { if (mode === "register") await register({ name, email, password }); else await login({ email, password }); }
    catch {} finally { setBusy(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
    <section className="panel w-full max-w-md p-7 sm:p-9">
      <div className="mb-7 flex items-center gap-3"><span className="rounded-xl bg-violet-600 p-3 text-white"><Wallet size={24}/></span><div><h1 className="text-2xl font-bold">SmartSpend</h1><p className="text-sm text-slate-500">Your money, made clearer.</p></div></div>
      <h2 className="text-xl font-bold">{mode === "login" ? "Welcome back" : "Create your account"}</h2>
      <p className="mt-1 text-sm text-slate-500">{mode === "login" ? "Sign in to view your personal finances." : "Your transactions and budgets stay private to your account."}</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {mode === "register" && <label className="block text-sm font-medium">Full name<input className="field mt-1" required minLength={2} maxLength={80} value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>}
        <label className="block text-sm font-medium">Email<input className="field mt-1" required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
        <label className="block text-sm font-medium">Password<input className="field mt-1" required type="password" minLength={8} autoComplete={mode==="login"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
        {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? "Please wait..." : mode==="login" ? "Sign in" : "Create account"}</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">{mode==="login" ? "New to SmartSpend?" : "Already have an account?"} <button className="font-semibold text-violet-700" onClick={()=>{setMode(mode==="login"?"register":"login");setError("");}}> {mode==="login"?"Create account":"Sign in"}</button></p>
      <p className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400"><ShieldCheck size={14}/> Passwords are securely hashed. Sessions use HTTP-only cookies.</p>
    </section>
  </main>;
}
