import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { getCurrentUser } from "@/lib/auth";
export const runtime = "nodejs";
export async function PATCH(request) {
  const current = await getCurrentUser();
  if (!current) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    const { name, currency } = await request.json();
    const cleanName = typeof name === "string" ? name.trim() : "";
    if (cleanName.length < 2 || cleanName.length > 80) return NextResponse.json({ error: "Name must be between 2 and 80 characters." }, { status: 400 });
    if (!["INR", "USD", "EUR", "GBP"].includes(currency)) return NextResponse.json({ error: "Choose a supported currency." }, { status: 400 });
    await connectToDatabase();
    const user = await User.findByIdAndUpdate(current.id, { name: cleanName, currency }, { new: true, runValidators: true }).select("name email currency");
    return NextResponse.json({ user: { id: user._id.toString(), name: user.name, email: user.email, currency: user.currency } });
  } catch { return NextResponse.json({ error: "Could not update your profile." }, { status: 500 }); }
}
