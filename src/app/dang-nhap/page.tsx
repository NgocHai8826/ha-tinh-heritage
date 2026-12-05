"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, Loader2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { OtpVerifyPanel } from "@/components/auth/OtpVerifyPanel";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";

export default function DangNhapPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();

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
        <HeritageBadgeSeal label="Xác thực JWT HttpOnly Cookie" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-[#6E2215]">
          {needsVerify
            ? "Hoàn tất xác thực Gmail OTP"
            : "Đăng nhập Hành Trình Di Sản"}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
          {needsVerify
            ? "Tài khoản của bạn cần xác thực mã OTP 6 chữ số trước khi đăng nhập."
            : "Đăng nhập để thi Quiz AI độc bản và theo dõi điểm vinh danh."}
        </p>

        <div className="mt-6">
          {!needsVerify ? (
            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@gmail.com"
                  className="mt-1.5 w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] px-4 py-2.5 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                    Mật khẩu
                  </label>
                  <Link
                    href="/quen-mat-khau"
                    className="text-xs font-semibold text-[#8B2E1E] hover:underline"
                  >
                    Quên mật khẩu?
                  </Link>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] px-4 py-2.5 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2E1E] to-[#A83B24] py-3 text-sm font-bold text-[#FAF6EE] shadow-md transition hover:brightness-110 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                Đăng nhập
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

        <div className="mt-6 border-t border-[#E2D3B8] pt-4 text-center text-xs text-[#5A4A42]">
          Chưa có tài khoản?{" "}
          <Link
            href="/dang-ky"
            className="font-bold text-[#8B2E1E] hover:underline"
          >
            Đăng ký ngay
          </Link>
        </div>
      </div>
    </div>
  );
}
