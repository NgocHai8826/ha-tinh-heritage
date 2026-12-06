import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import {
  isConfiguredAdminEmail,
  setAuthCookie,
  signAuthToken,
  verifyPassword,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

interface LoginBody {
  email?: string;
  password?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LoginBody;
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Vui lòng nhập đầy đủ email và mật khẩu." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: "Email hoặc mật khẩu không chính xác." },
        { status: 401 }
      );
    }

    const validPassword = await verifyPassword(password, user.passwordHash);
    if (!validPassword) {
      return NextResponse.json(
        { error: "Email hoặc mật khẩu không chính xác." },
        { status: 401 }
      );
    }

    if (!user.isVerified) {
      return NextResponse.json(
        {
          error:
            "Tài khoản chưa xác thực Gmail OTP. Vui lòng nhập mã OTP để kích hoạt tài khoản.",
          needsVerification: true,
          email: user.email,
        },
        { status: 403 }
      );
    }

    if (isConfiguredAdminEmail(user.email) && user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }

    const token = await signAuthToken({
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    });
    await setAuthCookie(token);

    return NextResponse.json({
      ok: true,
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        totalPoints: user.totalPoints,
        quizzesCompleted: user.quizzesCompleted,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Đăng nhập thất bại.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
