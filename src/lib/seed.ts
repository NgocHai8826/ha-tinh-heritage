import connectDB from "@/lib/mongodb";
import HeritageItem from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import QuizHistory from "@/models/QuizHistory";
import User from "@/models/User";
import {
  SEED_HERITAGE_ITEMS,
  SEED_VIGIAM_SONGS,
  SEED_QUIZ_QUESTIONS,
} from "@/data/seedData";

let seedPromise: Promise<void> | null = null;
let alreadyChecked = false;

async function runSeed(): Promise<void> {
  await connectDB();

  // Đồng bộ index an toàn qua các lần deploy (đặc biệt là 2dsphere & unique slug)
  await Promise.all([
    HeritageItem.syncIndexes().catch(() => undefined),
    ViGiamSong.syncIndexes().catch(() => undefined),
    User.syncIndexes().catch(() => undefined),
    QuizHistory.syncIndexes().catch(() => undefined),
  ]);

  // 1. Idempotent upsert cho HeritageItem (không ghi đè dữ liệu đã chỉnh sửa, tự bổ sung bản ghi mới)
  await HeritageItem.bulkWrite(
    SEED_HERITAGE_ITEMS.map((item) => ({
      updateOne: {
        filter: { slug: item.slug },
        update: {
          $setOnInsert: {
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
          },
        },
        upsert: true,
      },
    })),
    { ordered: false }
  ).catch(() => undefined);

  // 2. Idempotent upsert cho ViGiamSong + tự tương thích các trường schema mới
  await ViGiamSong.bulkWrite(
    SEED_VIGIAM_SONGS.map((song) => ({
      updateOne: {
        filter: { slug: song.slug },
        update: {
          $setOnInsert: {
            slug: song.slug,
            title: song.title,
            genre: song.genre,
            origin: song.origin,
            artisticMeaning: song.artisticMeaning,
            lyrics: song.lyrics,
            region: song.region,
            isCopyrighted: song.isCopyrighted,
            youtubeVideoId: song.youtubeVideoId,
            originalSourceUrl: song.originalSourceUrl,
            copyrightSource: song.copyrightSource,
            lastSyncedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
          },
        },
        upsert: true,
      },
    })),
    { ordered: false }
  ).catch(() => undefined);

  // Backfill an toàn cho các bản ghi ViGiamSong cũ nếu thiếu trường bản quyền mới sau khi deploy
  await ViGiamSong.updateMany(
    { isCopyrighted: { $exists: false } },
    {
      $set: {
        isCopyrighted: false,
        youtubeVideoId: "",
        originalSourceUrl: "",
      },
    }
  ).catch(() => undefined);

  // 3. Khởi tạo ngân hàng câu hỏi Quiz nếu đang trống
  const quizCount = await QuizQuestion.countDocuments();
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
