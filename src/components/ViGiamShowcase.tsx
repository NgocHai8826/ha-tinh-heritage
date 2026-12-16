"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Music,
  Search,
  BookOpen,
  Sparkles,
  Quote,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { useLanguage, type AppLanguage } from "@/components/LanguageProvider";

export interface ViGiamSongItem {
  _id: string;
  slug: string;
  title: { vi: string; en: string };
  genre: string;
  origin: { vi: string; en: string };
  artisticMeaning: { vi: string; en: string };
  lyrics: { vi: string; en: string };
  performanceContext?: { vi: string; en: string };
  region: string;
  isCopyrighted: boolean;
  youtubeVideoId: string;
  listenUrl?: string;
  originalSourceUrl: string;
  listenSourceName?: string;
  referenceDocName?: string;
  licenseStatus?: string;
  copyrightSource: string;
}

function isSafeExternalHttpUrl(rawUrl: string | undefined): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

const GENRE_FILTERS: Array<{ id: string; label: { vi: string; en: string } }> = [
  { id: "Tất cả", label: { vi: "Tất cả", en: "All" } },
  { id: "Ví phường vải", label: { vi: "Ví phường vải", en: "Cotton-Guild Vi" } },
  { id: "Ví đò đưa", label: { vi: "Ví đò đưa", en: "Ferryman's Vi" } },
  { id: "Ví phường cấy", label: { vi: "Ví phường cấy", en: "Rice-Planters' Vi" } },
  { id: "Ví phường nón", label: { vi: "Ví phường nón", en: "Hat-Guild Vi" } },
  { id: "Giặm ru", label: { vi: "Giặm ru", en: "Giam Lullaby" } },
  { id: "Giặm vè", label: { vi: "Giặm vè", en: "Giam Ve Ballad" } },
  { id: "Giặm kể", label: { vi: "Giặm kể", en: "Narrative Giam Ke" } },
  { id: "Ví giặm đối đáp", label: { vi: "Ví giặm đối đáp", en: "Antiphonal Vi Giam" } },
  { id: "Khác", label: { vi: "Khác", en: "Other" } },
];

const GENRE_LABEL_MAP: Record<string, { vi: string; en: string }> =
  Object.fromEntries(GENRE_FILTERS.map((g) => [g.id, g.label]));

