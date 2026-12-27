import React from "react";
import { ensureDatabaseSeeded } from "@/lib/seed";
import ViGiamSong from "@/models/ViGiamSong";
import { BilingualPageHeader } from "@/components/BilingualPageHeader";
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
      <BilingualPageHeader
        badge={{
          vi: "Di sản Văn hóa Phi vật thể UNESCO 2014",
          en: "UNESCO Intangible Cultural Heritage 2014",
        }}
        title={{
          vi: "Không gian Dân ca, Ví, Giặm Nghệ Tĩnh",
          en: "Nghe-Tinh Vi & Giam Folk Song Space",
        }}
        subtitle={{
          vi: "Khám phá kho tàng các làn điệu dân ca cổ truyền miễn phí bản quyền (Ví phường vải, Ví đò đưa, Ví phường cấy, Ví phường nón, Giặm ru, Giặm vè, Giặm kể...) với lời ca song ngữ Việt - Anh và nguồn tư liệu bảo tồn UNESCO chính thống.",
          en: "Explore our treasury of copyright-free traditional melodies (Cotton-Guild Vi, Ferryman's Vi, Rice-Planters' Vi, Conical-Hat Vi, Giam Lullabies, Ballads & Narratives) with English/Vietnamese lyrics and UNESCO heritage references.",
        }}
        accent="music"
        highlights={[
          { vi: "Di sản UNESCO 2014", en: "UNESCO Heritage 2014" },
          { vi: "Lời ca song ngữ Việt - Anh", en: "Bilingual Lyrics" },
          { vi: "Liên kết nghe nguồn chính thống", en: "Official Listening Links" },
        ]}
      />

      <ViGiamShowcase initialSongs={songs} />
    </div>
  );
}
