"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MailCheck, Loader2 } from "lucide-react";
import { OtpVerifyPanel } from "@/components/auth/OtpVerifyPanel";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { useLanguage } from "@/components/LanguageProvider";

export default function QuenMatKhauPage() {
  const router = useRouter();
  const { lang } = useLanguage();

  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"request" | "reset">("request");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRequestOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Không thể gửi mã OTP đặt lại mật khẩu.");
        return;
      }

      setStep("reset");
    } catch {
      setError("Lỗi kết nối máy chủ.");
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
          {lang === "vi" ? "Quên mật khẩu" : "Forgot Password"}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
          {step === "request"
            ? lang === "vi"
              ? "Nhập email tài khoản đã kích hoạt để nhận mã OTP 6 chữ số qua Gmail."
              : "Enter your verified email to receive a 6-digit password reset OTP."
            : lang === "vi"
            ? "Nhập mã OTP từ Gmail cùng mật khẩu mới của bạn."
            : "Enter the Gmail OTP code together with your new password."}
        </p>

        <div className="mt-6">
          {step === "request" ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-400/45 bg-red-950/65 p-3.5 text-xs text-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                  {lang === "vi" ? "Email đã đăng ký" : "Registered Email"}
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

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] py-3 text-sm font-bold text-[#F8F1E7] shadow-md transition hover:brightness-110 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <MailCheck className="h-4 w-4 text-[#F5C767]" />
                )}
                {lang === "vi"
                  ? "Gửi mã OTP khôi phục"
                  : "Send Reset OTP"}
              </button>
            </form>
          ) : (
            <OtpVerifyPanel
              email={email}
              purpose="reset"
              onVerified={() => {
                router.push("/dang-nhap");
              }}
            />
          )}
        </div>

        <div className="mt-6 border-t border-[#F5C767]/25 pt-4 text-center text-xs text-[#E5D7C6]">
          {lang === "vi" ? "Nhớ lại mật khẩu?" : "Remembered your password?"}{" "}
          <Link
            href="/dang-nhap"
            className="font-bold text-[#F5C767] hover:underline"
          >
            {lang === "vi" ? "Quay lại đăng nhập" : "Back to Sign In"}
          </Link>
        </div>
      </div>
    </div>
  );
}
