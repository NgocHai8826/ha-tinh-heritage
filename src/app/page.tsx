import React from "react";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { serializePublicHeritageImages } from "@/lib/imageLicense";
import { resolveOfficialSourceUrl } from "@/data/officialSources";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import { HomeHeroClient } from "@/components/HomeHeroClient";
import {
  HeritageExplorer,
  type HeritageCardItem,
} from "@/components/HeritageExplorer";

export const dynamic = "force-dynamic";

async function loadInitialData(): Promise<{
  heritages: HeritageCardItem[];
  stats: { heritageCount: number; songCount: number; quizCount: number };
  dbError: string | null;
}> {
  try {
    await ensureDatabaseSeeded();
    const [rawItems, songCount, quizCount] = await Promise.all([
      HeritageItem.find({}).sort({ isSeeded: -1, createdAt: 1 }).lean(),
      ViGiamSong.countDocuments(),
      QuizQuestion.countDocuments(),
    ]);

    const heritages: HeritageCardItem[] = rawItems.map((item) => {
      const publicImg = serializePublicHeritageImages(item);
      return {
        _id: String(item._id),
        slug: item.slug,
        title: item.title,
        category: item.category,
        summary: item.summary,
        description: item.description,
        history: item.history,
        highlights: item.highlights,
        address: item.address,
        district: item.district,
        era: item.era,
        imageUrl: publicImg.imageUrl,
        imageAttribution: publicImg.imageAttribution,
        gallery: publicImg.gallery,
        wikiSourceUrl:
          resolveOfficialSourceUrl(
            item.slug,
            item.wikiSourceUrl,
            item.title?.vi
          ) || item.wikiSourceUrl,
        location: item.location,
      };
    });

    return {
      heritages,
      stats: {
        heritageCount: heritages.length,
        songCount,
        quizCount,
      },
      dbError: null,
    };
  } catch (error) {
    return {
      heritages: [],
      stats: { heritageCount: 0, songCount: 0, quizCount: 0 },
      dbError:
        error instanceof Error
          ? error.message
          : "Chưa kết nối được MongoDB Atlas.",
    };
  }
}

export default async function HomePage() {
  const { heritages, stats, dbError } = await loadInitialData();

  return (
    <div>
      <HomeHeroClient stats={stats} dbError={dbError} />

      {/* Main Heritage Explorer */}
      <HeritageExplorer initialItems={heritages} />
    </div>
  );
}
