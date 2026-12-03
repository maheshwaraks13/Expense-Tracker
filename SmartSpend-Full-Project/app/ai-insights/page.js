"use client";
import { useState } from "react";
import { Sparkles, RefreshCw } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { useTransactions } from "@/context/TransactionContext";

export default function AIInsightsPage() {
  const { transactions } = useTransactions();
  const [insight, setInsight] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    setError("");
    setInsight("");
    try {
      const response = await fetch("/api/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactions }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to generate insights.");
      setInsight(data.insight);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return <>
    <PageHeader title="AI Financial Insights" subtitle="Get a helpful overview of your spending, powered by Gemini." />
    <section className="panel p-6">
      <div className="flex items-start gap-3">
        <span className="rounded-xl bg-violet-100 p-3 text-violet-700"><Sparkles size={22} /></span>
        <div><h2 className="font-bold">Your personal spending assistant</h2><p className="mt-1 text-sm leading-6 text-slate-500">Gemini reviews your saved transaction descriptions, categories, dates and amounts to identify useful patterns. Amounts are interpreted as Indian rupees (INR).</p></div>
      </div>
      <button className="btn mt-5 inline-flex items-center gap-2" onClick={generate} disabled={loading || transactions.length === 0}>
        <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
        {loading ? "Analyzing your transactions..." : "Generate insights"}
      </button>
      {transactions.length === 0 && <p className="mt-3 text-sm text-slate-500">Add transactions before requesting insights.</p>}
      {error && <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error}</div>}
      {insight && <article className="mt-6 whitespace-pre-wrap rounded-xl bg-slate-50 p-5 text-sm leading-7 text-slate-700">{insight}</article>}
    </section>
    <p className="mt-4 text-xs leading-5 text-slate-500">Privacy note: transaction data is sent to Google's Gemini API only when you press Generate insights. The API key stays on the server. AI output can be inaccurate; use it as general guidance, not professional financial advice.</p>
  </>;
}
