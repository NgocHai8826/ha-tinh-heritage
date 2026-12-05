import connectDB from "@/lib/mongodb";
import HeritageItem, { type HeritageCategory } from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import { enrichHeritageWithGemini, generateQuizFromContent } from "@/lib/gemini";

/**
 * Các chuyên mục & truy vấn gốc trên Wikipedia Tiếng Việt dùng để
 * hệ thống tự động quét động Danh lam thắng cảnh, Di tích lịch sử và Danh nhân Hà Tĩnh.
 * Không lưu danh sách bài viết dựng sẵn hay dữ liệu ảnh cứng.
 */
const WIKI_DISCOVERY_CATEGORIES = [
  "Thể loại:Di tích tại Hà Tĩnh",
  "Thể loại:Du lịch Hà Tĩnh",
  "Thể loại:Địa danh tại Hà Tĩnh",
  "Thể loại:Người Hà Tĩnh",
];

const WIKI_DISCOVERY_SEARCHES = [
  "di tích lịch sử Hà Tĩnh",
  "danh lam thắng cảnh Hà Tĩnh",
  "khu lưu niệm danh nhân Hà Tĩnh",
  "đền chùa cổ Hà Tĩnh",
  "núi sông hồ thác Hà Tĩnh",
  "anh hùng liệt sĩ quê Hà Tĩnh",
  "khu du lịch sinh thái Hà Tĩnh",
];

