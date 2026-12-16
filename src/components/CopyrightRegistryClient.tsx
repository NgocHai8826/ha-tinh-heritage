"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  FileCheck2,
  Filter,
  Landmark,
  Search,
  ShieldCheck,
  User,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export interface PublicCopyrightImageEntry {
  id: string;
  slug: string;
  locationName: string;
  district: string;
  url: string;
  description: string;
  author: string;
  source: string;
  originalUrl: string;
  license: string;
  licenseUrl: string;
  permission: string;
  verifiedAt: string | null;
}

export interface MissingImageArticleEntry {
  slug: string;
  locationName: string;
  district: string;
}

const PERMISSION_LABELS: Record<string, { vi: string; en: string }> = {
  approved: {
    vi: "Được phép sử dụng công khai",
    en: "Publicly Approved",
  },
  "non-commercial-only": {
    vi: "Học tập / Phi thương mại (NC)",
    en: "Educational / Non-Commercial (NC)",
  },
  "no-derivatives": {
    vi: "Nguyên bản, không chỉnh sửa (ND)",
    en: "No Derivatives (ND)",
  },
};

function RegistryThumb({ url, alt }: { url: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!url || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#2A0E08] text-[#F5C767]/80">
        <Landmark className="h-7 w-7" />
        <span className="mt-1 text-[10px]">Không tải được xem trước</span>
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt={alt}
      fill
      unoptimized
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="object-cover"
    />
  );
}

