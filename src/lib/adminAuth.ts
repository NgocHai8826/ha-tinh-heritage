import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { getCurrentUser, isConfiguredAdminEmail } from "@/lib/auth";
import User from "@/models/User";

export interface VerifiedAdminSession {
  userId: string;
  email: string;
  name: string;
  role: "admin";
}

export async function getVerifiedAdminSession(): Promise<VerifiedAdminSession | null> {
  const payload = await getCurrentUser();
  if (!payload) return null;

  await connectDB();
  const user = await User.findById(payload.userId)
    .select("email name role isVerified")
    .lean();

  if (!user || !user.isVerified) return null;

  const isAdmin = user.role === "admin" || isConfiguredAdminEmail(user.email);
  if (!isAdmin) return null;

  return {
    userId: String(user._id),
    email: user.email,
    name: user.name,
    role: "admin",
  };
}

export function unauthorizedAdminResponse(hasSession: boolean): NextResponse {
  return NextResponse.json(
    {
      ok: false,
      error: hasSession
        ? "Tài khoản của bạn chưa có quyền quản trị hình ảnh."
        : "Vui lòng đăng nhập bằng tài khoản quản trị.",
    },
    { status: hasSession ? 403 : 401 }
  );
}
