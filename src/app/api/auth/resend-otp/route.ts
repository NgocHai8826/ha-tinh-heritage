import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { generateNumericOtp, hashOtp } from "@/lib/auth";
import { sendOtpEmail, type OtpEmailPurpose } from "@/lib/mailer";

export const dynamic = "force-dynamic";

const RESEND_COOLDOWN_MS = 60 * 1000;

interface ResendOtpBody {
  email?: string;
  purpose?: OtpEmailPurpose;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ResendOtpBody;
    const email = body.email?.trim().toLowerCase() ?? "";
    const purpose: OtpEmailPurpose =
      body.purpose === "reset" ? "reset" : "verify";

    if (!email) {
      return NextResponse.json(
        { error: "Vui lòng cung cấp địa chỉ email." },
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

    if (purpose === "verify" && user.isVerified) {
      return NextResponse.json(
        { error: "Tài khoản này đã được xác thực." },
        { status: 400 }
      );
    }

    if (purpose === "reset" && !user.isVerified) {
      return NextResponse.json(
        { error: "Tài khoản chưa được kích hoạt xác thực email." },
        { status: 400 }
      );
    }

    if (user.lastOtpSentAt) {
      const elapsed = Date.now() - user.lastOtpSentAt.getTime();
      if (elapsed < RESEND_COOLDOWN_MS) {
        const waitSeconds = Math.ceil((RESEND_COOLDOWN_MS - elapsed) / 1000);
        return NextResponse.json(
          {
            error: `Vui lòng đợi ${waitSeconds} giây trước khi gửi lại mã OTP.`,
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
    user.otpPurpose = purpose;
    await user.save();

    await sendOtpEmail({
      to: user.email,
      recipientName: user.name,
      otp,
      purpose,
    });

    return NextResponse.json({
      ok: true,
      message: "Đã gửi lại mã OTP 6 chữ số tới Gmail của bạn.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Không thể gửi lại mã OTP.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
