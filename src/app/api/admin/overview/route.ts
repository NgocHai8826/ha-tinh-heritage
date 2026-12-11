import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { FIVE_MINUTES_MS, markSyncCompleted } from "@/lib/autoSyncGuard";
import { runSyncBatch } from "@/lib/wikiScraper";
import { filterPublicGallery } from "@/lib/imageLicense";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import User from "@/models/User";
import SyncState from "@/models/SyncState";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();

    const [heritages, totalSongs, totalQuestions, users, syncState] =
      await Promise.all([
        HeritageItem.find({})
          .select("slug title category district imageUrl gallery isSeeded createdAt")
          .sort({ createdAt: -1 })
          .lean(),
        ViGiamSong.countDocuments(),
        QuizQuestion.countDocuments(),
        User.find({}).select("role isVerified").lean(),
        SyncState.findOne({ key: "heritage_auto_sync" }).lean(),
      ]);

    const categoryBreakdown = {
      landmark: 0,
      relic: 0,
      celebrity: 0,
      tourism: 0,
      festival: 0,
    };
    let verifiedImageCount = 0;
    let pendingImageCount = 0;
    let missingImageArticles = 0;

    for (const h of heritages) {
      const cat = h.category as keyof typeof categoryBreakdown;
      if (cat in categoryBreakdown) categoryBreakdown[cat]++;
      const publicImgs = filterPublicGallery(h.gallery);
      if (publicImgs.length === 0) missingImageArticles++;
      verifiedImageCount += publicImgs.length;
      pendingImageCount += Math.max(
        0,
        (h.gallery?.length ?? 0) - publicImgs.length
      );
    }

    const lastRunAt = syncState?.lastRunAt
      ? new Date(syncState.lastRunAt).getTime()
      : 0;
    const elapsed = lastRunAt > 0 ? Date.now() - lastRunAt : FIVE_MINUTES_MS;
    const nextSyncInSeconds =
      lastRunAt > 0
        ? Math.max(0, Math.ceil((FIVE_MINUTES_MS - elapsed) / 1000))
        : 0;

    return NextResponse.json({
      ok: true,
      admin: auth.session,
      stats: {
        totalHeritages: heritages.length,
        categoryBreakdown,
        missingImageArticles,
        verifiedImageCount,
        pendingImageCount,
        totalSongs,
        totalQuestions,
        totalUsers: users.length,
        verifiedUsers: users.filter((u) => u.isVerified).length,
        adminUsers: users.filter((u) => u.role === "admin").length,
        lastSyncAt:
          lastRunAt > 0 ? new Date(lastRunAt).toISOString() : null,
        nextSyncInSeconds,
      },
      recentHeritages: heritages.slice(0, 6).map((h) => ({
        _id: String(h._id),
        slug: h.slug,
        title: h.title,
        category: h.category,
        district: h.district,
        hasImage: filterPublicGallery(h.gallery).length > 0,
        isSeeded: Boolean(h.isSeeded),
        createdAt: h.createdAt,
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải tổng quan quản trị.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST() {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await ensureDatabaseSeeded();
    const report = await runSyncBatch(2);
    await markSyncCompleted();
    const totalHeritages = await HeritageItem.countDocuments();

    return NextResponse.json({
      ok: true,
      message: "Đã chạy đồng bộ thủ công thành công.",
      totalHeritages,
      report,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi đồng bộ thủ công.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
