"use client";

import React, { useEffect, useState } from "react";
import { KeyRound, RefreshCw, Loader2, CheckCircle2 } from "lucide-react";

export function OtpVerifyPanel({
  email,
  purpose,
  onVerified,
}: {
  email: string;
  purpose: "verify" | "reset";
  onVerified: () => void;
}) {
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [cooldown, setCooldown] = useState(60);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(
    `Mã OTP 6 chữ số đã được gửi tới ${email} (hiệu lực 5 phút).`
  );

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const endpoint =
        purpose === "verify"
          ? "/api/auth/verify-otp"
          : "/api/auth/reset-password";
      const payload =
        purpose === "verify"
          ? { email, otp }
          : { email, otp, newPassword };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Mã OTP không hợp lệ.");
        return;
      }

      setInfo(data.message ?? "Xác thực thành công!");
      onVerified();
    } catch {
      setError("Lỗi kết nối máy chủ khi xác thực OTP.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (cooldown > 0 || resending) return;
    setResending(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        retryAfterSeconds?: number;
      };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Không thể gửi lại mã OTP.");
        if (data.retryAfterSeconds) {
          setCooldown(data.retryAfterSeconds);
        }
        return;
      }
      setInfo(data.message ?? "Đã gửi lại mã OTP mới tới Gmail của bạn.");
      setCooldown(60);
    } catch {
      setError("Lỗi kết nối khi gửi lại OTP.");
    } finally {
      setResending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {info && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <span>{info}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
          Mã OTP 6 chữ số (qua Gmail)
        </label>
        <div className="relative mt-1.5">
          <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C6A12]" />
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            required
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="Ví dụ: 482910"
            className="w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] py-3 pr-4 pl-10 font-mono text-lg tracking-[0.4em] text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
          />
        </div>
      </div>

      {purpose === "reset" && (
        <div>
          <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
            Mật khẩu mới (tối thiểu 6 ký tự)
          </label>
          <input
            type="password"
            minLength={6}
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Nhập mật khẩu mới"
            className="mt-1.5 w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] px-4 py-3 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
          />
        </div>
      )}

      <button
        type="submit"
        disabled={loading || otp.length !== 6}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2E1E] to-[#A83B24] py-3 text-sm font-bold text-[#FAF6EE] shadow-md transition hover:brightness-110 disabled:opacity-50"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {purpose === "verify"
          ? "Xác thực & Kích hoạt tài khoản"
          : "Xác nhận đặt lại mật khẩu"}
      </button>

      <div className="flex items-center justify-between pt-2 text-xs">
        <span className="text-[#5A4A42]">Chưa nhận được email?</span>
        <button
          type="button"
          disabled={cooldown > 0 || resending}
          onClick={() => void handleResend()}
          className="inline-flex items-center gap-1.5 font-semibold text-[#8B2E1E] disabled:text-[#9E8B7E]"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${resending ? "animate-spin" : ""}`}
          />
          {cooldown > 0
            ? `Gửi lại mã OTP (${cooldown}s)`
            : "Gửi lại mã OTP"}
        </button>
      </div>
    </form>
  );
}
