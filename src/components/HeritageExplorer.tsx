"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Search,
  Landmark,
  Award,
  Clock,
  ExternalLink,
  X,
  Compass,
  Images,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { resolveOfficialSourceInfo } from "@/data/officialSources";
import { useLanguage } from "@/components/LanguageProvider";

export interface HeritageGalleryPhoto {
  id?: string;
  locationName?: string;
  url: string;
  imageUrl?: string;
  caption: string;
  description?: string;
  author?: string;
  attribution: string;
  alt?: string;
  license?: string;
  licenseUrl?: string;
  permission?: string;
  source?: string;
  originalUrl?: string;
  verified?: boolean;
}

export interface HeritageCardItem {
  _id: string;
  slug: string;
  title: { vi: string; en: string };
  category: "landmark" | "celebrity" | "relic" | "tourism" | "festival";
  summary: { vi: string; en: string };
  description: { vi: string; en: string };
  history: { vi: string; en: string };
  highlights: { vi: string[]; en: string[] };
  address: { vi: string; en: string };
  district: string;
  era: string;
  imageUrl: string;
  imageAttribution: string;
  gallery?: HeritageGalleryPhoto[];
  wikiSourceUrl: string;
  location: {
    type: "Point";
    coordinates: [number, number];
  };
}

const CATEGORY_TABS = [
  { id: "all", label: { vi: "Tất cả", en: "All" } },
  { id: "landmark", label: { vi: "Danh thắng", en: "Scenic Landmarks" } },
  { id: "relic", label: { vi: "Địa điểm lịch sử", en: "Historical Sites" } },
  { id: "celebrity", label: { vi: "Danh nhân", en: "Historical Figures" } },
  { id: "tourism", label: { vi: "Địa điểm du lịch", en: "Tourist Attractions" } },
];

const CATEGORY_LABELS: Record<string, { vi: string; en: string }> = {
  landmark: { vi: "Danh thắng", en: "Scenic Landmark" },
  relic: { vi: "Địa điểm lịch sử", en: "Historical Site" },
  celebrity: { vi: "Danh nhân", en: "Historical Figure" },
  tourism: { vi: "Địa điểm du lịch", en: "Tourist Attraction" },
  festival: { vi: "Lễ hội", en: "Festival" },
};

