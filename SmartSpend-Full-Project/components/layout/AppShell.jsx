"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wallet, LayoutDashboard, ArrowLeftRight, Target, ChartNoAxesCombined, Sparkles, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { href: "/budgets", label: "Budgets", icon: Target },
  { href: "/analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { href: "/ai-insights", label: "AI Insights", icon: Sparkles },
  { href: "/settings", label: "Settings", icon: Settings },
];
export default function AppShell({ children }) {
  const pathname = usePathname(); const { user, logout } = useAuth();
  return <div className="min-h-screen md:flex">
    <aside className="w-full border-b border-slate-200 bg-white p-5 md:fixed md:inset-y-0 md:w-64 md:border-b-0 md:border-r">
      <Link href="/" className="mb-7 flex items-center gap-3 text-xl font-bold"><span className="rounded-xl bg-violet-600 p-2 text-white"><Wallet size={22}/></span> SmartSpend</Link>
      <nav className="flex gap-2 overflow-x-auto md:flex-col">{nav.map(({href,label,icon:Icon})=><Link key={href} href={href} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${pathname===href?"bg-violet-50 text-violet-700":"text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}><Icon size={18}/>{label}</Link>)}</nav>
      <div className="mt-8 hidden rounded-2xl bg-slate-50 p-4 text-xs leading-5 text-slate-500 md:block">Signed in as <b className="break-all">{user?.email}</b><br/>Your records are private to your account.</div>
      <button onClick={logout} className="mt-5 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 hover:bg-rose-50 hover:text-rose-600"><LogOut size={17}/> Sign out</button>
    </aside>
    <main className="min-w-0 flex-1 p-4 md:ml-64 md:p-8"><div className="mx-auto max-w-7xl">{children}</div></main>
  </div>;
}
