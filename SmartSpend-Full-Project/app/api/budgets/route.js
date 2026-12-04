import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import Budget from "@/models/Budget";
import { getCurrentUser } from "@/lib/auth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
function fail(error) {
  console.error("Budgets API error:", error);
  const missing = error.message?.includes("MONGODB_URI") || error.message?.includes("AUTH_SECRET");
  return NextResponse.json({ error: missing ? error.message : "Could not access budgets. Check your database connection." }, { status: missing ? 503 : 500 });
}
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    await connectToDatabase();
    const items = await Budget.find({ userId: user.id }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(items.map(x => ({ id: x._id.toString(), category: x.category, limit: x.limit, month: x.month })));
  } catch (e) { return fail(e); }
}
export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    const b = await request.json();
    const category = typeof b.category === "string" ? b.category.trim() : "";
    const limit = Number(b.limit);
    if (!category || category.length > 50 || !Number.isFinite(limit) || limit <= 0 || typeof b.month !== "string" || !/^\d{4}-\d{2}$/.test(b.month)) return NextResponse.json({ error: "Please provide a valid category, positive limit and month." }, { status: 400 });
    await connectToDatabase();
    const x = await Budget.findOneAndUpdate({ userId: user.id, category, month: b.month }, { $set: { limit } }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true });
    return NextResponse.json({ id: x._id.toString(), category: x.category, limit: x.limit, month: x.month });
  } catch (e) { if (e instanceof SyntaxError) return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 }); return fail(e); }
}
export async function DELETE(request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id || !mongoose.isValidObjectId(id)) return NextResponse.json({ error: "A valid budget ID is required." }, { status: 400 });
  try {
    await connectToDatabase();
    const deleted = await Budget.findOneAndDelete({ _id: id, userId: user.id });
    if (!deleted) return NextResponse.json({ error: "Budget not found." }, { status: 404 });
    return NextResponse.json({ success: true, id });
  } catch (e) { return fail(e); }
}
