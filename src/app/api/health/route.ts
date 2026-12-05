import { NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const [heritages, songs, questions] = await Promise.all([
      HeritageItem.countDocuments(),
      ViGiamSong.countDocuments(),
      QuizQuestion.countDocuments(),
    ]);

    return NextResponse.json({
      ok: true,
      database: "mongodb-atlas",
      status: "ready",
      collections: {
        HeritageItem: heritages,
        ViGiamSong: songs,
        QuizQuestion: questions,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi kiểm tra sức khỏe hệ thống.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
