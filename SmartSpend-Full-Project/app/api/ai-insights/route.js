import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import { getCurrentUser } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "Gemini is not configured. Add GEMINI_API_KEY to .env.local." }, { status: 503 });
    await connectToDatabase();
    const transactions = await Transaction.find({ userId: user.id }).sort({ date: -1 }).limit(300).lean();
    if (!transactions.length) return NextResponse.json({ error: "Add a few transactions first so Gemini can analyze your spending." }, { status: 400 });
    const safe = transactions.map(x => ({ title: x.title.slice(0,80), amount: x.amount, category: x.category.slice(0,40), type: x.type, date: x.date }));
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are SmartSpend, a careful personal finance assistant. Analyze these transactions in ${user.currency || "INR"}. Give practical, non-judgmental educational insights, not investment or tax advice. Do not invent facts. Use headings: Spending snapshot, What looks good, Things to watch, Practical next steps. Keep concise.\n\n${JSON.stringify(safe)}`,
    });
    return NextResponse.json({ insight: response.text || "I couldn't generate an insight just now. Please try again." });
  } catch (error) {
    console.error("Gemini insight error:", error);
    return NextResponse.json({ error: "The AI request failed. Check your API key and internet connection." }, { status: 500 });
  }
}
