import type { HeritageCategory, HeritageGalleryImage } from "@/models/HeritageItem";

export const MIN_TARGET_GALLERY_IMAGES = 3;
export const MAX_GALLERY_IMAGES = 8;

export interface RawImageCandidate {
  url: string;
  caption: string;
  alt: string;
  attribution: string;
  license: string;
  source: string;
  width?: number;
  height?: number;
  score: number;
  directMatch: boolean;
}

export interface ArticleImageContext {
  slug: string;
  titleVi: string;
  titleEn?: string;
  wikiTitleVi?: string;
  category: HeritageCategory;
  district: string;
  summaryVi?: string;
  descriptionVi?: string;
  historyVi?: string;
  highlightsVi?: string[];
  viThumb?: string;
  enThumb?: string;
  wikibaseItem?: string;
  existingGallery?: HeritageGalleryImage[];
  verifyHttp?: boolean;
}

const PARAGRAPH_SCENE_ANCHORS = [
  "tuong dai",
  "nha tho",
  "tu duong",
  "khu mo",
  "lang mo",
  "chinh dien",
  "am phat",
  "bac da",
  "cua tien",
  "cua hau",
  "hao thanh",
  "ban ve",
  "song la",
  "ngan pho",
  "ngan sau",
  "song lam",
  "song nghen",
  "hong linh",
  "hoanh son",
  "deo ngang",
  "thien cam",
  "ke go",
  "dong loc",
  "tien dien",
  "thanh sen",
  "bai bien",
  "ho thuy loi",
  "rung thong",
  "hoang hon",
  "chuong",
  "bia da",
];

function extractParagraphAnchors(ctx: ArticleImageContext): string[] {
  const fullBody = normalizeImageSearchText(
    [
      ctx.summaryVi ?? "",
      ctx.descriptionVi ?? "",
      ctx.historyVi ?? "",
      ...(ctx.highlightsVi ?? []),
    ].join(" ")
  );
  return PARAGRAPH_SCENE_ANCHORS.filter((anchor) => fullBody.includes(anchor));
}

export function stripImageHtml(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeImageSearchText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const STOP_WORDS = new Set([
  "khu",
  "di",
  "tich",
  "lich",
  "su",
  "quoc",
  "gia",
  "dac",
  "biet",
  "luu",
  "niem",
  "tuong",
  "dai",
  "danh",
  "thang",
  "lam",
  "co",
  "tong",
  "bi",
  "thu",
  "thi",
  "hao",
  "chua",
  "den",
  "bien",
  "ho",
  "nui",
  "vuon",
  "tinh",
  "huyen",
  "xa",
  "tran",
  "ha",
  "viet",
  "nam",
  "cong",
  "vien",
  "du",
  "va",
  "bao",
  "ton",
  "thien",
  "nhien",
  "category",
  "the",
  "of",
  "and",
  "site",
  "memorial",
  "relic",
]);

export function buildSubjectMatchPhrases(rawTitles: string[]): string[] {
  const phrases = new Set<string>();
  for (const rawTitle of rawTitles) {
    if (!rawTitle) continue;
    const clean = normalizeImageSearchText(
      rawTitle.replace(/^Category:/i, "").replace(/\([^)]*\)/g, " ")
    );
    if (clean.length >= 4) phrases.add(clean);

    const tokens = clean
      .split(" ")
      .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
    if (tokens.length >= 2) {
      phrases.add(tokens.join(" "));
      const compact = tokens.join("");
      if (compact.length >= 5) phrases.add(compact);
      for (let i = 0; i < tokens.length - 1; i++) {
        phrases.add(`${tokens[i]} ${tokens[i + 1]}`);
      }
    } else if (tokens.length === 1 && tokens[0].length >= 4) {
      phrases.add(tokens[0]);
    }
  }
  return Array.from(phrases);
}

