import connectDB from "@/lib/mongodb";
import HeritageItem, { type HeritageCategory } from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import { enrichHeritageWithGemini, generateQuizFromContent } from "@/lib/gemini";

interface WikiTarget {
  slug: string;
  wikiTitleVi: string;
  wikiTitleEn: string;
  commonsQuery: string;
  category: HeritageCategory;
  district: string;
  era: string;
  addressVi: string;
  addressEn: string;
  coordinates: [number, number]; // [lng, lat]
}

const DISCOVERY_TARGETS: WikiTarget[] = [
  {
    slug: "phan-dinh-phung-ha-tinh",
    wikiTitleVi: "Phan Đình Phùng",
    wikiTitleEn: "Phan Đình Phùng",
    commonsQuery: "Phan Dinh Phung",
    category: "celebrity",
    district: "Đức Thọ",
    era: "1847 – 1896",
    addressVi: "Xã Tùng Ảnh, huyện Đức Thọ, tỉnh Hà Tĩnh",
    addressEn: "Tung Anh Commune, Duc Tho District, Ha Tinh Province",
    coordinates: [105.6225, 18.5321],
  },
  {
    slug: "khu-di-tich-ha-huy-tap",
    wikiTitleVi: "Hà Huy Tập",
    wikiTitleEn: "Hà Huy Tập",
    commonsQuery: "Ha Huy Tap",
    category: "celebrity",
    district: "Cẩm Xuyên",
    era: "1906 – 1941",
    addressVi: "Xã Cẩm Hưng, huyện Cẩm Xuyên, tỉnh Hà Tĩnh",
    addressEn: "Cam Hung Commune, Cam Xuyen District, Ha Tinh Province",
    coordinates: [105.9834, 18.2689],
  },
  {
    slug: "nui-hong-linh",
    wikiTitleVi: "Núi Hồng Lĩnh",
    wikiTitleEn: "Hồng Lĩnh mountain",
    commonsQuery: "Hong Linh mountain Ha Tinh",
    category: "landmark",
    district: "Thị xã Hồng Lĩnh",
    era: "Danh thắng Non Hồng",
    addressVi: "Thị xã Hồng Lĩnh & huyện Nghi Xuân, tỉnh Hà Tĩnh",
    addressEn: "Hong Linh Town & Nghi Xuan District, Ha Tinh Province",
    coordinates: [105.7167, 18.5333],
  },
  {
    slug: "hoanh-son-quan-deo-ngang",
    wikiTitleVi: "Đèo Ngang",
    wikiTitleEn: "Ngang Pass",
    commonsQuery: "Deo Ngang Hoanh Son Quan",
    category: "relic",
    district: "Thị xã Kỳ Anh",
    era: "1833 (Thời Minh Mạng)",
    addressVi: "Xã Kỳ Nam, thị xã Kỳ Anh, tỉnh Hà Tĩnh",
    addressEn: "Ky Nam Commune, Ky Anh Town, Ha Tinh Province",
    coordinates: [106.4052, 17.9536],
  },
  {
    slug: "nguyen-cong-tru-nghi-xuan",
    wikiTitleVi: "Nguyễn Công Trứ",
    wikiTitleEn: "Nguyễn Công Trứ",
    commonsQuery: "Nguyen Cong Tru",
    category: "celebrity",
    district: "Nghi Xuân",
    era: "1778 – 1858",
    addressVi: "Xã Xuân Giang, huyện Nghi Xuân, tỉnh Hà Tĩnh",
    addressEn: "Xuan Giang Commune, Nghi Xuan District, Ha Tinh Province",
    coordinates: [105.7812, 18.6624],
  },
  {
    slug: "vuon-quoc-gia-vu-quang",
    wikiTitleVi: "Vườn quốc gia Vũ Quang",
    wikiTitleEn: "Vũ Quang National Park",
    commonsQuery: "Vu Quang National Park",
    category: "landmark",
    district: "Vũ Quang",
    era: "Di sản thiên nhiên ASEAN",
    addressVi: "Thị trấn Vũ Quang, huyện Vũ Quang, tỉnh Hà Tĩnh",
    addressEn: "Vu Quang Town, Vu Quang District, Ha Tinh Province",
    coordinates: [105.415, 18.308],
  },
];

