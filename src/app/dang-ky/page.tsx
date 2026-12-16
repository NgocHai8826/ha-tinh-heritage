"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus, Loader2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { OtpVerifyPanel } from "@/components/auth/OtpVerifyPanel";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";

export default function DangKyPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { lang } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [step, setStep] = useState<"form" | "otp">("form");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Đăng ký thất bại.");
        return;
      }

      setStep("otp");
    } catch {
      setError("Lỗi kết nối máy chủ khi đăng ký.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="giay-do-surface rounded-2xl p-6 sm:p-8">
        <HeritageBadgeSeal
          label={
            lang === "vi"
              ? "Di sản Văn hóa Miền Trung • Non Hồng Sông La"
              : "Central Vietnam Heritage • Hong Mountain & La River"
          }
        />
        <h1 className="mt-4 font-serif text-2xl font-bold text-[#F5C767] drop-shadow-sm">
          {step === "form"
            ? lang === "vi"
              ? "Đăng ký Sứ giả Di sản"
              : "Register as Heritage Ambassador"
            : lang === "vi"
            ? "Xác thực Email qua Gmail OTP"
            : "Verify Email via Gmail OTP"}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
          {step === "form"
            ? lang === "vi"
              ? "Tạo tài khoản để tham gia Quiz AI độc bản và ghi danh Bảng vinh danh Di sản Hà Tĩnh."
              : "Create an account to join AI Heritage Quizzes and enter the Hall of Fame."
            : lang === "vi"
            ? "Nhập mã 6 chữ số đã gửi về hộp thư Gmail của bạn để kích hoạt tài khoản."
            : "Enter the 6-digit OTP sent to your Gmail inbox to activate your account."}
        </p>

        <div className="mt-6">
          {step === "form" ? (
            <form onSubmit={handleRegister} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-400/45 bg-red-950/65 p-3.5 text-xs text-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                  {lang === "vi" ? "Họ và tên" : "Full Name"}
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="mt-1.5 w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/75 px-4 py-2.5 text-sm text-[#F8F1E7] placeholder:text-[#E5D7C6]/50 focus:border-[#F5C767] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                  {lang === "vi" ? "Địa chỉ Gmail / Email" : "Gmail / Email Address"}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@gmail.com"
                  className="mt-1.5 w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/75 px-4 py-2.5 text-sm text-[#F8F1E7] placeholder:text-[#E5D7C6]/50 focus:border-[#F5C767] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                  {lang === "vi"
                    ? "Mật khẩu (tối thiểu 6 ký tự)"
                    : "Password (at least 6 characters)"}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/75 px-4 py-2.5 text-sm text-[#F8F1E7] placeholder:text-[#E5D7C6]/50 focus:border-[#F5C767] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] py-3 text-sm font-bold text-[#F8F1E7] shadow-md transition hover:brightness-110 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="h-4 w-4 text-[#F5C767]" />
                )}
                {lang === "vi"
                  ? "Đăng ký & Nhận mã OTP"
                  : "Sign Up & Send OTP"}
              </button>
            </form>
          ) : (
            <OtpVerifyPanel
              email={email}
              purpose="verify"
              onVerified={() => {
                void refreshUser().then(() => {
                  router.push("/quiz");
                });
              }}
            />
          )}
        </div>

        <div className="mt-6 border-t border-[#F5C767]/25 pt-4 text-center text-xs text-[#E5D7C6]">
          {lang === "vi" ? "Đã có tài khoản?" : "Already have an account?"}{" "}
          <Link
            href="/dang-nhap"
            className="font-bold text-[#F5C767] hover:underline"
          >
            {lang === "vi" ? "Đăng nhập ngay" : "Sign in now"}
          </Link>
        </div>
      </div>
    </div>
  );
}
