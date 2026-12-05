import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import ViGiamSong from "@/models/ViGiamSong";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await ensureDatabaseSeeded();

    const genre = req.nextUrl.searchParams.get("genre");
    const q = req.nextUrl.searchParams.get("q")?.trim();

    const filter: Record<string, unknown> = {};
    if (genre && genre !== "all") {
      filter.genre = genre;
    }
    if (q) {
      const safeRegex = new RegExp(
        q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );
      filter.$or = [
        { "title.vi": safeRegex },
        { "title.en": safeRegex },
        { "lyrics.vi": safeRegex },
        { "origin.vi": safeRegex },
        { region: safeRegex },
      ];
    }

    const songs = await ViGiamSong.find(filter).sort({ createdAt: 1 }).lean();

    return NextResponse.json({
      ok: true,
      songs: songs.map((s) => ({
        ...s,
        _id: String(s._id),
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải kho dân ca Ví Giặm.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
