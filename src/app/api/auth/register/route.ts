import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import {
  generateNumericOtp,
  hashOtp,
  hashPassword,
} from "@/lib/auth";
import { verifyRecaptchaToken } from "@/lib/recaptcha";
import { sendOtpEmail } from "@/lib/mailer";

export const dynamic = "force-dynamic";

interface RegisterBody {
  name?: string;
  email?: string;
  password?: string;
  recaptchaToken?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as RegisterBody;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Họ tên phải từ 2 đến 80 ký tự." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Địa chỉ email không hợp lệ." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Mật khẩu phải có ít nhất 6 ký tự." },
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

    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.isVerified) {
      return NextResponse.json(
        { error: "Email này đã được đăng ký và kích hoạt. Vui lòng đăng nhập." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const otp = generateNumericOtp();
    const otpHash = hashOtp(otp);
    const now = new Date();
    const otpExpires = new Date(now.getTime() + 5 * 60 * 1000);

    if (existingUser && !existingUser.isVerified) {
      existingUser.name = name;
      existingUser.passwordHash = passwordHash;
      existingUser.otpHash = otpHash;
      existingUser.otpExpires = otpExpires;
      existingUser.lastOtpSentAt = now;
      existingUser.otpPurpose = "verify";
      await existingUser.save();
    } else {
      await User.create({
        name,
        email,
        passwordHash,
        isVerified: false,
        otpHash,
        otpExpires,
        lastOtpSentAt: now,
        otpPurpose: "verify",
      });
    }

    await sendOtpEmail({
      to: email,
      recipientName: name,
      otp,
      purpose: "verify",
    });

    return NextResponse.json({
      ok: true,
      message:
        "Đăng ký thành công! Mã OTP 6 chữ số đã được gửi tới Gmail của bạn (hiệu lực 5 phút).",
      email,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Không thể hoàn tất đăng ký tài khoản.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