export function CopyrightRegistryClient({
  entries,
  missingArticles,
}: {
  entries: PublicCopyrightImageEntry[];
  missingArticles: MissingImageArticleEntry[];
}) {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [licenseFilter, setLicenseFilter] = useState("all");

  const availableLicenses = useMemo(() => {
    const set = new Set(entries.map((e) => e.license).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (licenseFilter !== "all" && item.license !== licenseFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.locationName.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.license.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [entries, query, licenseFilter]);

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="giay-do-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-[#F5C767] uppercase">
              {lang === "vi"
                ? "Ảnh đã xác minh công khai"
                : "Verified Public Photos"}
            </span>
            <ShieldCheck className="h-5 w-5 text-[#F5C767]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-[#F8F1E7]">
            {entries.length}
          </p>
          <p className="mt-1 text-xs text-[#E5D7C6]">
            {lang === "vi"
              ? "Đều kèm tác giả, nguồn gốc và giấy phép sử dụng hợp lệ."
              : "All include verified author attribution, source links, and valid licenses."}
          </p>
        </div>

        <div className="giay-do-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-[#F5C767] uppercase">
              {lang === "vi"
                ? "Địa danh đang hiển thị placeholder"
                : "Placeholder Sites"}
            </span>
            <Landmark className="h-5 w-5 text-[#F5C767]" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-[#F8F1E7]">
            {missingArticles.length}
          </p>
          <p className="mt-1 text-xs text-[#E5D7C6]">
            {lang === "vi"
              ? "Chưa có ảnh mở đúng địa danh — giữ nguyên biểu trưng trung tính để không giả mạo tư liệu."
              : "Pending verified open-license photos—neutral emblems are displayed instead of unverified images."}
          </p>
        </div>

        <div className="giay-do-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-[#F5C767] uppercase">
              {lang === "vi" ? "Nguyên tắc kiểm soát" : "Governance Policy"}
            </span>
            <FileCheck2 className="h-5 w-5 text-[#F5C767]" />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#E5D7C6]">
            {lang === "vi"
              ? "Website phục vụ đồ án nghiên cứu phi thương mại. Ảnh báo chí, ảnh không rõ tác giả hoặc chưa xác minh tuyệt đối không tự động công khai."
              : "This platform serves non-commercial academic research. Press photos or unverified media are never published without explicit licensing."}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="giay-do-surface flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="mr-1 h-4 w-4 text-[#F5C767]" />
          {availableLicenses.map((lic) => (
            <button
              key={lic}
              type="button"
              onClick={() => setLicenseFilter(lic)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                licenseFilter === lic
                  ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7]"
                  : "border border-[#F5C767]/25 bg-[#1B0905]/70 text-[#E5D7C6] hover:border-[#F5C767]/50 hover:text-[#F5C767]"
              }`}
            >
              {lic === "all"
                ? `${lang === "vi" ? "Tất cả" : "All"} (${entries.length})`
                : lic}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#F5C767]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "vi"
                ? "Tìm địa điểm, tác giả, nguồn ảnh..."
                : "Search site, author, source..."
            }
            className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/75 py-2 pr-4 pl-10 text-sm text-[#F8F1E7] placeholder:text-[#E5D7C6]/55 focus:border-[#F5C767] focus:outline-none"
          />
        </div>
      </div>

      {/* Image Copyright Grid */}
      {filtered.length === 0 ? (
        <div className="giay-do-surface rounded-2xl p-10 text-center text-sm text-[#E5D7C6]">
          {lang === "vi"
            ? "Không tìm thấy tư liệu hình ảnh nào khớp với bộ lọc hiện tại."
            : "No image records matched your current filter."}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={`${item.slug}-${item.id}`}
              className="giay-do-surface flex flex-col gap-4 rounded-2xl p-4 sm:flex-row"
            >
              <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl border border-[#F5C767]/30 bg-[#1B0905] sm:h-auto sm:w-44">
                <RegistryThumb url={item.url} alt={item.description} />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#F5C767]/50 bg-[#9E2A1C] px-2.5 py-0.5 text-[11px] font-bold text-[#F8F1E7]">
                      {item.license}
                    </span>
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-950/60 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                      {PERMISSION_LABELS[item.permission]?.[lang] ||
                        (lang === "vi" ? "Đã xác minh" : "Verified")}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-base font-bold text-[#F5C767]">
                    {item.locationName}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#E5D7C6]">
                    {item.description}
                  </p>

                  <dl className="mt-2.5 space-y-1 text-xs text-[#E5D7C6]/90">
                    <div className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 shrink-0 text-[#F5C767]" />
                      <span className="truncate">
                        <strong className="text-[#F8F1E7]">
                          {lang === "vi" ? "Tác giả:" : "Author:"}
                        </strong>{" "}
                        {item.author}
                      </span>
                    </div>
                    <div className="truncate">
                      <strong className="text-[#F8F1E7]">
                        {lang === "vi" ? "Nguồn ảnh:" : "Source:"}
                      </strong>{" "}
                      {item.source}
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#F5C767]/20 pt-2.5 text-xs">
                  <Link
                    href={`/dan-chung-anh?slug=${encodeURIComponent(item.slug)}&url=${encodeURIComponent(item.url)}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#F5C767] hover:underline"
                  >
                    {lang === "vi"
                      ? "Ảnh gốc & dẫn chứng"
                      : "Original & evidence"}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                  {item.licenseUrl && (
                    <a
                      href={item.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#F8F1E7] hover:text-[#F5C767] hover:underline"
                    >
                      {lang === "vi" ? "Nội dung giấy phép" : "License details"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <Link
                    href={`/#kham-pha`}
                    className="ml-auto text-[11px] text-[#E5D7C6]/80 hover:text-[#F5C767]"
                  >
                    {item.district}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Articles currently using neutral placeholder */}
      {missingArticles.length > 0 && (
        <div className="giay-do-surface rounded-2xl p-6">
          <h3 className="font-serif text-lg font-bold text-[#F5C767]">
            {lang === "vi"
              ? `Địa danh đang chờ bổ sung tư liệu ảnh hợp pháp (${missingArticles.length})`
              : `Sites Pending Verified Open-License Photos (${missingArticles.length})`}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
            {lang === "vi"
              ? "Các địa danh dưới đây hiện chưa có ảnh có giấy phép mở phù hợp trên kho công khai. Hệ thống hiển thị biểu trưng trung tính để bảo đảm tính xác thực lịch sử và tôn trọng bản quyền:"
              : "The sites below currently await suitable open-license photography and display a neutral heritage emblem to guarantee historical accuracy and copyright compliance:"}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {missingArticles.map((m) => (
              <span
                key={m.slug}
                className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/70 px-3 py-1.5 text-xs text-[#F8F1E7]"
              >
                {m.locationName}{" "}
                <span className="text-[#E5D7C6]/70">({m.district})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
