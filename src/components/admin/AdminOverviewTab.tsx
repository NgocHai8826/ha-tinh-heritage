"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Clock,
  ExternalLink,
  Images,
  Landmark,
  Loader2,
  Music,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

interface OverviewResponse {
  ok: boolean;
  error?: string;
  admin?: { name: string; email: string };
  stats?: {
    totalHeritages: number;
    categoryBreakdown: Record<string, number>;
    missingImageArticles: number;
    verifiedImageCount: number;
    pendingImageCount: number;
    totalSongs: number;
    totalQuestions: number;
    totalUsers: number;
    verifiedUsers: number;
    adminUsers: number;
    lastSyncAt: string | null;
    nextSyncInSeconds: number;
  };
  recentHeritages?: Array<{
    _id: string;
    slug: string;
    title: { vi: string; en: string };
    category: string;
    district: string;
    hasImage: boolean;
    isSeeded: boolean;
    createdAt: string;
  }>;
}

const CATEGORY_LABELS: Record<string, string> = {
  landmark: "Danh thắng",
  relic: "Di tích / Lịch sử",
  celebrity: "Danh nhân",
  tourism: "Địa điểm du lịch",
  festival: "Lễ hội",
};

export function AdminOverviewTab({
  onSelectTab,
}: {
  onSelectTab: (tab: "heritage" | "images" | "vigiam" | "quiz" | "users") => void;
}) {
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      const json = (await res.json()) as OverviewResponse;
      setData(json);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/overview", { cache: "no-store" })
      .then((res) => res.json() as Promise<OverviewResponse>)
      .then((json) => {
        if (!active) return;
        setData(json);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleManualSync() {
    setSyncing(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/overview", { method: "POST" });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        totalHeritages?: number;
        report?: {
          mode: string;
          processedItems: string[];
          elapsedMs: number;
        };
      };
      if (!json.ok) {
        setNotice(json.error || "Không thể chạy đồng bộ.");
        return;
      }
      const processed = json.report?.processedItems?.join(", ") || "Không có mục mới";
      setNotice(
        `Đồng bộ xong (${json.report?.mode}, ${json.report?.elapsedMs ?? 0}ms): ${processed}. Tổng hiện có ${json.totalHeritages} bài.`
      );
      await loadOverview();
    } finally {
      setSyncing(false);
    }
  }

  if (loading && !data) {
    return (
      <div className="giay-do-surface flex items-center justify-center rounded-2xl p-12 text-sm text-[#E5D7C6]">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#F5C767]" />
        Đang tải số liệu tổng quan hệ thống...
      </div>
    );
  }

  const stats = data?.stats;
  if (!stats) {
    return (
      <div className="giay-do-surface rounded-2xl p-6 text-sm text-red-200">
        {data?.error || "Không tải được dữ liệu tổng quan."}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {notice && (
        <div className="rounded-xl border border-[#F5C767]/45 bg-[#2B100A] px-4 py-3 text-xs text-[#F8F1E7]">
          {notice}
        </div>
      )}

      {/* Primary KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <button
          type="button"
          onClick={() => onSelectTab("heritage")}
          className="giay-do-surface rounded-2xl p-4 text-left transition hover:border-[#F5C767]/70"
        >
          <div className="flex items-center justify-between text-xs text-[#E5D7C6]">
            <span>Di sản &amp; Địa danh</span>
            <Landmark className="h-4 w-4 text-[#F5C767]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-[#F5C767]">
            {stats.totalHeritages}
          </p>
          <p className="mt-1 text-[11px] text-[#E5D7C6]/80">
            Chưa có ảnh: {stats.missingImageArticles} bài
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("images")}
          className="giay-do-surface rounded-2xl p-4 text-left transition hover:border-[#F5C767]/70"
        >
          <div className="flex items-center justify-between text-xs text-[#E5D7C6]">
            <span>Ảnh xác minh bản quyền</span>
            <Images className="h-4 w-4 text-emerald-300" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-emerald-300">
            {stats.verifiedImageCount}
          </p>
          <p className="mt-1 text-[11px] text-[#E5D7C6]/80">
            Chờ duyệt: {stats.pendingImageCount} ảnh
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("vigiam")}
          className="giay-do-surface rounded-2xl p-4 text-left transition hover:border-[#F5C767]/70"
        >
          <div className="flex items-center justify-between text-xs text-[#E5D7C6]">
            <span>Không gian Ví, Giặm</span>
            <Music className="h-4 w-4 text-[#F5C767]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-[#F5C767]">
            {stats.totalSongs}
          </p>
          <p className="mt-1 text-[11px] text-[#E5D7C6]/80">
            Làn điệu nguồn chính thống
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("quiz")}
          className="giay-do-surface rounded-2xl p-4 text-left transition hover:border-[#F5C767]/70"
        >
          <div className="flex items-center justify-between text-xs text-[#E5D7C6]">
            <span>Ngân hàng Quiz</span>
            <Trophy className="h-4 w-4 text-[#F5C767]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-[#F5C767]">
            {stats.totalQuestions}
          </p>
          <p className="mt-1 text-[11px] text-[#E5D7C6]/80">
            Câu hỏi song ngữ Việt - Anh
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("users")}
          className="giay-do-surface rounded-2xl p-4 text-left transition hover:border-[#F5C767]/70"
        >
          <div className="flex items-center justify-between text-xs text-[#E5D7C6]">
            <span>Tài khoản hệ thống</span>
            <Users className="h-4 w-4 text-[#F5C767]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-[#F5C767]">
            {stats.totalUsers}
          </p>
          <p className="mt-1 text-[11px] text-[#E5D7C6]/80">
            Đã OTP: {stats.verifiedUsers} · Admin: {stats.adminUsers}
          </p>
        </button>
      </div>

      {/* Category Breakdown + Sync Status */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="giay-do-surface rounded-2xl p-5">
          <h3 className="flex items-center gap-2 font-serif text-base font-bold text-[#F5C767]">
            <Sparkles className="h-4 w-4" />
            Phân bố Di sản theo Chủ đề
          </h3>
          <div className="mt-4 space-y-3">
            {Object.entries(stats.categoryBreakdown).map(([cat, count]) => {
              const pct =
                stats.totalHeritages > 0
                  ? Math.round((count / stats.totalHeritages) * 100)
                  : 0;
              return (
                <div key={cat}>
                  <div className="flex justify-between text-xs text-[#E5D7C6]">
                    <span>{CATEGORY_LABELS[cat] || cat}</span>
                    <span className="font-semibold text-[#F5C767]">
                      {count} bài ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#1B0905]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#9E2A1C] to-[#F5C767]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="giay-do-surface flex flex-col justify-between rounded-2xl p-5">
          <div>
            <h3 className="flex items-center gap-2 font-serif text-base font-bold text-[#F5C767]">
              <Clock className="h-4 w-4" />
              Trạng thái Quét &amp; Làm giàu Dữ liệu (5 phút/lần)
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#E5D7C6]/90">
              Hệ thống tự động quét thêm danh thắng, di tích, danh nhân mới từ
              Wikipedia API và làm giàu nội dung song ngữ qua Gemini.
            </p>
            <div className="mt-4 space-y-1.5 rounded-xl border border-[#F5C767]/20 bg-[#1B0905]/70 p-3 text-xs text-[#E5D7C6]">
              <div>
                Lần quét gần nhất:{" "}
                <strong className="text-[#F8F1E7]">
                  {stats.lastSyncAt
                    ? new Date(stats.lastSyncAt).toLocaleString("vi-VN")
                    : "Chưa chạy"}
                </strong>
              </div>
              <div>
                Chu kỳ tự động tiếp theo:{" "}
                <strong className="text-[#F5C767]">
                  {stats.nextSyncInSeconds === 0
                    ? "Sẵn sàng quét ngay"
                    : `${stats.nextSyncInSeconds} giây nữa`}
                </strong>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={syncing}
              onClick={() => void handleManualSync()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-4 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110 disabled:opacity-50"
            >
              {syncing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" />
              )}
              Chạy quét bài mới ngay
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("images")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/40 bg-[#1B0905]/75 px-4 py-2 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Mở duyệt ảnh bản quyền
            </button>
          </div>
        </div>
      </div>

      {/* Recent Items */}
      <div className="giay-do-surface rounded-2xl p-5">
        <h3 className="font-serif text-base font-bold text-[#F5C767]">
          Các bài viết mới cập nhật gần đây
        </h3>
        <div className="mt-3 divide-y divide-[#F5C767]/15">
          {(data?.recentHeritages ?? []).map((item) => (
            <div
              key={item._id}
              className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-xs"
            >
              <div>
                <span className="font-serif text-sm font-semibold text-[#F8F1E7]">
                  {item.title.vi}
                </span>
                <span className="ml-2 rounded-full border border-[#F5C767]/30 bg-[#1B0905] px-2 py-0.5 text-[10px] text-[#E5D7C6]">
                  {CATEGORY_LABELS[item.category] || item.category} · {item.district}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    item.hasImage
                      ? "bg-emerald-950/80 text-emerald-300"
                      : "bg-amber-950/80 text-amber-200"
                  }`}
                >
                  {item.hasImage ? "Đã có ảnh" : "Chờ ảnh xác minh"}
                </span>
                <Link
                  href={`/ban-do?focus=${encodeURIComponent(item.slug)}`}
                  className="inline-flex items-center gap-1 text-[#F5C767] hover:underline"
                >
                  Xem bản đồ <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
