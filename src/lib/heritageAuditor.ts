import connectDB from "@/lib/mongodb";
import HeritageItem, {
  type HeritageCategory,
  type IHeritageItem,
} from "@/models/HeritageItem";
import QuizQuestion from "@/models/QuizQuestion";
import { enrichHeritageWithGemini } from "@/lib/gemini";
import {
  canonicalImageKey,
  isValidSubjectForArticle,
  MIN_TARGET_GALLERY_IMAGES,
  resolveContextualHeritageGallery,
} from "@/lib/imageSources";
import { isImagePubliclyPublishable } from "@/lib/imageLicense";
import {
  extractCanonicalHeritageKey,
  extractWikiTitleFromUrl,
  fetchWikipediaExtract,
  inferCategoryFromText,
  isExcludedTopicTitleOrText,
  isStrictHaTinhHeritageArticle,
  purgeHeritageItemsWithReferences,
} from "@/lib/wikiScraper";
import { resolveOfficialSourceUrl } from "@/data/officialSources";

export interface DuplicateMergeSummary {
  keptSlug: string;
  keptTitle: string;
  removedSlug: string;
  removedTitle: string;
  reason: string;
}

export interface AuditArticleSummary {
  slug: string;
  title: string;
  category: HeritageCategory;
  imagesBefore: number;
  imagesAfter: number;
  imageStatus: string;
  action: "kept-unchanged" | "updated-images" | "removed" | "merged-duplicate";
  reason?: string;
}

export interface HeritageAuditReport {
  dryRun: boolean;
  totalScanned: number;
  keptCount: number;
  removedCount: number;
  mergedDuplicateCount: number;
  updatedImageCount: number;
  missingImagesFixedCount: number;
  alreadyValidImagesCount: number;
  orphanedQuizzesCount: number;
  removedItems: Array<{ slug: string; title: string; reason: string }>;
  duplicateMerges: DuplicateMergeSummary[];
  articleReports: AuditArticleSummary[];
}

export interface HeritageAuditOptions {
  dryRun?: boolean;
  refreshAllImages?: boolean;
  verifyHttp?: boolean;
  useAiVerification?: boolean;
}

function chooseCanonicalKeeper(group: IHeritageItem[]): IHeritageItem {
  return [...group].sort((a, b) => {
    // 1. Ưu tiên bản ghi seed chuẩn (ví dụ bien-thien-cam: "Biển Thiên Cầm")
    if (a.isSeeded !== b.isSeeded) return a.isSeeded ? -1 : 1;

    // 2. Ưu tiên tiêu đề chuẩn "Biển Thiên Cầm" trước "Bãi biển Thiên Cầm" / "Khu du lịch Thiên Cầm"
    const scoreTitle = (title: string) => {
      const lower = title.toLowerCase();
      if (lower === "biển thiên cầm") return 100;
      if (lower.startsWith("khu du lịch thiên cầm")) return -50;
      if (lower.startsWith("bãi biển thiên cầm")) return -20;
      return Math.max(0, 50 - title.length);
    };
    const tDiff = scoreTitle(b.title?.vi ?? "") - scoreTitle(a.title?.vi ?? "");
    if (tDiff !== 0) return tDiff;

    // 3. Ưu tiên bài có nhiều nội dung và nhiều ảnh hơn
    const aLen =
      (a.description?.vi?.length ?? 0) +
      (a.history?.vi?.length ?? 0) +
      (a.gallery?.length ?? 0) * 100;
    const bLen =
      (b.description?.vi?.length ?? 0) +
      (b.history?.vi?.length ?? 0) +
      (b.gallery?.length ?? 0) * 100;
    return bLen - aLen;
  })[0];
}