const BLOCKED_PHOTO_PATTERNS = [
  ".svg",
  ".pdf",
  ".ogg",
  ".ogv",
  ".webm",
  ".tiff",
  ".tif",
  "page1-",
  "biểu_trưng",
  "bieu_trung",
  "logo_",
  "seal_of",
  "flag_of",
  "coat_of_arms",
  "commons-logo",
  "ambox",
  "question_book",
  "wikiquote",
  "wikisource",
  "red_pog",
  "location_of",
  "locator_map",
  "map_of",
  "distribution.",
  "hành_chính",
  "hanh chinh",
  "shutterstock",
  "gettyimages",
  "alamy",
  "istockphoto",
  "dreamstime",
  "123rf",
  "depositphotos",
  "watermark",
  "da_lat",
  "da lat",
  "nha_trang",
  "nha trang",
  "lang_co",
  "cua_viet",
  "long_xuyên",
  "long_xuyen",
  "hải_dương",
  "hai_duong",
  "thái_nguyên",
  "thái nguyên",
  "thai nguyen",
  "giám mục",
  "giam muc",
  "mộ_phần_gm",
  "mộ phần gm",
  "phường ",
  "phường_",
  "từ_liêm",
  "tu_liem",
  "hải_hậu",
  "hai_hau",
  "quảng_trị",
  "quang_tri",
  "nam định",
  "nam dinh",
  "châu đốc",
  "chau doc",
  "an giang",
  "chợ lớn",
  "cho lon",
  "quận_1",
  "quận 1",
  "quận_5",
  "quận 5",
  "quan 5",
  "tphcm",
  "tp.hcm",
  "hoian",
  "hanoi",
  "ha_noi",
  "cuchi",
  "myson",
  "ngomon",
  "tay_do",
  "violac",
  "hai_van",
  "ma_pi_leng",
  "thang_long",
  "thanh_co_hn",
  "marble_mountain",
  "phố_khúc_hạo",
  "sông_hương",
  "thánh_duyên",
  "phụng_tiên",
  "jaguar",
  "en_contro",
  "nairobi",
  "kenya",
  "đồ_gỗ",
  "kệ_gỗ",
  "nguyên_bảo",
  "uranographia",
  "lyra",
  "cygnus",
  "messier",
  "ubnd",
  "công_an",
  "cong_an",
  "bệnh_viện",
  "benh_vien",
  "trạm_y_tế",
  "tram_y_te",
  "trường_",
  "trường ",
  "truong_",
  "thị_trấn",
  "thị trấn",
  "thi tran",
  "phường_",
  "agribank",
  "cây_xăng",
  "cay_xang",
  "formosa",
  "bến_xe",
  "ben_xe",
  "siêu_thị",
  "sieu_thi",
  "sân_vận_động",
  "san_van_dong",
  "vincom",
  "vinhomes",
  "us_navy",
  "pacific_unity",
  "cave_phong_na",
  "phongnhakebang",
  "phong_nha",
  "an_sinh",
  "ngoc_son",
  "thien_mu",
  "tinh_tam",
  "cuscuta",
  "mieu_nhi_phu",
  "nhi_phu",
  "vietnamese_girl",
  "22gialong",
  "cathedral_saigon",
  "bac_ninh",
  "ninh_hoa",
  "phu_khanh",
  "hậu_lộc",
  "hau_loc",
  "rio_san_juan",
  "giáo_phận",
  "giao_phan",
  "giáo_xứ",
  "giao_xu",
  "tạp_chí",
  "tap_chi",
  "báo_",
  "tapchi",
  "unsanitary",
  "laterine",
  "latrine",
  "handwashing",
  "ausaid",
  "hepa-350",
  "hepa_350",
  "city_bus",
  "city bus",
];

export function isCleanPhotoCandidate(
  fileTitle: string,
  imageUrl: string,
  width?: number
): boolean {
  const cleanUrl = imageUrl.split("?")[0];
  if (!cleanUrl || !/\.(jpg|jpeg|png|webp)$/i.test(cleanUrl)) {
    return false;
  }
  if (typeof width === "number" && width > 0 && width < 400) {
    return false;
  }
  const lower = `${fileTitle} ${cleanUrl}`.toLowerCase();
  return !BLOCKED_PHOTO_PATTERNS.some((pat) => lower.includes(pat));
}

