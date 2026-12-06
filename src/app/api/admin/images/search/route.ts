import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import {
  getVerifiedAdminSession,
  unauthorizedAdminResponse,
} from "@/lib/adminAuth";
import { getCurrentUser } from "@/lib/auth";
import { searchAdminImageCandidates, canonicalImageKey } from "@/lib/imageSources";
import { findPriorityProfile } from "@/data/priorityLocations";
import HeritageItem from "@/models/HeritageItem";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const admin = await getVerifiedAdminSession();
    if (!admin) {
      const hasSession = Boolean(await getCurrentUser());
      return unauthorizedAdminResponse(hasSession);
    }

    const body = (await req.json()) as {
      slug?: string;
      queueUnverified?: boolean;
    };
    const slug = body.slug?.trim() || "";
    if (!slug) {
      return NextResponse.json(
        { ok: false, error: "Thiếu slug bài di sản cần tìm ảnh." },
        { status: 400 }
      );
    }

    await connectDB();
    const item = await HeritageItem.findOne({ slug });
    if (!item) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài di sản." },
        { status: 404 }
      );
    }

    const priorityProfile = findPriorityProfile(item.slug, item.title.vi);
    const candidates = await searchAdminImageCandidates({
      slug: item.slug,
      titleVi: item.title.vi,
      titleEn: item.title.en,
      category: item.category,
      district: item.district,
      summaryVi: item.summary.vi,
    });

    let queuedCount = 0;
    if (body.queueUnverified && candidates.length > 0) {
      const existingKeys = new Set(
        (item.gallery ?? []).map((g) => canonicalImageKey(g.url))
      );
      for (const c of candidates) {
        const key = canonicalImageKey(c.url);
        if (!key || existingKeys.has(key)) continue;
        existingKeys.add(key);
        // Rule 9: Ảnh tìm được phải ở trạng thái chờ xác minh cho tới khi quản trị duyệt thủ công
        item.gallery.push({
          locationName: item.title.vi,
          url: c.url,
          caption: c.caption,
          description: c.description,
          alt: c.alt,
          author: c.author,
          attribution: c.attribution,
          source: c.source,
          originalUrl: c.originalUrl,
          license: c.license,
          licenseUrl: c.licenseUrl,
          permission: "pending-verification",
          verified: false,
          verifiedAt: null,
          isPrimary: false,
          uploadedManually: false,
        });
        queuedCount++;
      }
      if (queuedCount > 0) {
        await item.save();
      }
    }

    return NextResponse.json({
      ok: true,
      keywordsUsed: priorityProfile?.keywords ?? [
        item.title.vi,
        `${item.title.vi} Hà Tĩnh`,
        item.title.en,
      ],
      officialReferenceUrls: priorityProfile?.officialReferenceUrls ?? [],
      candidatesFound: candidates.length,
      queuedCount,
      candidates,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tìm kiếm ảnh ứng viên.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
