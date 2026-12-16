import { NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { runSyncBatch } from "@/lib/wikiScraper";
import {
  markSyncCompleted,
  releaseSyncLockOnly,
  tryClaimFiveMinuteSyncSlot,
} from "@/lib/autoSyncGuard";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import { runViGiamFiveMinuteSync } from "@/lib/viGiamScanner";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await ensureDatabaseSeeded();

    const slot = await tryClaimFiveMinuteSyncSlot();
    if (!slot.claimed) {
      return NextResponse.json({
        ok: true,
        synced: false,
        nextSyncInSeconds: slot.nextSyncInSeconds,
      });
    }

    try {
      const [report, viGiamReport] = await Promise.all([
        runSyncBatch(2),
        runViGiamFiveMinuteSync(1),
      ]);
      await markSyncCompleted();
      const [totalItems, totalSongs] = await Promise.all([
        HeritageItem.countDocuments(),
        ViGiamSong.countDocuments(),
      ]);

      return NextResponse.json({
        ok: true,
        synced: true,
        totalItems,
        totalSongs,
        report,
        viGiamReport,
        nextSyncInSeconds: 300,
      });
    } catch (innerError) {
      await releaseSyncLockOnly().catch(() => undefined);
      throw innerError;
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tự đồng bộ 5 phút.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
