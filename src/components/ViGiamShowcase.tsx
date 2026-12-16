"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Music,
  Search,
  Languages,
  BookOpen,
  Sparkles,
  Quote,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Headphones,
} from "lucide-react";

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

const GENRE_FILTERS = [
  "Tất cả",
  "Ví phường vải",
  "Ví đò đưa",
  "Ví phường cấy",
  "Ví phường nón",
  "Giặm ru",
  "Giặm vè",
  "Giặm kể",
  "Ví giặm đối đáp",
  "Khác",
];

function ViGiamSongCard({
  song,
  defaultLang,
}: {
  song: ViGiamSongItem;
  defaultLang: "vi" | "en";
}) {
  const [lang, setLang] = useState<"vi" | "en">(defaultLang);

  return (
    <article className="giay-do-surface flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#F5C767]/55 hover:shadow-xl">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C767]/40 bg-[#9E2A1C] px-3 py-1 text-xs font-semibold text-[#F8F1E7]">
              <Music className="h-3.5 w-3.5 text-[#F5C767]" />
              {song.genre}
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
                ? "Tác phẩm có bản quyền (Trích đoạn)"
                : "Miễn phí bản quyền • Dân gian truyền miệng"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setLang((prev) => (prev === "vi" ? "en" : "vi"))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/45 bg-[#1B0905]/75 px-3 py-1.5 text-xs font-bold text-[#F5C767] transition hover:bg-[#3B170E]"
          >
            <Languages className="h-3.5 w-3.5 text-[#F5C767]" />
            {lang === "vi" ? "Tiếng Việt → EN" : "English → VI"}
          </button>
        </div>

        <h2 className="mt-4 font-serif text-2xl font-bold text-[#F5C767] drop-shadow-sm">
          {song.title[lang]}
        </h2>
        <p className="mt-1 text-xs font-medium text-[#E5D7C6]/80">
          {lang === "vi" ? song.title.en : song.title.vi}
        </p>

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

        {/* Lời bài hát song ngữ */}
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
              {lang === "vi" ? "Bản gốc sưu tầm" : "Bilingual Translation"}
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
                      {song.listenSourceName || "Nguồn phát nhạc chính thống"}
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
                      : "Open Audio / Video Source"}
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
                      {song.referenceDocName || "Nguồn bảo tồn chính thống"}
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

      {/* Khung trích dẫn bản quyền bắt buộc */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/65 p-3.5 text-xs leading-relaxed text-[#E5D7C6]">
        <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C767]" />
        <p className="italic">
          Tư liệu và lời bài hát này được tham khảo nhằm mục đích nghiên cứu,
          bảo tồn văn hóa phi thương mại. Trích nguồn từ:{" "}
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
  const [liveSongs, setLiveSongs] = useState<ViGiamSongItem[] | null>(null);
  const songs = liveSongs ?? initialSongs;
  const [genre, setGenre] = useState("Tất cả");
  const [onlyFreeFolklore, setOnlyFreeFolklore] = useState(false);
  const [query, setQuery] = useState("");
  const [globalLang, setGlobalLang] = useState<"vi" | "en">("vi");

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

  const freeCount = useMemo(
    () => songs.filter((s) => !s.isCopyrighted).length,
    [songs]
  );

  const filteredSongs = useMemo(() => {
    return songs.filter((song) => {
      if (onlyFreeFolklore && song.isCopyrighted) return false;
      if (genre !== "Tất cả" && song.genre !== genre) return false;
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      return (
        song.title.vi.toLowerCase().includes(q) ||
        song.title.en.toLowerCase().includes(q) ||
        song.lyrics.vi.toLowerCase().includes(q) ||
        song.origin.vi.toLowerCase().includes(q) ||
        song.region.toLowerCase().includes(q)
      );
    });
  }, [songs, onlyFreeFolklore, genre, query]);

  return (
    <div className="space-y-6">
      {/* Lưu ý bản quyền âm nhạc Ví, Giặm */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#F5C767]/35 bg-[#240E09]/75 p-4 text-xs leading-relaxed text-[#E5D7C6] backdrop-blur-md sm:text-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C767]" />
        <div>
          <strong className="text-[#F5C767]">
            Cơ chế tham chiếu tôn trọng bản quyền &amp; tự động quét 5 phút:
          </strong>{" "}
          Nhằm bảo vệ quyền tác giả và quyền nghệ sĩ biểu diễn Dân ca Ví, Giặm,
          hệ thống không lưu trữ hay phát lậu file âm thanh thương mại. Mỗi 5
          phút hệ thống tự động rà soát liên kết thực tế và chọn lọc bổ sung các
          làn điệu cổ truyền Hà Tĩnh miễn phí bản quyền kèm 2 đường dẫn thật: trang
          phát nhạc/video hợp pháp và tư liệu di sản chính thống.
        </div>
      </div>

      {/* Search & Genre Filters */}
      <div className="giay-do-surface rounded-2xl p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {GENRE_FILTERS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(g)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  genre === g
                    ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                    : "border border-[#F5C767]/25 bg-[#1B0905]/65 text-[#E5D7C6] hover:border-[#F5C767]/50 hover:text-[#F5C767]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => setOnlyFreeFolklore((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                onlyFreeFolklore
                  ? "border-emerald-400/70 bg-emerald-950/85 text-emerald-200 shadow-sm"
                  : "border-emerald-500/35 bg-[#1B0905]/75 text-emerald-200/85 hover:border-emerald-400/60"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Bản cổ truyền miễn phí ({freeCount})
            </button>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#F5C767]/80" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm làn điệu, lời ca..."
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/75 py-2 pr-3 pl-9 text-sm text-[#F8F1E7] placeholder:text-[#E5D7C6]/55 focus:border-[#F5C767] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setGlobalLang((prev) => (prev === "vi" ? "en" : "vi"))
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#1B0905]/75 px-3.5 py-2 text-xs font-bold text-[#F5C767] transition hover:bg-[#3B170E]"
            >
              <Languages className="h-4 w-4" />
              Mặc định: {globalLang === "vi" ? "Tiếng Việt" : "English"}
            </button>
          </div>
        </div>
      </div>

      {/* Songs List */}
      {filteredSongs.length === 0 ? (
        <div className="giay-do-surface rounded-2xl border-dashed border-[#F5C767]/45 p-10 text-center text-sm text-[#E5D7C6]">
          Chưa tìm thấy làn điệu Ví, Giặm phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredSongs.map((song) => (
            <ViGiamSongCard
              key={`${song._id}-${globalLang}`}
              song={song}
              defaultLang={globalLang}
            />
          ))}
        </div>
      )}
    </div>
  );
}
