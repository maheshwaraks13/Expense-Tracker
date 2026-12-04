import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { createSession } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    await connectToDatabase();
    const user = await User.findOne({ email: cleanEmail }).select("+passwordHash");
    if (!user || typeof password !== "string" || !(await bcrypt.compare(password, user.passwordHash))) return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
    await createSession(user._id);
    return NextResponse.json({ user: { id: user._id.toString(), name: user.name, email: user.email, currency: user.currency } });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: error.message?.includes("AUTH_SECRET") || error.message?.includes("MONGODB_URI") ? error.message : "Could not sign in. Please try again." }, { status: 500 });
  }
}
