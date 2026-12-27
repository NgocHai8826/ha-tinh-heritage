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
import {
  backfillEmptyHeritageImages,
  EXCLUDED_HERITAGE_SLUGS,
  purgeHeritageItemsWithReferences,
  sanitizeStoredHeritageGalleries,
} from "@/lib/wikiScraper";
import { deduplicateExistingHeritageItems } from "@/lib/heritageAuditor";
import { OFFICIAL_HERITAGE_SOURCE_MAP } from "@/data/officialSources";
import { HERITAGE_CONTENT_ENRICHMENTS } from "@/data/heritageEnrichments";
import { EXTRA_FREE_VIGIAM_POOL } from "@/lib/viGiamScanner";

let seedPromise: Promise<void> | null = null;
let alreadyChecked = false;

async function runSeed(): Promise<void> {
  await connectDB();

  // Đã bỏ nhóm "Địa điểm du lịch" khỏi schema: chuyển bài cũ (vd: Biển Thiên Cầm) sang Danh thắng
  // trước mọi bước lưu khác để không lỗi validate enum. updateMany mặc định không chạy validator.
  await HeritageItem.collection
    .updateMany({ category: "tourism" }, { $set: { category: "landmark" } })
    .catch(() => undefined);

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
            gallery: item.gallery,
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

  // Tự động thay thế các URL ảnh seed cũ bị lỗi 404 (nếu có trong MongoDB) bằng URL Wikimedia đã xác thực
  const legacyPlaceholderUrls = [
    "",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Chua_Huong_Tich_Ha_Tinh.jpg/960px-Chua_Huong_Tich_Ha_Tinh.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Nga_ba_Dong_Loc_2.jpg/960px-Nga_ba_Dong_Loc_2.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Nguyen_Du_statue_Ha_Tinh.jpg/800px-Nguyen_Du_statue_Ha_Tinh.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Thien_Cam_beach.jpg/960px-Thien_Cam_beach.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Ho_Ke_Go.jpg/960px-Ho_Ke_Go.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Le_Huu_Trac_monument.jpg/800px-Le_Huu_Trac_monument.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Tran_Phu_memorial.jpg/960px-Tran_Phu_memorial.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ha_Tinh_city_center.jpg/960px-Ha_Tinh_city_center.jpg",
  ];

  await HeritageItem.bulkWrite(
    SEED_HERITAGE_ITEMS.map((item) => ({
      updateOne: {
        filter: {
          slug: item.slug,
          imageUrl: { $in: legacyPlaceholderUrls },
        },
        update: {
          $set: {
            imageUrl: item.imageUrl,
            imageAttribution: item.imageAttribution,
          },
        },
      },
    })),
    { ordered: false }
  ).catch(() => undefined);

  // Dọn triệt để các bài lạc chủ đề (xã, huyện, thành phố, trường học, báo chí, giáo phận, bóng đá, tỉnh khác...)
  // kèm toàn bộ QuizQuestion tham chiếu liên quan để tránh dữ liệu mồ côi
  await purgeHeritageItemsWithReferences({
    isSeeded: false,
    $or: [
      {
        slug: {
          $in: [
            "chua-huong",
            "chua-ha",
            "chua-ha-ha-tinh",
            "bien-xuan-thanh-nghi-xuan",
            "khu-du-lich-son-kim-huong-son",
            "bien-thach-hai-quynh-vien",
            "thanh-pho-ha-tinh",
            "nha-tho-chinh-toa-van-hanh",
            "khu-du-lich-thien-cam",
            "bai-bien-thien-cam",
            "khu-du-lich-bien-thien-cam",
            "duc-quang",
            "du-lich-viet-nam",
            "khu-du-lich-quoc-gia",
            "thanh-co-nui-thanh",
          ],
        },
      },
      { slug: /ha-noi|bong-da|kinh-dich|song-lam-nghe-an|giao-phan|bao-ha-tinh|truong-/i },
      {
        "title.vi":
          /^(xã|phường|thị trấn|huyện|thị xã|thành phố|tỉnh|trường|báo|tạp chí|đài|giáo phận|giáo xứ|nhà thờ chính tòa|bệnh viện|công an|ubnd|du lịch việt nam|khu du lịch quốc gia|thành cổ núi thành)\b|(giáo phận|giáo xứ|trường thpt|trường thcs|tạp chí|câu lạc bộ bóng đá|kình địch bóng đá|thủ đô nước cộng hòa|chùa hà)|^đức quang$/i,
      },
      {
        "summary.vi":
          /\b(là một xã|là một phường|là một thị trấn|là một huyện|là một thị xã|là một thành phố|đơn vị hành chính|xã thuộc huyện|là một trường|là một tờ báo|là một giáo phận|thuộc tổng giáo phận)\b/i,
      },
    ],
  }).catch(() => undefined);

  // Chuẩn hóa các bản ghi "festival" cũ thành "relic" để khớp đúng 4 nhóm cốt lõi
  await HeritageItem.updateMany(
    { category: "festival" },
    { $set: { category: "relic" } }
  ).catch(() => undefined);

  // Đồng bộ tiêu đề, danh mục, link dẫn chứng và mô tả vị trí/cảnh quan từ bộ dữ liệu seed chuẩn hóa
  // (không ghi đè thư viện ảnh nếu quản trị viên đã chỉnh sửa thủ công)
  await HeritageItem.bulkWrite(
    SEED_HERITAGE_ITEMS.map((item) => ({
      updateOne: {
        filter: { slug: item.slug, hasManualImageOverride: { $ne: true } },
        update: {
          $set: {
            title: item.title,
            category: item.category,
            description: item.description,
            history: item.history,
            highlights: item.highlights,
            wikiSourceUrl: item.wikiSourceUrl,
          },
        },
      },
    })),
    { ordered: false }
  ).catch(() => undefined);

  // Đồng bộ toàn bộ liên kết bài viết giới thiệu chính thống (loại bỏ trang tìm kiếm/tin rác/link lỗi)
  await HeritageItem.bulkWrite(
    Object.entries(OFFICIAL_HERITAGE_SOURCE_MAP).map(([slug, info]) => ({
      updateOne: {
        filter: { slug },
        update: {
          $set: {
            wikiSourceUrl: info.url,
          },
        },
      },
    })),
    { ordered: false }
  ).catch(() => undefined);

  // Đồng bộ nội dung chuyên sâu đa đoạn văn cho toàn bộ 41 di sản, danh thắng & danh nhân Hà Tĩnh
  // (tách biệt hoàn toàn khỏi trường ảnh nên không ghi đè ảnh quản trị viên đã chỉnh sửa)
  await HeritageItem.bulkWrite(
    Object.entries(HERITAGE_CONTENT_ENRICHMENTS).map(([slug, rich]) => {
      const patch: Record<string, unknown> = {
        summary: rich.summary,
        description: rich.description,
        history: rich.history,
        highlights: rich.highlights,
      };
      if (rich.category) patch.category = rich.category;
      if (rich.era) patch.era = rich.era;
      if (rich.address) patch.address = rich.address;
      if (rich.district) patch.district = rich.district;
      return {
        updateOne: {
          filter: { slug },
          update: { $set: patch },
        },
      };
    }),
    { ordered: false }
  ).catch(() => undefined);

  // Dọn các link tìm kiếm chung chung (tim-kiem.html) hoặc link Wikipedia bị 403 trên các bài chưa có nguồn riêng
  await HeritageItem.updateMany(
    {
      wikiSourceUrl: /wikipedia\.org|wikimedia\.org|tim-kiem\.html|\/search\?/i,
    },
    {
      $set: {
        wikiSourceUrl: "",
      },
    }
  ).catch(() => undefined);

  // Loại bỏ các địa danh ngoài tỉnh Hà Tĩnh, khe suối nhỏ hoặc bài thời sự/hạ tầng không thuộc di sản
  await purgeHeritageItemsWithReferences({
    isSeeded: false,
    slug: {
      $in: [
        "khe-gat",
        "day-nui-pu-lai-leng",
        "khe-ba-giang",
        "song-tri",
        "song-rac",
        "song-ha-vang",
        "duong-cao-toc-bac-nam-phia-dong",
        "ca-chet-hang-loat-o-viet-nam-nam-2016",
        ...EXCLUDED_HERITAGE_SLUGS,
      ],
    },
  }).catch(() => undefined);

  // Chuẩn hóa lại phân loại cho dãy núi Thiên Nhẫn và danh nhân Vũ Tuấn
  await Promise.all([
    HeritageItem.updateOne(
      { slug: "thien-nhan-day-nui" },
      { $set: { category: "landmark" } }
    ),
    HeritageItem.updateOne(
      { slug: "vu-tuan" },
      { $set: { category: "celebrity" } }
    ),
  ]).catch(() => undefined);

  // Làm sạch riêng bài Hồ Kẻ Gỗ và Nguyễn Thiếp nếu vẫn còn ảnh sai địa danh/nhân vật cũ
  await HeritageItem.updateOne(
    {
      slug: "ho-ke-go",
      hasManualImageOverride: { $ne: true },
      $or: [
        { imageUrl: /H%E1%BB%93_T%C3%A0u_Voi|Ho_Tau_Voi|Pelodiscus|Ho%C3%A0nh_S%C6%A1n/i },
        { "gallery.url": /H%E1%BB%93_T%C3%A0u_Voi|Ho_Tau_Voi|Pelodiscus|Ho%C3%A0nh_S%C6%A1n/i },
      ],
    },
    {
      $set: {
        imageUrl: "",
        imageAttribution: "Chờ tư liệu ảnh được cấp phép cho Hồ Kẻ Gỗ",
        gallery: [],
      },
    }
  ).catch(() => undefined);

  await HeritageItem.updateOne(
    {
      slug: "nguyen-thiep-la-son-phu-tu",
      hasManualImageOverride: { $ne: true },
      $or: [
        { imageUrl: /staticflickr|Michael_Adipo|01410640|01311686|01611365|01611372|0111485/i },
        { "gallery.url": /staticflickr|Michael_Adipo|01410640|01311686|01611365|01611372|0111485/i },
      ],
    },
    {
      $set: {
        imageUrl: "",
        imageAttribution: "Chờ tư liệu ảnh xác thực cho Nguyễn Thiếp (La Sơn Phu Tử)",
        gallery: [],
      },
    }
  ).catch(() => undefined);

  // Tự động gộp & xóa mọi cặp bài trùng lặp (vd: "Khu du lịch Thiên Cầm", "Dãy núi Hồng Lĩnh", "Khu bảo tồn Kẻ Gỗ")
  await deduplicateExistingHeritageItems().catch(() => undefined);

  // Dọn nhanh các ảnh bị lặp lại giữa các bài hoặc ảnh lạc chủ đề đang lưu sẵn trong DB
  await sanitizeStoredHeritageGalleries().catch(() => undefined);

  // Bổ sung ảnh trực tiếp khớp chủ thể (không lặp) cho các bài hiện chưa có ảnh
  await backfillEmptyHeritageImages(5).catch(() => undefined);

  // 2. Idempotent upsert cho ViGiamSong + đồng bộ metadata bản quyền & 2 liên kết (tư liệu + trang phát nhạc thật)
  await ViGiamSong.bulkWrite(
    [...SEED_VIGIAM_SONGS, ...EXTRA_FREE_VIGIAM_POOL].map((song) => ({
      updateOne: {
        filter: { slug: song.slug },
        update: {
          $set: {
            title: song.title,
            genre: song.genre,
            origin: song.origin,
            artisticMeaning: song.artisticMeaning,
            lyrics: song.lyrics,
            performanceContext: song.performanceContext,
            region: song.region,
            isCopyrighted: song.isCopyrighted,
            youtubeVideoId: song.youtubeVideoId,
            listenUrl: song.listenUrl,
            originalSourceUrl: song.originalSourceUrl,
            listenSourceName: song.listenSourceName,
            referenceDocName: song.referenceDocName,
            copyrightSource: song.copyrightSource,
          },
          $setOnInsert: {
            slug: song.slug,
            lastSyncedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
          },
        },
        upsert: true,
      },
    })),
    { ordered: false }
  ).catch(() => undefined);

  // Làm sạch các đường dẫn chết cũ (dancaxunghe.vn 406 hoặc Wikipedia 403) và bỏ link phát nhạc lỗi trên bài Hồ Kẻ Gỗ
  await ViGiamSong.updateMany(
    {
      originalSourceUrl: /dancaxunghe\.vn|wikipedia\.org/i,
    },
    {
      $set: {
        originalSourceUrl:
          "https://baohatinh.vn/vi-giam-hanh-trinh-tu-tho-san-vung-mien-den-di-san-van-hoa-nhan-loai-post89299.html",
        referenceDocName: "Báo Hà Tĩnh — Di sản Dân ca Ví, Giặm Nghệ Tĩnh",
      },
    }
  ).catch(() => undefined);

  await ViGiamSong.updateOne(
    { slug: "khuc-hat-song-que-nguoi-di-xay-ho-ke-go" },
    {
      $set: {
        listenUrl: "",
        listenSourceName: "",
        youtubeVideoId: "",
        originalSourceUrl: "https://baohatinh.vn/du-ngoan-ho-ke-go-post132530.html",
        referenceDocName: "Báo Hà Tĩnh — Du ngoạn hồ Kẻ Gỗ",
      },
    }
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
