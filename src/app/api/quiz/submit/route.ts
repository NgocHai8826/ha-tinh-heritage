import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import { verifyQuizSession } from "@/lib/quizSession";
import QuizQuestion from "@/models/QuizQuestion";
import QuizHistory from "@/models/QuizHistory";
import User from "@/models/User";

export const dynamic = "force-dynamic";

interface SubmitBody {
  quizToken?: string;
  durationSeconds?: number;
  answers?: Array<{
    questionId: string;
    selectedShuffledIndex: number;
  }>;
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng đăng nhập để lưu kết quả." },
        { status: 401 }
      );
    }

    const body = (await req.json()) as SubmitBody;
    if (!body.quizToken || !Array.isArray(body.answers)) {
      return NextResponse.json(
        { ok: false, error: "Dữ liệu nộp bài không hợp lệ." },
        { status: 400 }
      );
    }

    const session = await verifyQuizSession(body.quizToken);
    if (!session || session.userId !== user.userId) {
      return NextResponse.json(
        { ok: false, error: "Phiên Quiz không hợp lệ hoặc đã hết hạn." },
        { status: 403 }
      );
    }

    await connectDB();

    const questionIds = session.items.map((item) => item.questionId);
    const dbQuestions = await QuizQuestion.find({
      _id: { $in: questionIds },
    }).lean();
    const questionMap = new Map(
      dbQuestions.map((q) => [String(q._id), q])
    );

    const answerMap = new Map(
      body.answers.map((a) => [a.questionId, a.selectedShuffledIndex])
    );

    let correctCount = 0;
    const verifiedAnswers: Array<{
      questionId: mongoose.Types.ObjectId;
      selectedIndex: number;
      isCorrect: boolean;
    }> = [];

    for (const meta of session.items) {
      const q = questionMap.get(meta.questionId);
      if (!q) continue;
      const shuffledIdx = answerMap.get(meta.questionId) ?? -1;
      const origSelected =
        shuffledIdx >= 0 && shuffledIdx < meta.optionOrder.length
          ? meta.optionOrder[shuffledIdx]
          : -1;
      const isCorrect = origSelected === q.correctIndex;
      if (isCorrect) correctCount += 1;

      verifiedAnswers.push({
        questionId: new mongoose.Types.ObjectId(meta.questionId),
        selectedIndex: origSelected,
        isCorrect,
      });
    }

    const totalQuestions = session.items.length;
    const durationSeconds = Math.max(
      1,
      Math.min(Math.round(body.durationSeconds ?? 60), 7200)
    );
    // Thang điểm 100 + thưởng tốc độ nhỏ (tối đa +10 điểm nếu làm đúng nhiều và nhanh)
    const accuracyScore = Math.round((correctCount / totalQuestions) * 100);
    const speedBonus =
      correctCount >= Math.ceil(totalQuestions * 0.6)
        ? Math.max(0, 10 - Math.floor(durationSeconds / 25))
        : 0;
    const score = accuracyScore + speedBonus;

    const historyDoc = await QuizHistory.create({
      userId: new mongoose.Types.ObjectId(user.userId),
      userName: user.name,
      score,
      correctCount,
      totalQuestions,
      durationSeconds,
      answers: verifiedAnswers,
      completedAt: new Date(),
    });

    await User.findByIdAndUpdate(user.userId, {
      $inc: { totalPoints: score, quizzesCompleted: 1 },
    });

    return NextResponse.json({
      ok: true,
      result: {
        id: String(historyDoc._id),
        score,
        accuracyScore,
        speedBonus,
        correctCount,
        totalQuestions,
        durationSeconds,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi khi nộp bài Quiz.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
