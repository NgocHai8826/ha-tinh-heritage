"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  ImagePlus,
  Landmark,
  Loader2,
  Lock,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import {
  IMAGE_LICENSE_TYPES,
  type ImageLicenseType,
  type NormalizedImageMetadata,
} from "@/lib/imageLicense";

interface AdminArticleRecord {
  _id: string;
  slug: string;
  title: { vi: string; en: string };
  category: string;
  district: string;
  isPriority: boolean;
  hasManualImageOverride: boolean;
  verifiedCount: number;
  pendingCount: number;
  imageUrl: string;
  gallery: NormalizedImageMetadata[];
}

interface AdminStats {
  totalArticles: number;
  missingImageArticles: number;
  verifiedImagesCount: number;
  pendingImagesCount: number;
}

function ImageEditorRow({
  slug,
  img,
  onMutated,
}: {
  slug: string;
  img: NormalizedImageMetadata;
  onMutated: (msg: string) => Promise<void>;
}) {
  const [author, setAuthor] = useState(img.author);
  const [source, setSource] = useState(img.source);
  const [originalUrl, setOriginalUrl] = useState(img.originalUrl);
  const [license, setLicense] = useState<string>(img.license || "Unverified");
  const [licenseUrl, setLicenseUrl] = useState(img.licenseUrl);
  const [description, setDescription] = useState(img.description);
  const [replaceUrl, setReplaceUrl] = useState("");
  const [replaceFile, setReplaceFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function saveMetadata(nextVerified?: boolean, makePrimary?: boolean) {
    setBusy(true);
    setErr(null);
    try {
      let res: Response;
      if (replaceFile) {
        const fd = new FormData();
        fd.set("slug", slug);
        fd.set("imageId", img.id);
        fd.set("matchUrl", img.url);
        fd.set("file", replaceFile);
        fd.set("author", author);
        fd.set("source", source);
        fd.set("originalUrl", originalUrl);
        fd.set("license", license);
        fd.set("licenseUrl", licenseUrl);
        fd.set("description", description);
        if (nextVerified !== undefined) fd.set("verified", String(nextVerified));
        if (makePrimary) fd.set("isPrimary", "true");
        res = await fetch("/api/admin/images", { method: "PATCH", body: fd });
      } else {
        res = await fetch("/api/admin/images", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug,
            imageId: img.id,
            matchUrl: img.url,
            newUrl: replaceUrl.trim() || undefined,
            author,
            source,
            originalUrl,
            license,
            licenseUrl,
            description,
            verified: nextVerified,
            isPrimary: makePrimary,
          }),
        });
      }

      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !data.ok) {
        setErr(data.error ?? "Không thể cập nhật ảnh.");
        return;
      }
      setReplaceFile(null);
      setReplaceUrl("");
      await onMutated(data.message ?? "Đã cập nhật.");
    } catch {
      setErr("Lỗi kết nối máy chủ.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    setErr(null);
    try {
      const qs = new URLSearchParams({
        slug,
        imageId: img.id,
        url: img.url,
      });
      const res = await fetch(`/api/admin/images?${qs.toString()}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !data.ok) {
        setErr(data.error ?? "Không thể xóa ảnh.");
        return;
      }
      await onMutated(data.message ?? "Đã xóa ảnh.");
    } catch {
      setErr("Lỗi kết nối khi xóa ảnh.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/75 p-4">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-lg border border-[#F5C767]/30 bg-black/40 md:w-48">
          <Image
            src={img.url}
            alt={img.description}
            fill
            unoptimized
            referrerPolicy="no-referrer"
            className="object-cover"
          />
          <span
            className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
              img.verified
                ? "bg-emerald-950/90 text-emerald-200 border border-emerald-400/50"
                : "bg-amber-950/90 text-amber-200 border border-amber-400/50"
            }`}
          >
            {img.verified ? "Đã duyệt công khai" : "Chờ xác minh"}
          </span>
          {img.isPrimary && (
            <span className="absolute right-2 bottom-2 rounded-full bg-[#F5C767] px-2 py-0.5 text-[10px] font-bold text-[#2A0E08]">
              Ảnh đại diện
            </span>
          )}
        </div>

        <div className="grid flex-1 gap-2.5 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold text-[#F5C767]">
              Tác giả
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-2.5 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#F5C767]">
              Nguồn ảnh
            </label>
            <input
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-2.5 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#F5C767]">
              Giấy phép
            </label>
            <select
              value={license}
              onChange={(e) => setLicense(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-2.5 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
            >
              {IMAGE_LICENSE_TYPES.map((lic) => (
                <option key={lic} value={lic}>
                  {lic}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#F5C767]">
              Link mô tả giấy phép
            </label>
            <input
              type="text"
              value={licenseUrl}
              onChange={(e) => setLicenseUrl(e.target.value)}
              placeholder="https://creativecommons.org/..."
              className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-2.5 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-[#F5C767]">
              Link ảnh gốc (Original URL)
            </label>
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                className="w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-2.5 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
              />
              {originalUrl && (
                <a
                  href={originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#F5C767]/30 px-2.5 text-xs text-[#F5C767]"
                >
                  Xem <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-[#F5C767]">
              Mô tả hình ảnh
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-2.5 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#E5D7C6]">
              Thay thế bằng URL mới (tùy chọn)
            </label>
            <input
              type="text"
              value={replaceUrl}
              onChange={(e) => setReplaceUrl(e.target.value)}
              placeholder="https://..."
              className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-2.5 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#E5D7C6]">
              Hoặc tải tệp ảnh thay thế (JPG/PNG/WebP)
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setReplaceFile(e.target.files?.[0] ?? null)}
              className="mt-1 block w-full text-[11px] text-[#E5D7C6]"
            />
          </div>
        </div>
      </div>

      {err && (
        <div className="mt-2 rounded-lg border border-red-400/45 bg-red-950/65 px-3 py-2 text-xs text-red-200">
          {err}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#F5C767]/15 pt-3">
        <button
          type="button"
          disabled={busy}
          onClick={() => void saveMetadata()}
          className="inline-flex items-center gap-1 rounded-lg border border-[#F5C767]/45 bg-[#240E09] px-3 py-1.5 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E] disabled:opacity-50"
        >
          {busy && <Loader2 className="h-3 w-3 animate-spin" />}
          Lưu chỉnh sửa / Thay thế
        </button>

        {!img.verified ? (
          <button
            type="button"
            disabled={busy || license === "Unverified"}
            onClick={() => void saveMetadata(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/50 bg-emerald-950/80 px-3 py-1.5 text-xs font-semibold text-emerald-100 hover:bg-emerald-900 disabled:opacity-45"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Duyệt công khai
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => void saveMetadata(false)}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/45 bg-amber-950/75 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-900 disabled:opacity-50"
          >
            <Clock className="h-3.5 w-3.5" />
            Thu hồi về chờ xác minh
          </button>
        )}

        {img.verified && !img.isPrimary && (
          <button
            type="button"
            disabled={busy}
            onClick={() => void saveMetadata(true, true)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#F5C767]/50 bg-[#9E2A1C] px-3 py-1.5 text-xs font-semibold text-[#F8F1E7] hover:brightness-110 disabled:opacity-50"
          >
            <Star className="h-3.5 w-3.5 text-[#F5C767]" />
            Đặt ảnh đại diện
          </button>
        )}

        <button
          type="button"
          disabled={busy}
          onClick={() => void handleDelete()}
          className="ml-auto inline-flex items-center gap-1 rounded-lg border border-red-400/45 bg-red-950/60 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900 disabled:opacity-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Xóa ảnh
        </button>
      </div>
    </div>
  );
}

export function ImageGovernanceConsole() {
  const { user, loading: authLoading } = useAuth();
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState<AdminArticleRecord[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  // Manual upload form state per expanded article
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadUrl, setUploadUrl] = useState("");
  const [uploadAuthor, setUploadAuthor] = useState("");
  const [uploadSource, setUploadSource] = useState("");
  const [uploadOriginalUrl, setUploadOriginalUrl] = useState("");
  const [uploadLicense, setUploadLicense] = useState<ImageLicenseType>("CC BY-SA");
  const [uploadLicenseUrl, setUploadLicenseUrl] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploadVerified, setUploadVerified] = useState(false);
  const [uploadPrimary, setUploadPrimary] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchingSlug, setSearchingSlug] = useState<string | null>(null);
  const [searchReport, setSearchReport] = useState<{
    slug: string;
    keywordsUsed: string[];
    officialReferenceUrls: string[];
    queuedCount: number;
    candidatesFound: number;
  } | null>(null);

  const loadAdminImages = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const qs = new URLSearchParams({
        status: statusFilter,
        q: query.trim(),
      });
      const res = await fetch(`/api/admin/images?${qs.toString()}`, {
        cache: "no-store",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        stats?: AdminStats;
        articles?: AdminArticleRecord[];
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Không tải được dữ liệu quản trị ảnh.");
        return;
      }
      setStats(data.stats ?? null);
      setArticles(data.articles ?? []);
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, query]);

  useEffect(() => {
    if (user?.role !== "admin") return;
    let active = true;
    const qs = new URLSearchParams({
      status: statusFilter,
      q: query.trim(),
    });
    fetch(`/api/admin/images?${qs.toString()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then(
        (data: {
          ok?: boolean;
          error?: string;
          stats?: AdminStats;
          articles?: AdminArticleRecord[];
        }) => {
          if (!active) return;
          if (!data.ok) {
            setErrorMsg(data.error ?? "Không tải được dữ liệu quản trị ảnh.");
            return;
          }
          setErrorMsg(null);
          setStats(data.stats ?? null);
          setArticles(data.articles ?? []);
        }
      )
      .catch(() => {
        if (active) setErrorMsg("Lỗi kết nối máy chủ.");
      });
    return () => {
      active = false;
    };
  }, [user, statusFilter, query]);

  async function handleManualUpload(e: React.FormEvent, slug: string, locationName: string) {
    e.preventDefault();
    setUploading(true);
    setErrorMsg(null);
    setToastMsg(null);

    try {
      const fd = new FormData();
      fd.set("slug", slug);
      fd.set("locationName", locationName);
      if (uploadFile) fd.set("file", uploadFile);
      if (uploadUrl.trim()) fd.set("imageUrl", uploadUrl.trim());
      fd.set("author", uploadAuthor);
      fd.set("source", uploadSource || "Tải lên quản trị");
      fd.set("originalUrl", uploadOriginalUrl);
      fd.set("license", uploadLicense);
      fd.set("licenseUrl", uploadLicenseUrl);
      fd.set("description", uploadDesc || locationName);
      fd.set("verified", String(uploadVerified));
      fd.set("isPrimary", String(uploadPrimary));

      const res = await fetch("/api/admin/images", { method: "POST", body: fd });
      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Tải ảnh lên thất bại.");
        return;
      }
      setUploadFile(null);
      setUploadUrl("");
      setUploadAuthor("");
      setUploadSource("");
      setUploadOriginalUrl("");
      setUploadDesc("");
      setToastMsg(data.message ?? "Đã thêm ảnh mới.");
      await loadAdminImages();
    } catch {
      setErrorMsg("Lỗi kết nối khi tải ảnh lên.");
    } finally {
      setUploading(false);
    }
  }

  async function handleKeywordSearch(slug: string) {
    setSearchingSlug(slug);
    setErrorMsg(null);
    setToastMsg(null);
    try {
      const res = await fetch("/api/admin/images/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, queueUnverified: true }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        keywordsUsed?: string[];
        officialReferenceUrls?: string[];
        candidatesFound?: number;
        queuedCount?: number;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Không thể quét ứng viên ảnh.");
        return;
      }
      setSearchReport({
        slug,
        keywordsUsed: data.keywordsUsed ?? [],
        officialReferenceUrls: data.officialReferenceUrls ?? [],
        candidatesFound: data.candidatesFound ?? 0,
        queuedCount: data.queuedCount ?? 0,
      });
      setToastMsg(
        `Đã quét ${data.candidatesFound ?? 0} ứng viên theo bộ từ khóa (đã đưa ${data.queuedCount ?? 0} ảnh mới vào hàng chờ xác minh).`
      );
      await loadAdminImages();
    } catch {
      setErrorMsg("Lỗi kết nối khi tìm kiếm ảnh.");
    } finally {
      setSearchingSlug(null);
    }
  }

  if (authLoading) {
    return (
      <div className="giay-do-surface rounded-2xl p-10 text-center text-sm text-[#E5D7C6]">
        Đang kiểm tra quyền quản trị...
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="giay-do-surface mx-auto max-w-xl rounded-2xl p-8 text-center">
        <Lock className="mx-auto h-10 w-10 text-[#F5C767]" />
        <h2 className="mt-4 font-serif text-2xl font-bold text-[#F5C767]">
          Khu vực Quản trị Hình ảnh &amp; Bản quyền
        </h2>
        <p className="mt-2 text-sm text-[#E5D7C6]">
          Chức năng tải lên, chỉnh sửa tác giả, gắn giấy phép và duyệt công khai
          hình ảnh chỉ dành cho tài khoản có quyền quản trị (`admin`).
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/dang-nhap"
            className="rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-5 py-2.5 text-sm font-semibold text-[#F8F1E7]"
          >
            Đăng nhập tài khoản quản trị
          </Link>
          <Link
            href="/nguon-tu-lieu-ban-quyen"
            className="rounded-xl border border-[#F5C767]/45 bg-[#1B0905]/75 px-5 py-2.5 text-sm font-semibold text-[#F5C767]"
          >
            Xem trang Bản quyền công khai
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Summary */}
      {stats && (
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="giay-do-surface rounded-2xl p-4">
            <span className="text-xs font-bold text-[#F5C767] uppercase">
              Tổng bài viết
            </span>
            <p className="mt-1 font-serif text-2xl font-bold text-[#F8F1E7]">
              {stats.totalArticles}
            </p>
          </div>
          <div className="giay-do-surface rounded-2xl p-4">
            <span className="text-xs font-bold text-emerald-300 uppercase">
              Ảnh đã duyệt
            </span>
            <p className="mt-1 font-serif text-2xl font-bold text-[#F8F1E7]">
              {stats.verifiedImagesCount}
            </p>
          </div>
          <div className="giay-do-surface rounded-2xl p-4">
            <span className="text-xs font-bold text-amber-300 uppercase">
              Ảnh chờ xác minh
            </span>
            <p className="mt-1 font-serif text-2xl font-bold text-[#F8F1E7]">
              {stats.pendingImagesCount}
            </p>
          </div>
          <div className="giay-do-surface rounded-2xl p-4">
            <span className="text-xs font-bold text-red-300 uppercase">
              Bài chưa có ảnh
            </span>
            <p className="mt-1 font-serif text-2xl font-bold text-[#F8F1E7]">
              {stats.missingImageArticles}
            </p>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="giay-do-surface flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "Tất cả" },
            { id: "priority", label: "10 địa danh ưu tiên" },
            { id: "missing", label: "Thiếu ảnh công khai" },
            { id: "pending", label: "Có ảnh chờ xác minh" },
            { id: "verified", label: "Đã có ảnh duyệt" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                statusFilter === tab.id
                  ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7]"
                  : "border border-[#F5C767]/25 bg-[#1B0905]/70 text-[#E5D7C6] hover:border-[#F5C767]/50 hover:text-[#F5C767]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#F5C767]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên địa điểm..."
              className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/75 py-2 pr-3 pl-9 text-sm text-[#F8F1E7] placeholder:text-[#E5D7C6]/50 focus:border-[#F5C767] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => void loadAdminImages()}
            className="rounded-xl border border-[#F5C767]/40 bg-[#1B0905]/75 px-3 text-[#F5C767] hover:bg-[#3B170E]"
            title="Làm mới"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-400/45 bg-red-950/65 px-4 py-3 text-sm text-red-200">
          {errorMsg}
        </div>
      )}
      {toastMsg && (
        <div className="rounded-xl border border-emerald-400/45 bg-emerald-950/65 px-4 py-3 text-sm text-emerald-100">
          {toastMsg}
        </div>
      )}

      {/* Articles List */}
      <div className="space-y-4">
        {articles.map((art) => {
          const isOpen = expandedSlug === art.slug;
          return (
            <div key={art._id} className="giay-do-surface rounded-2xl p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="relative flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#F5C767]/30 bg-[#1B0905]">
                    {art.imageUrl ? (
                      <Image
                        src={art.imageUrl}
                        alt={art.title.vi}
                        fill
                        unoptimized
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    ) : (
                      <Landmark className="h-6 w-6 text-[#F5C767]/70" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-serif text-lg font-bold text-[#F5C767]">
                        {art.title.vi}
                      </h2>
                      {art.isPriority && (
                        <span className="rounded-full border border-[#F5C767]/50 bg-[#9E2A1C] px-2 py-0.5 text-[10px] font-bold text-[#F8F1E7]">
                          Ưu tiên
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#E5D7C6]">
                      {art.district} • Đã duyệt:{" "}
                      <strong className="text-emerald-300">
                        {art.verifiedCount}
                      </strong>{" "}
                      • Chờ xác minh:{" "}
                      <strong className="text-amber-300">
                        {art.pendingCount}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={searchingSlug === art.slug}
                    onClick={() => void handleKeywordSearch(art.slug)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/45 bg-[#1B0905]/75 px-3 py-2 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E] disabled:opacity-50"
                  >
                    {searchingSlug === art.slug ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Search className="h-3.5 w-3.5" />
                    )}
                    Tìm theo bộ từ khóa
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSlug((prev) =>
                        prev === art.slug ? null : art.slug
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-3.5 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    {isOpen ? "Thu gọn" : "Quản lý & Tải ảnh"}
                  </button>
                </div>
              </div>

              {searchReport && searchReport.slug === art.slug && (
                <div className="mt-4 rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 p-3.5 text-xs text-[#E5D7C6]">
                  <p className="font-bold text-[#F5C767]">
                    Bộ từ khóa đã quét ({searchReport.candidatesFound} ứng viên tìm thấy, {searchReport.queuedCount} thêm vào hàng chờ):
                  </p>
                  <p className="mt-1">{searchReport.keywordsUsed.join(" • ")}</p>
                  {searchReport.officialReferenceUrls.length > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="text-[#F5C767]">Nguồn tư liệu Nhóm 3 đối chiếu:</span>
                      {searchReport.officialReferenceUrls.map((refUrl) => (
                        <a
                          key={refUrl}
                          href={refUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline hover:text-[#F5C767]"
                        >
                          {new URL(refUrl).hostname} <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {isOpen && (
                <div className="mt-5 space-y-4 border-t border-[#F5C767]/20 pt-5">
                  {/* Manual Upload Form */}
                  <form
                    onSubmit={(e) =>
                      void handleManualUpload(e, art.slug, art.title.vi)
                    }
                    className="rounded-xl border border-[#F5C767]/35 bg-[#1B0905]/70 p-4"
                  >
                    <h3 className="flex items-center gap-1.5 font-serif text-sm font-bold text-[#F5C767]">
                      <Upload className="h-4 w-4" />
                      Tải ảnh lên thủ công hoặc gắn nguồn đã xác minh
                    </h3>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Chọn tệp ảnh (JPG/PNG/WebP, tối đa 5MB)
                        </label>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) =>
                            setUploadFile(e.target.files?.[0] ?? null)
                          }
                          className="mt-1 block w-full text-xs text-[#E5D7C6]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Hoặc nhập URL ảnh hợp pháp
                        </label>
                        <input
                          type="text"
                          value={uploadUrl}
                          onChange={(e) => setUploadUrl(e.target.value)}
                          placeholder="https://upload.wikimedia.org/..."
                          className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-3 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Tên tác giả
                        </label>
                        <input
                          type="text"
                          required
                          value={uploadAuthor}
                          onChange={(e) => setUploadAuthor(e.target.value)}
                          placeholder="Nguyễn Văn A / Sở VHTTDL Hà Tĩnh"
                          className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-3 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Website nguồn
                        </label>
                        <input
                          type="text"
                          required
                          value={uploadSource}
                          onChange={(e) => setUploadSource(e.target.value)}
                          placeholder="Wikimedia Commons / Tác giả cung cấp"
                          className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-3 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Giấy phép
                        </label>
                        <select
                          value={uploadLicense}
                          onChange={(e) =>
                            setUploadLicense(e.target.value as ImageLicenseType)
                          }
                          className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-3 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
                        >
                          {IMAGE_LICENSE_TYPES.map((lic) => (
                            <option key={lic} value={lic}>
                              {lic}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Link ảnh gốc (Original URL)
                        </label>
                        <input
                          type="text"
                          value={uploadOriginalUrl}
                          onChange={(e) => setUploadOriginalUrl(e.target.value)}
                          placeholder="https://commons.wikimedia.org/wiki/File:..."
                          className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-3 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Link giấy phép (nếu có)
                        </label>
                        <input
                          type="text"
                          value={uploadLicenseUrl}
                          onChange={(e) => setUploadLicenseUrl(e.target.value)}
                          placeholder="Tự điền nếu để trống với CC"
                          className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-3 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#F5C767]">
                          Mô tả hình ảnh
                        </label>
                        <input
                          type="text"
                          required
                          value={uploadDesc}
                          onChange={(e) => setUploadDesc(e.target.value)}
                          placeholder={`Hình ảnh ${art.title.vi}`}
                          className="mt-1 w-full rounded-lg border border-[#F5C767]/25 bg-[#240E09] px-3 py-1.5 text-xs text-[#F8F1E7] focus:border-[#F5C767] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#E5D7C6]">
                      <label className="inline-flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={uploadVerified}
                          disabled={uploadLicense === "Unverified"}
                          onChange={(e) => setUploadVerified(e.target.checked)}
                        />
                        Duyệt công khai ngay (yêu cầu giấy phép hợp lệ)
                      </label>
                      <label className="inline-flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={uploadPrimary}
                          onChange={(e) => setUploadPrimary(e.target.checked)}
                        />
                        Đặt làm ảnh đại diện
                      </label>
                      <button
                        type="submit"
                        disabled={uploading}
                        className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-4 py-2 text-xs font-bold text-[#F8F1E7] hover:brightness-110 disabled:opacity-50"
                      >
                        {uploading ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <ShieldCheck className="h-3.5 w-3.5 text-[#F5C767]" />
                        )}
                        Lưu hình ảnh
                      </button>
                    </div>
                  </form>

                  {/* Existing & Pending Images List */}
                  {art.gallery.length === 0 ? (
                    <div className="flex items-center gap-2 rounded-xl border border-dashed border-[#F5C767]/30 p-4 text-xs text-[#E5D7C6]">
                      <ShieldAlert className="h-4 w-4 text-[#F5C767]" />
                      Chưa có hình ảnh nào (cả chính thức lẫn hàng chờ). Hãy tải
                      lên ảnh đã xin phép hoặc nhấn &ldquo;Tìm theo bộ từ khóa&rdquo;.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {art.gallery.map((img) => (
                        <ImageEditorRow
                          key={`${art.slug}-${img.id}-${img.url}`}
                          slug={art.slug}
                          img={img}
                          onMutated={async (msg) => {
                            setToastMsg(msg);
                            await loadAdminImages();
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
