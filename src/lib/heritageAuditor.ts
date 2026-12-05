import connectDB from "@/lib/mongodb";
import HeritageItem, { type HeritageCategory } from "@/models/HeritageItem";
import QuizQuestion from "@/models/QuizQuestion";
import { enrichHeritageWithGemini } from "@/lib/gemini";
import {
  isCleanPhotoCandidate,
  MIN_TARGET_GALLERY_IMAGES,
  resolveContextualHeritageGallery,
} from "@/lib/imageSources";
import {
  extractWikiTitleFromUrl,
  fetchWikipediaExtract,
  isExcludedTopicTitleOrText,
  isStrictHaTinhHeritageArticle,
  purgeHeritageItemsWithReferences,
} from "@/lib/wikiScraper";

export interface AuditArticleSummary {
  slug: string;
  title: string;
  category: HeritageCategory;
  imagesBefore: number;
  imagesAfter: number;
  action: "kept-unchanged" | "updated-images" | "removed";
  reason?: string;
}

export interface HeritageAuditReport {
  dryRun: boolean;
  totalScanned: number;
  keptCount: number;
  removedCount: number;
  updatedImageCount: number;
  orphanedQuizzesCount: number;
  removedItems: Array<{ slug: string; title: string; reason: string }>;
  articleReports: AuditArticleSummary[];
}

export interface HeritageAuditOptions {
  dryRun?: boolean;
  refreshAllImages?: boolean;
  verifyHttp?: boolean;
  useAiVerification?: boolean;
}