const HA_TINH_DISTRICT_COORDS: Array<{
  name: string;
  aliases: string[];
  coords: [number, number];
}> = [
  { name: "Can Lộc", aliases: ["can lộc"], coords: [105.755, 18.458] },
  { name: "Nghi Xuân", aliases: ["nghi xuân", "tiên điền"], coords: [105.768, 18.655] },
  { name: "Đức Thọ", aliases: ["đức thọ", "tùng ảnh", "yên hồ"], coords: [105.621, 18.528] },
  { name: "Hương Sơn", aliases: ["hương sơn", "ngàn phố"], coords: [105.442, 18.492] },
  { name: "Hương Khê", aliases: ["hương khê"], coords: [105.685, 18.182] },
  { name: "Vũ Quang", aliases: ["vũ quang", "ngàn sâu"], coords: [105.435, 18.308] },
  { name: "Cẩm Xuyên", aliases: ["cẩm xuyên", "thiên cầm", "kẻ gỗ"], coords: [105.995, 18.248] },
  { name: "Thạch Hà", aliases: ["thạch hà"], coords: [105.875, 18.382] },
  { name: "Lộc Hà", aliases: ["lộc hà", "cửa sót"], coords: [105.885, 18.468] },
  { name: "Thị xã Kỳ Anh", aliases: ["kỳ anh", "đèo ngang", "hoành sơn"], coords: [106.298, 18.065] },
  { name: "Thị xã Hồng Lĩnh", aliases: ["hồng lĩnh", "ngàn hống"], coords: [105.716, 18.532] },
  { name: "TP. Hà Tĩnh", aliases: ["thành sen", "thành cổ hà tĩnh"], coords: [105.901, 18.342] },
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

function toSlug(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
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

function normalizeSearchText(text: string): string {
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

/**
 * Loại bỏ tuyệt đối mọi chủ thể không phải danh thắng, danh nhân hay di tích lịch sử:
 * - Xã, phường, thị trấn, huyện, thị xã, thành phố, tỉnh, đơn vị hành chính
 * - Trường học, bệnh viện, trạm y tế, UBND, công an, tòa án
 * - Báo chí, tạp chí, đài phát thanh/truyền hình, nhà xuất bản
 * - Giáo phận, giáo xứ, giáo hạt, nhà thờ công giáo
 * - Công ty, khu công nghiệp, bóng đá, cầu đường, sân bay, địa danh tỉnh khác
 */
export function isExcludedTopicTitleOrText(title: string, text: string): boolean {
  const titleLower = title.trim().toLowerCase();
  const combinedLower = `${titleLower} ${text.toLowerCase()}`;

  // Loại theo tiền tố tiêu đề rõ ràng
  if (
    /^(xã|phường|thị trấn|huyện|thị xã|thành phố|tỉnh|làng|thôn|trường|báo|tạp chí|đài|giáo phận|giáo xứ|giáo hạt|tổng giáo phận|nhà thờ chính tòa|nhà thờ giáo xứ|bệnh viện|công an|ủy ban|ubnd|câu lạc bộ|bóng đá|danh sách|bản mẫu|thể loại|hệ thống|công ty|tập đoàn|ngân hàng|sân bay|cảng|quốc lộ|tỉnh lộ|đại hội|bầu cử)\b/i.test(
      titleLower
    )
  ) {
    return true;
  }

  // Các trang tỉnh chung / địa danh ngoài Hà Tĩnh hay bị lẫn tên
  if (
    titleLower === "hà tĩnh" ||
    titleLower === "hà nội" ||
    titleLower === "nghệ an" ||
    titleLower === "chùa hương" ||
    titleLower.startsWith("chùa hà")
  ) {
    return true;
  }

  // Kiểm tra ngữ cảnh hành chính, trường học, báo chí, giáo phận, thể thao trong nội dung
  const excludedBodyPattern =
    /\b(là một xã|là một phường|là một thị trấn|là một huyện|là một thị xã|là một thành phố|là một tỉnh|đơn vị hành chính|xã thuộc huyện|phường thuộc|thị trấn thuộc|huyện thuộc tỉnh|tỉnh lỵ của|là một trường|trường trung học phổ thông|trường trung học cơ sở|trường tiểu học|trường đại học|học viện|bệnh viện đa khoa|cơ quan ngôn luận|là một tờ báo|là tờ báo|tạp chí trực thuộc|đài phát thanh|là một giáo phận|giáo phận công giáo|thuộc tổng giáo phận|giáo xứ trực thuộc|nhà thờ chính tòa|tòa giám mục|câu lạc bộ bóng đá|giải bóng đá|v\.league|kình địch bóng đá|mỹ đức, hà nội|thủ đô hà nội)\b/i;

  if (excludedBodyPattern.test(combinedLower)) {
    return true;
  }

  // Các danh từ tổ chức ngay trong tiêu đề
  if (
    /(trường thpt|trường thcs|trường tiểu học|đại học|cao đẳng|giáo phận|giáo xứ|tạp chí|tờ báo|phát thanh|truyền hình|công ty|xí nghiệp|nhà máy|khu công nghiệp|khu kinh tế|bệnh viện|ngân hàng|câu lạc bộ)/i.test(
      titleLower
    )
  ) {
    return true;
  }

  return false;
}

/**
 * Kiểm tra bài Wikipedia vừa đọc toàn văn có thực sự thuộc 1 trong 3 nhóm:
 * Danh thắng (landmark), Di tích lịch sử (relic), hoặc Danh nhân (celebrity) gắn với Hà Tĩnh không.
 */
function isStrictHaTinhHeritageArticle(title: string, extract: string): boolean {
  if (isExcludedTopicTitleOrText(title, extract)) {
    return false;
  }

  const combined = `${title} ${extract}`.toLowerCase();
  const haTinhSignals =
    /(hà tĩnh|hồng lĩnh|ngàn hống|can lộc|nghi xuân|đức thọ|hương sơn|hương khê|cẩm xuyên|kỳ anh|thạch hà|lộc hà|vũ quang|tiên điền|đồng lộc|thiên cầm|kẻ gỗ|sông la|ngàn phố|ngàn sâu|hoành sơn|đèo ngang)/i;
  if (!haTinhSignals.test(combined)) {
    return false;
  }

  const positiveDomainSignals =
    /(danh lam thắng cảnh|thắng cảnh|di tích lịch sử|di tích quốc gia|di tích văn hóa|di sản|chùa |đền |miếu |lăng |mộ |từ đường|khu lưu niệm|khu tưởng niệm|thành cổ|căn cứ|tượng đài|mộc bản|núi |đỉnh |bãi biển|biển |vườn quốc gia|khu bảo tồn|hồ |thác |suối |đèo |cửa biển|danh nhân|đại thi hào|đại danh y|nhà thơ|nhà văn|nhà cách mạng|anh hùng|liệt sĩ|tổng bí thư|nhà sử học|sĩ phu|chí sĩ|nhà khoa học|tiến sĩ|trạng nguyên|tướng lĩnh)/i;

  return positiveDomainSignals.test(combined);
}

function inferCategoryFromText(title: string, extract: string): HeritageCategory {
  const combined = `${title} ${extract}`.toLowerCase();
  if (
    /(đại thi hào|đại danh y|chí sĩ|nhà cách mạng|anh hùng|liệt sĩ|tổng bí thư|nhà sử học|nhà thơ|nhà văn|nhà khoa học|sĩ phu|sinh năm|mất năm|tướng quân|danh nhân)/i.test(
      combined
    )
  ) {
    return "celebrity";
  }
  if (
    /(di tích|đền |chùa |miếu |lăng |mộ |từ đường|thành cổ|tượng đài|khu lưu niệm|khu tưởng niệm|căn cứ|mộc bản|hoành sơn quan)/i.test(
      combined
    )
  ) {
    return "relic";
  }
  return "landmark";
}

function inferDistrictAndFallbackCoords(
  title: string,
  extract: string,
  slug: string
): { district: string; coords: [number, number] } {
  const haystack = `${title} ${extract}`.toLowerCase();
  let matched = HA_TINH_DISTRICT_COORDS.find((d) =>
    d.aliases.some((alias) => haystack.includes(alias))
  );
  if (!matched) {
    matched = HA_TINH_DISTRICT_COORDS[HA_TINH_DISTRICT_COORDS.length - 1];
  }

  // Dịch nhẹ tọa độ theo hash của slug để các marker cùng huyện không chồng khít lên nhau
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 1000;
  }
  const lngOffset = ((hash % 40) - 20) * 0.0012;
  const latOffset = (((Math.floor(hash / 40) % 40) - 20)) * 0.0012;

  return {
    district: matched.name,
    coords: [
      Number((matched.coords[0] + lngOffset).toFixed(4)),
      Number((matched.coords[1] + latOffset).toFixed(4)),
    ],
  };
}

interface WikiApiPage {
  title?: string;
  extract?: string;
  fullurl?: string;
  thumbnail?: { source?: string };
  coordinates?: Array<{ lat?: number; lon?: number }>;
  langlinks?: Array<{ lang?: string; "*"?: string }>;
  pageprops?: { wikibase_item?: string };
}

async function fetchWikipediaExtract(
  lang: "vi" | "en",
  title: string
): Promise<{
  title: string;
  extract: string;
  url: string;
  thumbnail: string;
  coordinates?: [number, number];
  enTitle?: string;
  wikibaseItem?: string;
} | null> {
  const endpoint = `https://${lang}.wikipedia.org/w/api.php`;
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    prop:
      lang === "vi"
        ? "extracts|pageimages|info|coordinates|langlinks|pageprops"
        : "extracts|pageimages|info|coordinates",
    titles: title,
    exintro: "0",
    explaintext: "1",
    exchars: "3400",
    inprop: "url",
    pithumbsize: "960",
    redirects: "1",
  });

  if (lang === "vi") {
    params.set("lllang", "en");
    params.set("ppprop", "wikibase_item");
  }

  try {
    const res = await fetch(`${endpoint}?${params.toString()}`, {
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(3400),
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

    const thumb = (page.thumbnail?.source ?? "").split("?")[0];
    const validThumb = /\.(jpg|jpeg|png|webp)$/i.test(thumb) ? thumb : "";
    const coord = page.coordinates?.[0];
    const coordinates: [number, number] | undefined =
      typeof coord?.lon === "number" && typeof coord?.lat === "number"
        ? [coord.lon, coord.lat]
        : undefined;

    const enLink = page.langlinks?.find((l) => l.lang === "en")?.["*"];

    return {
      title: page.title ?? title,
      extract: cleanExtract,
      url:
        page.fullurl ??
        `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title)}`,
      thumbnail: validThumb,
      coordinates,
      enTitle: enLink,
      wikibaseItem: page.pageprops?.wikibase_item,
    };
  } catch {
    return null;
  }
}

/**
 * Tự động đọc Wikidata của bài viết vừa quét để lấy:
 * - P373: Category chuẩn của đối tượng trên Wikimedia Commons
 * - P18: Ảnh đại diện chuẩn từ Wikidata
 */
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

interface GalleryEntry {
  url: string;
  caption: string;
  attribution: string;
}

function buildSubjectMatchPhrases(rawTitles: string[]): string[] {
  const stopWords = new Set([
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
    "category",
  ]);

  const phrases = new Set<string>();
  for (const rawTitle of rawTitles) {
    if (!rawTitle) continue;
    const clean = normalizeSearchText(
      rawTitle.replace(/^Category:/i, "").replace(/\([^)]*\)/g, " ")
    );
    if (clean.length >= 4) phrases.add(clean);

    const tokens = clean
      .split(" ")
      .filter((t) => t.length >= 2 && !stopWords.has(t));
    if (tokens.length >= 2) {
      phrases.add(tokens.join(" "));
      for (let i = 0; i < tokens.length - 1; i++) {
        phrases.add(`${tokens[i]} ${tokens[i + 1]}`);
      }
    } else if (tokens.length === 1 && tokens[0].length >= 4) {
      phrases.add(tokens[0]);
    }
  }
  return Array.from(phrases);
}

function isCleanPhotoCandidate(fileTitle: string, imageUrl: string): boolean {
  const cleanUrl = imageUrl.split("?")[0];
  if (!cleanUrl || !/\.(jpg|jpeg|png|webp)$/i.test(cleanUrl)) {
    return false;
  }
  const lower = `${fileTitle} ${cleanUrl}`.toLowerCase();
  const blockedPatterns = [
    ".svg",
    ".pdf",
    ".ogg",
    ".ogv",
    ".webm",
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
    "hành_chính",
    "da_lat",
    "nha_trang",
    "long_xuyên",
    "long_xuyen",
    "hải_dương",
    "hai_duong",
    "thái_nguyên",
    "thai_nguyen",
    "từ_liêm",
    "tu_liem",
    "hải_hậu",
    "hai_hau",
    "quảng_trị",
    "quang_tri",
    "quận_1",
    "quận_5",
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
    "truong_",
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
    "pelodiscus",
    "amolops",
    "kurixalus",
    "leptobrachium",
    "quasipaa",
    "xenophrys",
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
  ];
  return !blockedPatterns.some((pat) => lower.includes(pat));
}

function isImageStrictlyRelevantToSubject(
  fileTitle: string,
  descriptionText: string,
  subjectTitles: string[],
  trustCategoryMember = false
): boolean {
  if (trustCategoryMember) return true;
  const haystack = normalizeSearchText(`${fileTitle} ${descriptionText}`);
  const phrases = buildSubjectMatchPhrases(subjectTitles);
  if (phrases.length === 0) return false;
  return phrases.some((phrase) => haystack.includes(phrase));
}

interface MediaWikiImagePage {
  title?: string;
  imageinfo?: Array<{
    thumburl?: string;
    url?: string;
    extmetadata?: {
      Artist?: { value?: string };
      LicenseShortName?: { value?: string };
      ImageDescription?: { value?: string };
    };
  }>;
}

function extractEntriesFromPages(
  pages: Record<string, MediaWikiImagePage> | undefined,
  subjectTitles: string[],
  sourceLabel: string,
  trustCategoryMember = false
): GalleryEntry[] {
  if (!pages) return [];
  const results: GalleryEntry[] = [];

  for (const key of Object.keys(pages)) {
    const pageTitle = pages[key]?.title ?? "";
    const info = pages[key]?.imageinfo?.[0];
    const imageUrl = (info?.thumburl || info?.url || "").split("?")[0];
    if (!isCleanPhotoCandidate(pageTitle, imageUrl)) continue;

    const desc = stripHtml(info?.extmetadata?.ImageDescription?.value ?? "");
    if (
      !isImageStrictlyRelevantToSubject(
        pageTitle,
        desc,
        subjectTitles,
        trustCategoryMember
      )
    ) {
      continue;
    }

    const artist = stripHtml(
      info?.extmetadata?.Artist?.value ?? "Wikimedia Contributor"
    );
    const license = stripHtml(
      info?.extmetadata?.LicenseShortName?.value ?? "CC BY-SA"
    );
    const cleanName = pageTitle
      .replace(/^(File|Tập tin):/i, "")
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/_/g, " ");

    results.push({
      url: imageUrl,
      caption: desc ? desc.slice(0, 120) : cleanName.slice(0, 120),
      attribution: `${artist} (${license}) — ${sourceLabel}`,
    });
  }
  return results;
}