function ViGiamSongCard({
  song,
  lang,
}: {
  song: ViGiamSongItem;
  lang: AppLanguage;
}) {
  return (
    <article className="giay-do-surface flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#F5C767]/55 hover:shadow-xl">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C767]/40 bg-[#9E2A1C] px-3 py-1 text-xs font-semibold text-[#F8F1E7]">
            <Music className="h-3.5 w-3.5 text-[#F5C767]" />
            {GENRE_LABEL_MAP[song.genre]?.[lang] ?? song.genre}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#F5C767]/25 bg-[#1B0905]/70 px-3 py-1 text-xs font-medium text-[#E5D7C6]">
            <MapPin className="h-3 w-3 text-[#F5C767]" />
            {song.region}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
              song.isCopyrighted
                ? "border border-[#F5C767]/45 bg-[#3B170E]/85 text-[#F5C767]"
                : "border border-emerald-400/35 bg-emerald-950/60 text-emerald-200"
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            {song.isCopyrighted
              ? lang === "vi"
                ? "Tác phẩm có bản quyền (Trích đoạn)"
                : "Copyrighted Work (Research Excerpt)"
              : lang === "vi"
              ? "Miễn phí bản quyền • Dân gian truyền miệng"
              : "Copyright-Free • Traditional Oral Heritage"}
          </span>
        </div>

        <h2 className="mt-4 font-serif text-2xl font-bold text-[#F5C767] drop-shadow-sm">
          {song.title[lang]}
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/65 p-4 backdrop-blur-sm">
            <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#F5C767] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              {lang === "vi"
                ? "Xuất xứ & Hoàn cảnh ra đời"
                : "Origin & Historical Context"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F8F1E7]">
              {song.origin[lang]}
            </p>
          </div>

          <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/65 p-4 backdrop-blur-sm">
            <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#F5C767] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#F5C767]" />
              {lang === "vi" ? "Ý nghĩa nghệ thuật" : "Artistic Significance"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F8F1E7]">
              {song.artisticMeaning[lang]}
            </p>
          </div>
        </div>

        {song.performanceContext?.[lang] && (
          <div className="mt-3 rounded-xl border border-[#F5C767]/20 bg-[#1B0905]/60 px-4 py-3 text-xs leading-relaxed text-[#E5D7C6]">
            <strong className="text-[#F5C767]">
              {lang === "vi" ? "Ngữ cảnh diễn xướng: " : "Performance Context: "}
            </strong>
            {song.performanceContext[lang]}
          </div>
        )}

        {/* Lyrics / Excerpt */}
        <div className="mt-5 rounded-2xl border border-[#F5C767]/35 bg-[#1B0905]/75 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5C767]/25 pb-2.5">
            <span className="text-xs font-bold tracking-widest text-[#F5C767] uppercase">
              {song.isCopyrighted
                ? lang === "vi"
                  ? "Đoạn trích nghiên cứu (Tiếng Việt)"
                  : "Research Excerpt (English)"
                : lang === "vi"
                ? "Lời bài hát (Tiếng Việt)"
                : "Lyrics (English Translation)"}
            </span>
            <span className="text-[11px] font-semibold text-[#E5D7C6]/80">
              {lang === "vi" ? "Bản gốc sưu tầm" : "Translated Edition"}
            </span>
          </div>
          <pre className="mt-3 font-serif text-base leading-relaxed whitespace-pre-wrap text-[#F8F1E7]">
            {song.lyrics[lang]}
          </pre>

          {(isSafeExternalHttpUrl(song.listenUrl) ||
            isSafeExternalHttpUrl(song.originalSourceUrl)) && (
            <div className="mt-4 space-y-2.5 border-t border-[#F5C767]/25 pt-3.5">
              {isSafeExternalHttpUrl(song.listenUrl) && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#E5D7C6]">
                    {lang === "vi"
                      ? "Trang phát nhạc tham khảo: "
                      : "Playable audio/video source: "}
                    <strong className="text-[#F5C767]">
                      {song.listenSourceName ||
                        (lang === "vi"
                          ? "Nguồn phát nhạc chính thống"
                          : "Official Audio/Video Archive")}
                    </strong>
                  </span>
                  <a
                    href={song.listenUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-3.5 py-2 text-xs font-semibold text-[#F8F1E7] shadow-sm transition hover:brightness-110"
                  >
                    <Headphones className="h-3.5 w-3.5 text-[#F5C767]" />
                    {lang === "vi"
                      ? "Nghe / Xem tại trang phát nhạc"
                      : "Listen / Watch at Source"}
                    <ExternalLink className="h-3.5 w-3.5 text-[#F5C767]" />
                  </a>
                </div>
              )}

              {isSafeExternalHttpUrl(song.originalSourceUrl) && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#E5D7C6]">
                    {lang === "vi"
                      ? "Tư liệu tham khảo di sản: "
                      : "Heritage documentation source: "}
                    <strong className="text-[#E5D7C6]">
                      {song.referenceDocName ||
                        (lang === "vi"
                          ? "Nguồn bảo tồn chính thống"
                          : "Official Preservation Source")}
                    </strong>
                  </span>
                  <a
                    href={song.originalSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/40 bg-[#1B0905]/85 px-3.5 py-2 text-xs font-semibold text-[#F5C767] transition hover:bg-[#3B170E]"
                  >
                    {lang === "vi"
                      ? "Đọc tư liệu tham khảo"
                      : "Read Cultural Source"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mandatory copyright citation */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/65 p-3.5 text-xs leading-relaxed text-[#E5D7C6]">
        <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C767]" />
        <p className="italic">
          {lang === "vi"
            ? "Tư liệu và lời bài hát này được tham khảo nhằm mục đích nghiên cứu, bảo tồn văn hóa phi thương mại. Trích nguồn từ: "
            : "This cultural record and lyrics are referenced for non-commercial educational and preservation research. Source: "}
          <strong className="not-italic text-[#F5C767]">
            {song.copyrightSource}
          </strong>
        </p>
      </div>
    </article>
  );
}

export function ViGiamShowcase({
  initialSongs,
}: {
  initialSongs: ViGiamSongItem[];
}) {
  const { lang } = useLanguage();
  const [liveSongs, setLiveSongs] = useState<ViGiamSongItem[] | null>(null);
  const songs = liveSongs ?? initialSongs;
  const [genre, setGenre] = useState("Tất cả");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleUpdated = async () => {
      try {
        const res = await fetch("/api/vi-giam", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as {
          ok?: boolean;
          songs?: ViGiamSongItem[];
        };
        if (data.ok && Array.isArray(data.songs)) {
          setLiveSongs(data.songs);
        }
      } catch {
        // ignore transient refresh failure
      }
    };
    window.addEventListener("vigiam:updated", handleUpdated);
    return () => window.removeEventListener("vigiam:updated", handleUpdated);
  }, []);

  const filteredSongs = useMemo(() => {
    return songs.filter((song) => {
      if (genre !== "Tất cả" && song.genre !== genre) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      return (
        song.title.vi.toLowerCase().includes(q) ||
        song.title.en.toLowerCase().includes(q) ||
        song.lyrics.vi.toLowerCase().includes(q) ||
        song.lyrics.en.toLowerCase().includes(q) ||
        song.origin.vi.toLowerCase().includes(q) ||
        song.origin.en.toLowerCase().includes(q) ||
        song.region.toLowerCase().includes(q)
      );
    });
  }, [songs, genre, query]);

  return (
    <div className="space-y-6">
      {/* Search & Genre Filters */}
      <div className="giay-do-surface rounded-2xl p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {GENRE_FILTERS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGenre(g.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  genre === g.id
                    ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                    : "border border-[#F5C767]/25 bg-[#1B0905]/65 text-[#E5D7C6] hover:border-[#F5C767]/50 hover:text-[#F5C767]"
                }`}
              >
                {g.label[lang]}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#F5C767]/80" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "vi"
                  ? "Tìm làn điệu, lời ca..."
                  : "Search melodies, lyrics..."
              }
              className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/75 py-2 pr-3 pl-9 text-sm text-[#F8F1E7] placeholder:text-[#E5D7C6]/55 focus:border-[#F5C767] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Songs List */}
      {filteredSongs.length === 0 ? (
        <div className="giay-do-surface rounded-2xl border-dashed border-[#F5C767]/45 p-10 text-center text-sm text-[#E5D7C6]">
          {lang === "vi"
            ? "Chưa tìm thấy làn điệu Ví, Giặm phù hợp với bộ lọc hiện tại."
            : "No Vi & Giam songs matched the current filter."}
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredSongs.map((song) => (
            <ViGiamSongCard key={song._id} song={song} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}
