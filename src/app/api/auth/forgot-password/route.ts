import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { generateNumericOtp, hashOtp } from "@/lib/auth";
import { verifyRecaptchaToken } from "@/lib/recaptcha";
import { sendOtpEmail } from "@/lib/mailer";

export const dynamic = "force-dynamic";

const COOLDOWN_MS = 60 * 1000;

interface ForgotBody {
  email?: string;
  recaptchaToken?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ForgotBody;
    const email = body.email?.trim().toLowerCase() ?? "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Vui lòng nhập địa chỉ email hợp lệ." },
        { status: 400 }
      );
    }

    const captchaCheck = await verifyRecaptchaToken(body.recaptchaToken);
    if (!captchaCheck.ok) {
      return NextResponse.json(
        { error: captchaCheck.error ?? "Xác thực reCAPTCHA thất bại." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email });
    if (!user || !user.isVerified) {
      return NextResponse.json(
        {
          error:
            "Không tìm thấy tài khoản đã kích hoạt gắn với email này.",
        },
        { status: 404 }
      );
    }

    if (user.lastOtpSentAt) {
      const elapsed = Date.now() - user.lastOtpSentAt.getTime();
      if (elapsed < COOLDOWN_MS) {
        const waitSeconds = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
        return NextResponse.json(
          {
            error: `Vui lòng đợi ${waitSeconds} giây trước khi yêu cầu mã mới.`,
            retryAfterSeconds: waitSeconds,
          },
          { status: 429 }
        );
      }
    }

    const otp = generateNumericOtp();
    const now = new Date();
    user.otpHash = hashOtp(otp);
    user.otpExpires = new Date(now.getTime() + 5 * 60 * 1000);
    user.lastOtpSentAt = now;
    user.otpPurpose = "reset";
    await user.save();

    await sendOtpEmail({
      to: user.email,
      recipientName: user.name,
      otp,
      purpose: "reset",
    });

    return NextResponse.json({
      ok: true,
      message:
        "Mã OTP đặt lại mật khẩu đã được gửi tới Gmail của bạn (hiệu lực 5 phút).",
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Không thể gửi yêu cầu đặt lại mật khẩu.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