export function stripHtml(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractWikiTitleFromUrl(url: string | undefined, fallback: string): string {
  if (!url) return fallback;
  try {
    const parsed = new URL(url);
    const parts = parsed.pathname.split("/wiki/");
    if (parts[1]) {
      return decodeURIComponent(parts[1]).replace(/_/g, " ");
    }
  } catch {
    // ignore malformed URL
  }
  return fallback;
}

interface WikiApiPage {
  title?: string;
  extract?: string;
  fullurl?: string;
  thumbnail?: { source?: string };
}

async function fetchWikipediaExtract(
  lang: "vi" | "en",
  title: string
): Promise<{
  title: string;
  extract: string;
  url: string;
  thumbnail: string;
} | null> {
  const endpoint = `https://${lang}.wikipedia.org/w/api.php`;
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    prop: "extracts|pageimages|info",
    titles: title,
    exintro: "0",
    explaintext: "1",
    exchars: "3200",
    inprop: "url",
    pithumbsize: "960",
    redirects: "1",
  });

  try {
    const res = await fetch(`${endpoint}?${params.toString()}`, {
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(3200),
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = (await res.json()) as {
      query?: { pages?: Record<string, WikiApiPage> };
    };
    const pages = data.query?.pages;
    if (!pages) return null;

    const firstKey = Object.keys(pages)[0];
    if (!firstKey || firstKey === "-1") return null;
    const page = pages[firstKey];
    const cleanExtract = stripHtml(page.extract ?? "");
    if (!cleanExtract) return null;

    const thumb = page.thumbnail?.source ?? "";
    const validThumb = /\.(jpg|jpeg|png|webp)(\?|$)/i.test(thumb) ? thumb : "";

    return {
      title: page.title ?? title,
      extract: cleanExtract,
      url:
        page.fullurl ??
        `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title)}`,
      thumbnail: validThumb,
    };
  } catch {
    return null;
  }
}

async function fetchWikimediaCommonsImage(
  query: string
): Promise<{ url: string; attribution: string } | null> {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: query,
    gsrlimit: "5",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "960",
  });

  try {
    const res = await fetch(
      `https://commons.wikimedia.org/w/api.php?${params.toString()}`,
      {
        headers: {
          "User-Agent":
            "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
        },
        signal: AbortSignal.timeout(2800),
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      query?: {
        pages?: Record<
          string,
          {
            title?: string;
            imageinfo?: Array<{
              thumburl?: string;
              url?: string;
              extmetadata?: {
                Artist?: { value?: string };
                LicenseShortName?: { value?: string };
              };
            }>;
          }
        >;
      };
    };
    const pages = data.query?.pages;
    if (!pages) return null;

    for (const key of Object.keys(pages)) {
      const pageTitle = pages[key]?.title ?? "";
      // Bỏ qua file vector/icon/flag/map SVG không phải ảnh chụp thực tế
      if (/\.(svg|pdf|ogg|ogv|webm)$/i.test(pageTitle)) continue;

      const info = pages[key]?.imageinfo?.[0];
      const imageUrl = info?.thumburl || info?.url;
      if (imageUrl && /\.(jpg|jpeg|png|webp)(\?|$)/i.test(imageUrl)) {
        const artist = stripHtml(
          info?.extmetadata?.Artist?.value ?? "Wikimedia Contributor"
        );
        const license = stripHtml(
          info?.extmetadata?.LicenseShortName?.value ?? "CC BY-SA"
        );
        return {
          url: imageUrl,
          attribution: `${artist} (${license}) — Wikimedia Commons`,
        };
      }
    }
    return null;
  } catch {
    return null;
  }
}

function pickBestLiveImage(params: {
  viThumb?: string;
  enThumb?: string;
  commonsImg?: { url: string; attribution: string } | null;
}): { url: string; attribution: string } | null {
  if (params.viThumb) {
    return {
      url: params.viThumb,
      attribution:
        params.commonsImg?.attribution ??
        "Wikipedia Tiếng Việt / Wikimedia Commons (CC BY-SA)",
    };
  }
  if (params.enThumb) {
    return {
      url: params.enThumb,
      attribution:
        params.commonsImg?.attribution ??
        "Wikipedia / Wikimedia Commons (CC BY-SA)",
    };
  }
  if (params.commonsImg?.url) {
    return params.commonsImg;
  }
  return null;
}

