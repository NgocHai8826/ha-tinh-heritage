import { NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { getCurrentUser } from "@/lib/auth";
import QuizHistory from "@/models/QuizHistory";
import QuizQuestion from "@/models/QuizQuestion";

export const dynamic = "force-dynamic";

interface LeaderboardEntry {
  _id: string;
  userName: string;
  bestScore: number;
  totalScore: number;
  attempts: number;
  bestTime: number;
  lastPlayed: Date;
}

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    const [leaderboard, totalQuestions, myHistory] = await Promise.all([
      QuizHistory.aggregate<LeaderboardEntry>([
        {
          $sort: { score: -1, durationSeconds: 1 },
        },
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
        {
          $sort: { bestScore: -1, totalScore: -1, bestTime: 1 },
        },
        { $limit: 15 },
      ]),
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
