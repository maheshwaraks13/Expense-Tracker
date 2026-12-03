"use client";

import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
      <div><p className="text-sm text-slate-500">Welcome back,</p><h1 className="text-xl font-bold text-slate-900">Your finances</h1></div>
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Search coming soon" className="rounded-xl border border-slate-200 p-2.5 text-slate-500"><Search size={19} /></button>
        <button type="button" aria-label="Notifications coming soon" className="rounded-xl border border-slate-200 p-2.5 text-slate-500"><Bell size={19} /></button>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">SM</div>
      </div>
    </header>
  );
}
