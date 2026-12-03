import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDatabase from "@/lib/mongodb";
import Transaction from "@/models/Transaction";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function databaseError(error) {
  console.error("Transactions API error:", error);
  const missingConfig = error.message?.includes("MONGODB_URI is not configured");
  return NextResponse.json(
    {
      error: missingConfig
        ? error.message
        : "Could not connect to the database. Check your Atlas connection, database user, and network access.",
    },
    { status: missingConfig ? 503 : 500 }
  );
}

export async function GET() {
  try {
    await connectToDatabase();
    const transactions = await Transaction.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(
      transactions.map((item) => ({
        id: item._id.toString(),
        title: item.title,
        amount: item.amount,
        category: item.category,
        type: item.type,
        date: item.date,
      }))
    );
  } catch (error) {
    return databaseError(error);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const amount = Number(body.amount);
    const category = typeof body.category === "string" ? body.category.trim() : "";
    const type = body.type;
    const date = body.date;

    if (!title || title.length > 100 || !category || category.length > 50 ||
        !Number.isFinite(amount) || amount <= 0 ||
        !["income", "expense"].includes(type) ||
        typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: "Please provide a valid title, positive amount, category, type and date." }, { status: 400 });
    }

    await connectToDatabase();
    const created = await Transaction.create({ title, amount, category, type, date });

    return NextResponse.json(
      {
        id: created._id.toString(),
        title: created.title,
        amount: created.amount,
        category: created.category,
        type: created.type,
        date: created.date,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
    }
    return databaseError(error);
  }
}

export async function DELETE(request) {
  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id || !mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "A valid transaction ID is required." }, { status: 400 });
    }

    await connectToDatabase();
    const deleted = await Transaction.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Transaction not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, id });
  } catch (error) {
    return databaseError(error);
  }
}
