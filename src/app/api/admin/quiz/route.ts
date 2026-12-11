import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { ensureDatabaseSeeded } from "@/lib/seed";
import QuizQuestion from "@/models/QuizQuestion";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
    const relatedType = (req.nextUrl.searchParams.get("relatedType") || "all").trim();
    const difficulty = (req.nextUrl.searchParams.get("difficulty") || "all").trim();

    const filter: Record<string, unknown> = {};
    if (relatedType !== "all") filter.relatedType = relatedType;
    if (difficulty !== "all") filter.difficulty = difficulty;

    const docs = await QuizQuestion.find(filter)
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    const questions = docs
      .filter((d) => {
        if (!q) return true;
        return (
          d.question?.vi?.toLowerCase().includes(q) ||
          d.relatedTitle?.toLowerCase().includes(q) ||
          d.explanation?.vi?.toLowerCase().includes(q)
        );
      })
      .map((d) => ({
        ...d,
        _id: String(d._id),
        relatedId: d.relatedId ? String(d.relatedId) : null,
      }));

    return NextResponse.json({
      ok: true,
      totalMatched: questions.length,
      questions,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải ngân hàng câu hỏi.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const body = (await req.json()) as Record<string, unknown>;

    const questionVi = String(body.questionVi || "").trim();
    const questionEn = String(body.questionEn || questionVi).trim();
    const explanationVi = String(body.explanationVi || "").trim();
    const explanationEn = String(body.explanationEn || explanationVi).trim();
    const rawOptionsVi = Array.isArray(body.optionsVi)
      ? body.optionsVi.map((o) => String(o || "").trim())
      : [];
    const rawOptionsEn = Array.isArray(body.optionsEn)
      ? body.optionsEn.map((o) => String(o || "").trim())
      : [];
    const correctIndex = Number(body.correctIndex ?? 0);
    const difficulty = (["easy", "medium", "hard"].includes(
      String(body.difficulty)
    )
      ? String(body.difficulty)
      : "medium") as "easy" | "medium" | "hard";
    const relatedType = (body.relatedType === "vigiam"
      ? "vigiam"
      : "heritage") as "heritage" | "vigiam";
    const relatedTitle = String(body.relatedTitle || "Di sản Hà Tĩnh").trim();

    if (
      !questionVi ||
      rawOptionsVi.length !== 4 ||
      rawOptionsVi.some((o) => !o)
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Vui lòng nhập nội dung câu hỏi và đủ 4 đáp án.",
        },
        { status: 400 }
      );
    }

    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      return NextResponse.json(
        { ok: false, error: "Chỉ số đáp án đúng phải từ 0 đến 3." },
        { status: 400 }
      );
    }

    const optionsEn =
      rawOptionsEn.length === 4 && rawOptionsEn.every(Boolean)
        ? rawOptionsEn
        : rawOptionsVi;

    const created = await QuizQuestion.create({
      question: { vi: questionVi, en: questionEn },
      options: { vi: rawOptionsVi, en: optionsEn },
      correctIndex,
      explanation: {
        vi: explanationVi || `Đáp án đúng là: ${rawOptionsVi[correctIndex]}`,
        en: explanationEn || `Correct answer: ${optionsEn[correctIndex]}`,
      },
      difficulty,
      relatedType,
      relatedId: null,
      relatedTitle,
    });

    return NextResponse.json({
      ok: true,
      message: "Đã thêm câu hỏi trắc nghiệm mới vào ngân hàng đề.",
      id: String(created._id),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi thêm câu hỏi Quiz.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const body = (await req.json()) as Record<string, unknown>;
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Thiếu id câu hỏi." },
        { status: 400 }
      );
    }

    const doc = await QuizQuestion.findById(id);
    if (!doc) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy câu hỏi." },
        { status: 404 }
      );
    }

    if (body.questionVi) doc.question.vi = String(body.questionVi).trim();
    if (body.questionEn) doc.question.en = String(body.questionEn).trim();
    if (body.explanationVi) doc.explanation.vi = String(body.explanationVi).trim();
    if (body.explanationEn) doc.explanation.en = String(body.explanationEn).trim();
    if (Array.isArray(body.optionsVi) && body.optionsVi.length === 4) {
      doc.options.vi = body.optionsVi.map((o) => String(o || "").trim());
    }
    if (Array.isArray(body.optionsEn) && body.optionsEn.length === 4) {
      doc.options.en = body.optionsEn.map((o) => String(o || "").trim());
    }
    if (body.correctIndex !== undefined) {
      const idx = Number(body.correctIndex);
      if (Number.isInteger(idx) && idx >= 0 && idx <= 3) {
        doc.correctIndex = idx;
      }
    }
    if (["easy", "medium", "hard"].includes(String(body.difficulty))) {
      doc.difficulty = body.difficulty as "easy" | "medium" | "hard";
    }
    if (body.relatedType === "heritage" || body.relatedType === "vigiam") {
      doc.relatedType = body.relatedType;
    }
    if (body.relatedTitle) {
      doc.relatedTitle = String(body.relatedTitle).trim();
    }

    await doc.save();
    return NextResponse.json({
      ok: true,
      message: "Đã cập nhật câu hỏi trắc nghiệm.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi cập nhật câu hỏi.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const id = (req.nextUrl.searchParams.get("id") || "").trim();
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Thiếu id câu hỏi cần xóa." },
        { status: 400 }
      );
    }

    const deleted = await QuizQuestion.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy câu hỏi để xóa." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Đã xóa câu hỏi khỏi ngân hàng đề.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi xóa câu hỏi.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
