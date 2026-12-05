import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { getCurrentUser } from "@/lib/auth";
import { verifyQuizSession } from "@/lib/quizSession";
import QuizQuestion from "@/models/QuizQuestion";

export const dynamic = "force-dynamic";

interface CheckBody {
  quizToken?: string;
  questionId?: string;
  selectedShuffledIndex?: number;
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { ok: false, error: "Phiên đăng nhập không hợp lệ." },
        { status: 401 }
      );
    }

    const body = (await req.json()) as CheckBody;
    if (
      !body.quizToken ||
      !body.questionId ||
      typeof body.selectedShuffledIndex !== "number"
    ) {
      return NextResponse.json(
        { ok: false, error: "Thiếu dữ liệu kiểm tra đáp án." },
        { status: 400 }
      );
    }

    const session = await verifyQuizSession(body.quizToken);
    if (!session || session.userId !== user.userId) {
      return NextResponse.json(
        { ok: false, error: "Phiên làm bài Quiz không hợp lệ hoặc đã hết hạn." },
        { status: 403 }
      );
    }

    const meta = session.items.find((item) => item.questionId === body.questionId);
    if (!meta) {
      return NextResponse.json(
        { ok: false, error: "Câu hỏi không thuộc lượt thi hiện tại." },
        { status: 404 }
      );
    }

    await connectDB();
    const questionDoc = await QuizQuestion.findById(body.questionId).lean();
    if (!questionDoc) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy câu hỏi." },
        { status: 404 }
      );
    }

    const originalSelectedIndex = meta.optionOrder[body.selectedShuffledIndex];
    const correctShuffledIndex = meta.optionOrder.findIndex(
      (origIdx) => origIdx === questionDoc.correctIndex
    );
    const isCorrect = originalSelectedIndex === questionDoc.correctIndex;

    return NextResponse.json({
      ok: true,
      isCorrect,
      correctShuffledIndex,
      explanation: questionDoc.explanation,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi kiểm tra đáp án.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