function isStrictOpenLicense(licenseRaw: string): boolean {
  if (!licenseRaw) return true; // Wikipedia/Commons API fallback defaults to CC BY-SA
  const l = licenseRaw.toLowerCase();
  if (/(all rights reserved|copyrighted|non-free|fair use)/i.test(l)) {
    return false;
  }
  return /(cc|public domain|pd|bsd|mit|gfdl|free|pexels|unsplash|pixabay|wikimedia|wikipedia)/i.test(
    l
  );
}

interface MediaWikiImagePage {
  title?: string;
  imageinfo?: Array<{
    thumburl?: string;
    url?: string;
    width?: number;
    height?: number;
    mime?: string;
    extmetadata?: {
      Artist?: { value?: string };
      LicenseShortName?: { value?: string };
      ImageDescription?: { value?: string };
    };
  }>;
}

function parseMediaWikiPages(
  pages: Record<string, MediaWikiImagePage> | undefined,
  subjectPhrases: string[],
  ctx: ArticleImageContext,
  sourceLabel: string,
  trustDirectCategory = false
): RawImageCandidate[] {
  if (!pages) return [];
  const results: RawImageCandidate[] = [];

  for (const key of Object.keys(pages)) {
    const pageTitle = pages[key]?.title ?? "";
    const info = pages[key]?.imageinfo?.[0];
    const imageUrl = (info?.thumburl || info?.url || "").split("?")[0];
    const width = info?.width;
    const height = info?.height;

    if (!isCleanPhotoCandidate(pageTitle, imageUrl, width)) continue;

    const mime = info?.mime ?? "";
    if (mime && (!mime.startsWith("image/") || mime.includes("svg"))) continue;

    const desc = stripImageHtml(
      info?.extmetadata?.ImageDescription?.value ?? ""
    );
    if (!isCleanPhotoCandidate(`${pageTitle} ${desc}`, imageUrl, width)) {
      continue;
    }
    const license =
      stripImageHtml(info?.extmetadata?.LicenseShortName?.value ?? "CC BY-SA") ||
      "CC BY-SA";
    if (!isStrictOpenLicense(license)) continue;

    const artist =
      stripImageHtml(
        info?.extmetadata?.Artist?.value ?? "Wikimedia Contributor"
      ) || "Wikimedia Contributor";

    const cleanName = pageTitle
      .replace(/^(File|Tập tin):/i, "")
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/_/g, " ")
      .trim();

    // Các ảnh sinh vật/sinh cảnh nghiên cứu tại Hà Tĩnh chỉ dùng cho Vườn quốc gia / Hồ bảo tồn
    const isNatureResearchPhoto =
      /(pelodiscus|amolops|kurixalus|leptobrachium|quasipaa|xenophrys|pseudoryx|saola)/i.test(
        cleanName
      );
    const isNatureSubject =
      /(vũ quang|kẻ gỗ|vườn quốc gia|khu bảo tồn|hồ )/i.test(
        `${ctx.titleVi} ${ctx.summaryVi ?? ""}`
      );
    if (isNatureResearchPhoto && !isNatureSubject) {
      continue;
    }

    const haystack = normalizeImageSearchText(`${pageTitle} ${desc}`);
    const phraseHits = subjectPhrases.filter((p) => haystack.includes(p)).length;
    const isDirectMatch = trustDirectCategory || phraseHits > 0;

    // Kiểm tra ngữ cảnh Hà Tĩnh nếu không phải file trực tiếp của Category:P373
    const haTinhContextMatch =
      haystack.includes("ha tinh") ||
      haystack.includes(normalizeImageSearchText(ctx.district));

    if (!isDirectMatch && !haTinhContextMatch) {
      continue;
    }

    const baseScore = isDirectMatch ? 100 + phraseHits * 15 : 40;
    const resBonus = typeof width === "number" && width >= 800 ? 15 : 0;

    const displayCaption = desc
      ? desc.slice(0, 130)
      : `${cleanName} (${ctx.titleVi})`.slice(0, 130);
    const altText = `${ctx.titleVi} — ${cleanName}`.slice(0, 140);

    results.push({
      url: imageUrl,
      caption: displayCaption,
      alt: altText,
      attribution: `${artist} (${license}) — ${sourceLabel}`,
      license,
      source: sourceLabel,
      width,
      height,
      score: baseScore + resBonus,
      directMatch: isDirectMatch,
    });
  }

  return results;
}

