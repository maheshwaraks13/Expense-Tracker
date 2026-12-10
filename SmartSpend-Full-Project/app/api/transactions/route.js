import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import Transaction from "@/models/Transaction";
import { getCurrentUser } from "@/lib/auth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
function transactionType(category, type) {
  return category.trim().toLowerCase() === "salary" ? "income" : type;
}
function fail(error) {
  console.error("Transactions API error:", error);
  const missing = error.message?.includes("MONGODB_URI") || error.message?.includes("AUTH_SECRET");
  return NextResponse.json({ error: missing ? error.message : "Could not access transactions. Check your database connection." }, { status: missing ? 503 : 500 });
}
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    await connectToDatabase();
    const items = await Transaction.find({ userId: user.id }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(items.map(x => ({ id: x._id.toString(), title: x.title, amount: x.amount, category: x.category, type: transactionType(x.category, x.type), date: x.date })));
  } catch (e) { return fail(e); }
}
export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    const b = await request.json();
    const title = typeof b.title === "string" ? b.title.trim() : "";
    const category = typeof b.category === "string" ? b.category.trim() : "";
    const amount = Number(b.amount);
    if (!title || title.length > 100 || !category || category.length > 50 || !Number.isFinite(amount) || amount <= 0 || !["income", "expense"].includes(b.type) || typeof b.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(b.date)) return NextResponse.json({ error: "Please provide a valid title, positive amount, category, type and date." }, { status: 400 });
    await connectToDatabase();
    const type = transactionType(category, b.type);
    const x = await Transaction.create({ userId: user.id, title, amount, category, type, date: b.date });
    return NextResponse.json({ id: x._id.toString(), title: x.title, amount: x.amount, category: x.category, type: x.type, date: x.date }, { status: 201 });
  } catch (e) { if (e instanceof SyntaxError) return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 }); return fail(e); }
}
export async function DELETE(request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id || !mongoose.isValidObjectId(id)) return NextResponse.json({ error: "A valid transaction ID is required." }, { status: 400 });
  try {
    await connectToDatabase();
    const deleted = await Transaction.findOneAndDelete({ _id: id, userId: user.id });
    if (!deleted) return NextResponse.json({ error: "Transaction not found." }, { status: 404 });
    return NextResponse.json({ success: true, id });
  } catch (e) { return fail(e); }
}
