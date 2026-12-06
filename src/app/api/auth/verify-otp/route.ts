import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import {
  isConfiguredAdminEmail,
  setAuthCookie,
  signAuthToken,
  verifyOtpHash,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

interface VerifyOtpBody {
  email?: string;
  otp?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as VerifyOtpBody;
    const email = body.email?.trim().toLowerCase() ?? "";
    const otp = body.otp?.trim() ?? "";

    if (!email || !/^\d{6}$/.test(otp)) {
      return NextResponse.json(
        { error: "Vui lòng nhập email và mã OTP gồm đúng 6 chữ số." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: "Không tìm thấy tài khoản với email này." },
        { status: 404 }
      );
    }

    if (user.isVerified) {
      return NextResponse.json(
        { error: "Tài khoản đã được xác thực trước đó. Bạn có thể đăng nhập." },
        { status: 400 }
      );
    }

    if (!user.otpExpires || user.otpExpires.getTime() < Date.now()) {
      return NextResponse.json(
        { error: "Mã OTP đã hết hạn (quá 5 phút). Vui lòng yêu cầu gửi lại mã mới." },
        { status: 400 }
      );
    }

    if (user.otpPurpose !== "verify" || !verifyOtpHash(otp, user.otpHash)) {
      return NextResponse.json(
        { error: "Mã OTP không chính xác." },
        { status: 400 }
      );
    }

    user.isVerified = true;
    user.otpHash = null;
    user.otpExpires = null;
    user.otpPurpose = null;
    if (isConfiguredAdminEmail(user.email)) {
      user.role = "admin";
    }
    await user.save();

    const token = await signAuthToken({
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
    });
    await setAuthCookie(token);

    return NextResponse.json({
      ok: true,
      message: "Xác thực tài khoản thành công! Chào mừng bạn đến với Hành Trình Di Sản Hà Tĩnh.",
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        totalPoints: user.totalPoints,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi xác thực OTP.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