async function fetchWikidataCommonsMetadata(wikibaseItem?: string): Promise<{
  commonsCategory?: string;
  wikidataImageFile?: string;
}> {
  if (!wikibaseItem || !/^Q\d+$/i.test(wikibaseItem)) return {};
  try {
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(
      wikibaseItem
    )}&props=claims&format=json`;
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(2600),
      cache: "no-store",
    });
    if (!res.ok) return {};
    const data = (await res.json()) as {
      entities?: Record<
        string,
        {
          claims?: {
            P373?: Array<{
              mainsnak?: { datavalue?: { value?: string } };
            }>;
            P18?: Array<{
              mainsnak?: { datavalue?: { value?: string } };
            }>;
          };
        }
      >;
    };
    const claims = data.entities?.[wikibaseItem]?.claims;
    const p373 = claims?.P373?.[0]?.mainsnak?.datavalue?.value;
    const p18 = claims?.P18?.[0]?.mainsnak?.datavalue?.value;
    return {
      commonsCategory: p373 ? `Category:${p373}` : undefined,
      wikidataImageFile: p18 ? `File:${p18}` : undefined,
    };
  } catch {
    return {};
  }
}

async function fetchWikipediaImages(
  lang: "vi" | "en",
  title: string | undefined,
  subjectPhrases: string[],
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  if (!title) return [];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    generator: "images",
    gimlimit: "25",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "960",
    redirects: "1",
  });
  try {
    const res = await fetch(
      `https://${lang}.wikipedia.org/w/api.php?${params.toString()}`,
      {
        headers: {
          "User-Agent":
            "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
        },
        signal: AbortSignal.timeout(2800),
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { pages?: Record<string, MediaWikiImagePage> };
    };
    return parseMediaWikiPages(
      data.query?.pages,
      subjectPhrases,
      ctx,
      lang === "vi" ? "Wikipedia Tiếng Việt" : "Wikipedia English"
    );
  } catch {
    return [];
  }
}

async function fetchCommonsCategory(
  categoryTitle: string | undefined,
  subjectPhrases: string[],
  ctx: ArticleImageContext,
  limit = 20,
  trustCategory = true
): Promise<RawImageCandidate[]> {
  if (!categoryTitle) return [];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "categorymembers",
    gcmtitle: categoryTitle,
    gcmlimit: String(limit),
    gcmtype: "file",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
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
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { pages?: Record<string, MediaWikiImagePage> };
    };
    return parseMediaWikiPages(
      data.query?.pages,
      subjectPhrases,
      ctx,
      "Wikimedia Commons",
      trustCategory
    );
  } catch {
    return [];
  }
}

async function fetchCommonsFile(
  fileTitle: string | undefined,
  subjectPhrases: string[],
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  if (!fileTitle) return [];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    titles: fileTitle,
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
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
        signal: AbortSignal.timeout(2400),
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { pages?: Record<string, MediaWikiImagePage> };
    };
    return parseMediaWikiPages(
      data.query?.pages,
      subjectPhrases,
      ctx,
      "Wikidata / Wikimedia Commons",
      true
    );
  } catch {
    return [];
  }
}

async function fetchCommonsSearch(
  query: string | undefined,
  subjectPhrases: string[],
  ctx: ArticleImageContext,
  limit = 16
): Promise<RawImageCandidate[]> {
  if (!query || query.trim().length < 3) return [];
  const cleanQuery = query.replace(/\([^)]*\)/g, "").trim();
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: `intitle:"${cleanQuery}"`,
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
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
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { pages?: Record<string, MediaWikiImagePage> };
    };
    return parseMediaWikiPages(
      data.query?.pages,
      subjectPhrases,
      ctx,
      "Wikimedia Commons"
    );
  } catch {
    return [];
  }
}

/**
 * Nguồn mở Openverse (Creative Commons / Public Domain, không cần API key).
 * Chỉ nhận ảnh có tiêu đề/thẻ khớp chính xác tên di sản & ngữ cảnh Hà Tĩnh.
 */
