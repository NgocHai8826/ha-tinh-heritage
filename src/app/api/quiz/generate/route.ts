import { NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { getCurrentUser } from "@/lib/auth";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import { generateQuizFromContent } from "@/lib/gemini";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng đăng nhập để dùng tính năng sinh câu hỏi AI." },
        { status: 401 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Chưa cấu hình GEMINI_API_KEY trong .env.local nên không thể sinh câu hỏi AI mới.",
        },
        { status: 400 }
      );
    }

    await ensureDatabaseSeeded();

    const [heritages, songs] = await Promise.all([
      HeritageItem.aggregate<{
        _id: unknown;
        title: { vi: string };
        summary: { vi: string };
        history: { vi: string };
      }>([{ $sample: { size: 3 } }]),
      ViGiamSong.aggregate<{
        _id: unknown;
        title: { vi: string };
        genre: string;
        origin: { vi: string };
      }>([{ $sample: { size: 2 } }]),
    ]);

    const generated = await generateQuizFromContent({
      heritageSummaries: heritages.map((h) => ({
        title: h.title.vi,
        summary: h.summary.vi,
        history: h.history.vi,
      })),
      songSummaries: songs.map((s) => ({
        title: s.title.vi,
        genre: s.genre,
        origin: s.origin.vi,
      })),
      count: 4,
    });

    if (generated.length === 0) {
      return NextResponse.json(
        { ok: false, error: "AI chưa sinh được câu hỏi hợp lệ. Vui lòng thử lại." },
        { status: 500 }
      );
    }

    const inserted = await QuizQuestion.insertMany(generated, {
      ordered: false,
    });

    return NextResponse.json({
      ok: true,
      createdCount: inserted.length,
      message: `Đã sinh thành công ${inserted.length} câu hỏi mới từ kho Di sản & Ví Giặm bằng Gemini 3.5 Flash-Lite.`,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi sinh câu hỏi AI.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
