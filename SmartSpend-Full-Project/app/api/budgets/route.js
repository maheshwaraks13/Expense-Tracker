import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import Budget from "@/models/Budget";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function currentError(error) {
  console.error("Budgets API error:", error);
  const missingConfig = error.message?.includes("MONGODB_URI is not configured");
  return NextResponse.json(
    { error: missingConfig ? error.message : "Could not access budgets in MongoDB. Check your Atlas connection and network access." },
    { status: missingConfig ? 503 : 500 }
  );
}

export async function GET() {
  try {
    await connectToDatabase();
    const budgets = await Budget.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(budgets.map((item) => ({
      id: item._id.toString(),
      category: item.category,
      limit: item.limit,
      month: item.month,
    })));
  } catch (error) {
    return currentError(error);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const category = typeof body.category === "string" ? body.category.trim() : "";
    const limit = Number(body.limit);
    const month = body.month;

    if (!category || category.length > 50 || !Number.isFinite(limit) || limit <= 0 ||
        typeof month !== "string" || !/^\d{4}-\d{2}$/.test(month)) {
      return NextResponse.json({ error: "Please provide a valid category, positive limit and month (YYYY-MM)." }, { status: 400 });
    }

    await connectToDatabase();
    const budget = await Budget.findOneAndUpdate(
      { category, month },
      { $set: { limit } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({
      id: budget._id.toString(),
      category: budget.category,
      limit: budget.limit,
      month: budget.month,
    }, { status: 200 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
    }
    return currentError(error);
  }
}

export async function DELETE(request) {
  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id || !mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "A valid budget ID is required." }, { status: 400 });
    }
    await connectToDatabase();
    const deleted = await Budget.findByIdAndDelete(id);
    if (!deleted) return NextResponse.json({ error: "Budget not found." }, { status: 404 });
    return NextResponse.json({ success: true, id });
  } catch (error) {
    return currentError(error);
  }
}
