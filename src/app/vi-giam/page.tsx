import React from "react";
import { ensureDatabaseSeeded } from "@/lib/seed";
import ViGiamSong from "@/models/ViGiamSong";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import {
  ViGiamShowcase,
  type ViGiamSongItem,
} from "@/components/ViGiamShowcase";

export const dynamic = "force-dynamic";

async function loadSongs(): Promise<ViGiamSongItem[]> {
  try {
    await ensureDatabaseSeeded();
    const docs = await ViGiamSong.find({}).sort({ createdAt: 1 }).lean();
    return docs.map((d) => ({
      _id: String(d._id),
      slug: d.slug,
      title: d.title,
      genre: d.genre,
      origin: d.origin,
      artisticMeaning: d.artisticMeaning,
      lyrics: d.lyrics,
      performanceContext: d.performanceContext,
      region: d.region,
      isCopyrighted: Boolean(d.isCopyrighted),
      youtubeVideoId: d.youtubeVideoId ?? "",
      listenUrl: d.listenUrl ?? "",
      originalSourceUrl: d.originalSourceUrl ?? "",
      listenSourceName: d.listenSourceName ?? "",
      referenceDocName: d.referenceDocName ?? "",
      licenseStatus: d.licenseStatus ?? "",
      copyrightSource: d.copyrightSource,
    }));
  } catch {
    return [];
  }
}

export default async function ViGiamPage() {
  const songs = await loadSongs();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <HeritageBadgeSeal label="Di sản Văn hóa Phi vật thể UNESCO 2014" />
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#F5C767] drop-shadow-sm sm:text-4xl">
          Không gian Dân ca, Ví, Giặm Nghệ Tĩnh
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
          Khám phá kho tàng các làn điệu dân ca cổ truyền miễn phí bản quyền (Ví
          phường vải, Ví đò đưa, Ví phường cấy, Ví phường nón, Giặm ru, Giặm vè,
          Giặm kể...) với lời ca song ngữ Việt - Anh và nguồn tư liệu bảo tồn
          UNESCO chính thống.
        </p>
      </div>

      <ViGiamShowcase initialSongs={songs} />
    </div>
  );
}