async function deduplicateGroupList(
  survivingItems: IHeritageItem[],
  dryRun: boolean,
  removedIds: Set<string>,
  duplicateMerges: DuplicateMergeSummary[],
  articleReports: AuditArticleSummary[]
): Promise<IHeritageItem[]> {
  const groupsByKey = new Map<string, IHeritageItem[]>();
  for (const item of survivingItems) {
    const key = extractCanonicalHeritageKey(item.title?.vi ?? item.slug);
    const groupKey =
      key.length >= 4
        ? key
        : item.wikiSourceUrl?.trim().toLowerCase() || item.slug;
    const existingGroup = groupsByKey.get(groupKey) ?? [];
    existingGroup.push(item);
    groupsByKey.set(groupKey, existingGroup);
  }

  const uniqueKeptItems: IHeritageItem[] = [];

  for (const [groupKey, group] of groupsByKey.entries()) {
    if (group.length === 1) {
      uniqueKeptItems.push(group[0]);
      continue;
    }

    const keeper = chooseCanonicalKeeper(group);
    uniqueKeptItems.push(keeper);

    const seenUrls = new Set((keeper.gallery ?? []).map((g) => g.url));
    const keeperHighlightsVi = new Set(keeper.highlights?.vi ?? []);
    const keeperHighlightsEn = new Set(keeper.highlights?.en ?? []);

    for (const dup of group) {
      if (String(dup._id) === String(keeper._id)) continue;

      const reason = `Trùng chủ thể "${groupKey}" với "${keeper.title?.vi}"`;
      duplicateMerges.push({
        keptSlug: keeper.slug,
        keptTitle: keeper.title?.vi ?? keeper.slug,
        removedSlug: dup.slug,
        removedTitle: dup.title?.vi ?? dup.slug,
        reason,
      });
      removedIds.add(String(dup._id));

      articleReports.push({
        slug: dup.slug,
        title: dup.title?.vi ?? dup.slug,
        category: dup.category,
        imagesBefore: dup.gallery?.length ?? 0,
        imagesAfter: 0,
        imageStatus: `Đã gộp vào "${keeper.title?.vi}" và xóa bản trùng`,
        action: "merged-duplicate",
        reason,
      });

      if (
        (dup.description?.vi?.length ?? 0) >
        (keeper.description?.vi?.length ?? 0) + 60
      ) {
        keeper.description = {
          vi: `${keeper.description.vi} ${dup.description.vi}`.slice(0, 1200),
          en: `${keeper.description.en} ${dup.description.en}`.slice(0, 1200),
        };
      }
      for (const h of dup.highlights?.vi ?? []) {
        if (!keeperHighlightsVi.has(h) && keeper.highlights.vi.length < 5) {
          keeperHighlightsVi.add(h);
          keeper.highlights.vi.push(h);
        }
      }
      for (const h of dup.highlights?.en ?? []) {
        if (!keeperHighlightsEn.has(h) && keeper.highlights.en.length < 5) {
          keeperHighlightsEn.add(h);
          keeper.highlights.en.push(h);
        }
      }
      for (const img of dup.gallery ?? []) {
        if (
          img.url &&
          !seenUrls.has(img.url) &&
          isValidSubjectForArticle(
            { slug: keeper.slug, titleVi: keeper.title.vi },
            img.caption || keeper.title.vi,
            img.url
          )
        ) {
          seenUrls.add(img.url);
          keeper.gallery.push(img);
        }
      }

      if (!dryRun) {
        await QuizQuestion.updateMany(
          { relatedType: "heritage", relatedId: dup._id },
          {
            $set: {
              relatedId: keeper._id,
              relatedTitle: keeper.title?.vi ?? keeper.slug,
            },
          }
        ).catch(() => undefined);
        await HeritageItem.deleteOne({ _id: dup._id }).catch(() => undefined);
      }
    }

    if (!dryRun && keeper.isModified()) {
      await keeper.save().catch(() => undefined);
    }
  }

  return uniqueKeptItems;
}

/**
 * Khử trùng lặp nhanh trên DB (gọi an toàn từ ensureDatabaseSeeded khi web khởi động).
 */
export async function deduplicateExistingHeritageItems(): Promise<number> {
  const allItems = await HeritageItem.find({}).sort({ isSeeded: -1, createdAt: 1 });
  if (allItems.length <= 1) return 0;
  const duplicateMerges: DuplicateMergeSummary[] = [];
  await deduplicateGroupList(
    allItems,
    false,
    new Set<string>(),
    duplicateMerges,
    []
  );
  return duplicateMerges.length;
}

