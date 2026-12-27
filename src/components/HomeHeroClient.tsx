"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Music,
  Trophy,
  MessageCircleHeart,
  Sparkles,
  ArrowRight,
  Languages,
} from "lucide-react";
import {
  HeritageBadgeSeal,
  NonHongSongLaWatermark,
  SongLaWaveDivider,
} from "@/components/CulturalMotifs";
import { useLanguage } from "@/components/LanguageProvider";

export function HomeHeroClient({
  stats,
  dbError,
}: {
  stats: { heritageCount: number; songCount: number; quizCount: number };
  dbError: string | null;
}) {
  const { lang, toggleLang } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden">
        {/* Ảnh nền Tượng đài Ngã ba Đồng Lộc chỉ cho khu vực Hero, đồng bộ tông sơn mài & tan mượt xuống nền sen-mây bên dưới */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 56%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 56%, transparent 100%)",
          }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/hero-tuong-dai-dong-loc.jpg')",
              backgroundPosition: "center 38%",
              filter: "sepia(35%) saturate(85%) brightness(0.55) contrast(1.05)",
            }}
          />
          {/* Phủ đỏ son - vàng đồng (multiply) triệt tiêu màu trời quá sáng, ăn khớp tông sơn mài */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(158, 42, 28, 0.65) 0%, rgba(197, 155, 39, 0.35) 55%, rgba(72, 20, 12, 0.65) 100%)",
              mixBlendMode: "multiply",
              opacity: 0.45,
            }}
          />
          {/* Scrim dịu bảo vệ độ sắc nét chữ & chuyển sắc mềm ở phần chân */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(36, 11, 6, 0.78) 0%, rgba(42, 14, 8, 0.42) 48%, rgba(42, 14, 8, 0.18) 100%), linear-gradient(to bottom, rgba(36, 11, 6, 0.32) 0%, transparent 28%, rgba(36, 11, 6, 0.52) 78%, rgba(36, 11, 6, 0.92) 100%)",
            }}
          />
        </div>

        <NonHongSongLaWatermark className="pointer-events-none absolute -top-20 -right-20 z-0 h-[440px] w-[440px] text-[#F5C767]/16" />

        <div className="relative z-20 mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <HeritageBadgeSeal
              label={
                lang === "vi"
                  ? "Di sản Văn hóa Miền Trung • Non Hồng Sông La"
                  : "Central Vietnam Cultural Heritage • Hong Mountain & La River"
              }
            />

            {/* Single Global Bilingual Language Toggle (Homepage Only) */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "vi"
                  ? "Chuyển toàn bộ website sang Tiếng Anh"
                  : "Switch entire website to Vietnamese"
              }
              className="relative z-30 inline-flex cursor-pointer select-none items-center gap-2 rounded-xl border border-[#F5C767]/65 bg-[#240E09]/90 px-4 py-2 text-xs font-bold text-[#F5C767] shadow-md transition hover:border-[#F5C767] hover:bg-[#3B170F] sm:text-sm"
            >
              <Languages className="pointer-events-none h-4 w-4 text-[#F5C767]" />
              <span className="pointer-events-none">
                {lang === "vi"
                  ? "Ngôn ngữ: Tiếng Việt → English"
                  : "Language: English → Tiếng Việt"}
              </span>
            </button>
          </div>

          <div className="mt-5 max-w-3xl">
            <h1 className="heritage-heading-gold font-serif text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {lang === "vi"
                ? "Hành Trình Di Sản Hà Tĩnh"
                : "Ha Tinh Heritage Journey"}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F8F1E7]/95 sm:text-lg">
              {lang === "vi"
                ? "Khám phá chiều sâu lịch sử vùng đất địa linh nhân kiệt — từ đỉnh Ngàn Hống linh thiêng, Ngã ba Đồng Lộc bất tử đến câu hát Dân ca Ví, Giặm Nghệ Tĩnh ngọt ngào, kết hợp bản đồ số GPS và Trợ lý AI thế hệ mới."
                : "Explore the historical depth of Ha Tinh—a sacred land of remarkable heroes, from the mystical peaks of Hong Linh and immortal Dong Loc Junction to lyrical UNESCO-recognized Vi & Giam folk songs, integrated with smart GPS mapping and an AI heritage guide."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/ban-do"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-6 py-3 text-sm font-semibold text-[#F8F1E7] shadow-md transition hover:bg-[#B33323]"
              >
                <MapPin className="h-4 w-4 text-[#F5C767]" />
                {lang === "vi" ? "Mở Bản đồ Di sản GPS" : "Open GPS Heritage Map"}
              </Link>
              <Link
                href="/vi-giam"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/55 bg-[#240E09]/75 px-5 py-3 text-sm font-semibold text-[#F8F1E7] backdrop-blur-md transition hover:bg-[#3B170F] hover:text-[#F5C767]"
              >
                <Music className="h-4 w-4 text-[#F5C767]" />
                {lang === "vi"
                  ? "Khám phá Dân ca, Ví, Giặm"
                  : "Explore Vi & Giam Folk Songs"}
              </Link>
              <Link
                href="/tro-ly-ai"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/45 bg-[#240E09]/70 px-5 py-3 text-sm font-semibold text-[#E5D7C6] backdrop-blur-md transition hover:border-[#F5C767] hover:text-[#F5C767]"
              >
                <Sparkles className="h-4 w-4 text-[#F5C767]" />
                {lang === "vi" ? "Hỏi Hướng dẫn viên AI" : "Ask AI Heritage Guide"}
              </Link>
            </div>
          </div>

          {/* 4 Feature Pillar Cards */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/ban-do"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#F5C767]/65"
            >
              <div className="flex items-center justify-between">
                <MapPin className="h-6 w-6 text-[#F5C767]" />
                <span className="font-serif text-2xl font-bold text-[#F5C767]">
                  {stats.heritageCount}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#F5C767]">
                {lang === "vi" ? "Bản đồ Di sản GPS" : "GPS Heritage Map"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                {lang === "vi"
                  ? "Định vị GPS, gợi ý các điểm di sản gần bạn nhất và vẽ tuyến đường di chuyển trực tiếp."
                  : "Detect GPS location, discover nearby heritage landmarks, and draw live driving routes."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                {lang === "vi" ? "Khám phá ngay" : "Explore now"}{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/vi-giam"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#F5C767]/65"
            >
              <div className="flex items-center justify-between">
                <Music className="h-6 w-6 text-[#F5C767]" />
                <span className="font-serif text-2xl font-bold text-[#F5C767]">
                  {stats.songCount}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#F5C767]">
                {lang === "vi"
                  ? "Không gian Dân ca, Ví, Giặm"
                  : "Vi & Giam Folk Space"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                {lang === "vi"
                  ? "Kho bài cổ truyền miễn phí bản quyền kèm lời hát song ngữ Việt - Anh, xuất xứ và tư liệu bảo tồn UNESCO."
                  : "Copyright-free traditional melodies with bilingual lyrics, folk origins, and UNESCO heritage sources."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                {lang === "vi" ? "Thưởng thức" : "Listen & read"}{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/quiz"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#F5C767]/65"
            >
              <div className="flex items-center justify-between">
                <Trophy className="h-6 w-6 text-[#F5C767]" />
                <span className="font-serif text-2xl font-bold text-[#F5C767]">
                  {stats.quizCount}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#F5C767]">
                {lang === "vi"
                  ? "Thử thách Trắc nghiệm Di sản"
                  : "Heritage Quiz Challenge"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                {lang === "vi"
                  ? "Đề thi song ngữ ngẫu nhiên mỗi lượt chơi, giải thích kiến thức & Bảng vinh danh Tuần / Tháng."
                  : "Randomized bilingual quiz sets on every run with educational notes and Weekly/Monthly Hall of Fame."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                {lang === "vi" ? "Thử sức ngay" : "Play now"}{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/tro-ly-ai"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#F5C767]/65"
            >
              <div className="flex items-center justify-between">
                <MessageCircleHeart className="h-6 w-6 text-[#F5C767]" />
                <span className="rounded-full border border-[#F5C767]/40 bg-[#9E2A1C]/70 px-2.5 py-0.5 text-xs font-bold text-[#F5C767]">
                  {lang === "vi" ? "Trợ lý AI" : "AI Guide"}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#F5C767]">
                {lang === "vi" ? "Hướng dẫn viên AI" : "AI Cultural Guide"}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                {lang === "vi"
                  ? "Giải đáp câu hỏi lịch sử, danh nhân và làn điệu Ví, Giặm theo dữ liệu di sản đã kiểm chứng."
                  : "Ask questions about history, notable figures, and Vi-Giam melodies grounded in verified heritage archives."}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                {lang === "vi" ? "Trò chuyện" : "Start chat"}{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
        <SongLaWaveDivider className="relative z-10 text-[#F5C767]/45" />
      </section>

      {dbError && (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="giay-do-surface rounded-2xl p-5 text-sm text-[#F8F1E7]">
            <strong className="text-[#F5C767]">
              {lang === "vi"
                ? "Lưu ý kết nối cơ sở dữ liệu:"
                : "Database connection notice:"}
            </strong>{" "}
            {dbError}.
          </div>
        </div>
      )}
    </>
  );
}
