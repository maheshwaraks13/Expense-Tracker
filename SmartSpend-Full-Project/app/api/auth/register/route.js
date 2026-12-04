import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import Transaction from "@/models/Transaction";
import Budget from "@/models/Budget";
import { createSession } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) {
  try {
    const { name, email, password } = await request.json();
    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (cleanName.length < 2 || cleanName.length > 80) return NextResponse.json({ error: "Name must be between 2 and 80 characters." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    if (typeof password !== "string" || password.length < 8 || password.length > 128) return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
    await connectToDatabase();
    if (await User.exists({ email: cleanEmail })) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    const user = await User.create({ name: cleanName, email: cleanEmail, passwordHash: await bcrypt.hash(password, 12), currency: "INR" });
    // The first account safely adopts records from the previous single-user milestone.
    if (await User.countDocuments() === 1) {
      await Promise.all([
        Transaction.updateMany({ userId: { $exists: false } }, { $set: { userId: user._id } }),
        Budget.updateMany({ userId: { $exists: false } }, { $set: { userId: user._id } }),
      ]);
    }
    await createSession(user._id);
    return NextResponse.json({ user: { id: user._id.toString(), name: user.name, email: user.email, currency: user.currency } }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: error.message?.includes("AUTH_SECRET") || error.message?.includes("MONGODB_URI") ? error.message : "Could not create your account. Please try again." }, { status: 500 });
  }
}
