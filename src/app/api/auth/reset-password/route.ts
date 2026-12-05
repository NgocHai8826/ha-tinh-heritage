import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { hashPassword, verifyOtpHash } from "@/lib/auth";

export const dynamic = "force-dynamic";

interface ResetBody {
  email?: string;
  otp?: string;
  newPassword?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ResetBody;
    const email = body.email?.trim().toLowerCase() ?? "";
    const otp = body.otp?.trim() ?? "";
    const newPassword = body.newPassword ?? "";

    if (!email || !/^\d{6}$/.test(otp)) {
      return NextResponse.json(
        { error: "Vui lòng nhập email và mã OTP gồm 6 chữ số." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "Mật khẩu mới phải có ít nhất 6 ký tự." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email });
    if (!user || !user.isVerified) {
      return NextResponse.json(
        { error: "Tài khoản không tồn tại hoặc chưa kích hoạt." },
        { status: 404 }
      );
    }

    if (!user.otpExpires || user.otpExpires.getTime() < Date.now()) {
      return NextResponse.json(
        { error: "Mã OTP đã hết hạn. Vui lòng yêu cầu gửi lại mã mới." },
        { status: 400 }
      );
    }

    if (user.otpPurpose !== "reset" || !verifyOtpHash(otp, user.otpHash)) {
      return NextResponse.json(
        { error: "Mã OTP không chính xác." },
        { status: 400 }
      );
    }

    user.passwordHash = await hashPassword(newPassword);
    user.otpHash = null;
    user.otpExpires = null;
    user.otpPurpose = null;
    await user.save();

    return NextResponse.json({
      ok: true,
      message:
        "Đặt lại mật khẩu thành công! Bạn có thể đăng nhập bằng mật khẩu mới.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi đặt lại mật khẩu.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
