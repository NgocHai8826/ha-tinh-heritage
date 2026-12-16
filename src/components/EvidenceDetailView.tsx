"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  FileCheck2,
  Landmark,
  MapPin,
  ShieldCheck,
  User,
} from "lucide-react";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { EvidenceImageClient } from "@/components/EvidenceImageClient";
import { useLanguage } from "@/components/LanguageProvider";

export interface EvidencePhotoView {
  id: string;
  url: string;
  description: string;
  author: string;
  source: string;
  license: string;
  licenseUrl?: string;
  alt?: string;
}

export function EvidenceDetailView({
  item,
  photos,
  activeIndex,
  fileName,
  officialSource,
}: {
  item: {
    slug: string;
    title: { vi: string; en: string };
    district: string;
    address: { vi: string; en: string };
  } | null;
  photos: EvidencePhotoView[];
  activeIndex: number;
  fileName: string;
  officialSource: { url: string; title: string; publisherName: string } | null;
}) {
  const { lang } = useLanguage();
  const activePhoto = photos[activeIndex];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <HeritageBadgeSeal
            label={
              lang === "vi"
                ? "Tư liệu dẫn chứng hình ảnh Di sản Hà Tĩnh"
                : "Ha Tinh Heritage Visual Evidence Archive"
            }
          />
          <h1 className="mt-3 font-serif text-2xl font-bold text-[#F5C767] drop-shadow-sm sm:text-3xl">
            {item
              ? lang === "vi"
                ? `Trang dẫn chứng hình ảnh: ${item.title.vi}`
                : `Image Evidence Page: ${item.title.en}`
              : lang === "vi"
              ? "Không tìm thấy tư liệu dẫn chứng"
              : "Evidence record not found"}
          </h1>
        </div>

        <Link
          href="/#kham-pha"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/45 bg-[#240E09]/80 px-4 py-2 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {lang === "vi"
            ? "Quay lại Kho tàng Di sản"
            : "Back to Heritage Archive"}
        </Link>
      </div>

      {!item || !activePhoto ? (
        <div className="giay-do-surface rounded-2xl p-8 text-center">
          <Landmark className="mx-auto h-10 w-10 text-[#F5C767]" />
          <p className="mt-3 text-sm text-[#E5D7C6]">
            {item
              ? lang === "vi"
                ? `Địa danh "${item.title.vi}" hiện chưa có hình ảnh xác minh nguồn gốc.`
                : `"${item.title.en}" does not yet have a verified open-license photo.`
              : lang === "vi"
              ? "Bài viết hoặc hình ảnh bạn yêu cầu không tồn tại."
              : "The requested heritage site or photo does not exist."}
          </p>
          <Link
            href="/#kham-pha"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-5 py-2.5 text-xs font-semibold text-[#F8F1E7]"
          >
            {lang === "vi"
              ? "Xem toàn bộ Di sản Hà Tĩnh"
              : "Browse All Ha Tinh Heritage Sites"}
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="giay-do-surface rounded-2xl p-5 sm:p-6">
            <EvidenceImageClient
              src={activePhoto.url}
              alt={activePhoto.alt || activePhoto.description}
              district={item.district}
            />

            {photos.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#F5C767]/20 pt-4">
                {photos.map((p, i) => (
                  <Link
                    key={`${p.id}-${i}`}
                    href={`/dan-chung-anh?slug=${encodeURIComponent(item.slug)}&idx=${i}`}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      i === activeIndex
                        ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7]"
                        : "border border-[#F5C767]/25 bg-[#1B0905]/70 text-[#E5D7C6] hover:text-[#F5C767]"
                    }`}
                  >
                    {lang === "vi" ? `Ảnh #${i + 1}` : `Photo #${i + 1}`}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="giay-do-surface rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#F5C767]">
              <FileCheck2 className="h-5 w-5" />
              {lang === "vi"
                ? "Thông tin bản quyền & nguồn gốc hình ảnh"
                : "Image Licensing & Attribution Details"}
            </h2>
            <p className="mt-1 text-xs text-[#E5D7C6]/85">
              {lang === "vi"
                ? "Hình ảnh minh họa được sử dụng từ kho ảnh mở công cộng theo đúng điều khoản giấy phép."
                : "Photographs are sourced from verified public open repositories in accordance with license terms."}
            </p>

            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="text-xs font-bold text-[#F5C767] uppercase">
                  {lang === "vi" ? "Địa danh / Chủ thể" : "Site / Subject"}
                </dt>
                <dd className="mt-1 font-serif font-semibold text-[#F8F1E7]">
                  {item.title[lang]}
                </dd>
                <dd className="mt-0.5 text-xs text-[#E5D7C6]">
                  {item.address[lang]}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="text-xs font-bold text-[#F5C767] uppercase">
                  {lang === "vi"
                    ? "Tên tệp & Kho ảnh mở"
                    : "Filename & Open Repository"}
                </dt>
                <dd className="mt-1 break-all text-xs font-medium text-[#F8F1E7]">
                  {fileName}
                </dd>
                <dd className="mt-1 text-[11px] text-[#E5D7C6]/80">
                  {lang === "vi" ? "Kho lưu trữ ảnh mở:" : "Open repository:"}{" "}
                  {activePhoto.source}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-bold text-[#F5C767] uppercase">
                  <User className="h-3.5 w-3.5" />{" "}
                  {lang === "vi"
                    ? "Tác giả / Người chụp ảnh"
                    : "Photographer / Author"}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#F8F1E7]">
                  {activePhoto.author}
                </dd>
                <dd className="mt-0.5 text-[11px] text-[#E5D7C6]/75">
                  {lang === "vi" ? "Đóng góp qua" : "Contributed via"}{" "}
                  {activePhoto.source}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-bold text-[#F5C767] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" />{" "}
                  {lang === "vi" ? "Giấy phép sử dụng ảnh" : "Image License"}
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#F8F1E7]">
                  <span className="rounded-full border border-[#F5C767]/50 bg-[#9E2A1C] px-2.5 py-0.5 font-bold">
                    {activePhoto.license}
                  </span>
                  {activePhoto.licenseUrl && (
                    <a
                      href={activePhoto.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#F5C767] underline"
                    >
                      {lang === "vi" ? "Điều khoản giấy phép" : "License terms"}{" "}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5 sm:col-span-2">
                <dt className="text-xs font-bold text-[#F5C767] uppercase">
                  {lang === "vi" ? "Mô tả hình ảnh" : "Photo Description"}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                  {activePhoto.description}
                </dd>
              </div>
            </dl>
          </div>

          <div className="giay-do-surface rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#F5C767]">
              <Landmark className="h-5 w-5" />
              {lang === "vi"
                ? "Bài viết tư liệu tham khảo về địa danh"
                : "Official Reference Article"}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]/85">
              {lang === "vi"
                ? "Thông tin lịch sử, văn hóa về địa danh được tham khảo từ nguồn báo chí và cổng thông tin chính thống (tách biệt với nguồn ảnh mở phía trên)."
                : "Historical and cultural content is referenced from official press and provincial portals (separate from the open image repository above)."}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              {officialSource && (
                <a
                  href={officialSource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={officialSource.title}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-4 py-2 font-semibold text-[#F8F1E7] hover:brightness-110"
                >
                  {lang === "vi"
                    ? `Đọc bài viết về địa danh trên ${officialSource.publisherName}`
                    : `Read reference article on ${officialSource.publisherName}`}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href={`/ban-do?focus=${encodeURIComponent(item.slug)}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/45 bg-[#1B0905]/75 px-4 py-2 font-semibold text-[#F5C767] hover:bg-[#3B170E]"
              >
                <MapPin className="h-3.5 w-3.5" />
                {lang === "vi" ? "Xem vị trí trên bản đồ" : "View on Map"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
