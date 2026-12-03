import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

export default function Page() {
  return <div className="flex min-h-screen"><Sidebar /><main className="min-w-0 flex-1"><Navbar /><div className="p-4 sm:p-6 lg:p-8"><h2 className="text-2xl font-bold text-slate-900">AI Assistant</h2><p className="mt-2 max-w-xl text-slate-600">Gemini-powered financial insights will be connected in a later phase.</p></div></main></div>;
}
