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
import { serializePublicHeritageImages } from "@/lib/imageLicense";
import { resolveOfficialSourceUrl } from "@/data/officialSources";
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

    const heritages: HeritageCardItem[] = rawItems.map((item) => {
      const publicImg = serializePublicHeritageImages(item);
      return {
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
        imageUrl: publicImg.imageUrl,
        imageAttribution: publicImg.imageAttribution,
        gallery: publicImg.gallery,
        wikiSourceUrl:
          resolveOfficialSourceUrl(
            item.slug,
            item.wikiSourceUrl,
            item.title?.vi
          ) || item.wikiSourceUrl,
        location: item.location,
      };
    });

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
      <section className="relative overflow-hidden border-b border-[#F5C767]/25">
        {/* Non Hồng - Sông La Sunset Heritage Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#2A0E08]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-85 brightness-[0.86] contrast-105 saturate-115 sepia-[0.26]"
            style={{
              backgroundImage: "url('/images/hero-non-hong-song-la.jpg')",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(42, 14, 8, 0.96) 0%, rgba(48, 16, 9, 0.86) 38%, rgba(62, 24, 11, 0.48) 68%, rgba(65, 28, 14, 0.24) 100%), linear-gradient(to top, rgba(42, 14, 8, 0.95) 0%, rgba(42, 14, 8, 0.50) 34%, transparent 68%), radial-gradient(circle at 78% 22%, rgba(243, 184, 78, 0.28) 0%, transparent 55%)",
            }}
          />
        </div>

        <TrongDongWatermark className="absolute -top-20 -right-20 h-[440px] w-[440px] text-[#F5C767]/25" />
        <TrongDongWatermark className="absolute -bottom-32 -left-20 h-[360px] w-[360px] text-[#F5C767]/18" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="max-w-3xl">
            <HeritageBadgeSeal label="Di sản Văn hóa Miền Trung • Non Hồng Sông La" />
            <h1 className="heritage-heading-gold mt-5 font-serif text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Hành Trình Di Sản Hà Tĩnh
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F8F1E7]/95 sm:text-lg">
              Khám phá chiều sâu lịch sử vùng đất địa linh nhân kiệt — từ đỉnh
              Ngàn Hống linh thiêng, Ngã ba Đồng Lộc bất tử đến câu hát Dân ca
              Ví, Giặm Nghệ Tĩnh ngọt ngào, kết hợp bản đồ số GPS và Trợ lý AI
              thế hệ mới.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/ban-do"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-6 py-3 text-sm font-semibold text-[#F8F1E7] shadow-md transition hover:bg-[#B33323]"
              >
                <MapPin className="h-4 w-4 text-[#F5C767]" />
                Mở Bản đồ Di sản GPS
              </Link>
              <Link
                href="/vi-giam"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/55 bg-[#240E09]/75 px-5 py-3 text-sm font-semibold text-[#F8F1E7] backdrop-blur-md transition hover:bg-[#3B170F] hover:text-[#F5C767]"
              >
                <Music className="h-4 w-4 text-[#F5C767]" />
                Khám phá Dân ca, Ví, Giặm
              </Link>
              <Link
                href="/tro-ly-ai"
                className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/45 bg-[#240E09]/70 px-5 py-3 text-sm font-semibold text-[#E5D7C6] backdrop-blur-md transition hover:border-[#F5C767] hover:text-[#F5C767]"
              >
                <Sparkles className="h-4 w-4 text-[#F5C767]" />
                Hỏi Hướng dẫn viên AI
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
                Bản đồ Di sản GPS
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                Định vị GPS, gợi ý các điểm di sản gần bạn nhất và vẽ tuyến đường
                di chuyển trực tiếp.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                Khám phá ngay <ArrowRight className="h-3.5 w-3.5" />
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
                Không gian Dân ca, Ví, Giặm
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                Kho bài cổ truyền miễn phí bản quyền kèm lời hát song ngữ Việt -
                Anh, xuất xứ và tư liệu bảo tồn UNESCO.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                Thưởng thức <ArrowRight className="h-3.5 w-3.5" />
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
                Thử thách Trắc nghiệm Di sản
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                Đề thi song ngữ ngẫu nhiên mỗi lượt chơi, giải thích kiến thức &amp;
                Bảng vinh danh Tuần / Tháng.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                Thử sức ngay <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/tro-ly-ai"
              className="giay-do-surface group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#F5C767]/65"
            >
              <div className="flex items-center justify-between">
                <MessageCircleHeart className="h-6 w-6 text-[#F5C767]" />
                <span className="rounded-full border border-[#F5C767]/40 bg-[#9E2A1C]/70 px-2.5 py-0.5 text-xs font-bold text-[#F5C767]">
                  Trợ lý AI
                </span>
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-[#F5C767]">
                Hướng dẫn viên AI
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
                Giải đáp câu hỏi lịch sử, danh nhân và làn điệu Ví, Giặm theo dữ
                liệu di sản đã kiểm chứng.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C767]">
                Trò chuyện <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {dbError && (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="giay-do-surface rounded-2xl p-5 text-sm text-[#F8F1E7]">
            <strong className="text-[#F5C767]">Lưu ý kết nối cơ sở dữ liệu:</strong>{" "}
            {dbError}.
          </div>
        </div>
      )}

      {/* Main Heritage Explorer */}
      <HeritageExplorer initialItems={heritages} />
    </div>
  );
}
