"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, Loader2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { OtpVerifyPanel } from "@/components/auth/OtpVerifyPanel";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";

export default function DangNhapPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { lang } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [needsVerify, setNeedsVerify] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        needsVerification?: boolean;
      };

      if (res.status === 403 && data.needsVerification) {
        setNeedsVerify(true);
        setError(data.error ?? "Tài khoản chưa kích hoạt OTP.");
        return;
      }

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Email hoặc mật khẩu không chính xác.");
        return;
      }

      await refreshUser();
      router.push("/quiz");
    } catch {
      setError("Lỗi kết nối máy chủ khi đăng nhập.");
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
          {needsVerify
            ? lang === "vi"
              ? "Hoàn tất xác thực Gmail OTP"
              : "Complete Gmail OTP Verification"
            : lang === "vi"
            ? "Đăng nhập Hành Trình Di Sản"
            : "Sign In to Ha Tinh Heritage"}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
          {needsVerify
            ? lang === "vi"
              ? "Tài khoản của bạn cần xác thực mã OTP 6 chữ số trước khi đăng nhập."
              : "Your account requires 6-digit OTP verification before signing in."
            : lang === "vi"
            ? "Đăng nhập để thi Quiz AI độc bản và theo dõi điểm vinh danh."
            : "Sign in to join AI Heritage Quizzes and track your leaderboard points."}
        </p>

        <div className="mt-6">
          {!needsVerify ? (
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-400/45 bg-red-950/65 p-3.5 text-xs text-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                  Email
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
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                    {lang === "vi" ? "Mật khẩu" : "Password"}
                  </label>
                  <Link
                    href="/quen-mat-khau"
                    className="text-xs font-semibold text-[#F5C767] hover:underline"
                  >
                    {lang === "vi" ? "Quên mật khẩu?" : "Forgot password?"}
                  </Link>
                </div>
                <input
                  type="password"
                  required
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
                  <LogIn className="h-4 w-4 text-[#F5C767]" />
                )}
                {lang === "vi" ? "Đăng nhập" : "Sign In"}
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
          {lang === "vi" ? "Chưa có tài khoản?" : "Don't have an account?"}{" "}
          <Link
            href="/dang-ky"
            className="font-bold text-[#F5C767] hover:underline"
          >
            {lang === "vi" ? "Đăng ký ngay" : "Sign up now"}
          </Link>
        </div>
      </div>
    </div>
  );
}
