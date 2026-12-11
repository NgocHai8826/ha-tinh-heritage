import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { serializePublicHeritageImages } from "@/lib/imageLicense";
import { resolveOfficialSourceUrl } from "@/data/officialSources";
import HeritageItem from "@/models/HeritageItem";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await ensureDatabaseSeeded();

    const category = req.nextUrl.searchParams.get("category");
    const q = req.nextUrl.searchParams.get("q")?.trim();

    const filter: Record<string, unknown> = {};
    if (category && category !== "all") {
      filter.category = category;
    }
    if (q) {
      const safeRegex = new RegExp(
        q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );
      filter.$or = [
        { "title.vi": safeRegex },
        { "title.en": safeRegex },
        { "summary.vi": safeRegex },
        { district: safeRegex },
      ];
    }

    const items = await HeritageItem.find(filter)
      .sort({ isSeeded: -1, createdAt: 1 })
      .lean();

    return NextResponse.json({
      ok: true,
      items: items.map((item) => {
        const publicImg = serializePublicHeritageImages(item);
        return {
          ...item,
          _id: String(item._id),
          wikiSourceUrl:
            resolveOfficialSourceUrl(
              item.slug,
              item.wikiSourceUrl,
              item.title?.vi
            ) || item.wikiSourceUrl,
          imageUrl: publicImg.imageUrl,
          imageAttribution: publicImg.imageAttribution,
          gallery: publicImg.gallery,
        };
      }),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải danh sách di sản.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