async function fetchWikipediaArticleImages(
  lang: "vi" | "en",
  title: string | undefined,
  subjectTitles: string[]
): Promise<GalleryEntry[]> {
  if (!title) return [];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    generator: "images",
    gimlimit: "25",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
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
    return extractEntriesFromPages(
      data.query?.pages,
      subjectTitles,
      "Wikipedia / Wikimedia Commons"
    );
  } catch {
    return [];
  }
}

async function fetchWikimediaCategoryImages(
  categoryTitle: string | undefined,
  subjectTitles: string[],
  limit = 20
): Promise<GalleryEntry[]> {
  if (!categoryTitle) return [];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "categorymembers",
    gcmtitle: categoryTitle,
    gcmlimit: String(limit),
    gcmtype: "file",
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
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { pages?: Record<string, MediaWikiImagePage> };
    };
    // Các file nằm trực tiếp trong Category:P373 riêng của đối tượng đều thuộc đối tượng đó (vẫn qua bộ lọc sạch)
    return extractEntriesFromPages(
      data.query?.pages,
      subjectTitles,
      "Wikimedia Commons",
      true
    );
  } catch {
    return [];
  }
}

async function fetchWikidataMainImage(
  fileTitle: string | undefined,
  subjectTitles: string[]
): Promise<GalleryEntry[]> {
  if (!fileTitle) return [];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    titles: fileTitle,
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
        signal: AbortSignal.timeout(2400),
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { pages?: Record<string, MediaWikiImagePage> };
    };
    return extractEntriesFromPages(
      data.query?.pages,
      subjectTitles,
      "Wikidata / Wikimedia Commons",
      true
    );
  } catch {
    return [];
  }
}