export async function runFullHeritageAudit(
  options: HeritageAuditOptions = {}
): Promise<HeritageAuditReport> {
  const dryRun = options.dryRun !== false;
  const refreshAllImages = options.refreshAllImages ?? false;
  const verifyHttp = options.verifyHttp !== false;
  const useAiVerification = options.useAiVerification ?? false;

  await connectDB();

  const allItems = await HeritageItem.find({}).sort({ isSeeded: -1, createdAt: 1 });
  const survivingItems: IHeritageItem[] = [];
  const removedIds = new Set<string>();
  const removedItems: Array<{ slug: string; title: string; reason: string }> = [];
  const duplicateMerges: DuplicateMergeSummary[] = [];
  const articleReports: AuditArticleSummary[] = [];

  // =========================================================================
  // GIAI ĐOẠN 1: Lọc loại bỏ bài lạc đề, tin rác, hoặc không thuộc 4 nhóm cốt lõi
  // (Danh thắng, Danh nhân, Địa điểm lịch sử, Địa điểm du lịch)
  // =========================================================================
  for (const item of allItems) {
    const titleVi = item.title?.vi ?? item.slug;
    const summaryVi = item.summary?.vi ?? "";
    const existingCount = Array.isArray(item.gallery) ? item.gallery.length : 0;

    let isExcluded = false;
    let excludeReason = "";

    if (!item.isSeeded) {
      const fullTextVi = `${summaryVi} ${item.description?.vi ?? ""} ${item.history?.vi ?? ""}`;
      if (isExcludedTopicTitleOrText(titleVi, fullTextVi)) {
        isExcluded = true;
        excludeReason =
          "Ngoài 4 nhóm quy định (xã/TP/trường/báo/giáo phận/tin rác/ngoài Hà Tĩnh)";
      } else if (!isStrictHaTinhHeritageArticle(titleVi, fullTextVi)) {
        isExcluded = true;
        excludeReason =
          "Không liên quan Danh thắng, Danh nhân, Địa điểm lịch sử hoặc Địa điểm du lịch Hà Tĩnh";
      } else if (useAiVerification && process.env.GEMINI_API_KEY) {
        const aiCheck = await enrichHeritageWithGemini({
          nameVi: titleVi,
          nameEn: item.title?.en ?? titleVi,
          rawTextVi: fullTextVi,
          rawTextEn: item.description?.en ?? "",
          district: item.district,
          category: item.category,
        });
        if (
          aiCheck &&
          (!aiCheck.isRelevantHeritage || aiCheck.resolvedCategory === "excluded")
        ) {
          isExcluded = true;
          excludeReason = "AI kiểm duyệt đánh dấu bài lạc đề / ngoài 4 chủ đề";
        }
      }
    }

    if (isExcluded) {
      removedIds.add(String(item._id));
      removedItems.push({ slug: item.slug, title: titleVi, reason: excludeReason });
      articleReports.push({
        slug: item.slug,
        title: titleVi,
        category: item.category,
        imagesBefore: existingCount,
        imagesAfter: 0,
        imageStatus: "Bài bị xóa khỏi web",
        action: "removed",
        reason: excludeReason,
      });
      if (!dryRun) {
        await purgeHeritageItemsWithReferences({ _id: item._id });
      }
      continue;
    }

    survivingItems.push(item);
  }

  // =========================================================================
  // GIAI ĐOẠN 2: Phát hiện, gộp nội dung giá trị & xóa các bài trùng lặp
  // (Chuẩn hóa riêng "Biển Thiên Cầm" vs "Khu du lịch Thiên Cầm" / "Bãi biển Thiên Cầm" và các nhóm trùng khác)
  // =========================================================================
  const uniqueKeptItems = await deduplicateGroupList(
    survivingItems,
    dryRun,
    removedIds,
    duplicateMerges,
    articleReports
  );

  // =========================================================================
  // GIAI ĐOẠN 3: Phân loại lại danh mục chuẩn (bao gồm "tourism": Địa điểm du lịch)
  // & Kiểm tra kỹ bài nào đã có ảnh / chưa có ảnh để bổ sung khớp nội dung từng bài
  // =========================================================================
  let updatedImageCount = 0;
  let missingImagesFixedCount = 0;
  let alreadyValidImagesCount = 0;

  const usedImageKeys = new Set<string>();
  for (const item of uniqueKeptItems) {
    for (const g of item.gallery ?? []) {
      if (g?.url) {
        const k = canonicalImageKey(g.url);
        if (k) usedImageKeys.add(k);
      }
    }
  }

  for (const item of uniqueKeptItems) {
    const titleVi = item.title?.vi ?? item.slug;
    const summaryVi = item.summary?.vi ?? "";
    const existingCount = Array.isArray(item.gallery) ? item.gallery.length : 0;

    let resolvedCategory: HeritageCategory = item.category;
    if (resolvedCategory === "festival") {
      resolvedCategory = inferCategoryFromText(
        titleVi,
        `${summaryVi} ${item.description?.vi ?? ""}`
      );
    }

    const hadNoImages = !item.imageUrl && existingCount === 0;
    const cleanExistingCount = (item.gallery ?? []).filter(
      (g) =>
        isImagePubliclyPublishable(g) &&
        isValidSubjectForArticle({ slug: item.slug, titleVi }, g.caption || titleVi, g.url)
    ).length;

    const needsImageUpdate =
      refreshAllImages ||
      hadNoImages ||
      !item.imageUrl ||
      cleanExistingCount < existingCount ||
      cleanExistingCount < MIN_TARGET_GALLERY_IMAGES;

    if (!needsImageUpdate) {
      alreadyValidImagesCount++;
      if (!dryRun && (item.category !== resolvedCategory || item.isModified())) {
        item.category = resolvedCategory;
        await item.save();
      }
      articleReports.push({
        slug: item.slug,
        title: titleVi,
        category: resolvedCategory,
        imagesBefore: existingCount,
        imagesAfter: existingCount,
        imageStatus: "Đã có ảnh (đạt chuẩn)",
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

    const excludeForItem = new Set(usedImageKeys);
    for (const g of item.gallery ?? []) {
      if (g?.url) excludeForItem.delete(canonicalImageKey(g.url));
    }

    const newGallery = await resolveContextualHeritageGallery({
      slug: item.slug,
      titleVi,
      titleEn: enWiki?.title ?? enTitleToUse,
      wikiTitleVi: viWiki?.title ?? wikiSearchVi,
      category: resolvedCategory,
      district: item.district,
      summaryVi,
      descriptionVi: item.description?.vi ?? "",
      historyVi: item.history?.vi ?? "",
      highlightsVi: item.highlights?.vi ?? [],
      viThumb: viWiki?.thumbnail,
      enThumb: enWiki?.thumbnail,
      wikibaseItem: viWiki?.wikibaseItem,
      existingGallery: item.gallery ?? [],
      excludeUrls: excludeForItem,
      verifyHttp,
    });
    for (const g of newGallery) {
      const k = canonicalImageKey(g.url);
      if (k) usedImageKeys.add(k);
    }

    updatedImageCount++;
    if (hadNoImages) missingImagesFixedCount++;

    const imageStatus = hadNoImages
      ? `Chưa có ảnh -> Đã bổ sung ${newGallery.length} ảnh khớp nội dung`
      : `Ảnh cũ (${existingCount}) thiếu/lỗi -> Đã cập nhật thành ${newGallery.length} ảnh`;

    articleReports.push({
      slug: item.slug,
      title: titleVi,
      category: resolvedCategory,
      imagesBefore: existingCount,
      imagesAfter: newGallery.length,
      imageStatus,
      action: "updated-images",
      reason:
        newGallery.length >= MIN_TARGET_GALLERY_IMAGES
          ? "Đạt chuẩn 3–8 ảnh khớp đoạn nội dung"
          : `Nguồn mở hiện có ${newGallery.length} ảnh xác thực`,
    });

    if (!dryRun) {
      item.category = resolvedCategory;
      item.gallery = newGallery;
      item.imageUrl = newGallery[0]?.url ?? "";
      item.imageAttribution =
        newGallery[0]?.attribution ?? "Wikimedia Commons (Open License)";
      const curatedSource = resolveOfficialSourceUrl(
        item.slug,
        viWiki?.url,
        item.title?.vi
      );
      if (curatedSource) {
        item.wikiSourceUrl = curatedSource;
      } else if (viWiki?.url) {
        item.wikiSourceUrl = viWiki.url;
      }
      item.lastSyncedAt = new Date();
      await item.save();
    }
  }

  // =========================================================================
  // GIAI ĐOẠN 4: Dọn sạch toàn bộ QuizQuestion mồ côi trỏ tới bài đã xóa
  // =========================================================================
  const validObjectIds = await HeritageItem.find(
    { _id: { $nin: Array.from(removedIds) } },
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
    totalScanned: allItems.length,
    keptCount: uniqueKeptItems.length,
    removedCount: removedItems.length,
    mergedDuplicateCount: duplicateMerges.length,
    updatedImageCount,
    missingImagesFixedCount,
    alreadyValidImagesCount,
    orphanedQuizzesCount,
    removedItems,
    duplicateMerges,
    articleReports,
  };
}