function toWikimediaThumbFallback(src: string): string {
  const m = src.match(
    /^https:\/\/upload\.wikimedia\.org\/wikipedia\/(commons|vi|en)\/([^/]+\/[^/]+)\/([^/?#]+)$/i
  );
  if (!m) return "";
  const [, proj, hashPath, file] = m;
  return `https://thumb.wikimedia.org/wikipedia/${proj}/thumb/${hashPath}/${file}/960px-${file}`;
}

function HeritageThumb({
  src,
  alt,
  district,
  category,
  lang,
}: {
  src: string;
  alt: string;
  district: string;
  category?: string;
  lang: "vi" | "en";
}) {
  const [attemptSrc, setAttemptSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  if (!attemptSrc || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#3B140C] via-[#5A1D12] to-[#240E09] p-4 text-center text-[#F5C767]">
        <Landmark className="h-10 w-10 opacity-85" />
        <span className="mt-2 font-serif text-sm font-semibold">{district}</span>
        <span className="mt-0.5 text-[11px] text-[#E5D7C6]/85">
          {lang === "vi"
            ? "Di sản Hà Tĩnh • Chờ ảnh xác minh"
            : "Ha Tinh Heritage • Photo verification pending"}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={attemptSrc}
      alt={alt}
      fill
      unoptimized
      referrerPolicy="no-referrer"
      onError={() => {
        const fallback = toWikimediaThumbFallback(attemptSrc);
        if (fallback && fallback !== attemptSrc) {
          setAttemptSrc(fallback);
        } else {
          setFailed(true);
        }
      }}
      className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
        category === "celebrity" ? "object-top" : "object-center"
      }`}
    />
  );
}

export function HeritageExplorer({
  initialItems,
}: {
  initialItems: HeritageCardItem[];
}) {
  const [items, setItems] = useState<HeritageCardItem[]>(initialItems);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<HeritageCardItem | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const { lang } = useLanguage();

  function handleOpenDetail(item: HeritageCardItem) {
    setSelected(item);
    setActivePhotoIdx(0);
  }

  const selectedPhotos = useMemo<HeritageGalleryPhoto[]>(() => {
    if (!selected) return [];
    const list =
      selected.gallery && selected.gallery.length > 0
        ? selected.gallery
        : selected.imageUrl
        ? [
            {
              url: selected.imageUrl,
              caption: selected.title[lang],
              attribution: selected.imageAttribution,
            },
          ]
        : [];
    return list;
  }, [selected, lang]);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelected(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  useEffect(() => {
    let active = true;

    async function handleHeritageUpdated() {
      try {
        const res = await fetch("/api/heritage", { cache: "no-store" });
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          ok?: boolean;
          items?: HeritageCardItem[];
        };
        if (active && data.ok && Array.isArray(data.items)) {
          setItems(data.items);
        }
      } catch {
        // ignore transient refresh failure
      }
    }

    window.addEventListener("heritage:updated", handleHeritageUpdated);
    return () => {
      active = false;
      window.removeEventListener("heritage:updated", handleHeritageUpdated);
    };
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      return (
        item.title.vi.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.summary.vi.toLowerCase().includes(q) ||
        item.summary.en.toLowerCase().includes(q)
      );
    });
  }, [items, category, query]);

  return (
    <section id="kham-pha" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#F5C767]/90 uppercase">
            {lang === "vi"
              ? "Kho tàng Di sản Văn hóa song ngữ Việt - Anh"
              : "Bilingual Cultural Heritage Treasury"}
          </span>
          <h2 className="heritage-heading-gold mt-1 font-serif text-3xl font-bold sm:text-4xl">
            {lang === "vi"
              ? "Danh thắng, Địa điểm lịch sử, Du lịch & Danh nhân Hà Tĩnh"
              : "Scenic Landmarks, Historical Sites, Attractions & Notable Figures"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#E5D7C6]">
            {lang === "vi" ? (
              <>
                Khám phá{" "}
                <strong className="text-[#F5C767]">{items.length}</strong> di
                tích lịch sử, danh thắng thiên nhiên, điểm du lịch và danh nhân
                tiêu biểu của vùng đất Hà Tĩnh.
              </>
            ) : (
              <>
                Discover{" "}
                <strong className="text-[#F5C767]">{items.length}</strong>{" "}
                historical monuments, natural scenic wonders, tourist sites, and
                renowned figures of Ha Tinh Province.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="giay-do-surface mt-7 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                category === tab.id
                  ? "border border-[#F5C767]/50 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                  : "border border-[#F5C767]/25 bg-[#1E0B07]/70 text-[#E5D7C6] hover:border-[#F5C767]/50 hover:text-[#F5C767]"
              }`}
            >
              {tab.label[lang]}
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
                ? "Tìm địa danh, danh nhân, huyện..."
                : "Search landmarks, figures, districts..."
            }
            className="w-full rounded-xl border border-[#F5C767]/35 bg-[#1E0B07]/80 py-2.5 pr-4 pl-10 text-sm text-[#F8F1E7] placeholder:text-[#CBB8A6] focus:border-[#F5C767] focus:outline-none"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="giay-do-surface mt-10 rounded-2xl p-10 text-center text-sm text-[#E5D7C6]">
          {lang === "vi"
            ? `Không tìm thấy di sản phù hợp với từ khóa "${query}".`
            : `No heritage entries matched "${query}".`}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item._id}
              className="giay-do-surface group flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:border-[#F5C767]/65"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#240E09]">
                <HeritageThumb
                  src={item.imageUrl}
                  alt={item.title[lang]}
                  district={item.district}
                  category={item.category}
                  lang={lang}
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full border border-[#F5C767]/40 bg-[#240E09]/85 px-3 py-1 text-xs font-semibold text-[#F5C767] backdrop-blur-sm">
                    {CATEGORY_LABELS[item.category]?.[lang] ?? item.category}
                  </span>
                </div>
                {item.gallery && item.gallery.length > 1 && (
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-[#F5C767]/30 bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-[#F8F1E7] backdrop-blur-sm">
                    <Images className="h-3 w-3 text-[#F5C767]" />
                    {item.gallery.length} {lang === "vi" ? "ảnh" : "photos"}
                  </div>
                )}
                <div className="absolute right-3 bottom-3 rounded-lg bg-black/65 px-2.5 py-1 text-[11px] font-medium text-[#F8F1E7] backdrop-blur-sm">
                  {item.district}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#F5C767]/85">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{item.era}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[#F5C767]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#E5D7C6]">
                  {item.summary[lang]}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#F5C767]/20 pt-4">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(item)}
                    className="text-sm font-semibold text-[#F5C767] transition hover:text-[#FBE094]"
                  >
                    {lang === "vi" ? "Đọc chi tiết →" : "Read details →"}
                  </button>
                  <Link
                    href={`/ban-do?focus=${item.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#F5C767]/40 bg-[#1E0B07]/75 px-3 py-1.5 text-xs font-semibold text-[#F8F1E7] transition hover:border-[#F5C767] hover:text-[#F5C767]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#F5C767]" />
                    {lang === "vi" ? "Xem bản đồ" : "View map"}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal (Portaled to document.body so it sits above Header z-40 and Floating Guide z-30) */}
      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative flex max-h-[calc(100dvh-3rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#F5C767]/45 bg-[#240E09]/95 text-[#F8F1E7] shadow-2xl backdrop-blur-md"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3.5 right-3.5 z-30 rounded-full border border-white/25 bg-black/75 p-2 text-white shadow-lg transition hover:bg-black"
                aria-label={lang === "vi" ? "Đóng chi tiết" : "Close details"}
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex-1 overflow-y-auto">
              <div className="relative h-64 w-full bg-[#3B140C] sm:h-80">
              <HeritageThumb
                key={selectedPhotos[activePhotoIdx]?.url ?? selected.imageUrl}
                src={
                  selectedPhotos[activePhotoIdx]?.url ?? selected.imageUrl
                }
                alt={
                  selectedPhotos[activePhotoIdx]?.alt ||
                  selectedPhotos[activePhotoIdx]?.caption ||
                  selected.title[lang]
                }
                district={selected.district}
                category={selected.category}
                lang={lang}
              />

              {selectedPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIdx((prev) =>
                        prev === 0 ? selectedPhotos.length - 1 : prev - 1
                      )
                    }
                    className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black"
                    aria-label={lang === "vi" ? "Ảnh trước" : "Previous photo"}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIdx((prev) =>
                        prev === selectedPhotos.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black"
                    aria-label={lang === "vi" ? "Ảnh tiếp theo" : "Next photo"}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute top-4 left-4 z-10 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-[#F3DC99]">
                    {lang === "vi" ? "Ảnh" : "Photo"} {activePhotoIdx + 1} /{" "}
                    {selectedPhotos.length}
                  </div>
                </>
              )}

              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 text-white">
                <span className="rounded-full bg-[#C59B27] px-3 py-0.5 text-xs font-bold text-[#231A16]">
                  {CATEGORY_LABELS[selected.category]?.[lang] ?? selected.category} •{" "}
                  {selected.district}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold">
                  {selected.title[lang]}
                </h3>
                {selectedPhotos[activePhotoIdx]?.caption && (
                  <p className="mt-1 text-xs text-white/85">
                    {selectedPhotos[activePhotoIdx].caption}
                  </p>
                )}
              </div>
            </div>

            {selectedPhotos.length > 1 && (
              <div className="flex gap-2 overflow-x-auto border-b border-[#F5C767]/25 bg-[#1B0905]/90 px-6 py-3">
                {selectedPhotos.map((photo, idx) => (
                  <button
                    key={`${photo.url}-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      idx === activePhotoIdx
                        ? "border-[#F5C767] ring-2 ring-[#F5C767]/40"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                    title={photo.caption}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt || photo.caption || selected.title[lang]}
                      fill
                      unoptimized
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-5 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5C767]/20 pb-4">
                <div className="flex items-center gap-2 text-sm text-[#E5D7C6]">
                  <Compass className="h-4 w-4 text-[#F5C767]" />
                  <span>{selected.address[lang]}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
                  {lang === "vi" ? "Giá trị văn hóa & Cảnh quan" : "Cultural & Scenic Value"}
                </h4>
                <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-[#F8F1E7]">
                  {(selected.description[lang] || "")
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
                  {lang === "vi" ? "Dấu ấn lịch sử" : "Historical Background"}
                </h4>
                <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-[#F8F1E7]">
                  {(selected.history[lang] || "")
                    .split(/\n{2,}/)
                    .filter(Boolean)
                    .map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                </div>
              </div>

              {selected.highlights[lang].length > 0 && (
                <div className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 p-4">
                  <h4 className="flex items-center gap-1.5 text-sm font-bold text-[#F5C767]">
                    <Award className="h-4 w-4 text-[#F5C767]" />
                    {lang === "vi" ? "Điểm nhấn tiêu biểu" : "Key Highlights"}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#E5D7C6]">
                    {selected.highlights[lang].map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C767]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-[#F5C767]/20 pt-4 text-xs text-[#E5D7C6] sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  {selectedPhotos.length > 0 ? (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#F5C767]" />
                        <span>
                          {lang === "vi" ? "Tác giả ảnh: " : "Photo credit: "}
                          <strong className="text-[#F8F1E7]">
                            {selectedPhotos[activePhotoIdx]?.author ||
                              selectedPhotos[activePhotoIdx]?.attribution ||
                              selected.imageAttribution}
                          </strong>
                        </span>
                        {selectedPhotos[activePhotoIdx]?.license && (
                          <span className="rounded-full border border-[#F5C767]/40 bg-[#9E2A1C]/70 px-2 py-0.5 text-[10px] font-bold text-[#F5C767]">
                            {selectedPhotos[activePhotoIdx].license}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-[11px]">
                        <span>
                          {lang === "vi" ? "Kho ảnh: " : "Repository: "}
                          {selectedPhotos[activePhotoIdx]?.source ||
                            (lang === "vi" ? "Tư liệu mở" : "Open archive")}
                        </span>
                        <Link
                          href={`/dan-chung-anh?slug=${encodeURIComponent(
                            selected.slug
                          )}&idx=${activePhotoIdx}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#F5C767] hover:underline"
                        >
                          {lang === "vi"
                            ? "Xem ảnh gốc & dẫn chứng"
                            : "View source & proof"}{" "}
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                        {selectedPhotos[activePhotoIdx]?.licenseUrl && (
                          <a
                            href={selectedPhotos[activePhotoIdx].licenseUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#E5D7C6] hover:text-[#F5C767] hover:underline"
                          >
                            {lang === "vi" ? "Giấy phép" : "License"}{" "}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </>
                  ) : (
                    <span>
                      {lang === "vi"
                        ? "Chưa có ảnh mở xác minh bản quyền — hiển thị biểu trưng trung tính Di sản Hà Tĩnh"
                        : "Pending verified open-license photo — displaying neutral Ha Tinh Heritage emblem"}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {(() => {
                    const sourceInfo = resolveOfficialSourceInfo(
                      selected.slug,
                      selected.wikiSourceUrl,
                      selected.title?.vi
                    );
                    if (!sourceInfo) return null;
                    return (
                      <a
                        href={sourceInfo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={sourceInfo.title}
                        className="inline-flex items-center gap-1 font-semibold text-[#F5C767] hover:underline"
                      >
                        {lang === "vi"
                          ? `Bài viết tham khảo (${sourceInfo.publisherName})`
                          : `Reference article (${sourceInfo.publisherName})`}{" "}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    );
                  })()}
                  <Link
                    href={`/ban-do?focus=${selected.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#F5C767]/45 bg-[#9E2A1C] px-3.5 py-2 font-semibold text-[#F8F1E7] transition hover:bg-[#B33323]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#F5C767]" />
                    {lang === "vi"
                      ? "Chỉ đường trên bản đồ"
                      : "Directions on map"}
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
