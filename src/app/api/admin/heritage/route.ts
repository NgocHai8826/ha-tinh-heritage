import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { resolveOfficialSourceUrl } from "@/data/officialSources";
import { filterPublicGallery } from "@/lib/imageLicense";
import { purgeHeritageItemsWithReferences } from "@/lib/wikiScraper";
import HeritageItem, { type HeritageCategory } from "@/models/HeritageItem";

export const dynamic = "force-dynamic";

const ALLOWED_CATEGORIES = new Set<HeritageCategory>([
  "landmark",
  "celebrity",
  "relic",
  "tourism",
  "festival",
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

function parseHighlightsList(input: unknown): string[] {
  if (Array.isArray(input)) {
    return input.map((v) => String(v || "").trim()).filter(Boolean);
  }
  if (typeof input === "string") {
    return input
      .split(/\r?\n|;/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export async function GET(req: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
    const category = (req.nextUrl.searchParams.get("category") || "all").trim();

    const filter: Record<string, unknown> = {};
    if (category !== "all") {
      filter.category = category;
    }

    const docs = await HeritageItem.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    const filtered = docs
      .filter((d) => {
        if (!q) return true;
        return (
          d.title?.vi?.toLowerCase().includes(q) ||
          d.title?.en?.toLowerCase().includes(q) ||
          d.district?.toLowerCase().includes(q) ||
          d.slug?.toLowerCase().includes(q)
        );
      })
      .map((d) => ({
        _id: String(d._id),
        slug: d.slug,
        title: d.title,
        category: d.category,
        summary: d.summary,
        description: d.description,
        history: d.history,
        highlights: d.highlights,
        address: d.address,
        district: d.district,
        era: d.era,
        wikiSourceUrl:
          resolveOfficialSourceUrl(d.slug, d.wikiSourceUrl, d.title?.vi) ||
          d.wikiSourceUrl,
        coordinates: d.location?.coordinates ?? [105.901, 18.342],
        verifiedImagesCount: filterPublicGallery(d.gallery).length,
        isSeeded: Boolean(d.isSeeded),
        updatedAt: d.updatedAt,
      }));

    return NextResponse.json({ ok: true, items: filtered });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải danh sách di sản.";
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
    const summaryVi = String(body.summaryVi || "").trim();
    const summaryEn = String(body.summaryEn || summaryVi).trim();
    const descriptionVi = String(body.descriptionVi || summaryVi).trim();
    const descriptionEn = String(body.descriptionEn || descriptionVi).trim();
    const historyVi = String(body.historyVi || summaryVi).trim();
    const historyEn = String(body.historyEn || historyVi).trim();
    const district = String(body.district || "Hà Tĩnh").trim();
    const era = String(body.era || "Di sản Hà Tĩnh").trim();
    const addressVi = String(body.addressVi || `${district}, tỉnh Hà Tĩnh`).trim();
    const addressEn = String(body.addressEn || `${district}, Ha Tinh Province`).trim();
    const category = String(body.category || "relic") as HeritageCategory;
    const wikiSourceUrl = String(body.wikiSourceUrl || "").trim();
    const lng = Number(body.lng ?? 105.901);
    const lat = Number(body.lat ?? 18.342);

    if (!titleVi || !summaryVi) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập tên di sản và mô tả tóm tắt." },
        { status: 400 }
      );
    }

    if (!ALLOWED_CATEGORIES.has(category)) {
      return NextResponse.json(
        { ok: false, error: "Phân loại di sản không hợp lệ." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
      return NextResponse.json(
        { ok: false, error: "Tọa độ kinh độ / vĩ độ không hợp lệ." },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(String(body.slug || titleVi));
    if (!baseSlug) {
      return NextResponse.json(
        { ok: false, error: "Không thể tạo mã slug hợp lệ." },
        { status: 400 }
      );
    }

    const existing = await HeritageItem.findOne({ slug: baseSlug }).lean();
    const finalSlug = existing
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const highlightsVi = parseHighlightsList(body.highlightsVi);
    const highlightsEn = parseHighlightsList(body.highlightsEn);

    const created = await HeritageItem.create({
      slug: finalSlug,
      title: { vi: titleVi, en: titleEn },
      category,
      summary: { vi: summaryVi, en: summaryEn },
      description: { vi: descriptionVi, en: descriptionEn },
      history: { vi: historyVi, en: historyEn },
      highlights: {
        vi: highlightsVi,
        en: highlightsEn.length > 0 ? highlightsEn : highlightsVi,
      },
      address: { vi: addressVi, en: addressEn },
      district,
      era,
      imageUrl: "",
      imageAttribution: "Chờ tư liệu ảnh mở xác minh bản quyền",
      gallery: [],
      wikiSourceUrl:
        wikiSourceUrl ||
        `https://baohatinh.vn/tim-kiem.html?q=${encodeURIComponent(titleVi)}`,
      location: { type: "Point", coordinates: [lng, lat] },
      isSeeded: false,
      lastSyncedAt: new Date(),
    });

    return NextResponse.json({
      ok: true,
      message: `Đã thêm mới "${created.title.vi}".`,
      id: String(created._id),
      slug: created.slug,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tạo mới bài di sản.";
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
        { ok: false, error: "Thiếu mã id bài viết cần cập nhật." },
        { status: 400 }
      );
    }

    const item = await HeritageItem.findById(id);
    if (!item) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài viết di sản." },
        { status: 404 }
      );
    }

    if (body.titleVi) item.title.vi = String(body.titleVi).trim();
    if (body.titleEn) item.title.en = String(body.titleEn).trim();
    if (body.category && ALLOWED_CATEGORIES.has(body.category as HeritageCategory)) {
      item.category = body.category as HeritageCategory;
    }
    if (body.summaryVi) item.summary.vi = String(body.summaryVi).trim();
    if (body.summaryEn) item.summary.en = String(body.summaryEn).trim();
    if (body.descriptionVi) item.description.vi = String(body.descriptionVi).trim();
    if (body.descriptionEn) item.description.en = String(body.descriptionEn).trim();
    if (body.historyVi) item.history.vi = String(body.historyVi).trim();
    if (body.historyEn) item.history.en = String(body.historyEn).trim();
    if (body.district) item.district = String(body.district).trim();
    if (body.era) item.era = String(body.era).trim();
    if (body.addressVi) item.address.vi = String(body.addressVi).trim();
    if (body.addressEn) item.address.en = String(body.addressEn).trim();
    if (typeof body.wikiSourceUrl === "string" && body.wikiSourceUrl.trim()) {
      item.wikiSourceUrl = body.wikiSourceUrl.trim();
    }
    if (body.highlightsVi !== undefined) {
      item.highlights.vi = parseHighlightsList(body.highlightsVi);
    }
    if (body.highlightsEn !== undefined) {
      item.highlights.en = parseHighlightsList(body.highlightsEn);
    }
    const lng = body.lng !== undefined ? Number(body.lng) : NaN;
    const lat = body.lat !== undefined ? Number(body.lat) : NaN;
    if (Number.isFinite(lng) && Number.isFinite(lat)) {
      item.location = { type: "Point", coordinates: [lng, lat] };
    }

    await item.save();
    return NextResponse.json({
      ok: true,
      message: `Đã lưu cập nhật cho "${item.title.vi}".`,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi cập nhật bài di sản.";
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
        { ok: false, error: "Thiếu mã id bài cần xóa." },
        { status: 400 }
      );
    }

    const removed = await purgeHeritageItemsWithReferences({ _id: id });
    if (removed === 0) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài di sản để xóa." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Đã xóa bài di sản cùng các câu hỏi trắc nghiệm liên quan.",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi xóa bài di sản.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
