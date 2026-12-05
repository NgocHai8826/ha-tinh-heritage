"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import { MailCheck, Loader2, ShieldAlert } from "lucide-react";
import { OtpVerifyPanel } from "@/components/auth/OtpVerifyPanel";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";

export default function QuenMatKhauPage() {
  const router = useRouter();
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

  const [email, setEmail] = useState("");
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [step, setStep] = useState<"request" | "reset">("request");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRequestOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!recaptchaToken) {
      setError("Vui lòng xác nhận Google reCAPTCHA v2 trước khi gửi yêu cầu.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, recaptchaToken }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Không thể gửi mã OTP đặt lại mật khẩu.");
        recaptchaRef.current?.reset();
        setRecaptchaToken(null);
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
        <HeritageBadgeSeal label="Khôi phục mật khẩu qua Gmail OTP" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-[#6E2215]">
          Quên mật khẩu
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
          {step === "request"
            ? "Nhập email tài khoản đã kích hoạt và xác nhận reCAPTCHA để nhận mã OTP 6 chữ số."
            : "Nhập mã OTP từ Gmail cùng mật khẩu mới của bạn."}
        </p>

        <div className="mt-6">
          {step === "request" ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                  Email đã đăng ký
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
                  <MailCheck className="h-4 w-4" />
                )}
                Gửi mã OTP khôi phục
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

        <div className="mt-6 border-t border-[#E2D3B8] pt-4 text-center text-xs text-[#5A4A42]">
          Nhớ lại mật khẩu?{" "}
          <Link
            href="/dang-nhap"
            className="font-bold text-[#8B2E1E] hover:underline"
          >
            Quay lại đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
}
