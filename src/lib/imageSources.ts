import type { HeritageCategory, HeritageGalleryImage } from "@/models/HeritageItem";
import {
  classifyLicense,
  deriveOriginalSourceUrl,
  type ImageLicenseType,
  type ImagePermissionStatus,
} from "@/lib/imageLicense";
import { findPriorityProfile } from "@/data/priorityLocations";

export const MIN_TARGET_GALLERY_IMAGES = 3;
export const MAX_GALLERY_IMAGES = 8;

export interface RawImageCandidate {
  url: string;
  locationName: string;
  caption: string;
  description: string;
  alt: string;
  author: string;
  attribution: string;
  license: ImageLicenseType;
  licenseUrl: string;
  permission: ImagePermissionStatus;
  verified: boolean;
  source: string;
  originalUrl: string;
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
  excludeUrls?: Iterable<string>;
  verifyHttp?: boolean;
}

export function stripInjectedCaptionSuffix(caption: string): string {
  return (caption || "")
    .replace(
      /\s*\((?:cảnh quan|tư liệu)[^)]*(?:liên quan tới|hà tĩnh)[^)]*\)\s*/gi,
      " "
    )
    .replace(/\s+/g, " ")
    .trim();
}

export function canonicalImageKey(url: string): string {
  const clean = (url || "").split("?")[0].trim();
  if (!clean) return "";
  const filePart = clean.split("/").pop() || clean;
  try {
    return decodeURIComponent(filePart)
      .replace(/^\d+px-/i, "")
      .replace(/\s+/g, "_")
      .toLowerCase();
  } catch {
    return filePart.replace(/^\d+px-/i, "").toLowerCase();
  }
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
  "lanh",
  "dao",
  "phong",
  "trao",
  "tiem",
  "nang",
  "phat",
  "trien",
  "van",
  "nghien",
  "cuu",
  "site",
  "memorial",
  "relic",
]);

