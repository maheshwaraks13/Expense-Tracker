import { GoogleGenAI } from "@google/genai";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "Gemini is not configured yet. Add GEMINI_API_KEY to your .env.local file and restart the development server." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const transactions = Array.isArray(body.transactions) ? body.transactions.slice(0, 300) : [];
    if (transactions.length === 0) {
      return Response.json({ error: "Add a few transactions first so Gemini can analyze your spending." }, { status: 400 });
    }

    const safeTransactions = transactions.map((item) => ({
      title: String(item.title || "Transaction").slice(0, 80),
      amount: Number(item.amount) || 0,
      category: String(item.category || "Other").slice(0, 40),
      type: item.type === "income" ? "income" : "expense",
      date: String(item.date || "").slice(0, 10),
    }));

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are SmartSpend, a careful personal finance assistant. Analyze the user's transactions below. All amounts are in Indian rupees (INR). Give practical, non-judgmental educational insights, not investment or tax advice. Do not invent facts. Mention patterns only when supported by the data. Format your response in clear Markdown with these headings: "## Spending snapshot", "## What looks good", "## Things to watch", and "## Practical next steps". Keep it concise and specific. If the data is limited, say so.\n\nTransactions:\n${JSON.stringify(safeTransactions)}`,
    });

    return Response.json({ insight: response.text || "I couldn't generate an insight just now. Please try again." });
  } catch (error) {
    console.error("Gemini insight error:", error);
    return Response.json({ error: "The AI request failed. Check your API key and internet connection, then try again." }, { status: 500 });
  }
}
