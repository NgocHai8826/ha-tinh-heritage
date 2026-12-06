"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  Languages,
  Compass,
  Images,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export interface HeritageGalleryPhoto {
  url: string;
  caption: string;
  attribution: string;
  alt?: string;
  license?: string;
  source?: string;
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
  { id: "all", label: "Tất cả" },
  { id: "landmark", label: "Danh thắng" },
  { id: "relic", label: "Địa điểm lịch sử" },
  { id: "celebrity", label: "Danh nhân" },
  { id: "tourism", label: "Địa điểm du lịch" },
];

const CATEGORY_LABELS: Record<string, string> = {
  landmark: "Danh thắng",
  relic: "Địa điểm lịch sử",
  celebrity: "Danh nhân",
  tourism: "Địa điểm du lịch",
  festival: "Lễ hội",
};

function HeritageThumb({
  src,
  alt,
  district,
  category,
}: {
  src: string;
  alt: string;
  district: string;
  category?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#6E2215] via-[#8B2E1E] to-[#A83B24] p-4 text-center text-[#F3DC99]">
        <Landmark className="h-10 w-10 opacity-85" />
        <span className="mt-2 font-serif text-sm font-semibold">{district}</span>
        <span className="mt-0.5 text-[11px] opacity-80">Di sản Hà Tĩnh</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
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
  const [lang, setLang] = useState<"vi" | "en">("vi");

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
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelected(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
        item.summary.vi.toLowerCase().includes(q)
      );
    });
  }, [items, category, query]);

  return (
    <section id="kham-pha" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#8C6A12] uppercase">
            Kho tàng dữ liệu song ngữ Việt - Anh
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#6E2215] sm:text-4xl">
            Danh thắng, Địa điểm lịch sử, Du lịch &amp; Danh nhân Hà Tĩnh
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#5A4A42]">
            Dữ liệu được chuẩn hóa từ Wikipedia, Wikimedia Commons và tự động
            quét bổ sung mỗi 5 phút (hiện có{" "}
            <strong className="text-[#8B2E1E]">{items.length}</strong> di sản)
            với Google Gemini 3.5 Flash-Lite.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setLang((prev) => (prev === "vi" ? "en" : "vi"))}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[#D4AF37] bg-[#FFFDF8] px-4 py-2 text-xs font-semibold text-[#6E2215] shadow-sm transition hover:bg-[#F4ECE0]"
        >
          <Languages className="h-4 w-4 text-[#8B2E1E]" />
          Ngôn ngữ hiển thị: {lang === "vi" ? "Tiếng Việt" : "English"}
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-[#E2D3B8] bg-[#FFFDF8] p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                category === tab.id
                  ? "bg-[#8B2E1E] text-[#FAF6EE] shadow-sm"
                  : "bg-[#F4ECE0] text-[#4A3B32] hover:bg-[#E2D3B8]/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C6A12]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm địa danh, danh nhân, huyện..."
            className="w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] py-2.5 pr-4 pl-10 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#C59B27] bg-[#FFFDF8] p-10 text-center text-sm text-[#5A4A42]">
          Không tìm thấy di sản phù hợp với từ khóa &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item._id}
              className="giay-do-surface group flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#F4ECE0]">
                <HeritageThumb
                  src={item.imageUrl}
                  alt={item.title[lang]}
                  district={item.district}
                  category={item.category}
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-[#6E2215]/90 px-3 py-1 text-xs font-semibold text-[#F3DC99] backdrop-blur-sm">
                    {CATEGORY_LABELS[item.category] ?? item.category}
                  </span>
                </div>
                {item.gallery && item.gallery.length > 1 && (
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <Images className="h-3 w-3 text-[#F3DC99]" />
                    {item.gallery.length} ảnh
                  </div>
                )}
                <div className="absolute right-3 bottom-3 rounded-lg bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  {item.district}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{item.era}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-[#6E2215]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4A3B32]">
                  {item.summary[lang]}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2D3B8] pt-4">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(item)}
                    className="text-sm font-semibold text-[#8B2E1E] transition hover:text-[#6E2215]"
                  >
                    Đọc chi tiết →
                  </button>
                  <Link
                    href={`/ban-do?focus=${item.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#F4ECE0] px-3 py-1.5 text-xs font-semibold text-[#6E2215] transition hover:bg-[#D4AF37]/30"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#8B2E1E]" />
                    Xem bản đồ
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D4AF37] bg-[#FFFDF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 w-full bg-[#6E2215] sm:h-80">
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
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 rounded-full bg-black/65 p-2 text-white transition hover:bg-black"
                aria-label="Đóng chi tiết"
              >
                <X className="h-5 w-5" />
              </button>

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
                    aria-label="Ảnh trước"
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
                    aria-label="Ảnh tiếp theo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute top-4 left-4 z-10 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-[#F3DC99]">
                    Ảnh {activePhotoIdx + 1} / {selectedPhotos.length}
                  </div>
                </>
              )}

              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 text-white">
                <span className="rounded-full bg-[#C59B27] px-3 py-0.5 text-xs font-bold text-[#231A16]">
                  {CATEGORY_LABELS[selected.category] ?? selected.category} •{" "}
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
              <div className="flex gap-2 overflow-x-auto border-b border-[#E2D3B8] bg-[#F4ECE0]/70 px-6 py-3">
                {selectedPhotos.map((photo, idx) => (
                  <button
                    key={`${photo.url}-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      idx === activePhotoIdx
                        ? "border-[#8B2E1E] ring-2 ring-[#C59B27]/60"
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
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2D3B8] pb-4">
                <div className="flex items-center gap-2 text-sm text-[#5A4A42]">
                  <Compass className="h-4 w-4 text-[#8B2E1E]" />
                  <span>{selected.address[lang]}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLang((prev) => (prev === "vi" ? "en" : "vi"))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37] bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#6E2215]"
                >
                  <Languages className="h-3.5 w-3.5" />
                  {lang === "vi" ? "Switch to English" : "Chuyển Tiếng Việt"}
                </button>
              </div>

              <div>
                <h4 className="text-sm font-bold tracking-wide text-[#8B2E1E] uppercase">
                  {lang === "vi" ? "Giá trị văn hóa & Cảnh quan" : "Cultural & Scenic Value"}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#231A16]">
                  {selected.description[lang]}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold tracking-wide text-[#8B2E1E] uppercase">
                  {lang === "vi" ? "Dấu ấn lịch sử" : "Historical Background"}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#231A16]">
                  {selected.history[lang]}
                </p>
              </div>

              {selected.highlights[lang].length > 0 && (
                <div className="rounded-xl border border-[#E2D3B8] bg-[#F4ECE0]/70 p-4">
                  <h4 className="flex items-center gap-1.5 text-sm font-bold text-[#6E2215]">
                    <Award className="h-4 w-4 text-[#C59B27]" />
                    {lang === "vi" ? "Điểm nhấn tiêu biểu" : "Key Highlights"}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#4A3B32]">
                    {selected.highlights[lang].map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B2E1E]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2D3B8] pt-4 text-xs text-[#6B584C]">
                <span>
                  {selectedPhotos.length > 0
                    ? `Nguồn ảnh: ${
                        selectedPhotos[activePhotoIdx]?.attribution ||
                        selected.imageAttribution
                      }`
                    : "Chưa có ảnh mở phù hợp — hiển thị biểu trưng Di sản Hà Tĩnh"}
                </span>
                <div className="flex items-center gap-3">
                  {selected.wikiSourceUrl && (
                    <a
                      href={selected.wikiSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#8B2E1E] hover:underline"
                    >
                      Wikipedia <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/ban-do?focus=${selected.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#8B2E1E] px-3.5 py-2 font-semibold text-[#FAF6EE]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Chỉ đường trên bản đồ
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
