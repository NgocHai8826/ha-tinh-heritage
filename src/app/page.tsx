import React from "react";
import Link from "next/link";
import {
  MapPin,
  Music,
  Trophy,
  MessageCircleHeart,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { ensureDatabaseSeeded } from "@/lib/seed";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import {
  HeritageBadgeSeal,
  TrongDongWatermark,
} from "@/components/CulturalMotifs";
import {
  HeritageExplorer,
  type HeritageCardItem,
} from "@/components/HeritageExplorer";

export const dynamic = "force-dynamic";

async function loadInitialData(): Promise<{
  heritages: HeritageCardItem[];
  stats: { heritageCount: number; songCount: number; quizCount: number };
  dbError: string | null;
}> {
  try {
    await ensureDatabaseSeeded();
    const [rawItems, songCount, quizCount] = await Promise.all([
      HeritageItem.find({}).sort({ isSeeded: -1, createdAt: 1 }).lean(),
      ViGiamSong.countDocuments(),
      QuizQuestion.countDocuments(),
    ]);

    const heritages: HeritageCardItem[] = rawItems.map((item) => ({
      _id: String(item._id),
      slug: item.slug,
      title: item.title,
      category: item.category,
      summary: item.summary,
      description: item.description,
      history: item.history,
      highlights: item.highlights,
      address: item.address,
      district: item.district,
      era: item.era,
      imageUrl: item.imageUrl,
      imageAttribution: item.imageAttribution,
      gallery: Array.isArray(item.gallery) ? item.gallery : [],
      wikiSourceUrl: item.wikiSourceUrl,
      location: item.location,
    }));

    return {
      heritages,
      stats: {
        heritageCount: heritages.length,
        songCount,
        quizCount,
      },
      dbError: null,
    };
  } catch (error) {
    return {
      heritages: [],
      stats: { heritageCount: 0, songCount: 0, quizCount: 0 },
      dbError:
        error instanceof Error
          ? error.message
          : "Chưa kết nối được MongoDB Atlas.",
    };
  }
}

export default async function HomePage() {
  const { heritages, stats, dbError } = await loadInitialData();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E2D3B8] bg-gradient-to-b from-[#F4ECE0] via-[#FAF6EE] to-[#FAF6EE]">
        <TrongDongWatermark className="absolute -top-20 -right-24 h-[460px] w-[460px] text-[#C59B27]/20" />
        <TrongDongWatermark className="absolute -bottom-32 -left-24 h-[360px] w-[360px] text-[#8B2E1E]/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="max-w-3xl">
            <HeritageBadgeSeal label="Di sản Văn hóa Miền Trung • Non Hồng Sông La" />
            <h1 className="mt-5 font-serif text-4xl font-extrabold tracking-tight text-[#6E2215] sm:text-5xl lg:text-6xl">
              Hành Trình Di Sản{" "}
              <span className="text-[#A83B24]">Hà Tĩnh</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A3B32] sm:text-lg">
              Khám phá chiều sâu lịch sử vùng đất địa linh nhân kiệt — từ đỉnh
              Ngàn Hống linh thiêng, Ngã ba Đồng Lộc bất tử đến câu hát Dân ca
              Ví, Giặm Nghệ Tĩnh ngọt ngào, kết hợp bản đồ số GPS và Trợ lý AI
              thế hệ mới.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/ban-do"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2E1E] to-[#A83B24] px-6 py-3 text-sm font-semibold text-[#FAF6EE] shadow-md transition hover:brightness-110"
              >
                <MapPin className="h-4 w-4 text-[#F3DC99]" />
                Mở Bản đồ Di sản GPS
              </Link>
              <Link
                href="/vi-giam"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C59B27] bg-[#FFFDF8] px-5 py-3 text-sm font-semibold text-[#6E2215] shadow-sm transition hover:bg-[#F4ECE0]"
              >
                <Music className="h-4 w-4 text-[#8B2E1E]" />
                Khám phá Dân ca Ví, Giặm
              </Link>
              <Link
                href="/tro-ly-ai"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E2D3B8] bg-[#F4ECE0] px-5 py-3 text-sm font-semibold text-[#4A3B32] transition hover:border-[#8B2E1E] hover:text-[#8B2E1E]"
              >
                <Sparkles className="h-4 w-4 text-[#C59B27]" />
                Hỏi Hướng dẫn viên AI
              </Link>
            </div>
          </div>

          {/* 4 Feature Pillar Cards */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/ban-do"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <MapPin className="h-6 w-6 text-[#8B2E1E]" />
                <span className="font-serif text-2xl font-bold text-[#6E2215]">
                  {stats.heritageCount}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#231A16]">
                Bản đồ Di sản GPS
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
                Định vị GPS, gợi ý các điểm di sản gần bạn nhất và vẽ tuyến đường
                di chuyển trực tiếp.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#8B2E1E]">
                Khám phá ngay <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/vi-giam"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <Music className="h-6 w-6 text-[#8B2E1E]" />
                <span className="font-serif text-2xl font-bold text-[#6E2215]">
                  {stats.songCount}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#231A16]">
                Không gian Ví, Giặm
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
                Lời hát song ngữ Việt - Anh, xuất xứ và nguồn trích dẫn bảo tồn
                UNESCO.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#8B2E1E]">
                Thưởng thức <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/quiz"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <Trophy className="h-6 w-6 text-[#C59B27]" />
                <span className="font-serif text-2xl font-bold text-[#6E2215]">
                  {stats.quizCount}
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#231A16]">
                Thử thách Trắc nghiệm Di sản
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
                Đề thi song ngữ ngẫu nhiên mỗi lượt chơi, giải thích kiến thức &amp;
                Bảng vinh danh Tuần / Tháng.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#8B2E1E]">
                Thử sức ngay <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/tro-ly-ai"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <MessageCircleHeart className="h-6 w-6 text-[#8B2E1E]" />
                <span className="rounded-full bg-[#F4ECE0] px-2.5 py-0.5 text-xs font-bold text-[#8C6A12]">
                  RAG AI
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#231A16]">
                Hướng dẫn viên AI
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
                Giải đáp câu hỏi lịch sử, danh nhân và làn điệu Ví, Giặm theo dữ
                liệu di sản đã kiểm chứng.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#8B2E1E]">
                Trò chuyện <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {dbError && (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#8B2E1E]/40 bg-[#FFFDF8] p-5 text-sm text-[#6E2215]">
            <strong>Lưu ý kết nối cơ sở dữ liệu:</strong> {dbError}. Hãy kiểm
            tra biến <code className="rounded bg-[#F4ECE0] px-1.5 py-0.5">MONGODB_URI</code>{" "}
            trong file <code className="rounded bg-[#F4ECE0] px-1.5 py-0.5">.env.local</code>.
          </div>
        </div>
      )}

      {/* Main Heritage Explorer */}
      <HeritageExplorer initialItems={heritages} />
    </div>
  );
}
