import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { getCurrentUser } from "@/lib/auth";
export const runtime = "nodejs";
export async function PATCH(request) {
  const current = await getCurrentUser();
  if (!current) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  try {
    const { currentPassword, newPassword } = await request.json();
    if (typeof newPassword !== "string" || newPassword.length < 8 || newPassword.length > 128) return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
    await connectToDatabase();
    const user = await User.findById(current.id).select("+passwordHash");
    if (!user || !(await bcrypt.compare(String(currentPassword || ""), user.passwordHash))) return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    user.passwordHash = await bcrypt.hash(newPassword, 12);
    await user.save();
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Could not change your password." }, { status: 500 }); }
}