async function fetchWikimediaCommonsImages(
  query: string | undefined,
  subjectTitles: string[],
  limit = 16
): Promise<GalleryEntry[]> {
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
    if (!res.ok) return [];
    const data = (await res.json()) as {
      query?: { pages?: Record<string, MediaWikiImagePage> };
    };
    return extractEntriesFromPages(
      data.query?.pages,
      subjectTitles,
      "Wikimedia Commons"
    );
  } catch {
    return [];
  }
}

/**
 * Khi hệ thống quét được bài viết nào, hàm này tự động truy tìm toàn bộ ảnh xác thực
 * của chính bài viết đó qua Wikidata (P373/P18), Wikipedia (VI/EN) và Wikimedia Commons.
 */
async function fetchDynamicImagesForArticle(params: {
  titleVi: string;
  titleEn?: string;
  wikiTitleVi: string;
  viThumb?: string;
  enThumb?: string;
  wikibaseItem?: string;
  existingGallery?: GalleryEntry[];
}): Promise<GalleryEntry[]> {
  const wikidata = await fetchWikidataCommonsMetadata(params.wikibaseItem);

  const subjectTitles = [
    params.titleVi,
    params.wikiTitleVi,
    params.titleEn ?? "",
    wikidata.commonsCategory ?? "",
  ].filter(Boolean);

  const [
    viArticleImgs,
    enArticleImgs,
    categoryImgs,
    wikidataP18Imgs,
    commonsViImgs,
    commonsEnImgs,
  ] = await Promise.all([
    fetchWikipediaArticleImages("vi", params.wikiTitleVi, subjectTitles),
    fetchWikipediaArticleImages("en", params.titleEn, subjectTitles),
    fetchWikimediaCategoryImages(wikidata.commonsCategory, subjectTitles, 20),
    fetchWikidataMainImage(wikidata.wikidataImageFile, subjectTitles),
    fetchWikimediaCommonsImages(params.wikiTitleVi, subjectTitles, 16),
    params.titleEn && params.titleEn !== params.wikiTitleVi
      ? fetchWikimediaCommonsImages(params.titleEn, subjectTitles, 12)
      : Promise.resolve([]),
  ]);

  const seen = new Set<string>();
  const combined: GalleryEntry[] = [];

  const pushUnique = (entry: GalleryEntry) => {
    const cleanUrl = entry.url.split("?")[0];
    if (!cleanUrl || seen.has(cleanUrl)) return;
    seen.add(cleanUrl);
    combined.push({ ...entry, url: cleanUrl });
  };

  if (params.viThumb && isCleanPhotoCandidate(params.titleVi, params.viThumb)) {
    pushUnique({
      url: params.viThumb,
      caption: params.titleVi,
      attribution: "Wikipedia Tiếng Việt / Wikimedia Commons (CC BY-SA)",
    });
  }
  if (params.enThumb && isCleanPhotoCandidate(params.titleVi, params.enThumb)) {
    pushUnique({
      url: params.enThumb,
      caption: params.titleVi,
      attribution: "Wikipedia / Wikimedia Commons (CC BY-SA)",
    });
  }

  for (const list of [
    categoryImgs,
    wikidataP18Imgs,
    viArticleImgs,
    enArticleImgs,
    commonsViImgs,
    commonsEnImgs,
    params.existingGallery ?? [],
  ]) {
    for (const img of list) {
      pushUnique(img);
    }
  }

  return combined.slice(0, 8);
}

