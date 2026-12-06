"use client";

import React, { useMemo, useState } from "react";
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
  originalSourceUrl: string;
  listenSourceName?: string;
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
    <article className="giay-do-surface flex flex-col justify-between rounded-2xl p-6 transition hover:shadow-xl">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B2E1E] px-3 py-1 text-xs font-semibold text-[#F3DC99]">
              <Music className="h-3.5 w-3.5" />
              {song.genre}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F4ECE0] px-3 py-1 text-xs font-medium text-[#6E2215]">
              <MapPin className="h-3 w-3 text-[#C59B27]" />
              {song.region}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                song.isCopyrighted
                  ? "border border-[#C59B27] bg-amber-50 text-[#8C6A12]"
                  : "bg-[#2B5B5E]/10 text-[#2B5B5E]"
              }`}
            >
              <ShieldCheck className="h-3 w-3" />
              {song.isCopyrighted
                ? "Tác phẩm có bản quyền (Trích đoạn)"
                : "Dân gian truyền miệng"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setLang((prev) => (prev === "vi" ? "en" : "vi"))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37] bg-[#FAF6EE] px-3 py-1.5 text-xs font-bold text-[#6E2215] transition hover:bg-[#F4ECE0]"
          >
            <Languages className="h-3.5 w-3.5 text-[#8B2E1E]" />
            {lang === "vi" ? "Tiếng Việt → EN" : "English → VI"}
          </button>
        </div>

        <h2 className="mt-4 font-serif text-2xl font-bold text-[#6E2215]">
          {song.title[lang]}
        </h2>
        <p className="mt-1 text-xs font-medium text-[#8C6A12]">
          {lang === "vi" ? song.title.en : song.title.vi}
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#E2D3B8] bg-[#FAF6EE]/80 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#8B2E1E] uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              {lang === "vi"
                ? "Xuất xứ & Hoàn cảnh ra đời"
                : "Origin & Historical Context"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#231A16]">
              {song.origin[lang]}
            </p>
          </div>

          <div className="rounded-xl border border-[#E2D3B8] bg-[#FAF6EE]/80 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#8B2E1E] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
              {lang === "vi" ? "Ý nghĩa nghệ thuật" : "Artistic Significance"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#231A16]">
              {song.artisticMeaning[lang]}
            </p>
          </div>
        </div>

        {song.performanceContext?.[lang] && (
          <div className="mt-3 rounded-xl border border-[#E2D3B8] bg-[#FAF6EE]/70 px-4 py-3 text-xs leading-relaxed text-[#4A3B32]">
            <strong className="text-[#6E2215]">
              {lang === "vi" ? "Ngữ cảnh diễn xướng: " : "Performance Context: "}
            </strong>
            {song.performanceContext[lang]}
          </div>
        )}

        {/* Lời bài hát song ngữ */}
        <div className="mt-5 rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#F4ECE0] to-[#FFFDF8] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2D3B8] pb-2.5">
            <span className="text-xs font-bold tracking-widest text-[#6E2215] uppercase">
              {song.isCopyrighted
                ? lang === "vi"
                  ? "Đoạn trích nghiên cứu (Tiếng Việt)"
                  : "Research Excerpt (English)"
                : lang === "vi"
                ? "Lời bài hát (Tiếng Việt)"
                : "Lyrics (English Translation)"}
            </span>
            <span className="text-[11px] font-semibold text-[#8C6A12]">
              {lang === "vi" ? "Bản gốc sưu tầm" : "Translated via Gemini AI"}
            </span>
          </div>
          <pre className="mt-3 font-serif text-base leading-relaxed whitespace-pre-wrap text-[#231A16]">
            {song.lyrics[lang]}
          </pre>

          {song.youtubeVideoId && (
            <div className="mt-4 overflow-hidden rounded-xl border border-[#E2D3B8] bg-black">
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${song.youtubeVideoId}`}
                  title={song.title.vi}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>
          )}

          {isSafeExternalHttpUrl(song.originalSourceUrl) && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2D3B8] pt-3">
              <span className="text-xs text-[#6B584C]">
                {lang === "vi" ? "Nguồn nghe tham chiếu: " : "Reference source: "}
                <strong className="text-[#6E2215]">
                  {song.listenSourceName || "Tư liệu chính thống"}
                </strong>
              </span>
              <a
                href={song.originalSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B27] bg-white px-3.5 py-2 text-xs font-semibold text-[#6E2215] transition hover:bg-[#FAF6EE]"
              >
                {song.isCopyrighted
                  ? "Mở nghe tại nguồn chính thống"
                  : "Mở nghe & xem tư liệu tại nguồn ngoài"}
                <ExternalLink className="h-3.5 w-3.5 text-[#8B2E1E]" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Khung trích dẫn bản quyền bắt buộc */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#C59B27]/60 bg-[#F4ECE0]/90 p-3.5 text-xs leading-relaxed text-[#4A3B32]">
        <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#8B2E1E]" />
        <p className="italic">
          Tư liệu và lời bài hát này được tham khảo nhằm mục đích nghiên cứu,
          bảo tồn văn hóa phi thương mại. Trích nguồn từ:{" "}
          <strong className="not-italic text-[#6E2215]">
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
  const [genre, setGenre] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [globalLang, setGlobalLang] = useState<"vi" | "en">("vi");

  const filteredSongs = useMemo(() => {
    return initialSongs.filter((song) => {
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
  }, [initialSongs, genre, query]);

  return (
    <div className="space-y-6">
      {/* Lưu ý bản quyền âm nhạc Ví, Giặm */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#C59B27]/60 bg-[#F4ECE0]/70 p-4 text-xs leading-relaxed text-[#4A3B32] sm:text-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8B2E1E]" />
        <div>
          <strong className="text-[#6E2215]">
            Cơ chế tham chiếu tôn trọng bản quyền &amp; quyền liên quan:
          </strong>{" "}
          Nhằm bảo vệ quyền tác giả và quyền nghệ sĩ biểu diễn Dân ca Ví, Giặm,
          hệ thống không lưu trữ hay tự ý phát trực tiếp file âm thanh thương mại.
          Mỗi làn điệu đều kèm ngữ cảnh diễn xướng, lời ca nghiên cứu và liên kết
          trỏ thẳng tới trang nguồn chính thống để bạn mở nghe hợp pháp.
        </div>
      </div>

      {/* Search & Genre Filters */}
      <div className="rounded-2xl border border-[#E2D3B8] bg-[#FFFDF8] p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {GENRE_FILTERS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(g)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  genre === g
                    ? "bg-[#8B2E1E] text-[#FAF6EE] shadow-sm"
                    : "bg-[#F4ECE0] text-[#4A3B32] hover:bg-[#E2D3B8]/70"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C6A12]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm làn điệu, lời ca..."
                className="w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] py-2 pr-3 pl-9 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setGlobalLang((prev) => (prev === "vi" ? "en" : "vi"))
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C59B27] bg-[#F4ECE0] px-3.5 py-2 text-xs font-bold text-[#6E2215]"
            >
              <Languages className="h-4 w-4" />
              Mặc định: {globalLang === "vi" ? "Tiếng Việt" : "English"}
            </button>
          </div>
        </div>
      </div>

      {/* Songs List */}
      {filteredSongs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#C59B27] bg-[#FFFDF8] p-10 text-center text-sm text-[#5A4A42]">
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