export function buildSubjectMatchPhrases(rawTitles: string[]): string[] {
  const phrases = new Set<string>();
  for (const rawTitle of rawTitles) {
    if (!rawTitle) continue;
    const primaryTitle = rawTitle.split(/\s+[-–:]\s+/)[0] || rawTitle;
    const clean = normalizeImageSearchText(
      primaryTitle.replace(/^Category:/i, "").replace(/\([^)]*\)/g, " ")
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
  "sailing_tower",
  "sailing tower",
  "nhà_văn_hóa",
  "nha_van_hoa",
  "thành_phố_hà_tĩnh",
  "thanh_pho_ha_tinh",
  "ha_tinh_city",
  "ha_tinh_view",
  "cang_vung_ang",
  "vung_ang",
  "survdrill",
  "12a_nr",
  "asian_highway",
  "quốc_lộ",
  "quoc_lo",
  "nghĩa_trang_liệt_sĩ",
  "nghia_trang_liet_si",
  "maritime_bank",
  "công_viên_lý_tự_trọng",
  "cong_vien_ly_tu_trong",
  "đồng_khởi",
  "dong_khoi",
  "pasteur",
  "saigon",
  "sài_gòn",
  "sai_gon",
  "phan_thiết",
  "phan_thiet",
  "bình_thuận",
  "binh_thuan",
  "hải_dương",
  "hai_duong",
  "kim_sơn",
  "kim_son",
  "ninh_bình",
  "ninh_binh",
  "resident_representative",
  "credentials",
  "quảng_ngãi",
  "quang_ngai",
  "mộ_đức",
  "mo_duc",
  "bầu_súng",
  "bau_sung",
  "bến_thóc",
  "ben_thoc",
  "hát_bài_chòi",
  "hat_bai_choi",
  "phongnhatourism",
  "trangan",
  "thiên_đường",
  "ha_long",
  "bai_but",
  "cho_noi",
  "cu_lao",
  "dien_thai_hoa",
  "mũi_nai",
  "mui_nai",
  "khuê_văn_các",
  "khue_van_cac",
  "pagode_de_la_litterature",
  "duong ha huy tap",
  "phố_",
  "street_",
  "hcmvn",
  "ho chi minh city",
  "thành phố hồ chí minh",
  "bao tang my thuat",
  "museum of fine arts",
  "pho chi lang",
  "nga ba pho",
  "day phong hoc",
  "ha tinh province scenery",
  "nui tram may",
  "hoang hon nhin nui tram may",
  "318196",
  "318197",
  "318199",
  "318200",
  "318201",
  "318202",
  "skull",
  "horns",
  "hooves",
  "skeleton",
  "taxidermy",
  "mwnh",
  "thuong_ngon_ho_ngan_truoi_(16)",
  "thuong_ngon_ho_ngan_truoi_(28)",
  "thuong_ngon_ho_ngan_truoi_(1)",
  "iaea",
  "yukiya_amano",
  "michael_adipo",
  "oyugi",
  "01410640",
  "01311686",
  "01611365",
  "01611372",
  "0111485",
  "01114842",
  "8134424542",
  "12220135774",
  "15203392717",
  "15389565672",
  "15157344099",
  "35068899@n03",
  "chua_mot_cot",
  "chuamotcot",
  "quan_thanh",
  "la_son_phu_tu_street",
  "can-ban-nha",
  "ban-nha-mat-pho",
  "shell_gas",
];

const NORMALIZED_BLOCKED_PHRASES = [
  "nghia trang liet si",
  "cong an huyen",
  "benh vien",
  "truong thpt",
  "truong thcs",
  "truong tieu hoc",
  "cong vien ly tu trong",
  "hai duong",
  "dong khoi",
  "phan thiet",
  "binh thuan",
  "hcmvn",
  "ho chi minh city",
  "thanh pho ho chi minh",
  "bao tang my thuat",
  "museum of fine arts",
  "pho chi lang",
  "nga ba pho",
  "day phong hoc",
  "sailing tower",
  "nha van hoa thanh pho ha tinh",
  "cang vung ang",
  "survdrill",
  "asian highway",
  "maritime bank",
  "resident representative",
  "ha tinh province scenery",
  "nui tram may",
  "saola skull",
  "saola horns",
  "thuong ngon ho ngan truoi 16",
  "thuong ngon ho ngan truoi 28",
  "iaea imagebank",
  "yukiya amano",
  "chua mot cot",
  "quan thanh temple",
  "la son phu tu street",
  "can ban nha",
  "ban nha mat pho",
  "shell gas station",
];

function safeDecodeUrl(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function isCleanPhotoCandidate(
  fileTitle: string,
  imageUrl: string,
  width?: number
): boolean {
  const cleanUrl = imageUrl.split("?")[0];
  if (!cleanUrl) return false;
  if (cleanUrl.startsWith("/api/media/")) {
    return true;
  }
  if (!/\.(jpg|jpeg|png|webp)$/i.test(cleanUrl)) {
    return false;
  }
  if (typeof width === "number" && width > 0 && width < 400) {
    return false;
  }
  const decodedUrl = safeDecodeUrl(cleanUrl);
  const rawCombined = `${fileTitle} ${decodedUrl}`.toLowerCase();
  const spaceCombined = rawCombined.replace(/_/g, " ");
  if (
    BLOCKED_PHOTO_PATTERNS.some(
      (pat) => rawCombined.includes(pat) || spaceCombined.includes(pat)
    )
  ) {
    return false;
  }
  const asciiNorm = normalizeImageSearchText(`${fileTitle} ${decodedUrl}`);
  return !NORMALIZED_BLOCKED_PHRASES.some((phrase) =>
    asciiNorm.includes(phrase)
  );
}

export function isValidSubjectForArticle(
  ctx: { slug?: string; titleVi?: string },
  metaText: string,
  imageUrl: string
): boolean {
  if (!isCleanPhotoCandidate(metaText, imageUrl)) return false;
  const profile = findPriorityProfile(ctx.slug, ctx.titleVi);
  if (!profile) return true;

  const decodedUrl = safeDecodeUrl(imageUrl);
  const combinedNorm = normalizeImageSearchText(`${metaText} ${decodedUrl}`);
  if (
    profile.forbiddenTerms.some((term) =>
      combinedNorm.includes(normalizeImageSearchText(term))
    )
  ) {
    return false;
  }

  // Ảnh upload thủ công nội bộ theo địa điểm đã qua kiểm duyệt quản trị
  if (imageUrl.startsWith("/api/media/")) return true;

  return profile.mustContainAny.some((kw) =>
    combinedNorm.includes(normalizeImageSearchText(kw))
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
    const classified = classifyLicense(
      stripImageHtml(info?.extmetadata?.LicenseShortName?.value ?? "CC BY-SA") ||
        "CC BY-SA",
      imageUrl
    );
    if (!classified.verifiedByRule) continue;

    const artist =
      stripImageHtml(
        info?.extmetadata?.Artist?.value ?? "Wikimedia Contributor"
      ) || "Wikimedia Contributor";

    const cleanName = pageTitle
      .replace(/^(File|Tập tin):/i, "")
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/_/g, " ")
      .trim();

    if (!isValidSubjectForArticle(ctx, `${cleanName} ${desc}`, imageUrl)) {
      continue;
    }

    // Các ảnh sinh vật/sinh cảnh nghiên cứu tại Hà Tĩnh chỉ dùng đúng cho Vườn quốc gia Vũ Quang
    const isNatureResearchPhoto =
      /(pelodiscus|amolops|kurixalus|leptobrachium|quasipaa|xenophrys|pseudoryx|saola)/i.test(
        `${cleanName} ${desc}`
      );
    const isVuQuangSubject = /vũ quang/i.test(
      `${ctx.titleVi} ${ctx.wikiTitleVi ?? ""}`
    );
    if (isNatureResearchPhoto && !isVuQuangSubject) {
      continue;
    }

    const haystack = normalizeImageSearchText(`${pageTitle} ${desc}`);
    const phraseHits = subjectPhrases.filter((p) => haystack.includes(p)).length;
    const isDirectMatch = trustDirectCategory || phraseHits > 0;

    if (!isDirectMatch) {
      continue;
    }

    const baseScore = 100 + phraseHits * 15;
    const resBonus = typeof width === "number" && width >= 800 ? 15 : 0;

    const displayCaption = desc
      ? desc.slice(0, 130)
      : cleanName.slice(0, 130);
    const altText = cleanName.slice(0, 140);

    results.push({
      url: imageUrl,
      locationName: ctx.titleVi,
      caption: displayCaption,
      description: desc || displayCaption,
      alt: altText,
      author: artist,
      attribution: `${artist} (${classified.license}) — ${sourceLabel}`,
      license: classified.license,
      licenseUrl: classified.licenseUrl,
      permission: classified.permission,
      verified: true,
      source: sourceLabel,
      originalUrl: deriveOriginalSourceUrl(imageUrl),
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
 * Tìm kiếm mở rộng theo bộ từ khóa cụm chính xác trên Wikimedia Commons (không giới hạn intitle).
 */
async function fetchCommonsExactKeywordSearch(
  ctx: ArticleImageContext,
  subjectPhrases: string[]
): Promise<RawImageCandidate[]> {
  const profile = findPriorityProfile(ctx.slug, ctx.titleVi);
  const queries = profile
    ? profile.keywords.slice(0, 4).map((k) => `"${k}"`)
    : [`"${(ctx.wikiTitleVi || ctx.titleVi).replace(/\([^)]*\)/g, "").trim()}"`];

  const batches = await Promise.all(
    queries.map(async (q) => {
      const params = new URLSearchParams({
        action: "query",
        format: "json",
        generator: "search",
        gsrnamespace: "6",
        gsrsearch: q,
        gsrlimit: "8",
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
            signal: AbortSignal.timeout(2600),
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
    })
  );

  return batches.flat();
}

/**
 * Nguồn mở Openverse (Flickr CC, Wikimedia, WordPress Photo Directory, Smithsonian...).
 * Hỗ trợ đầy đủ CC0, PDM, CC BY, CC BY-SA, CC BY-NC, CC BY-ND, CC BY-NC-SA, CC BY-NC-ND cho mục đích học thuật phi thương mại.
 */
async function fetchOpenverseImages(
  subjectPhrases: string[],
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  const profile = findPriorityProfile(ctx.slug, ctx.titleVi);
  const cleanTitle = (ctx.wikiTitleVi || ctx.titleVi)
    .replace(/\([^)]*\)/g, "")
    .trim();
  const isVuQuang = /vũ quang/i.test(`${ctx.titleVi} ${ctx.wikiTitleVi ?? ""}`);
  const queries = isVuQuang
    ? [
        "Thuong ngon Ho Ngan Truoi",
        "Trachypithecus hatinhensis",
        "Nomascus siki",
        "Lophura nycthemera",
      ]
    : profile
    ? profile.keywords.slice(0, 4)
    : [`${cleanTitle} Ha Tinh`, cleanTitle];

  const results: RawImageCandidate[] = [];

  await Promise.all(
    queries.map(async (q) => {
      const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(
        q
      )}&license=cc0,pdm,by,by-sa,by-nc,by-nd,by-nc-sa,by-nc-nd&page_size=10`;
      try {
        const res = await fetch(url, {
          headers: {
            "User-Agent":
              "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
          },
          signal: AbortSignal.timeout(2800),
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          results?: Array<{
            url?: string;
            foreign_landing_url?: string;
            title?: string;
            creator?: string;
            license?: string;
            license_version?: string;
            license_url?: string;
            source?: string;
            width?: number;
            height?: number;
            tags?: Array<{ name?: string }>;
          }>;
        };
        for (const item of data.results ?? []) {
          const imgUrl = (item.url ?? "").split("?")[0];
          const title = item.title ?? "";
          const tagNames = (item.tags ?? []).map((t) => t.name ?? "").join(" ");
          if (!isValidSubjectForArticle(ctx, `${title} ${tagNames}`, imgUrl)) {
            continue;
          }
          const norm = normalizeImageSearchText(`${title} ${tagNames}`);
          const hasHaTinh =
            norm.includes("ha tinh") ||
            norm.includes("ngan truoi") ||
            Boolean(profile);
          const isSpecificVuQuangMatch =
            isVuQuang &&
            /(ngan truoi|hatinhensis|nomascus siki|lophura nycthemera|pseudoryx)/.test(
              norm
            );
          const matchesSubject = subjectPhrases.some((p) => norm.includes(p));
          if (!isSpecificVuQuangMatch && (!hasHaTinh || !matchesSubject)) {
            continue;
          }

          const licenseRaw = item.license
            ? `${item.license.toUpperCase()} ${item.license_version ?? ""}`.trim()
            : "";
          const classified = classifyLicense(licenseRaw, imgUrl);
          if (!classified.verifiedByRule) continue;

          const author = item.creator || "Openverse Contributor";
          results.push({
            url: imgUrl,
            locationName: ctx.titleVi,
            caption: title ? title.slice(0, 130) : ctx.titleVi,
            description: title || `Tư liệu ${ctx.titleVi} từ Openverse`,
            alt: (title || ctx.titleVi).slice(0, 140),
            author,
            attribution: `${author} (${classified.license}) — Openverse / ${item.source || "Open Archive"}`,
            license: classified.license,
            licenseUrl: item.license_url || classified.licenseUrl,
            permission: classified.permission,
            verified: true,
            source: `Openverse (${item.source || "Open CC"})`,
            originalUrl:
              item.foreign_landing_url || deriveOriginalSourceUrl(imgUrl),
            width: item.width,
            height: item.height,
            score: 95,
            directMatch: true,
          });
        }
      } catch {
        // ignore transient Openverse failure
      }
    })
  );

  return results;
}

/**
 * Kho dữ liệu sinh vật hoang dã mở iNaturalist (CC0 / CC-BY / CC-BY-SA, không cần API key).
 * Chỉ lấy ảnh động vật còn sống ngoài tự nhiên cho Vườn quốc gia / Khu bảo tồn Hà Tĩnh.
 */
async function fetchINaturalistWildlifeImages(
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  if (!/vũ quang/i.test(`${ctx.titleVi} ${ctx.wikiTitleVi ?? ""}`)) {
    return [];
  }
  const taxaQueries: Array<{ q: string; labelVi: string }> = [
    { q: "Trachypithecus hatinhensis", labelVi: "Voọc Hà Tĩnh sống ngoài tự nhiên" },
    { q: "Lophura nycthemera", labelVi: "Gà lôi trắng trong rừng Trường Sơn" },
    { q: "Nomascus siki", labelVi: "Vượn đen má trắng Trường Sơn" },
  ];

  const collected: RawImageCandidate[] = [];
  await Promise.all(
    taxaQueries.map(async ({ q, labelVi }) => {
      try {
        const url = `https://api.inaturalist.org/v1/observations?q=${encodeURIComponent(
          q
        )}&photos=true&license=cc0,cc-by,cc-by-sa&quality_grade=research&per_page=3`;
        const res = await fetch(url, {
          headers: {
            "User-Agent":
              "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
          },
          signal: AbortSignal.timeout(2800),
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          results?: Array<{
            user?: { name?: string; login?: string };
            taxon?: { name?: string };
            photos?: Array<{ url?: string; license_code?: string }>;
          }>;
        };
        for (const obs of data.results ?? []) {
          const photo = obs.photos?.[0];
          const largeUrl = (photo?.url ?? "")
            .replace("/square.", "/large.")
            .split("?")[0];
          if (!largeUrl || !isCleanPhotoCandidate(q, largeUrl)) continue;
          const lic = (photo?.license_code || "CC-BY").toUpperCase();
          const classified = classifyLicense(lic, largeUrl);
          if (!classified.verifiedByRule) continue;
          const author = obs.user?.name || obs.user?.login || "iNaturalist Observer";
          collected.push({
            url: largeUrl,
            locationName: ctx.titleVi,
            caption: `${labelVi} (${obs.taxon?.name || q})`,
            description: `${labelVi} (${obs.taxon?.name || q})`,
            alt: labelVi,
            author,
            attribution: `${author} (${classified.license}) — iNaturalist`,
            license: classified.license,
            licenseUrl: classified.licenseUrl,
            permission: classified.permission,
            verified: true,
            source: "iNaturalist",
            originalUrl: largeUrl,
            score: 112,
            directMatch: true,
          });
        }
      } catch {
        // ignore iNaturalist transient timeout
      }
    })
  );
  return collected;
}

/**
 * Kho đa dạng sinh học toàn cầu GBIF (CC0 / CC-BY, không cần API key).
 * Chỉ lấy quan sát thực địa động vật sống tại Hà Tĩnh (loại trừ mẫu tiêu bản bảo tàng).
 */
async function fetchGbifOpenNatureImages(
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  if (!/vũ quang/i.test(`${ctx.titleVi} ${ctx.wikiTitleVi ?? ""}`)) {
    return [];
  }
  try {
    const url =
      "https://api.gbif.org/v1/occurrence/search?scientificName=Trachypithecus%20hatinhensis&basisOfRecord=HUMAN_OBSERVATION&mediaType=StillImage&limit=4";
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
        species?: string;
        license?: string;
        recordedBy?: string;
        media?: Array<{ identifier?: string }>;
      }>;
    };
    const results: RawImageCandidate[] = [];
    for (const rec of data.results ?? []) {
      const imgUrl = (rec.media?.[0]?.identifier ?? "").split("?")[0];
      if (!imgUrl || !isCleanPhotoCandidate(rec.species || "", imgUrl)) continue;
      const lic = rec.license?.includes("zero")
        ? "CC0"
        : rec.license?.includes("by-nc")
        ? "CC BY-NC 4.0"
        : "CC BY 4.0";
      const classified = classifyLicense(lic, imgUrl);
      const author = rec.recordedBy || "GBIF Contributor";
      results.push({
        url: imgUrl,
        locationName: ctx.titleVi,
        caption: `Voọc Hà Tĩnh (${rec.species || "Trachypithecus hatinhensis"}) quan sát tự nhiên`,
        description: `Voọc Hà Tĩnh (${rec.species || "Trachypithecus hatinhensis"}) quan sát tự nhiên`,
        alt: "Voọc Hà Tĩnh ngoài tự nhiên tại Hà Tĩnh",
        author,
        attribution: `${author} (${classified.license}) — GBIF`,
        license: classified.license,
        licenseUrl: classified.licenseUrl,
        permission: classified.permission,
        verified: true,
        source: "GBIF Open Data",
        originalUrl: imgUrl,
        score: 108,
        directMatch: true,
      });
    }
    return results;
  } catch {
    return [];
  }
}

/**
 * WordPress Photo Directory (100% ảnh CC0 Public Domain miễn phí bản quyền, không cần API key).
 */
async function fetchWordPressPhotoDirectoryImages(
  subjectPhrases: string[],
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  const cleanTitle = (ctx.wikiTitleVi || ctx.titleVi)
    .replace(/\([^)]*\)/g, "")
    .trim();
  try {
    const url = `https://wordpress.org/photos/wp-json/wp/v2/photos?_embed&search=${encodeURIComponent(
      `${cleanTitle} vietnam`
    )}&per_page=6`;
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(2800),
      cache: "no-store",
    });
    if (!res.ok) return [];
    const items = (await res.json()) as Array<{
      content?: { rendered?: string };
      _embedded?: {
        "wp:featuredmedia"?: Array<{ source_url?: string; alt_text?: string }>;
      };
    }>;
    if (!Array.isArray(items)) return [];

    const results: RawImageCandidate[] = [];
    for (const it of items) {
      const media = it._embedded?.["wp:featuredmedia"]?.[0];
      const imgUrl = (media?.source_url ?? "").split("?")[0];
      const desc = stripImageHtml(
        media?.alt_text || it.content?.rendered || ""
      );
      if (!isValidSubjectForArticle(ctx, desc, imgUrl)) continue;
      const norm = normalizeImageSearchText(desc);
      if (
        !norm.includes("ha tinh") &&
        !subjectPhrases.some((p) => norm.includes(p))
      ) {
        continue;
      }
      const classified = classifyLicense("CC0", imgUrl);
      results.push({
        url: imgUrl,
        locationName: ctx.titleVi,
        caption: desc.slice(0, 130) || ctx.titleVi,
        description: desc || ctx.titleVi,
        alt: desc.slice(0, 140) || ctx.titleVi,
        author: "WordPress Photo Directory Contributor",
        attribution: "WordPress Photo Directory (CC0 Public Domain)",
        license: classified.license,
        licenseUrl: classified.licenseUrl,
        permission: classified.permission,
        verified: true,
        source: "WordPress Photo Directory",
        originalUrl: imgUrl,
        score: 88,
        directMatch: true,
      });
    }
    return results;
  } catch {
    return [];
  }
}

/**
 * Tìm ứng viên chờ xác minh từ Nhóm 1/Nhóm 2/Nhóm 3 (chỉ dùng cho giao diện Quản trị viên xem xét duyệt,
 * KHÔNG bao giờ tự động đưa vào thư viện công khai).
 */
export async function searchAdminImageCandidates(
  ctx: ArticleImageContext
): Promise<RawImageCandidate[]> {
  const profile = findPriorityProfile(ctx.slug, ctx.titleVi);
  const subjectTitles = [
    ctx.titleVi,
    ctx.wikiTitleVi ?? "",
    ctx.titleEn ?? "",
    ...(profile?.aliases ?? []),
  ].filter(Boolean);
  const subjectPhrases = buildSubjectMatchPhrases(subjectTitles);

  const collected: RawImageCandidate[] = [];

  const [commonsExact, openverseImgs] = await Promise.all([
    fetchCommonsExactKeywordSearch(ctx, subjectPhrases),
    fetchOpenverseImages(subjectPhrases, ctx),
  ]);
  collected.push(...commonsExact, ...openverseImgs);

  // Flickr Public Feed (cần kiểm duyệt thủ công vì mặc định Flickr feed có thể là All Rights Reserved)
  const flickrTag = (profile?.keywords[0] || ctx.titleVi).slice(0, 60);
  try {
    const fRes = await fetch(
      `https://www.flickr.com/services/feeds/photos_public.gne?format=json&nojsoncallback=1&tags=${encodeURIComponent(
        flickrTag
      )}`,
      {
        headers: { "User-Agent": "HaTinhHeritageApp/1.0" },
        signal: AbortSignal.timeout(2800),
        cache: "no-store",
      }
    );
    if (fRes.ok) {
      const fData = (await fRes.json()) as {
        items?: Array<{
          title?: string;
          link?: string;
          author?: string;
          media?: { m?: string };
        }>;
      };
      for (const item of (fData.items ?? []).slice(0, 6)) {
        const thumbUrl = item.media?.m?.replace("_m.", "_b.") || "";
        const title = item.title || "";
        if (!thumbUrl || !isValidSubjectForArticle(ctx, title, thumbUrl)) continue;
        collected.push({
          url: thumbUrl,
          locationName: ctx.titleVi,
          caption: title || ctx.titleVi,
          description: `${title || ctx.titleVi} — Cần kiểm tra giấy phép trực tiếp trên trang nguồn Flickr`,
          alt: title || ctx.titleVi,
          author: item.author || "Flickr Contributor (Cần xác minh)",
          attribution: `${item.author || "Flickr"} (Chưa xác minh giấy phép)`,
          license: "Unverified",
          licenseUrl: "",
          permission: "pending-verification",
          verified: false,
          source: "Flickr",
          originalUrl: item.link || thumbUrl,
          score: 70,
          directMatch: true,
        });
      }
    }
  } catch {
    // ignore transient Flickr failure
  }

  // Nhóm 2 tùy chọn (Pixabay / Pexels / Unsplash nếu có API key trong env): chỉ dùng khi khớp tên địa điểm
  const pixabayKey = process.env.PIXABAY_API_KEY;
  if (pixabayKey) {
    try {
      const pRes = await fetch(
        `https://pixabay.com/api/?key=${encodeURIComponent(pixabayKey)}&q=${encodeURIComponent(
          profile?.keywords[1] || `${ctx.titleVi} Ha Tinh`
        )}&image_type=photo&per_page=5`,
        { signal: AbortSignal.timeout(2600), cache: "no-store" }
      );
      if (pRes.ok) {
        const pData = (await pRes.json()) as {
          hits?: Array<{
            webformatURL?: string;
            pageURL?: string;
            tags?: string;
            user?: string;
            imageWidth?: number;
            imageHeight?: number;
          }>;
        };
        for (const h of pData.hits ?? []) {
          if (!h.webformatURL || !isValidSubjectForArticle(ctx, h.tags || "", h.webformatURL)) continue;
          const classified = classifyLicense("Pixabay License", h.webformatURL);
          collected.push({
            url: h.webformatURL,
            locationName: ctx.titleVi,
            caption: h.tags || ctx.titleVi,
            description: h.tags || ctx.titleVi,
            alt: h.tags || ctx.titleVi,
            author: h.user || "Pixabay Contributor",
            attribution: `${h.user || "Pixabay"} (Pixabay License)`,
            license: classified.license,
            licenseUrl: classified.licenseUrl,
            permission: "pending-verification",
            verified: false,
            source: "Pixabay",
            originalUrl: h.pageURL || h.webformatURL,
            width: h.imageWidth,
            height: h.imageHeight,
            score: 65,
            directMatch: true,
          });
        }
      }
    } catch {
      // ignore Pixabay failure
    }
  }

  const dedup = new Map<string, RawImageCandidate>();
  for (const c of collected) {
    const k = canonicalImageKey(c.url);
    if (!k || dedup.has(k)) continue;
    dedup.set(k, c);
  }
  return Array.from(dedup.values()).slice(0, 12);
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

/**
 * Chỉ bổ sung ảnh toàn cảnh Vườn quốc gia Vũ Quang – Hồ Ngàn Trươi & động vật sống tự nhiên
 * cho chính Vườn quốc gia Vũ Quang (không dùng ảnh sọ/sừng săn bắn hay chèn sang bài khác).
 */
async function fetchThematicHaTinhScenery(
  ctx: ArticleImageContext,
  subjectPhrases: string[]
): Promise<RawImageCandidate[]> {
  const lower = `${ctx.titleVi} ${ctx.wikiTitleVi ?? ""}`.toLowerCase();

  if (lower.includes("vũ quang")) {
    const [
      nganTruoi5,
      nganTruoi38,
      nganTruoi22,
      vuQuangRiver,
      saolaWild,
      voocHaTinh,
      vuonMaTrang,
      gaLoiTrang,
      iNatImgs,
      gbifImgs,
    ] = await Promise.all([
      fetchCommonsFile("File:Thuong ngon Ho Ngan Truoi (5).jpg", subjectPhrases, ctx),
      fetchCommonsFile("File:Thuong ngon Ho Ngan Truoi (38).jpg", subjectPhrases, ctx),
      fetchCommonsFile("File:Thuong ngon Ho Ngan Truoi (22).jpg", subjectPhrases, ctx),
      fetchCommonsFile("File:Sông Ngàn Sâu, đoạn qua Vũ Quang, Hà Tĩnh.JPG", subjectPhrases, ctx),
      fetchCommonsFile("File:Pseudoryx nghetinhensis.PNG", subjectPhrases, ctx),
      fetchCommonsFile("File:Trachypithecus hatinhensis 64485672.jpg", subjectPhrases, ctx),
      fetchCommonsFile("File:Nomascus siki (subadult).jpg", subjectPhrases, ctx),
      fetchCommonsFile("File:Lophura nycthemera, Exiandong reserve, Fujian 1.jpg", subjectPhrases, ctx),
      fetchINaturalistWildlifeImages(ctx),
      fetchGbifOpenNatureImages(ctx),
    ]);

    const boost = (
      arr: RawImageCandidate[],
      score: number,
      caption: string
    ) =>
      arr.map((item) => ({
        ...item,
        caption,
        alt: caption,
        score,
        directMatch: true,
      }));

    return [
      ...boost(
        nganTruoi5,
        165,
        "Toàn cảnh Thượng nguồn Hồ chứa nước Ngàn Trươi trong Vườn quốc gia Vũ Quang"
      ),
      ...boost(
        nganTruoi38,
        160,
        "Cảnh quan rừng nguyên sinh và khe suối Vườn quốc gia Vũ Quang"
      ),
      ...boost(
        vuQuangRiver,
        155,
        "Sông Ngàn Sâu chảy qua vùng rừng núi Vườn quốc gia Vũ Quang, Hà Tĩnh"
      ),
      ...boost(
        nganTruoi22,
        150,
        "Nguồn nước xanh ngọc vùng thượng nguồn Hồ Ngàn Trươi — Vườn quốc gia Vũ Quang"
      ),
      ...boost(
        saolaWild,
        140,
        "Sao la (Pseudoryx nghetinhensis) còn sống ngoài tự nhiên — loài thú quý hiếm được phát hiện tại Vũ Quang"
      ),
      ...boost(
        voocHaTinh,
        135,
        "Voọc Hà Tĩnh (Trachypithecus hatinhensis) sinh sống trên tán rừng Trường Sơn"
      ),
      ...boost(
        vuonMaTrang,
        130,
        "Vượn đen má trắng Trường Sơn (Nomascus siki) trong môi trường sống tự nhiên"
      ),
      ...boost(
        gaLoiTrang,
        125,
        "Gà lôi trắng (Lophura nycthemera) — loài chim quý đặc trưng của rừng Vũ Quang"
      ),
      ...iNatImgs,
      ...gbifImgs,
    ];
  }

  return [];
}

/**
 * Thu thập, chấm điểm ngữ cảnh và chuẩn hóa 3–8 ảnh miễn phí bản quyền cho một bài di sản.
 */
export async function resolveContextualHeritageGallery(
  ctx: ArticleImageContext
): Promise<HeritageGalleryImage[]> {
  const wikidata = await fetchWikidataCommonsMetadata(ctx.wikibaseItem);
  const priorityProfile = findPriorityProfile(ctx.slug, ctx.titleVi);

  const subjectTitles = [
    ctx.titleVi,
    ctx.wikiTitleVi ?? "",
    ctx.titleEn ?? "",
    wikidata.commonsCategory ?? "",
    ...(priorityProfile?.aliases ?? []),
  ].filter(Boolean);
  const subjectPhrases = buildSubjectMatchPhrases(subjectTitles);
  const paragraphAnchors = extractParagraphAnchors(ctx);
  const excludeKeySet = new Set(
    Array.from(ctx.excludeUrls ?? [])
      .map((u) => canonicalImageKey(u))
      .filter(Boolean)
  );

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
    commonsExactImgs,
    openverseImgs,
    wpPhotoImgs,
    iNatWildlifeImgs,
    gbifImgs,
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
    fetchCommonsExactKeywordSearch(ctx, subjectPhrases),
    fetchOpenverseImages(subjectPhrases, ctx),
    fetchWordPressPhotoDirectoryImages(subjectPhrases, ctx),
    fetchINaturalistWildlifeImages(ctx),
    fetchGbifOpenNatureImages(ctx),
  ]);
  const viArticleImgs = viArticleBatches.flat();

  const candidates: RawImageCandidate[] = [];

  if (ctx.viThumb && isValidSubjectForArticle(ctx, ctx.titleVi, ctx.viThumb)) {
    const cleanThumb = ctx.viThumb.split("?")[0];
    const classified = classifyLicense("CC BY-SA", cleanThumb);
    candidates.push({
      url: cleanThumb,
      locationName: ctx.titleVi,
      caption: `Hình ảnh đại diện ${ctx.titleVi}`,
      description: `Hình ảnh đại diện ${ctx.titleVi}`,
      alt: ctx.titleVi,
      author: "Wikipedia Tiếng Việt Contributor",
      attribution: "Wikipedia Tiếng Việt (CC BY-SA)",
      license: classified.license,
      licenseUrl: classified.licenseUrl,
      permission: classified.permission,
      verified: true,
      source: "Wikipedia Tiếng Việt",
      originalUrl: deriveOriginalSourceUrl(cleanThumb),
      score: 120,
      directMatch: true,
    });
  }

  if (ctx.enThumb && isValidSubjectForArticle(ctx, ctx.titleVi, ctx.enThumb)) {
    const cleanThumb = ctx.enThumb.split("?")[0];
    const classified = classifyLicense("CC BY-SA", cleanThumb);
    candidates.push({
      url: cleanThumb,
      locationName: ctx.titleVi,
      caption: `${ctx.titleVi} (tư liệu Wikipedia)`,
      description: `${ctx.titleVi} (tư liệu Wikipedia)`,
      alt: ctx.titleVi,
      author: "Wikipedia / Wikimedia Commons Contributor",
      attribution: "Wikipedia / Wikimedia Commons (CC BY-SA)",
      license: classified.license,
      licenseUrl: classified.licenseUrl,
      permission: classified.permission,
      verified: true,
      source: "Wikipedia English",
      originalUrl: deriveOriginalSourceUrl(cleanThumb),
      score: 110,
      directMatch: true,
    });
  }

  for (const existing of ctx.existingGallery ?? []) {
    const cleanExistingCaption = stripInjectedCaptionSuffix(
      existing.caption || ""
    );
    if (!isValidSubjectForArticle(ctx, cleanExistingCaption, existing.url)) {
      continue;
    }
    const cleanUrl = existing.url.split("?")[0];
    const classified = classifyLicense(
      existing.license || existing.attribution,
      cleanUrl
    );
    if (!classified.verifiedByRule && !existing.uploadedManually) {
      continue;
    }
    const key = canonicalImageKey(cleanUrl);
    const haystack = normalizeImageSearchText(`${cleanExistingCaption} ${key}`);
    const hits = subjectPhrases.filter((p) => haystack.includes(p)).length;
    if (hits === 0 && !existing.uploadedManually) {
      continue;
    }
    candidates.push({
      url: cleanUrl,
      locationName: existing.locationName || ctx.titleVi,
      caption: cleanExistingCaption || ctx.titleVi,
      description: existing.description || cleanExistingCaption || ctx.titleVi,
      alt: existing.alt || cleanExistingCaption || ctx.titleVi,
      author: existing.author || "Wikimedia Commons Contributor",
      attribution: existing.attribution || `Wikimedia Commons (${classified.license})`,
      license: classified.license,
      licenseUrl: existing.licenseUrl || classified.licenseUrl,
      permission: existing.permission || classified.permission,
      verified: existing.verified !== false,
      source: existing.source || "Wikimedia Commons",
      originalUrl: existing.originalUrl || deriveOriginalSourceUrl(cleanUrl),
      score: existing.uploadedManually ? 160 : 105 + hits * 10,
      directMatch: true,
    });
  }

  candidates.push(
    ...categoryImgs,
    ...wikidataP18Imgs,
    ...viArticleImgs,
    ...enArticleImgs,
    ...commonsViImgs,
    ...commonsEnImgs,
    ...commonsExactImgs,
    ...openverseImgs,
    ...wpPhotoImgs,
    ...iNatWildlifeImgs,
    ...gbifImgs
  );

  // Chỉ bổ sung ảnh chuyên biệt đã kiểm chứng cho chính Vườn quốc gia Vũ Quang nếu còn thiếu ảnh tổng thể/động vật sống
  const uniqueDirectKeys = new Set(
    candidates
      .filter((c) => c.directMatch && !excludeKeySet.has(canonicalImageKey(c.url)))
      .map((c) => canonicalImageKey(c.url))
  );
  if (
    uniqueDirectKeys.size < MAX_GALLERY_IMAGES &&
    /vũ quang/i.test(`${ctx.titleVi} ${ctx.wikiTitleVi ?? ""}`)
  ) {
    const thematicImgs = await fetchThematicHaTinhScenery(ctx, subjectPhrases);
    candidates.push(...thematicImgs);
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

  // Khử trùng theo khóa tên file chuẩn và chỉ công khai ảnh đã kiểm chứng bản quyền
  const deduped = new Map<string, RawImageCandidate>();
  for (const c of candidates) {
    if (!c.directMatch || !c.verified || c.license === "Unverified") continue;
    const key = canonicalImageKey(c.url);
    if (!key || excludeKeySet.has(key)) continue;
    const prev = deduped.get(key);
    if (!prev || c.score > prev.score) {
      deduped.set(key, c);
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
        ok: item.url.startsWith("/api/media/") || (await checkSingleImageUrl(item.url)),
      }))
    );
    for (const c of checks) {
      if (c.ok) selectedList.push(c.item);
    }
  }

  const verifiedAt = new Date();
  return selectedList.slice(0, MAX_GALLERY_IMAGES).map((img) => ({
    locationName: img.locationName || ctx.titleVi,
    url: img.url,
    caption: img.caption,
    description: img.description || img.caption,
    alt: img.alt,
    author: img.author,
    attribution: img.attribution,
    license: img.license,
    licenseUrl: img.licenseUrl,
    permission: img.permission,
    verified: true,
    verifiedAt,
    source: img.source,
    originalUrl: img.originalUrl,
  }));
}
