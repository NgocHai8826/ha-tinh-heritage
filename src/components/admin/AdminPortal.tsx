"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Images,
  Landmark,
  LayoutDashboard,
  Loader2,
  Lock,
  Music,
  ShieldAlert,
  Trophy,
  Users,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { ImageGovernanceConsole } from "@/components/admin/ImageGovernanceConsole";
import { AdminOverviewTab } from "@/components/admin/AdminOverviewTab";
import { AdminHeritageTab } from "@/components/admin/AdminHeritageTab";
import { AdminViGiamTab } from "@/components/admin/AdminViGiamTab";
import { AdminQuizTab } from "@/components/admin/AdminQuizTab";
import { AdminUsersTab } from "@/components/admin/AdminUsersTab";

export type AdminTabKey =
  | "overview"
  | "heritage"
  | "images"
  | "vigiam"
  | "quiz"
  | "users";

const TABS: Array<{
  key: AdminTabKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: "overview", label: "Tổng quan", icon: LayoutDashboard },
  { key: "heritage", label: "Di sản & Địa danh", icon: Landmark },
  { key: "images", label: "Hình ảnh & Bản quyền", icon: Images },
  { key: "vigiam", label: "Dân ca Ví, Giặm", icon: Music },
  { key: "quiz", label: "Ngân hàng Quiz", icon: Trophy },
  { key: "users", label: "Người dùng", icon: Users },
];

export function AdminPortal() {
  const { user, loading } = useAuth();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as AdminTabKey | null;

  const urlTab =
    tabParam && TABS.some((t) => t.key === tabParam) ? tabParam : "overview";
  const [selectedTab, setSelectedTab] = useState<AdminTabKey | null>(null);
  const activeTab = selectedTab ?? urlTab;

  function setActiveTab(next: AdminTabKey) {
    setSelectedTab(next);
  }

  if (loading) {
    return (
      <div className="giay-do-surface flex items-center justify-center rounded-2xl p-14 text-sm text-[#E5D7C6]">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#F5C767]" />
        Đang kiểm tra quyền truy cập Quản trị...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="giay-do-surface mx-auto max-w-xl rounded-2xl p-8 text-center">
        <Lock className="mx-auto h-10 w-10 text-[#F5C767]" />
        <h2 className="mt-3 font-serif text-xl font-bold text-[#F5C767]">
          Khu vực dành riêng cho Quản trị viên
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#E5D7C6]">
          Vui lòng đăng nhập bằng tài khoản có quyền <code>admin</code> để quản
          lý di sản, hình ảnh, bài hát Ví Giặm, ngân hàng câu hỏi và người dùng.
        </p>
        <Link
          href="/dang-nhap"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-5 py-2.5 text-xs font-semibold text-[#F8F1E7] hover:brightness-110"
        >
          Đăng nhập ngay
        </Link>
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div className="giay-do-surface mx-auto max-w-xl rounded-2xl p-8 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-amber-300" />
        <h2 className="mt-3 font-serif text-xl font-bold text-[#F5C767]">
          Không đủ quyền truy cập
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#E5D7C6]">
          Tài khoản <strong>{user.email}</strong> hiện đang ở vai trò thành viên
          thông thường (<code>user</code>), chưa được cấp quyền quản trị hệ thống.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/45 bg-[#1B0905]/80 px-5 py-2.5 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E]"
        >
          Quay về Trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Admin Tab Bar */}
      <div className="giay-do-surface flex flex-wrap items-center gap-2 rounded-2xl p-2.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? "border border-[#F5C767]/55 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                  : "text-[#E5D7C6] hover:bg-[#3B170E]/75 hover:text-[#F5C767]"
              }`}
            >
              <Icon className="h-4 w-4 text-[#F5C767]" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {activeTab === "overview" && (
        <AdminOverviewTab onSelectTab={(nextTab) => setActiveTab(nextTab)} />
      )}
      {activeTab === "heritage" && <AdminHeritageTab />}
      {activeTab === "images" && <ImageGovernanceConsole />}
      {activeTab === "vigiam" && <AdminViGiamTab />}
      {activeTab === "quiz" && <AdminQuizTab />}
      {activeTab === "users" && <AdminUsersTab />}
    </div>
  );
}
