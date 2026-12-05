import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const payload = await getCurrentUser();
    if (!payload) {
      return NextResponse.json({ user: null });
    }

    await connectDB();
    const user = await User.findById(payload.userId)
      .select("name email role totalPoints quizzesCompleted isVerified")
      .lean();

    if (!user || !user.isVerified) {
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        totalPoints: user.totalPoints,
        quizzesCompleted: user.quizzesCompleted,
      },
    });
  } catch {
    return NextResponse.json({ user: null });
  }
}
