"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import { UserPlus, Loader2, ShieldAlert } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { OtpVerifyPanel } from "@/components/auth/OtpVerifyPanel";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";

export default function DangKyPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [siteKey, setSiteKey] = useState(
    () => process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? ""
  );

  useEffect(() => {
    if (siteKey) return;
    let active = true;
    fetch("/api/auth/recaptcha-config", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { siteKey?: string } | null) => {
        if (active && data?.siteKey) {
          setSiteKey(data.siteKey);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [siteKey]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);

  const [step, setStep] = useState<"form" | "otp">("form");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!recaptchaToken) {
      setError("Vui lòng tích vào ô xác thực Tôi không phải người máy (reCAPTCHA v2).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, recaptchaToken }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Đăng ký thất bại.");
        recaptchaRef.current?.reset();
        setRecaptchaToken(null);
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
        <HeritageBadgeSeal label="Bảo mật reCAPTCHA v2 & Gmail OTP" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-[#6E2215]">
          {step === "form"
            ? "Đăng ký Sứ giả Di sản"
            : "Xác thực Email qua Gmail OTP"}
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
          {step === "form"
            ? "Tạo tài khoản để tham gia Quiz AI độc bản và ghi danh Bảng vinh danh Di sản Hà Tĩnh."
            : "Nhập mã 6 chữ số đã gửi về hộp thư Gmail của bạn để kích hoạt tài khoản."}
        </p>

        <div className="mt-6">
          {step === "form" ? (
            <form onSubmit={handleRegister} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                  Họ và tên
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="mt-1.5 w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] px-4 py-2.5 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                  Địa chỉ Gmail / Email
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
                <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                  Mật khẩu (tối thiểu 6 ký tự)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] px-4 py-2.5 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
                />
              </div>

              {/* Google reCAPTCHA v2 */}
              <div className="pt-1">
                {siteKey ? (
                  <div className="overflow-x-auto">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={siteKey}
                      onChange={(token) => setRecaptchaToken(token)}
                      onExpired={() => setRecaptchaToken(null)}
                    />
                  </div>
                ) : (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>
                      Chưa cấu hình{" "}
                      <code className="rounded bg-white px-1">
                        NEXT_PUBLIC_RECAPTCHA_SITE_KEY
                      </code>{" "}
                      trong <code className="rounded bg-white px-1">.env.local</code>.
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || !siteKey}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2E1E] to-[#A83B24] py-3 text-sm font-bold text-[#FAF6EE] shadow-md transition hover:brightness-110 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="h-4 w-4" />
                )}
                Đăng ký &amp; Nhận mã OTP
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
          Đã có tài khoản?{" "}
          <Link
            href="/dang-nhap"
            className="font-bold text-[#8B2E1E] hover:underline"
          >
            Đăng nhập ngay
          </Link>
        </div>
      </div>
    </div>
  );
}
