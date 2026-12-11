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
import { ensureDatabaseSeeded } from "@/lib/seed";
import HeritageItem from "@/models/HeritageItem";
import { serializePublicHeritageImages } from "@/lib/imageLicense";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { EvidenceImageClient } from "@/components/EvidenceImageClient";
import { resolveOfficialSourceInfo } from "@/data/officialSources";

export const dynamic = "force-dynamic";

function extractFileNameFromUrl(rawUrl: string): string {
  try {
    const filePart = rawUrl.split("?")[0].split("/").pop() || rawUrl;
    return decodeURIComponent(filePart).replace(/^\d+px-/i, "");
  } catch {
    return rawUrl;
  }
}

export default async function ImageEvidencePage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string; idx?: string; url?: string }>;
}) {
  const { slug = "", idx = "0", url = "" } = await searchParams;
  const photoIndex = Math.max(0, Number.parseInt(idx, 10) || 0);

  let item: {
    slug: string;
    title: { vi: string; en: string };
    district: string;
    address: { vi: string };
    summary: { vi: string };
    wikiSourceUrl: string;
  } | null = null;

  let photos: ReturnType<typeof serializePublicHeritageImages>["gallery"] = [];

  if (slug) {
    try {
      await ensureDatabaseSeeded();
      const doc = await HeritageItem.findOne({ slug }).lean();
      if (doc) {
        item = {
          slug: doc.slug,
          title: doc.title,
          district: doc.district,
          address: doc.address,
          summary: doc.summary,
          wikiSourceUrl: doc.wikiSourceUrl,
        };
        photos = serializePublicHeritageImages(doc).gallery;
      }
    } catch {
      item = null;
    }
  }

  const urlMatchIndex =
    url && photos.length > 0
      ? photos.findIndex((p) => p.url === url)
      : -1;
  const activeIndex =
    urlMatchIndex >= 0
      ? urlMatchIndex
      : photos.length > 0
      ? Math.min(photoIndex, photos.length - 1)
      : 0;
  const activePhoto = photos[activeIndex];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <HeritageBadgeSeal label="Tư liệu dẫn chứng hình ảnh Di sản Hà Tĩnh" />
          <h1 className="mt-3 font-serif text-2xl font-bold text-[#F5C767] drop-shadow-sm sm:text-3xl">
            {item
              ? `Trang dẫn chứng hình ảnh: ${item.title.vi}`
              : "Không tìm thấy tư liệu dẫn chứng"}
          </h1>
        </div>

        <Link
          href="/#kham-pha"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/45 bg-[#240E09]/80 px-4 py-2 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại Kho tàng Di sản
        </Link>
      </div>

      {!item || !activePhoto ? (
        <div className="giay-do-surface rounded-2xl p-8 text-center">
          <Landmark className="mx-auto h-10 w-10 text-[#F5C767]" />
          <p className="mt-3 text-sm text-[#E5D7C6]">
            {item
              ? `Địa danh "${item.title.vi}" hiện chưa có hình ảnh xác minh nguồn gốc.`
              : "Bài viết hoặc hình ảnh bạn yêu cầu không tồn tại."}
          </p>
          <Link
            href="/#kham-pha"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-5 py-2.5 text-xs font-semibold text-[#F8F1E7]"
          >
            Xem toàn bộ Di sản Hà Tĩnh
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
                    Ảnh #{i + 1}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="giay-do-surface rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#F5C767]">
              <FileCheck2 className="h-5 w-5" />
              Thông tin bản quyền &amp; nguồn gốc hình ảnh
            </h2>
            <p className="mt-1 text-xs text-[#E5D7C6]/85">
              Hình ảnh minh họa được sử dụng từ kho ảnh mở công cộng theo đúng điều khoản giấy phép.
            </p>

            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="text-xs font-bold text-[#F5C767] uppercase">
                  Địa danh / Chủ thể
                </dt>
                <dd className="mt-1 font-serif font-semibold text-[#F8F1E7]">
                  {item.title.vi}
                </dd>
                <dd className="mt-0.5 text-xs text-[#E5D7C6]">
                  {item.address.vi}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="text-xs font-bold text-[#F5C767] uppercase">
                  Tên tệp &amp; Kho ảnh mở
                </dt>
                <dd className="mt-1 break-all text-xs font-medium text-[#F8F1E7]">
                  {extractFileNameFromUrl(activePhoto.url)}
                </dd>
                <dd className="mt-1 text-[11px] text-[#E5D7C6]/80">
                  Kho lưu trữ ảnh mở: {activePhoto.source}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-bold text-[#F5C767] uppercase">
                  <User className="h-3.5 w-3.5" /> Tác giả / Người chụp ảnh
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#F8F1E7]">
                  {activePhoto.author}
                </dd>
                <dd className="mt-0.5 text-[11px] text-[#E5D7C6]/75">
                  Đóng góp qua {activePhoto.source}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5">
                <dt className="flex items-center gap-1.5 text-xs font-bold text-[#F5C767] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" /> Giấy phép sử dụng ảnh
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
                      Điều khoản giấy phép <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </dd>
              </div>

              <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/70 p-3.5 sm:col-span-2">
                <dt className="text-xs font-bold text-[#F5C767] uppercase">
                  Mô tả hình ảnh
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
              Bài viết tư liệu tham khảo về địa danh
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]/85">
              Thông tin lịch sử, văn hóa về địa danh được tham khảo từ nguồn báo chí và cổng thông tin chính thống (tách biệt với nguồn ảnh mở phía trên).
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              {(() => {
                const sourceInfo = resolveOfficialSourceInfo(
                  item.slug,
                  item.wikiSourceUrl,
                  item.title?.vi
                );
                if (!sourceInfo) return null;
                return (
                  <a
                    href={sourceInfo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={sourceInfo.title}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-4 py-2 font-semibold text-[#F8F1E7] hover:brightness-110"
                  >
                    Đọc bài viết về địa danh trên {sourceInfo.publisherName}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                );
              })()}
              <Link
                href={`/ban-do?focus=${encodeURIComponent(item.slug)}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/45 bg-[#1B0905]/75 px-4 py-2 font-semibold text-[#F5C767] hover:bg-[#3B170E]"
              >
                <MapPin className="h-3.5 w-3.5" />
                Xem vị trí trên bản đồ
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