export async function runFullHeritageAudit(
  options: HeritageAuditOptions = {}
): Promise<HeritageAuditReport> {
  const dryRun = options.dryRun !== false; // Mặc định chạy thử an toàn
  const refreshAllImages = options.refreshAllImages ?? false;
  const verifyHttp = options.verifyHttp !== false;
  const useAiVerification = options.useAiVerification ?? false;

  await connectDB();

  const items = await HeritageItem.find({}).sort({ isSeeded: -1, createdAt: 1 });
  const keptIds: string[] = [];
  const removedIds: string[] = [];
  const removedItems: Array<{ slug: string; title: string; reason: string }> = [];
  const articleReports: AuditArticleSummary[] = [];
  let updatedImageCount = 0;

  for (const item of items) {
    const titleVi = item.title?.vi ?? item.slug;
    const summaryVi = item.summary?.vi ?? "";
    const existingCount = Array.isArray(item.gallery) ? item.gallery.length : 0;

    // 1. Kiểm duyệt chủ đề nghiêm ngặt (chỉ 3 nhóm Hà Tĩnh: landmark, celebrity, relic)
    let isExcluded = false;
    let excludeReason = "";

    if (!item.isSeeded) {
      if (isExcludedTopicTitleOrText(titleVi, `${summaryVi} ${item.description?.vi ?? ""}`)) {
        isExcluded = true;
        excludeReason = "Thuộc nhóm loại trừ (xã/TP/trường/báo/giáo phận/quảng cáo/ngoài tỉnh)";
      } else if (
        !isStrictHaTinhHeritageArticle(
          titleVi,
          `${summaryVi} ${item.description?.vi ?? ""} ${item.history?.vi ?? ""}`
        )
      ) {
        isExcluded = true;
        excludeReason = "Không khớp 3 nhóm cốt lõi Di sản Hà Tĩnh (Danh thắng/Danh nhân/Di tích)";
      } else if (useAiVerification && process.env.GEMINI_API_KEY) {
        const aiCheck = await enrichHeritageWithGemini({
          nameVi: titleVi,
          nameEn: item.title?.en ?? titleVi,
          rawTextVi: `${summaryVi}\n${item.description?.vi ?? ""}\n${item.history?.vi ?? ""}`,
          rawTextEn: item.description?.en ?? "",
          district: item.district,
          category: item.category,
        });
        if (
          aiCheck &&
          (!aiCheck.isRelevantHeritage || aiCheck.resolvedCategory === "excluded")
        ) {
          isExcluded = true;
          excludeReason = "AI kiểm duyệt đánh dấu không thuộc Danh thắng/Danh nhân/Di tích Hà Tĩnh";
        }
      }
    }

    if (isExcluded) {
      removedIds.push(String(item._id));
      removedItems.push({ slug: item.slug, title: titleVi, reason: excludeReason });
      articleReports.push({
        slug: item.slug,
        title: titleVi,
        category: item.category,
        imagesBefore: existingCount,
        imagesAfter: 0,
        action: "removed",
        reason: excludeReason,
      });
      if (!dryRun) {
        await purgeHeritageItemsWithReferences({ _id: item._id });
      }
      continue;
    }

    keptIds.push(String(item._id));
    let resolvedCategory: HeritageCategory = item.category;
    if (resolvedCategory === "festival") {
      resolvedCategory = "relic";
    }

    // 2. Kiểm tra ảnh hiện có & quyết định có cần cập nhật bộ ảnh ngữ cảnh mới
    const cleanExistingCount = (item.gallery ?? []).filter((g) =>
      isCleanPhotoCandidate(g.caption || titleVi, g.url)
    ).length;

    const needsImageUpdate =
      refreshAllImages ||
      !item.imageUrl ||
      cleanExistingCount < existingCount ||
      cleanExistingCount < MIN_TARGET_GALLERY_IMAGES;

    if (!needsImageUpdate) {
      if (!dryRun && item.category !== resolvedCategory) {
        item.category = resolvedCategory;
        await item.save();
      }
      articleReports.push({
        slug: item.slug,
        title: titleVi,
        category: resolvedCategory,
        imagesBefore: existingCount,
        imagesAfter: existingCount,
        action: "kept-unchanged",
      });
      continue;
    }

    const wikiSearchVi = extractWikiTitleFromUrl(item.wikiSourceUrl, titleVi);
    const viWiki = await fetchWikipediaExtract("vi", wikiSearchVi);
    const enTitleToUse = viWiki?.enTitle || item.title?.en;
    const enWiki = enTitleToUse
      ? await fetchWikipediaExtract("en", enTitleToUse)
      : null;

    const newGallery = await resolveContextualHeritageGallery({
      slug: item.slug,
      titleVi,
      titleEn: enWiki?.title ?? enTitleToUse,
      wikiTitleVi: viWiki?.title ?? wikiSearchVi,
      category: resolvedCategory,
      district: item.district,
      summaryVi,
      viThumb: viWiki?.thumbnail,
      enThumb: enWiki?.thumbnail,
      wikibaseItem: viWiki?.wikibaseItem,
      existingGallery: item.gallery ?? [],
      verifyHttp,
    });

    if (newGallery.length > 0 || cleanExistingCount < existingCount) {
      updatedImageCount++;
      articleReports.push({
        slug: item.slug,
        title: titleVi,
        category: resolvedCategory,
        imagesBefore: existingCount,
        imagesAfter: newGallery.length,
        action: "updated-images",
        reason:
          newGallery.length >= MIN_TARGET_GALLERY_IMAGES
            ? "Đạt chuẩn 3–8 ảnh ngữ cảnh"
            : `Nguồn mở hiện có ${newGallery.length} ảnh xác thực`,
      });

      if (!dryRun) {
        item.category = resolvedCategory;
        item.gallery = newGallery;
        item.imageUrl = newGallery[0]?.url ?? "";
        item.imageAttribution =
          newGallery[0]?.attribution ?? "Wikimedia Commons (Open License)";
        if (viWiki?.url) {
          item.wikiSourceUrl = viWiki.url;
        }
        item.lastSyncedAt = new Date();
        await item.save();
      }
    } else {
      articleReports.push({
        slug: item.slug,
        title: titleVi,
        category: resolvedCategory,
        imagesBefore: existingCount,
        imagesAfter: existingCount,
        action: "kept-unchanged",
      });
    }
  }

  // 3. Kiểm tra và dọn toàn bộ QuizQuestion trỏ tới bài viết không còn tồn tại
  const validObjectIds = await HeritageItem.find(
    { _id: { $nin: removedIds } },
    { _id: 1 }
  ).lean();
  const validSet = validObjectIds.map((d) => d._id);

  const orphanFilter = {
    relatedType: "heritage" as const,
    relatedId: { $ne: null, $nin: validSet },
  };
  const orphanedQuizzesCount = await QuizQuestion.countDocuments(orphanFilter);
  if (!dryRun && orphanedQuizzesCount > 0) {
    await QuizQuestion.deleteMany(orphanFilter);
  }

  return {
    dryRun,
    totalScanned: items.length,
    keptCount: keptIds.length,
    removedCount: removedItems.length,
    updatedImageCount,
    orphanedQuizzesCount,
    removedItems,
    articleReports,
  };
}
