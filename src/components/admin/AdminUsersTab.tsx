"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Loader2, ShieldCheck, UserCog } from "lucide-react";

interface AdminUserRecord {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  isVerified: boolean;
  totalPoints: number;
  quizzesCompleted: number;
  isConfiguredAdmin: boolean;
  isSelf: boolean;
  createdAt: string;
}

export function AdminUsersTab() {
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/users", { cache: "no-store" });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        users?: AdminUserRecord[];
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Không tải được danh sách người dùng.");
        return;
      }
      setUsers(json.users ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/users", { cache: "no-store" })
      .then((res) => res.json())
      .then(
        (json: {
          ok?: boolean;
          error?: string;
          users?: AdminUserRecord[];
        }) => {
          if (!active) return;
          if (!json.ok) {
            setErrorMsg(json.error || "Không tải được danh sách người dùng.");
          } else {
            setErrorMsg(null);
            setUsers(json.users ?? []);
          }
          setLoading(false);
        }
      )
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function updateUser(
    user: AdminUserRecord,
    patch: { role?: "user" | "admin"; isVerified?: boolean }
  ) {
    setBusyId(user._id);
    setNotice(null);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, ...patch }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Không thể cập nhật người dùng.");
        return;
      }
      setNotice(json.message || "Đã cập nhật.");
      await loadUsers();
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      {notice && (
        <div className="rounded-xl border border-emerald-400/40 bg-emerald-950/60 px-4 py-2.5 text-xs text-emerald-100">
          {notice}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl border border-red-400/40 bg-red-950/70 px-4 py-2.5 text-xs text-red-100">
          {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="giay-do-surface flex items-center justify-center rounded-2xl p-10 text-xs text-[#E5D7C6]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#F5C767]" />
          Đang tải danh sách tài khoản...
        </div>
      ) : (
        <div className="space-y-2.5">
          {users.map((u) => (
            <div
              key={u._id}
              className="giay-do-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-serif text-sm font-bold text-[#F5C767]">
                    {u.name}
                  </span>
                  <span className="text-xs text-[#E5D7C6]">{u.email}</span>
                  {u.role === "admin" && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C767]/50 bg-[#9E2A1C] px-2 py-0.5 text-[10px] font-bold text-[#F8F1E7]">
                      <ShieldCheck className="h-3 w-3 text-[#F5C767]" />
                      Admin{u.isSelf ? " (Bạn)" : ""}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      u.isVerified
                        ? "bg-emerald-950/80 text-emerald-300"
                        : "bg-amber-950/80 text-amber-200"
                    }`}
                  >
                    {u.isVerified ? "Đã xác thực OTP" : "Chưa xác thực"}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#E5D7C6]/75">
                  Điểm Quiz: {u.totalPoints} · Lượt chơi: {u.quizzesCompleted} ·
                  Ngày tạo: {new Date(u.createdAt).toLocaleDateString("vi-VN")}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!u.isVerified && (
                  <button
                    type="button"
                    disabled={busyId === u._id}
                    onClick={() => void updateUser(u, { isVerified: true })}
                    className="inline-flex items-center gap-1 rounded-xl border border-emerald-400/45 bg-emerald-950/70 px-3 py-1.5 text-xs font-semibold text-emerald-100 hover:bg-emerald-900 disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Kích hoạt OTP
                  </button>
                )}

                {!u.isSelf && !u.isConfiguredAdmin && (
                  <button
                    type="button"
                    disabled={busyId === u._id}
                    onClick={() =>
                      void updateUser(u, {
                        role: u.role === "admin" ? "user" : "admin",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-[#F5C767]/40 bg-[#1B0905]/80 px-3 py-1.5 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E] disabled:opacity-50"
                  >
                    <UserCog className="h-3.5 w-3.5" />
                    {u.role === "admin" ? "Hạ xuống User" : "Cấp quyền Admin"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