/**
 * Tự động quét tìm tên các bài viết ứng viên trực tiếp từ Thể loại và Tìm kiếm Wikipedia.
 * Lọc bỏ hoàn toàn xã, huyện, TP, trường học, báo chí, giáo phận... ngay từ đầu vào.
 */
async function discoverLiveWikiCandidates(
  existingSlugs: Set<string>,
  existingTitlesLower: Set<string>,
  desiredCount: number
): Promise<Array<{ slug: string; wikiTitleVi: string; snippet: string }>> {
  const candidates: Array<{ slug: string; wikiTitleVi: string; snippet: string }> =
    [];
  const seenCandidateSlugs = new Set<string>();

  const tryPush = (title: string, snippet = "") => {
    const cleanTitle = title.trim();
    const titleLower = cleanTitle.toLowerCase();
    const slug = toSlug(cleanTitle);
    if (
      !slug ||
      existingSlugs.has(slug) ||
      existingTitlesLower.has(titleLower) ||
      seenCandidateSlugs.has(slug)
    ) {
      return;
    }
    if (isExcludedTopicTitleOrText(cleanTitle, snippet)) {
      return;
    }
    seenCandidateSlugs.add(slug);
    candidates.push({ slug, wikiTitleVi: cleanTitle, snippet });
  };

  const slotIndex = Math.floor(Date.now() / (1000 * 60));
  const categoryTitle =
    WIKI_DISCOVERY_CATEGORIES[slotIndex % WIKI_DISCOVERY_CATEGORIES.length];
  const searchKeyword =
    WIKI_DISCOVERY_SEARCHES[slotIndex % WIKI_DISCOVERY_SEARCHES.length];
  const searchOffset = ((Math.floor(slotIndex / 7) % 3) * 15).toString();

  const catParams = new URLSearchParams({
    action: "query",
    format: "json",
    list: "categorymembers",
    cmtitle: categoryTitle,
    cmtype: "page",
    cmlimit: "40",
  });

  const searchParams = new URLSearchParams({
    action: "query",
    format: "json",
    list: "search",
    srsearch: searchKeyword,
    srlimit: "15",
    sroffset: searchOffset,
  });

  const [catRes, searchRes] = await Promise.all([
    fetch(`https://vi.wikipedia.org/w/api.php?${catParams.toString()}`, {
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(2800),
      cache: "no-store",
    }).catch(() => null),
    fetch(`https://vi.wikipedia.org/w/api.php?${searchParams.toString()}`, {
      headers: {
        "User-Agent":
          "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(2800),
      cache: "no-store",
    }).catch(() => null),
  ]);

  if (catRes?.ok) {
    try {
      const catData = (await catRes.json()) as {
        query?: { categorymembers?: Array<{ title: string }> };
      };
      for (const m of catData.query?.categorymembers ?? []) {
        tryPush(m.title);
      }
    } catch {
      // ignore malformed JSON
    }
  }

  if (searchRes?.ok) {
    try {
      const searchData = (await searchRes.json()) as {
        query?: { search?: Array<{ title: string; snippet: string }> };
      };
      for (const s of searchData.query?.search ?? []) {
        const snippet = stripHtml(s.snippet ?? "");
        if (
          !s.title.toLowerCase().includes("hà tĩnh") &&
          !snippet.toLowerCase().includes("hà tĩnh")
        ) {
          continue;
        }
        tryPush(s.title, snippet);
      }
    } catch {
      // ignore malformed JSON
    }
  }

  return candidates.slice(0, desiredCount);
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

  // Dọn nhanh nếu trong DB vẫn còn bài cũ lạc chủ đề (xã, huyện, thành phố, trường, báo, giáo phận...)
  await HeritageItem.deleteMany({
    isSeeded: false,
    $or: [
      {
        "title.vi":
          /^(xã|phường|thị trấn|huyện|thị xã|thành phố|tỉnh|trường|báo|tạp chí|giáo phận|giáo xứ|nhà thờ chính tòa|bệnh viện|công an|câu lạc bộ|kình địch)\b/i,
      },
      {
        "summary.vi":
          /\b(là một xã|là một phường|là một thị trấn|là một huyện|là một thị xã|là một thành phố|đơn vị hành chính|xã thuộc huyện|là một trường|là một tờ báo|là một giáo phận)\b/i,
      },
    ],
  }).catch(() => undefined);

  const existingDocs = await HeritageItem.find(
    {},
    { slug: 1, "title.vi": 1 }
  ).lean();
  const existingSlugs = new Set(existingDocs.map((d) => d.slug));
  const existingTitlesLower = new Set(
    existingDocs.map((d) => d.title.vi.toLowerCase())
  );

  // Quét động ứng viên trực tiếp từ Wikipedia (lấy dư vài ứng viên phòng trường hợp bài bị bộ lọc nội dung loại)
  const rawCandidates = await discoverLiveWikiCandidates(
    existingSlugs,
    existingTitlesLower,
    limit * 3
  );

  let savedNewCount = 0;

  for (const candidate of rawCandidates) {
    if (savedNewCount >= limit || Date.now() - startedAt > 7200) break;

    const viWiki = await fetchWikipediaExtract("vi", candidate.wikiTitleVi);
    if (!viWiki?.extract) continue;

    if (!isStrictHaTinhHeritageArticle(viWiki.title, viWiki.extract)) {
      continue;
    }

    const enWiki = viWiki.enTitle
      ? await fetchWikipediaExtract("en", viWiki.enTitle)
      : null;

    const inferredCategory = inferCategoryFromText(viWiki.title, viWiki.extract);
    const districtGeo = inferDistrictAndFallbackCoords(
      viWiki.title,
      viWiki.extract,
      candidate.slug
    );

    const enriched = await enrichHeritageWithGemini({
      nameVi: viWiki.title,
      nameEn: enWiki?.title ?? viWiki.enTitle ?? viWiki.title,
      rawTextVi: viWiki.extract,
      rawTextEn: enWiki?.extract ?? "",
      district: districtGeo.district,
      category: inferredCategory,
    });

    // Chốt chặn AI: loại nếu Gemini xác định là xã/TP/trường/báo/giáo phận/không thuộc di sản Hà Tĩnh
    if (
      enriched &&
      (!enriched.isRelevantHeritage || enriched.resolvedCategory === "excluded")
    ) {
      continue;
    }

    const finalCategory: HeritageCategory =
      enriched && enriched.resolvedCategory !== "excluded"
        ? enriched.resolvedCategory
        : inferredCategory;

    const title = enriched?.title ?? {
      vi: viWiki.title,
      en: enWiki?.title ?? viWiki.enTitle ?? viWiki.title,
    };

    if (isExcludedTopicTitleOrText(title.vi, enriched?.summary?.vi ?? "")) {
      continue;
    }

    const summary = enriched?.summary ?? {
      vi: viWiki.extract.slice(0, 260),
      en: (enWiki?.extract ?? viWiki.extract).slice(0, 260),
    };
    const description = enriched?.description ?? {
      vi: viWiki.extract.slice(0, 650),
      en: (enWiki?.extract ?? viWiki.extract).slice(0, 650),
    };
    const history = enriched?.history ?? {
      vi: viWiki.extract.slice(0, 500),
      en: (enWiki?.extract ?? viWiki.extract).slice(0, 500),
    };
    const finalDistrict = enriched?.resolvedDistrict || districtGeo.district;
    const finalEra = enriched?.resolvedEra || "Di sản Hà Tĩnh";
    const finalAddress = enriched?.resolvedAddress ?? {
      vi: `${finalDistrict}, tỉnh Hà Tĩnh`,
      en: `${finalDistrict}, Ha Tinh Province, Vietnam`,
    };
    const highlights = enriched?.highlights ?? {
      vi: [
        `Gắn liền với vùng đất ${finalDistrict}, tỉnh Hà Tĩnh`,
        `Di sản tiêu biểu thuộc nhóm ${
          finalCategory === "celebrity"
            ? "Danh nhân"
            : finalCategory === "relic"
            ? "Di tích lịch sử"
            : "Danh lam thắng cảnh"
        }`,
      ],
      en: [
        `Associated with ${finalDistrict}, Ha Tinh Province`,
        `Notable cultural heritage of Ha Tinh`,
      ],
    };

    // Tự động tìm & lọc hình ảnh ngay cho chính bài viết vừa quét được
    const gallery = await fetchDynamicImagesForArticle({
      titleVi: title.vi,
      titleEn: enWiki?.title ?? viWiki.enTitle,
      wikiTitleVi: viWiki.title,
      viThumb: viWiki.thumbnail,
      enThumb: enWiki?.thumbnail,
      wikibaseItem: viWiki.wikibaseItem,
    });
    const coverImage = gallery[0];

    const resolvedCoords =
      viWiki.coordinates ?? enWiki?.coordinates ?? districtGeo.coords;

    const savedDoc = await HeritageItem.findOneAndUpdate(
      { slug: candidate.slug },
      {
        $set: {
          slug: candidate.slug,
          title,
          category: finalCategory,
          summary,
          description,
          history,
          highlights,
          address: finalAddress,
          district: finalDistrict,
          era: finalEra,
          imageUrl: coverImage?.url ?? "",
          imageAttribution:
            coverImage?.attribution ?? "Wikimedia Commons / Wikipedia",
          gallery,
          wikiSourceUrl: viWiki.url,
          location: {
            type: "Point",
            coordinates: resolvedCoords,
          },
          lastSyncedAt: new Date(),
          isSeeded: false,
        },
      },
      { upsert: true, new: true }
    );

    savedNewCount++;
    processedItems.push(title.vi);
    if (coverImage?.url) {
      updatedImages.push({ slug: candidate.slug, imageUrl: coverImage.url });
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

  // Nếu chưa có bài mới nào phù hợp trong lượt quét hiện tại -> chuyển sang làm mới ảnh & nội dung bài cũ
  if (savedNewCount === 0) {
    mode = "refresh";
    const underFilled = await HeritageItem.find({
      $or: [{ gallery: { $exists: false } }, { "gallery.4": { $exists: false } }],
    })
      .sort({ lastSyncedAt: 1 })
      .limit(limit);

    const oldestItems =
      underFilled.length > 0
        ? underFilled
        : await HeritageItem.find({}).sort({ lastSyncedAt: 1 }).limit(limit);

    for (const item of oldestItems) {
      if (Date.now() - startedAt > 7200) break;

      // Xóa luôn bài tự quét nếu phát hiện tiêu đề/tóm tắt không thuộc danh thắng/di tích/danh nhân
      if (
        !item.isSeeded &&
        isExcludedTopicTitleOrText(item.title.vi, item.summary.vi)
      ) {
        await HeritageItem.deleteOne({ _id: item._id }).catch(() => undefined);
        continue;
      }

      const wikiSearchVi = extractWikiTitleFromUrl(
        item.wikiSourceUrl,
        item.title.vi
      );

      const viWiki = await fetchWikipediaExtract("vi", wikiSearchVi);
      const enTitleToUse = viWiki?.enTitle || item.title.en;
      const enWiki = enTitleToUse
        ? await fetchWikipediaExtract("en", enTitleToUse)
        : null;

      const cleanedExisting = (item.gallery ?? []).filter((g) => {
        if (!isCleanPhotoCandidate(g.caption || "", g.url)) return false;
        if (item.isSeeded) return true;
        return isImageStrictlyRelevantToSubject(
          g.caption || "",
          g.url,
          [item.title.vi, wikiSearchVi, enTitleToUse]
        );
      });

      const gallery = await fetchDynamicImagesForArticle({
        titleVi: item.title.vi,
        titleEn: enWiki?.title ?? enTitleToUse,
        wikiTitleVi: viWiki?.title ?? wikiSearchVi,
        viThumb: viWiki?.thumbnail,
        enThumb: enWiki?.thumbnail,
        wikibaseItem: viWiki?.wikibaseItem,
        existingGallery: cleanedExisting,
      });

      item.gallery = gallery;
      if (gallery.length > 0) {
        item.imageUrl = gallery[0].url;
        item.imageAttribution = gallery[0].attribution;
        updatedImages.push({ slug: item.slug, imageUrl: gallery[0].url });
      } else {
        item.imageUrl = "";
      }

      if (viWiki?.url) {
        item.wikiSourceUrl = viWiki.url;
      }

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
          if (
            !item.isSeeded &&
            (!enriched.isRelevantHeritage ||
              enriched.resolvedCategory === "excluded")
          ) {
            await HeritageItem.deleteOne({ _id: item._id }).catch(() => undefined);
            continue;
          }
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
