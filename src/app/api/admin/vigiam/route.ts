import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { extractYouTubeVideoId } from "@/lib/viGiamScanner";
import ViGiamSong, { type ViGiamGenre } from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";

export const dynamic = "force-dynamic";

const ALLOWED_GENRES = new Set<ViGiamGenre>([
  "Ví phường vải",
  "Ví đò đưa",
  "Ví phường cấy",
  "Ví phường nón",
  "Giặm ru",
  "Giặm vè",
  "Giặm kể",
  "Ví giặm đối đáp",
  "Khác",
]);

function toSlug(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

export async function GET() {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const songs = await ViGiamSong.find({}).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      ok: true,
      songs: songs.map((s) => ({
        ...s,
        _id: String(s._id),
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải danh sách Ví, Giặm.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const body = (await req.json()) as Record<string, unknown>;
    const titleVi = String(body.titleVi || "").trim();
    const titleEn = String(body.titleEn || titleVi).trim();
    const genre = (String(body.genre || "Ví phường vải") as ViGiamGenre);
    const originVi = String(body.originVi || "").trim();
    const originEn = String(body.originEn || originVi).trim();
    const meaningVi = String(body.artisticMeaningVi || "").trim();
    const meaningEn = String(body.artisticMeaningEn || meaningVi).trim();
    const lyricsVi = String(body.lyricsVi || "").trim();
    const lyricsEn = String(body.lyricsEn || lyricsVi).trim();
    const contextVi = String(
      body.performanceContextVi ||
        "Diễn xướng cộng đồng truyền thống vùng Nghệ Tĩnh"
    ).trim();
    const contextEn = String(
      body.performanceContextEn ||
        "Traditional community folk performance in Nghe Tinh"
    ).trim();
    const region = String(body.region || "Hà Tĩnh - Nghệ Tĩnh").trim();
    const listenUrl = String(body.listenUrl || "").trim();
    const originalSourceUrl = String(body.originalSourceUrl || "").trim();
    const listenSourceName = String(body.listenSourceName || "").trim();
    const referenceDocName = String(body.referenceDocName || "").trim();
    const youtubeVideoId =
      String(body.youtubeVideoId || "").trim() ||
      extractYouTubeVideoId(listenUrl || originalSourceUrl);
    const copyrightSource = String(
      body.copyrightSource || "Tư liệu bảo tồn Di sản UNESCO"
    ).trim();

    if (!titleVi || !originVi || !lyricsVi) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập tên làn điệu, xuất xứ và lời ca." },
        { status: 400 }
      );
    }

    if (!ALLOWED_GENRES.has(genre)) {
      return NextResponse.json(
        { ok: false, error: "Thể loại Ví, Giặm không hợp lệ." },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(titleVi);
    const existing = await ViGiamSong.findOne({ slug: baseSlug }).lean();
    const finalSlug = existing
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const created = await ViGiamSong.create({
      slug: finalSlug,
      title: { vi: titleVi, en: titleEn },
      genre,
      origin: { vi: originVi, en: originEn },
      artisticMeaning: { vi: meaningVi || originVi, en: meaningEn || originEn },
      lyrics: { vi: lyricsVi, en: lyricsEn },
      performanceContext: { vi: contextVi, en: contextEn },
      region,
      isCopyrighted: Boolean(body.isCopyrighted ?? true),
      youtubeVideoId,
      listenUrl,
      originalSourceUrl,
      listenSourceName,
      referenceDocName,
      copyrightSource,
      lastSyncedAt: new Date(),
    });

    return NextResponse.json({
      ok: true,
      message: `Đã thêm bài hát "${created.title.vi}".`,
      id: String(created._id),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi thêm bài Ví, Giặm.";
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
        { ok: false, error: "Thiếu id bài hát cần sửa." },
        { status: 400 }
      );
    }

    const song = await ViGiamSong.findById(id);
    if (!song) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài hát Ví, Giặm." },
        { status: 404 }
      );
    }

    if (body.titleVi) song.title.vi = String(body.titleVi).trim();
    if (body.titleEn) song.title.en = String(body.titleEn).trim();
    if (body.genre && ALLOWED_GENRES.has(body.genre as ViGiamGenre)) {
      song.genre = body.genre as ViGiamGenre;
    }
    if (body.originVi) song.origin.vi = String(body.originVi).trim();
    if (body.originEn) song.origin.en = String(body.originEn).trim();
    if (body.artisticMeaningVi) {
      song.artisticMeaning.vi = String(body.artisticMeaningVi).trim();
    }
    if (body.artisticMeaningEn) {
      song.artisticMeaning.en = String(body.artisticMeaningEn).trim();
    }
    if (body.lyricsVi) song.lyrics.vi = String(body.lyricsVi).trim();
    if (body.lyricsEn) song.lyrics.en = String(body.lyricsEn).trim();
    if (body.performanceContextVi) {
      song.performanceContext.vi = String(body.performanceContextVi).trim();
    }
    if (body.region) song.region = String(body.region).trim();
    if (typeof body.listenUrl === "string") {
      song.listenUrl = body.listenUrl.trim();
      const extractedYt = extractYouTubeVideoId(song.listenUrl);
      if (extractedYt) song.youtubeVideoId = extractedYt;
    }
    if (typeof body.originalSourceUrl === "string") {
      song.originalSourceUrl = body.originalSourceUrl.trim();
    }
    if (typeof body.listenSourceName === "string") {
      song.listenSourceName = body.listenSourceName.trim();
    }
    if (typeof body.referenceDocName === "string") {
      song.referenceDocName = body.referenceDocName.trim();
    }
    if (typeof body.copyrightSource === "string") {
      song.copyrightSource = body.copyrightSource.trim();
    }
    if (typeof body.isCopyrighted === "boolean") {
      song.isCopyrighted = body.isCopyrighted;
    }

    await song.save();
    return NextResponse.json({
      ok: true,
      message: `Đã cập nhật "${song.title.vi}".`,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi cập nhật Ví, Giặm.";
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
        { ok: false, error: "Thiếu id bài hát cần xóa." },
        { status: 400 }
      );
    }

    const deleted = await ViGiamSong.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài hát cần xóa." },
        { status: 404 }
      );
    }

    await QuizQuestion.deleteMany({
      relatedType: "vigiam",
      relatedId: deleted._id,
    }).catch(() => undefined);

    return NextResponse.json({
      ok: true,
      message: "Đã xóa bài hát Ví, Giặm cùng câu hỏi liên quan.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi xóa bài hát Ví, Giặm.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
