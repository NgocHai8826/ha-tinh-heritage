import connectDB from "@/lib/mongodb";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import {
  SEED_HERITAGE_ITEMS,
  SEED_VIGIAM_SONGS,
  SEED_QUIZ_QUESTIONS,
} from "@/data/seedData";

let seedPromise: Promise<void> | null = null;
let alreadyChecked = false;

async function runSeed(): Promise<void> {
  await connectDB();

  // Đảm bảo index 2dsphere được tạo cho truy vấn $near / $geoNear
  await HeritageItem.syncIndexes();

  const [heritageCount, songCount, quizCount] = await Promise.all([
    HeritageItem.countDocuments(),
    ViGiamSong.countDocuments(),
    QuizQuestion.countDocuments(),
  ]);

  if (heritageCount === 0) {
    const docs = SEED_HERITAGE_ITEMS.map((item) => ({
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
      imageUrl: item.imageUrl,
      imageAttribution: item.imageAttribution,
      wikiSourceUrl: item.wikiSourceUrl,
      location: {
        type: "Point" as const,
        coordinates: item.coordinates,
      },
      lastSyncedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
      isSeeded: true,
    }));
    await HeritageItem.insertMany(docs, { ordered: false }).catch(() => undefined);
  }

  if (songCount === 0) {
    const songDocs = SEED_VIGIAM_SONGS.map((song) => ({
      ...song,
      lastSyncedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    }));
    await ViGiamSong.insertMany(songDocs, { ordered: false }).catch(
      () => undefined
    );
  }

  if (quizCount === 0) {
    await QuizQuestion.insertMany(SEED_QUIZ_QUESTIONS, {
      ordered: false,
    }).catch(() => undefined);
  }

  alreadyChecked = true;
}

export async function ensureDatabaseSeeded(): Promise<void> {
  if (alreadyChecked) {
    await connectDB();
    return;
  }

  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }

  await seedPromise;
}
