"use client";
import { money } from "./format";
export default function SummaryCard({label,value,icon:Icon,tone="violet"}) { const tones={violet:"bg-violet-50 text-violet-700",green:"bg-emerald-50 text-emerald-700",red:"bg-rose-50 text-rose-700"}; return <div className="panel p-5"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{label}</p><span className={`rounded-xl p-2 ${tones[tone]}`}><Icon size={19}/></span></div><p className="mt-4 text-2xl font-bold">{money(value)}</p></div>; }