async function fetchOpenverseImages(
  subjectPhrases: string[],
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  const cleanTitle = (ctx.wikiTitleVi || ctx.titleVi)
    .replace(/\([^)]*\)/g, "")
    .trim();
  const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(
    `${cleanTitle} Ha Tinh`
  )}&page_size=10`;

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(2800),
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      results?: Array<{
        url?: string;
        title?: string;
        creator?: string;
        license?: string;
        license_version?: string;
        width?: number;
        height?: number;
        tags?: Array<{ name?: string }>;
      }>;
    };
    const results: RawImageCandidate[] = [];
    for (const item of data.results ?? []) {
      const imgUrl = (item.url ?? "").split("?")[0];
      const title = item.title ?? "";
      const tagNames = (item.tags ?? []).map((t) => t.name ?? "").join(" ");
      if (!isCleanPhotoCandidate(`${title} ${tagNames}`, imgUrl, item.width)) {
        continue;
      }
      const norm = normalizeImageSearchText(`${title} ${tagNames}`);
      const hasHaTinh = norm.includes("ha tinh");
      const matchesSubject = subjectPhrases.some((p) => norm.includes(p));
      if (!hasHaTinh || !matchesSubject) continue;

      const licenseLabel = item.license
        ? `${item.license.toUpperCase()} ${item.license_version ?? ""}`.trim()
        : "Open License";
      if (!isStrictOpenLicense(licenseLabel)) continue;

      results.push({
        url: imgUrl,
        caption: title ? title.slice(0, 130) : ctx.titleVi,
        alt: `${ctx.titleVi} — ${title}`.slice(0, 140),
        attribution: `${item.creator || "Openverse Contributor"} (${licenseLabel}) — Openverse`,
        license: licenseLabel,
        source: "Openverse",
        width: item.width,
        height: item.height,
        score: 90,
        directMatch: true,
      });
    }
    return results;
  } catch {
    return [];
  }
}

/**
 * Các nguồn ảnh miễn phí bản quyền tùy chọn (chỉ kích hoạt khi có API key miễn phí
 * trong .env.local và chỉ dùng bổ sung cảnh quan thiên nhiên cho Danh thắng / Di tích thiên nhiên).
 */
async function fetchOptionalStockSceneryImages(
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  if (ctx.category === "celebrity") return [];

  const query =
    ctx.titleEn && ctx.titleEn !== ctx.titleVi
      ? `${ctx.titleEn} Vietnam landscape`
      : "Vietnam coastal mountain nature";
  const collected: RawImageCandidate[] = [];

  const pexelsKey = process.env.PEXELS_API_KEY;
  if (pexelsKey) {
    try {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${encodeURIComponent(
          query
        )}&per_page=5&orientation=landscape`,
        {
          headers: { Authorization: pexelsKey },
          signal: AbortSignal.timeout(2600),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          photos?: Array<{
            alt?: string;
            photographer?: string;
            width?: number;
            height?: number;
            src?: { large2x?: string; large?: string };
          }>;
        };
        for (const p of data.photos ?? []) {
          const url = p.src?.large2x || p.src?.large || "";
          if (!url) continue;
          collected.push({
            url,
            caption: `Cảnh quan thiên nhiên minh họa cho ${ctx.titleVi}`,
            alt: p.alt || `Minh họa thiên nhiên ${ctx.titleVi}`,
            attribution: `${p.photographer || "Pexels"} (Pexels License)`,
            license: "Pexels Free License",
            source: "Pexels",
            width: p.width,
            height: p.height,
            score: 35,
            directMatch: false,
          });
        }
      }
    } catch {
      // ignore optional Pexels failure
    }
  }

  const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
  if (unsplashKey) {
    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          query
        )}&per_page=5&orientation=landscape`,
        {
          headers: { Authorization: `Client-ID ${unsplashKey}` },
          signal: AbortSignal.timeout(2600),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          results?: Array<{
            alt_description?: string;
            width?: number;
            height?: number;
            user?: { name?: string };
            urls?: { regular?: string };
          }>;
        };
        for (const u of data.results ?? []) {
          const url = u.urls?.regular || "";
          if (!url) continue;
          collected.push({
            url,
            caption: `Không gian thiên nhiên liên quan tới ${ctx.titleVi}`,
            alt: u.alt_description || `Cảnh quan ${ctx.titleVi}`,
            attribution: `${u.user?.name || "Unsplash"} (Unsplash License)`,
            license: "Unsplash License",
            source: "Unsplash",
            width: u.width,
            height: u.height,
            score: 35,
            directMatch: false,
          });
        }
      }
    } catch {
      // ignore optional Unsplash failure
    }
  }

  return collected;
}

async function checkSingleImageUrl(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(2600),
      cache: "no-store",
    });
    if (res.ok) return true;
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: "GET",
        headers: {
          Range: "bytes=0-0",
          "User-Agent":
            "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
        },
        signal: AbortSignal.timeout(2600),
        cache: "no-store",
      });
      return getRes.ok;
    }
    return false;
  } catch {
    return false;
  }
}

function mapDistrictCommonsCategory(district: string): string | undefined {
  const lower = district.toLowerCase();
  if (lower.includes("can lộc")) return "Category:Can Loc District";
  if (lower.includes("nghi xuân")) return "Category:Nghi Xuan District";
  if (lower.includes("đức thọ")) return "Category:Duc Tho District";
  if (lower.includes("hương sơn")) return "Category:Huong Son District";
  if (lower.includes("vũ quang")) return "Category:Vu Quang District";
  if (lower.includes("cẩm xuyên")) return "Category:Cam Xuyen District";
  if (lower.includes("kỳ anh")) return "Category:Ky Anh District";
  if (lower.includes("lộc hà")) return "Category:Can Loc District";
  if (lower.includes("thạch hà")) return "Category:Thach Ha District";
  if (lower.includes("hà tĩnh")) return "Category:Ha Tinh City";
  return undefined;
}

/**
 * Truy vấn bổ sung ảnh phong cảnh/sinh thái/di tích cùng vùng Hà Tĩnh trên Wikimedia Commons
 * khi một bài (chẳng hạn bài mới chỉ có 0–1 ảnh, Chùa Chân Tiên hoặc VQG Vũ Quang)
 * chưa đủ tối thiểu 4 ảnh xác thực.
 */
async function fetchThematicHaTinhScenery(
  ctx: ArticleImageContext,
  subjectPhrases: string[]
): Promise<RawImageCandidate[]> {
  const lower = `${ctx.titleVi} ${ctx.wikiTitleVi ?? ""} ${ctx.district}`.toLowerCase();

  if (lower.includes("vũ quang") || lower.includes("kẻ gỗ")) {
    const [saolaImgs, natureHaTinhImgs, songRacImgs, vuQuangRiver, hoanhSon] =
      await Promise.all([
        fetchCommonsCategory("Category:Pseudoryx_nghetinhensis", subjectPhrases, ctx, 6, true),
        fetchCommonsCategory("Category:Nature_of_Ha_Tinh", subjectPhrases, ctx, 6, true),
        fetchCommonsFile(
          "File:Habitat of Pelodiscus variegatus (10.3897-zookeys.824.31376) Figure 5.jpg",
          subjectPhrases,
          ctx
        ),
        fetchCommonsFile(
          "File:Sông Ngàn Sâu, đoạn qua Vũ Quang, Hà Tĩnh.JPG",
          subjectPhrases,
          ctx
        ),
        fetchCommonsFile(
          "File:Dãy núi Hoành Sơn, nhìn từ Hà Tĩnh.JPG",
          subjectPhrases,
          ctx
        ),
      ]);
    return [
      ...vuQuangRiver,
      ...songRacImgs,
      ...saolaImgs,
      ...natureHaTinhImgs,
      ...hoanhSon,
    ];
  }

  // Các điểm di tích tâm linh / danh thắng vùng Hồng Lĩnh - Lộc Hà - Hà Tĩnh hoặc bài đơn lẻ thiếu ảnh
  const candidateFiles =
    /(chùa|đền|chân tiên|lộc hà|hồng lĩnh)/i.test(lower)
      ? [
          "File:Nui Hong Linh 2.jpg",
          "File:Nui Hong Linh 3.jpg",
          "File:Nui Hong Linh 4.jpg",
          "File:Núi Hồng Lĩnh, nhìn từ xã Vượng Lộc, huyện Can Lộc, tỉnh Hà Tĩnh.jpg",
          "File:Hà Tĩnh Province scenery.jpg",
        ]
      : [
          "File:Hà Tĩnh Province scenery.jpg",
          "File:Hoàng hôn nhìn núi Tràm Mây 3.jpg",
          "File:Dãy núi Hoành Sơn, nhìn từ Hà Tĩnh.JPG",
          "File:Sông La, đoạn qua Đức Thọ, Hà Tĩnh.JPG",
          "File:Sông Lam, đoạn qua Nghi Xuân, Hà Tĩnh.JPG",
        ];

  const batches = await Promise.all(
    candidateFiles.map((f) => fetchCommonsFile(f, subjectPhrases, ctx))
  );
  return batches.flat().map((item) => ({
    ...item,
    caption: `${item.caption} (Cảnh quan ${ctx.district}, Hà Tĩnh liên quan tới ${ctx.titleVi})`.slice(0, 140),
    alt: `${ctx.titleVi} — cảnh quan ${ctx.district}, Hà Tĩnh`,
    score: 55,
    directMatch: false,
  }));
}

/**
 * Thu thập, chấm điểm ngữ cảnh và chuẩn hóa 3–8 ảnh miễn phí bản quyền cho một bài di sản.
 */
export async function resolveContextualHeritageGallery(
  ctx: ArticleImageContext
): Promise<HeritageGalleryImage[]> {
  const wikidata = await fetchWikidataCommonsMetadata(ctx.wikibaseItem);

  const subjectTitles = [
    ctx.titleVi,
    ctx.wikiTitleVi ?? "",
    ctx.titleEn ?? "",
    wikidata.commonsCategory ?? "",
  ].filter(Boolean);
  const subjectPhrases = buildSubjectMatchPhrases(subjectTitles);
  const paragraphAnchors = extractParagraphAnchors(ctx);
  const districtCat = mapDistrictCommonsCategory(ctx.district);

  const wikiTitleVariants = new Set<string>([
    ctx.wikiTitleVi || ctx.titleVi,
  ]);
  if (/thiên cầm/i.test(ctx.titleVi)) {
    wikiTitleVariants.add("Bãi biển Thiên Cầm");
  }

  const [
    viArticleBatches,
    enArticleImgs,
    categoryImgs,
    wikidataP18Imgs,
    commonsViImgs,
    commonsEnImgs,
    openverseImgs,
    districtSceneryImgs,
  ] = await Promise.all([
    Promise.all(
      Array.from(wikiTitleVariants).map((t) =>
        fetchWikipediaImages("vi", t, subjectPhrases, ctx)
      )
    ),
    fetchWikipediaImages("en", ctx.titleEn, subjectPhrases, ctx),
    fetchCommonsCategory(wikidata.commonsCategory, subjectPhrases, ctx, 20, true),
    fetchCommonsFile(wikidata.wikidataImageFile, subjectPhrases, ctx),
    fetchCommonsSearch(ctx.wikiTitleVi || ctx.titleVi, subjectPhrases, ctx, 16),
    ctx.titleEn && ctx.titleEn !== ctx.wikiTitleVi
      ? fetchCommonsSearch(ctx.titleEn, subjectPhrases, ctx, 12)
      : Promise.resolve([]),
    fetchOpenverseImages(subjectPhrases, ctx),
    fetchCommonsCategory(districtCat, subjectPhrases, ctx, 16, false),
  ]);
  const viArticleImgs = viArticleBatches.flat();

  const candidates: RawImageCandidate[] = [];

  if (ctx.viThumb && isCleanPhotoCandidate(ctx.titleVi, ctx.viThumb)) {
    candidates.push({
      url: ctx.viThumb.split("?")[0],
      caption: `Hình ảnh đại diện ${ctx.titleVi}`,
      alt: ctx.titleVi,
      attribution: "Wikipedia Tiếng Việt (CC BY-SA)",
      license: "CC BY-SA",
      source: "Wikipedia Tiếng Việt",
      score: 120,
      directMatch: true,
    });
  }

  if (ctx.enThumb && isCleanPhotoCandidate(ctx.titleVi, ctx.enThumb)) {
    candidates.push({
      url: ctx.enThumb.split("?")[0],
      caption: `${ctx.titleVi} (tư liệu Wikipedia)`,
      alt: ctx.titleVi,
      attribution: "Wikipedia / Wikimedia Commons (CC BY-SA)",
      license: "CC BY-SA",
      source: "Wikipedia English",
      score: 110,
      directMatch: true,
    });
  }

  for (const existing of ctx.existingGallery ?? []) {
    if (!isCleanPhotoCandidate(existing.caption || ctx.titleVi, existing.url)) {
      continue;
    }
    const haystack = normalizeImageSearchText(
      `${existing.caption} ${existing.alt ?? ""} ${existing.url}`
    );
    const hits = subjectPhrases.filter((p) => haystack.includes(p)).length;
    candidates.push({
      url: existing.url.split("?")[0],
      caption: existing.caption || ctx.titleVi,
      alt: existing.alt || `${ctx.titleVi} — ${existing.caption || "Di sản Hà Tĩnh"}`,
      attribution: existing.attribution || "Wikimedia Commons (CC BY-SA)",
      license: existing.license || "CC BY-SA",
      source: existing.source || "Wikimedia Commons",
      score: hits > 0 ? 105 : 75,
      directMatch: hits > 0,
    });
  }

  candidates.push(
    ...categoryImgs,
    ...wikidataP18Imgs,
    ...viArticleImgs,
    ...enArticleImgs,
    ...commonsViImgs,
    ...commonsEnImgs,
    ...openverseImgs
  );

  // Chỉ bổ sung ảnh cảnh quan/sinh thái cùng vùng Hà Tĩnh khi số ảnh trực tiếp chưa đạt ngưỡng tối thiểu 4 ảnh
  const uniqueDirectUrls = new Set(
    candidates.filter((c) => c.directMatch).map((c) => c.url)
  );
  if (uniqueDirectUrls.size < MIN_TARGET_GALLERY_IMAGES + 1) {
    const thematicImgs = await fetchThematicHaTinhScenery(ctx, subjectPhrases);
    candidates.push(...thematicImgs, ...districtSceneryImgs);
    const stockScenery = await fetchOptionalStockSceneryImages(ctx);
    candidates.push(...stockScenery);
  }

  // Cộng điểm thưởng cho ảnh khớp với từng đoạn/ý cụ thể trong nội dung bài (tượng đài, nhà thờ, sông núi xung quanh...)
  if (paragraphAnchors.length > 0) {
    for (const c of candidates) {
      const metaNorm = normalizeImageSearchText(`${c.caption} ${c.alt} ${c.url}`);
      const matchedAnchors = paragraphAnchors.filter((a) =>
        metaNorm.includes(a)
      ).length;
      if (matchedAnchors > 0) {
        c.score += Math.min(matchedAnchors * 18, 54);
      }
    }
  }

  // Deduplicate & sort by relevance score desc
  const deduped = new Map<string, RawImageCandidate>();
  for (const c of candidates) {
    const prev = deduped.get(c.url);
    if (!prev || c.score > prev.score) {
      deduped.set(c.url, c);
    }
  }

  const ranked = Array.from(deduped.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_GALLERY_IMAGES + 4);

  const selectedList = ctx.verifyHttp === false ? ranked : [];
  if (ctx.verifyHttp !== false) {
    const checks = await Promise.all(
      ranked.map(async (item) => ({
        item,
        ok: await checkSingleImageUrl(item.url),
      }))
    );
    for (const c of checks) {
      if (c.ok) selectedList.push(c.item);
    }
  }

  return selectedList.slice(0, MAX_GALLERY_IMAGES).map((img) => ({
    url: img.url,
    caption: img.caption,
    alt: img.alt,
    attribution: img.attribution,
    license: img.license,
    source: img.source,
  }));
}
