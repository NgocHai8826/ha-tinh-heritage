import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { getCurrentUser } from "@/lib/auth";
import QuizHistory from "@/models/QuizHistory";
import QuizQuestion from "@/models/QuizQuestion";

export const dynamic = "force-dynamic";

type LeaderboardPeriod = "week" | "month" | "all";

interface LeaderboardEntry {
  _id: string;
  userName: string;
  bestScore: number;
  totalScore: number;
  attempts: number;
  bestTime: number;
  lastPlayed: Date;
}

function getPeriodStartDate(period: LeaderboardPeriod): Date | null {
  if (period === "all") return null;

  // Quy đổi theo múi giờ Việt Nam (UTC+7) để tính đầu tuần (Thứ 2) & đầu tháng
  const VN_OFFSET_MS = 7 * 60 * 60 * 1000;
  const nowVn = new Date(Date.now() + VN_OFFSET_MS);

  if (period === "month") {
    return new Date(
      Date.UTC(nowVn.getUTCFullYear(), nowVn.getUTCMonth(), 1) - VN_OFFSET_MS
    );
  }

  // Tuần hiện tại: bắt đầu từ 00:00 Thứ Hai
  const dayOfWeek = nowVn.getUTCDay(); // 0 (CN) -> 6 (T7)
  const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  return new Date(
    Date.UTC(
      nowVn.getUTCFullYear(),
      nowVn.getUTCMonth(),
      nowVn.getUTCDate() - diffToMonday
    ) - VN_OFFSET_MS
  );
}

export async function GET(req: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    const rawPeriod = req.nextUrl.searchParams.get("period");
    const period: LeaderboardPeriod =
      rawPeriod === "week" || rawPeriod === "month" ? rawPeriod : "all";
    const startDate = getPeriodStartDate(period);

    const pipeline: Parameters<typeof QuizHistory.aggregate<LeaderboardEntry>>[0] = [];
    if (startDate) {
      pipeline.push({ $match: { completedAt: { $gte: startDate } } });
    }
    pipeline.push(
      { $sort: { score: -1, durationSeconds: 1 } },
      {
        $group: {
          _id: "$userId",
          userName: { $first: "$userName" },
          bestScore: { $max: "$score" },
          totalScore: { $sum: "$score" },
          attempts: { $sum: 1 },
          bestTime: { $min: "$durationSeconds" },
          lastPlayed: { $max: "$completedAt" },
        },
      },
      { $sort: { bestScore: -1, totalScore: -1, bestTime: 1 } },
      { $limit: 15 }
    );

    const [leaderboard, totalQuestions, myHistory] = await Promise.all([
      QuizHistory.aggregate<LeaderboardEntry>(pipeline),
      QuizQuestion.countDocuments(),
      user
        ? QuizHistory.find({ userId: user.userId })
            .sort({ completedAt: -1 })
            .limit(8)
            .select("score correctCount totalQuestions durationSeconds completedAt")
            .lean()
        : Promise.resolve([]),
    ]);

    return NextResponse.json({
      ok: true,
      period,
      periodStart: startDate?.toISOString() ?? null,
      totalQuestionsInBank: totalQuestions,
      leaderboard: leaderboard.map((entry, idx) => ({
        rank: idx + 1,
        userId: String(entry._id),
        userName: entry.userName,
        bestScore: entry.bestScore,
        totalScore: entry.totalScore,
        attempts: entry.attempts,
        bestTime: entry.bestTime,
        lastPlayed: entry.lastPlayed,
      })),
      myHistory: myHistory.map((h) => ({
        ...h,
        _id: String(h._id),
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải bảng xếp hạng.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
