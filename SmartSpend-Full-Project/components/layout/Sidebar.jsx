"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ReceiptText, PiggyBank, ChartNoAxesCombined, Sparkles, Settings, Wallet } from "lucide-react";

const links = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/transactions", "Transactions", ReceiptText],
  ["/budgets", "Budgets", PiggyBank],
  ["/analytics", "Analytics", ChartNoAxesCombined],
  ["/ai-assistant", "AI Assistant", Sparkles],
  ["/settings", "Settings", Settings],
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-slate-200 bg-white p-5 lg:block">
      <Link href="/dashboard" className="mb-9 flex items-center gap-3">
        <span className="rounded-xl bg-blue-600 p-2 text-white"><Wallet size={23} /></span>
        <span className="text-xl font-bold text-slate-900">SmartSpend</span>
      </Link>
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</p>
      <nav className="space-y-1">
        {links.map(([href, label, Icon]) => (
          <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${pathname === href ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}>
            <Icon size={19} />{label}
          </Link>
        ))}
      </nav>
      <div className="mt-10 rounded-2xl bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-800">Spend smarter</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">Track your money and build better financial habits.</p>
      </div>
    </aside>
  );
}