export interface SyncBatchReport {
  processedItems: string[];
  updatedImages: Array<{ slug: string; imageUrl: string }>;
  newQuestionsCreated: number;
  elapsedMs: number;
  mode: "discovery" | "refresh";
}

export async function runSyncBatch(maxItems = 1): Promise<SyncBatchReport> {
  const startedAt = Date.now();
  await connectDB();

  const limit = Math.min(Math.max(maxItems, 1), 2);
  const processedItems: string[] = [];
  const updatedImages: Array<{ slug: string; imageUrl: string }> = [];
  let newQuestionsCreated = 0;
  let mode: "discovery" | "refresh" = "discovery";

  const existingSlugs = new Set(
    (await HeritageItem.find({}, { slug: 1 }).lean()).map((d) => d.slug)
  );

  const pendingTargets = DISCOVERY_TARGETS.filter(
    (t) => !existingSlugs.has(t.slug)
  ).slice(0, limit);

  if (pendingTargets.length > 0) {
    for (const target of pendingTargets) {
      if (Date.now() - startedAt > 7200) break;

      const [viWiki, enWiki, commonsImg] = await Promise.all([
        fetchWikipediaExtract("vi", target.wikiTitleVi),
        fetchWikipediaExtract("en", target.wikiTitleEn),
        fetchWikimediaCommonsImage(target.commonsQuery),
      ]);

      const rawVi =
        viWiki?.extract ??
        `${target.wikiTitleVi} là một di sản tiêu biểu gắn với lịch sử và văn hóa tỉnh Hà Tĩnh (${target.district}).`;
      const rawEn =
        enWiki?.extract ??
        `${target.wikiTitleEn} is a notable historical and cultural heritage subject of Ha Tinh Province (${target.district}).`;

      const enriched = await enrichHeritageWithGemini({
        nameVi: target.wikiTitleVi,
        nameEn: target.wikiTitleEn,
        rawTextVi: rawVi,
        rawTextEn: rawEn,
        district: target.district,
        category: target.category,
      });

      const title = enriched?.title ?? {
        vi: viWiki?.title ?? target.wikiTitleVi,
        en: enWiki?.title ?? target.wikiTitleEn,
      };
      const summary = enriched?.summary ?? {
        vi: rawVi.slice(0, 260),
        en: rawEn.slice(0, 260),
      };
      const description = enriched?.description ?? {
        vi: rawVi.slice(0, 650),
        en: rawEn.slice(0, 650),
      };
      const history = enriched?.history ?? {
        vi: rawVi.slice(0, 500),
        en: rawEn.slice(0, 500),
      };
      const highlights = enriched?.highlights ?? {
        vi: [
          `Gắn liền với vùng đất ${target.district}, tỉnh Hà Tĩnh`,
          `Thuộc giai đoạn ${target.era}`,
        ],
        en: [
          `Located in ${target.district}, Ha Tinh Province`,
          `Associated with ${target.era}`,
        ],
      };

      const bestImage = pickBestLiveImage({
        viThumb: viWiki?.thumbnail,
        enThumb: enWiki?.thumbnail,
        commonsImg,
      });

      const savedDoc = await HeritageItem.findOneAndUpdate(
        { slug: target.slug },
        {
          $set: {
            slug: target.slug,
            title,
            category: target.category,
            summary,
            description,
            history,
            highlights,
            address: { vi: target.addressVi, en: target.addressEn },
            district: target.district,
            era: target.era,
            imageUrl: bestImage?.url ?? "",
            imageAttribution:
              bestImage?.attribution ?? "Wikimedia Commons / Wikipedia",
            wikiSourceUrl:
              viWiki?.url ??
              `https://vi.wikipedia.org/wiki/${encodeURIComponent(
                target.wikiTitleVi
              )}`,
            location: {
              type: "Point",
              coordinates: target.coordinates,
            },
            lastSyncedAt: new Date(),
            isSeeded: false,
          },
        },
        { upsert: true, new: true }
      );

      processedItems.push(title.vi);
      if (bestImage?.url) {
        updatedImages.push({ slug: target.slug, imageUrl: bestImage.url });
      }

      if (enriched?.quizQuestions?.length) {
        const docs = enriched.quizQuestions.slice(0, 5).map((q) => ({
          question: q.question,
          options: q.options,
          correctIndex: Math.min(Math.max(q.correctIndex, 0), 3),
          explanation: q.explanation,
          difficulty: q.difficulty ?? "medium",
          relatedType: "heritage" as const,
          relatedId: savedDoc._id,
          relatedTitle: title.vi,
        }));
        const inserted = await QuizQuestion.insertMany(docs, { ordered: false });
        newQuestionsCreated += inserted.length;
      }
    }
  } else {
    mode = "refresh";
    const oldestItems = await HeritageItem.find({})
      .sort({ lastSyncedAt: 1 })
      .limit(limit);

    for (const item of oldestItems) {
      if (Date.now() - startedAt > 7200) break;

      const wikiSearchVi = extractWikiTitleFromUrl(
        item.wikiSourceUrl,
        item.title.vi
      );
      const commonsQuery = `${wikiSearchVi} Ha Tinh`;

      // Quét đồng thời Wikipedia (VI/EN) + Wikimedia Commons để luôn cập nhật thông tin & hình ảnh mới nhất
      const [viWiki, enWiki, commonsImg] = await Promise.all([
        fetchWikipediaExtract("vi", wikiSearchVi),
        fetchWikipediaExtract("en", item.title.en),
        fetchWikimediaCommonsImage(commonsQuery),
      ]);

      const bestImage = pickBestLiveImage({
        viThumb: viWiki?.thumbnail,
        enThumb: enWiki?.thumbnail,
        commonsImg,
      });

      if (bestImage?.url) {
        item.imageUrl = bestImage.url;
        item.imageAttribution = bestImage.attribution;
        updatedImages.push({ slug: item.slug, imageUrl: bestImage.url });
      }

      if (viWiki?.url) {
        item.wikiSourceUrl = viWiki.url;
      }

      // Nếu còn quỹ thời gian và có GEMINI_API_KEY + dữ liệu Wiki mới, chuẩn hóa lại mô tả song ngữ
      if (
        Date.now() - startedAt < 5200 &&
        process.env.GEMINI_API_KEY &&
        viWiki?.extract
      ) {
        const enriched = await enrichHeritageWithGemini({
          nameVi: item.title.vi,
          nameEn: item.title.en,
          rawTextVi: viWiki.extract,
          rawTextEn: enWiki?.extract ?? item.description.en,
          district: item.district,
          category: item.category,
        });
        if (enriched) {
          item.summary = enriched.summary;
          item.description = enriched.description;
          item.history = enriched.history;
          item.highlights = enriched.highlights;
        }
      }

      item.lastSyncedAt = new Date();
      await item.save();
      processedItems.push(item.title.vi);
    }

    if (Date.now() - startedAt < 6500 && oldestItems.length > 0) {
      const recentSongs = await ViGiamSong.find({})
        .sort({ lastSyncedAt: 1 })
        .limit(1)
        .lean();

      const generated = await generateQuizFromContent({
        heritageSummaries: oldestItems.map((h) => ({
          title: h.title.vi,
          summary: h.summary.vi,
          history: h.history.vi,
        })),
        songSummaries: recentSongs.map((s) => ({
          title: s.title.vi,
          genre: s.genre,
          origin: s.origin.vi,
        })),
        count: 3,
      });

      if (generated.length > 0) {
        const inserted = await QuizQuestion.insertMany(
          generated.map((q) => ({
            ...q,
            relatedId: oldestItems[0]._id,
          })),
          { ordered: false }
        );
        newQuestionsCreated += inserted.length;
      }
    }
  }

  return {
    processedItems,
    updatedImages,
    newQuestionsCreated,
    elapsedMs: Date.now() - startedAt,
    mode,
  };
}
