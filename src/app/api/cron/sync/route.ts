import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { runSyncBatch } from "@/lib/wikiScraper";
import { runViGiamFiveMinuteSync } from "@/lib/viGiamScanner";
import { markSyncCompleted } from "@/lib/autoSyncGuard";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

function isAuthorized(req: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) return false;

  const authHeader = req.headers.get("authorization");
  if (authHeader === `Bearer ${cronSecret}`) {
    return true;
  }

  const querySecret = req.nextUrl.searchParams.get("secret");
  return querySecret === cronSecret;
}

async function handleSync(req: NextRequest) {
  if (!process.env.CRON_SECRET) {
    return NextResponse.json(
      {
        ok: false,
        error: "Thiếu biến môi trường CRON_SECRET trên máy chủ.",
      },
      { status: 500 }
    );
  }

  if (!isAuthorized(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized: CRON_SECRET không hợp lệ." },
      { status: 401 }
    );
  }

  try {
    await ensureDatabaseSeeded();

    const limitParam = Number(req.nextUrl.searchParams.get("limit") ?? "2");
    const batchLimit = Number.isFinite(limitParam)
      ? Math.min(Math.max(limitParam, 1), 2)
      : 2;

    const [report, viGiamReport] = await Promise.all([
      runSyncBatch(batchLimit),
      runViGiamFiveMinuteSync(batchLimit),
    ]);
    await markSyncCompleted();

    return NextResponse.json({
      ok: true,
      message: "Đồng bộ theo lô hoàn tất an toàn trong giới hạn Serverless.",
      ...report,
      viGiamReport,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi đồng bộ dữ liệu.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  return handleSync(req);
}

export async function POST(req: NextRequest) {
  return handleSync(req);
}
