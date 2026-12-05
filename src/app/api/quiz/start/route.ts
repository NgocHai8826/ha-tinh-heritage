import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { getCurrentUser } from "@/lib/auth";
import QuizQuestion from "@/models/QuizQuestion";
import {
  fisherYatesShuffle,
  signQuizSession,
  type ShuffledQuestionMeta,
} from "@/lib/quizSession";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Vui lòng đăng nhập để bắt đầu lượt chơi Quiz độc bản và ghi danh bảng xếp hạng.",
        },
        { status: 401 }
      );
    }

    await ensureDatabaseSeeded();

    const requestedCount = Number(req.nextUrl.searchParams.get("count") ?? "12");
    const count = Number.isFinite(requestedCount)
      ? Math.min(Math.max(requestedCount, 5), 15)
      : 12;

    const topic = req.nextUrl.searchParams.get("topic") ?? "all";
    const filter: Record<string, unknown> = {};
    if (topic === "heritage" || topic === "vigiam") {
      filter.relatedType = topic;
    }

    const allQuestions = await QuizQuestion.find(filter).lean();
    if (allQuestions.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Hiện chưa có câu hỏi nào trong ngân hàng đề." },
        { status: 404 }
      );
    }

    // Xáo trộn Fisher-Yates độc bản theo userId + roundId
    const shuffledQuestions = fisherYatesShuffle(allQuestions).slice(0, count);
    const roundId = `${user.userId}:${Date.now()}:${crypto.randomBytes(6).toString("hex")}`;

    const sessionItems: ShuffledQuestionMeta[] = [];
    const clientQuestions = shuffledQuestions.map((q) => {
      const optionOrder = fisherYatesShuffle([0, 1, 2, 3]);
      sessionItems.push({
        questionId: String(q._id),
        optionOrder,
      });

      return {
        id: String(q._id),
        question: q.question,
        options: {
          vi: optionOrder.map((origIdx) => q.options.vi[origIdx]),
          en: optionOrder.map((origIdx) => q.options.en[origIdx]),
        },
        difficulty: q.difficulty,
        relatedType: q.relatedType,
        relatedTitle: q.relatedTitle,
      };
    });

    const quizToken = await signQuizSession({
      userId: user.userId,
      roundId,
      items: sessionItems,
    });

    return NextResponse.json({
      ok: true,
      roundId,
      quizToken,
      totalQuestions: clientQuestions.length,
      questions: clientQuestions,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Không thể khởi tạo bài thi Quiz.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
