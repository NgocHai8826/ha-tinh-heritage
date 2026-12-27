import connectDB from "@/lib/mongodb";
import HeritageItem, {
  type HeritageCategory,
  type HeritageGalleryImage,
} from "@/models/HeritageItem";
import ViGiamSong from "@/models/ViGiamSong";
import QuizQuestion from "@/models/QuizQuestion";
import { enrichHeritageWithGemini, generateQuizFromContent } from "@/lib/gemini";
import {
  buildSubjectMatchPhrases,
  canonicalImageKey,
  isValidSubjectForArticle,
  normalizeImageSearchText,
  resolveContextualHeritageGallery,
  stripImageHtml,
  stripInjectedCaptionSuffix,
} from "@/lib/imageSources";
import {
  deriveOriginalSourceUrl,
  extractLicenseFromAttribution,
  isImagePubliclyPublishable,
} from "@/lib/imageLicense";
import { resolveOfficialSourceUrl } from "@/data/officialSources";
import { HERITAGE_CONTENT_ENRICHMENTS } from "@/data/heritageEnrichments";

/**
 * Các chuyên mục & truy vấn gốc trên Wikipedia Tiếng Việt dùng để
 * hệ thống tự động quét động Danh thắng, Danh nhân, Địa điểm lịch sử & Địa điểm du lịch Hà Tĩnh.
 */
const WIKI_DISCOVERY_CATEGORIES = [
  "Thể loại:Di tích tại Hà Tĩnh",
  "Thể loại:Du lịch Hà Tĩnh",
  "Thể loại:Chùa tại Hà Tĩnh",
  "Thể loại:Đền tại Hà Tĩnh",
  "Thể loại:Núi tại Hà Tĩnh",
  "Thể loại:Người Hà Tĩnh",
];

const WIKI_DISCOVERY_SEARCHES = [
  "di tích lịch sử Hà Tĩnh",
  "danh lam thắng cảnh Hà Tĩnh",
  "địa điểm du lịch nổi tiếng Hà Tĩnh",
  "khu du lịch sinh thái biển Hà Tĩnh",
  "khu lưu niệm danh nhân Hà Tĩnh",
  "đền chùa cổ Hà Tĩnh",
  "núi sông hồ thác Hà Tĩnh",
  "anh hùng liệt sĩ quê Hà Tĩnh",
  "danh nhân văn hóa Hà Tĩnh",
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

export const stripHtml = stripImageHtml;

function clipAtSentenceBoundary(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const candidate = clean.slice(0, maxLen);
  const lastPeriod = Math.max(
    candidate.lastIndexOf(". "),
    candidate.lastIndexOf("! "),
    candidate.lastIndexOf("? "),
    candidate.endsWith(".") ? candidate.length - 1 : -1
  );
  if (lastPeriod >= Math.floor(maxLen * 0.45)) {
    return candidate.slice(0, lastPeriod + 1).trim();
  }
  const lastSpace = candidate.lastIndexOf(" ");
  return (lastSpace > 40 ? candidate.slice(0, lastSpace) : candidate).trim();
}

function splitWikiParagraphs(raw: string): string[] {
  return raw
    .replace(/={2,}[^=\n]+={2,}/g, "\n\n")
    .split(/\n{1,}/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter((p) => p.length >= 45);
}

function buildFallbackLangSection(raw: string): {
  summary: string;
  description: string;
  history: string;
} {
  const paragraphs = splitWikiParagraphs(raw);
  if (paragraphs.length === 0) {
    const clipped = clipAtSentenceBoundary(raw, 1200);
    return {
      summary: clipAtSentenceBoundary(clipped, 300),
      description: clipped,
      history: clipped,
    };
  }
  const summary = clipAtSentenceBoundary(paragraphs[0], 300);
  const descParagraphs: string[] = [];
  let descLen = 0;
  for (const p of paragraphs) {
    if (descParagraphs.length >= 3 || (descLen > 850 && descParagraphs.length >= 2)) {
      break;
    }
    const piece = clipAtSentenceBoundary(p, 750);
    descParagraphs.push(piece);
    descLen += piece.length;
  }
  const remaining = paragraphs.slice(descParagraphs.length);
  const histParagraphs: string[] = [];
  let histLen = 0;
  for (const p of remaining.length > 0 ? remaining : paragraphs.slice(1)) {
    if (histParagraphs.length >= 3 || (histLen > 750 && histParagraphs.length >= 2)) {
      break;
    }
    const piece = clipAtSentenceBoundary(p, 700);
    histParagraphs.push(piece);
    histLen += piece.length;
  }
  const description = descParagraphs.join("\n\n");
  const history =
    histParagraphs.length > 0 ? histParagraphs.join("\n\n") : description;
  return { summary, description, history };
}

function buildFallbackLongTextBlocks(viExtract: string, enExtract: string) {
  const vi = buildFallbackLangSection(viExtract);
  const en = buildFallbackLangSection(enExtract || viExtract);
  return {
    summary: { vi: vi.summary, en: en.summary },
    description: { vi: vi.description, en: en.description },
    history: { vi: vi.history, en: en.history },
  };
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

export function extractWikiTitleFromUrl(
  url: string | undefined,
  fallback: string
): string {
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

/**
 * Loại bỏ tuyệt đối mọi chủ thể không thuộc 3 nhóm cốt lõi của Hà Tĩnh:
 * - Xã, phường, thị trấn, huyện, thị xã, thành phố, tỉnh, đơn vị hành chính
 * - Trường học, bệnh viện, UBND, công an, tòa án
 * - Báo chí, tạp chí, đài phát thanh/truyền hình, nhà xuất bản
 * - Giáo phận, giáo xứ, giáo hạt, nhà thờ công giáo
 * - Tin tức ngắn hạn, quảng cáo, doanh nghiệp, khu công nghiệp, bóng đá, cầu đường, tỉnh khác
 */
export function isExcludedTopicTitleOrText(title: string, text: string): boolean {
  const titleLower = title.trim().toLowerCase();
  const combinedLower = `${titleLower} ${text.toLowerCase()}`;

  if (titleLower.includes(":")) {
    return true;
  }

  if (
    /^(xã|phường|thị trấn|huyện|thị xã|thành phố|tỉnh|làng|thôn|trường|báo|tạp chí|đài|giáo phận|giáo xứ|giáo hạt|tổng giáo phận|nhà thờ chính tòa|nhà thờ giáo xứ|bệnh viện|công an|ủy ban|ubnd|câu lạc bộ|bóng đá|danh sách|bản mẫu|thể loại|hệ thống|công ty|tập đoàn|ngân hàng|sân bay|cảng|quốc lộ|tỉnh lộ|đường cao tốc|cao tốc|cá chết|sự cố|thảm họa|đại hội|bầu cử)\b/i.test(
      titleLower
    )
  ) {
    return true;
  }

  if (
    titleLower === "hà tĩnh" ||
    titleLower === "hà nội" ||
    titleLower === "nghệ an" ||
    titleLower === "đức quang" ||
    titleLower === "chùa hương" ||
    titleLower.startsWith("chùa hà") ||
    /^(du lịch việt nam|khu du lịch quốc gia|thành cổ núi thành|khe gát|pu lai leng|pu xai lai leng|dãy núi pu lai leng|khe ba giang|sông rác|sông trí|sông hạ vàng)\b/i.test(
      titleLower
    )
  ) {
    return true;
  }

  const excludedBodyPattern =
    /\b(là một xã|là một phường|là một thị trấn|là một huyện|là một thị xã|là một thành phố|là một tỉnh|đơn vị hành chính|xã thuộc huyện|phường thuộc|thị trấn thuộc|huyện thuộc tỉnh|tỉnh lỵ của|là một trường|trường trung học phổ thông|trường trung học cơ sở|trường tiểu học|trường đại học|học viện|bệnh viện đa khoa|cơ quan ngôn luận|là một tờ báo|là tờ báo|tạp chí trực thuộc|đài phát thanh|là một giáo phận|giáo phận công giáo|thuộc tổng giáo phận|giáo xứ trực thuộc|nhà thờ chính tòa|tòa giám mục|câu lạc bộ bóng đá|giải bóng đá|v\.league|kình địch bóng đá|mỹ đức, hà nội|thủ đô hà nội|quảng cáo|khuyến mãi|bản tin thời sự|đường cao tốc bắc|tuyến đường cao tốc|sự cố formosa|cá chết hàng loạt)\b/i;

  if (excludedBodyPattern.test(combinedLower)) {
    return true;
  }

  if (
    /(trường thpt|trường thcs|trường tiểu học|đại học|cao đẳng|giáo phận|giáo xứ|tạp chí|tờ báo|phát thanh|truyền hình|công ty|xí nghiệp|nhà máy|khu công nghiệp|khu kinh tế|bệnh viện|ngân hàng|câu lạc bộ|cầu thủ bóng đá|hoa hậu|á hậu|tuyển thủ|vận động viên|huấn luyện viên|diễn viên hài|người mẫu|\(chính khách\)|\(chính trị gia\)|\(cầu thủ)/i.test(
      titleLower
    )
  ) {
    return true;
  }

  if (
    /\b(cầu thủ bóng đá|hoa hậu hoàn vũ|hoa hậu việt nam|á hậu|ca sĩ nhạc trẻ|rapper|streamer|youtuber|tiktoker)\b/i.test(
      combinedLower
    )
  ) {
    return true;
  }

  return false;
}

/**
 * Kiểm tra bài viết có thực sự thuộc 1 trong 3 nhóm:
 * Danh thắng (landmark), Di tích / Địa điểm nổi tiếng (relic), hoặc Danh nhân (celebrity) gắn với Hà Tĩnh.
 */
export function isStrictHaTinhHeritageArticle(
  title: string,
  extract: string
): boolean {
  if (isExcludedTopicTitleOrText(title, extract)) {
    return false;
  }

  const combined = `${title} ${extract}`.toLowerCase();
  const haTinhSignals =
    /(hà tĩnh|hồng lĩnh|ngàn hống|can lộc|nghi xuân|đức thọ|hương sơn|hương khê|cẩm xuyên|kỳ anh|thạch hà|lộc hà|vũ quang|tiên điền|đồng lộc|thiên cầm|kẻ gỗ|sông la|ngàn phố|ngàn sâu|hoành sơn|đèo ngang)/i;
  if (!haTinhSignals.test(combined)) {
    return false;
  }

  // Loại bỏ địa danh thuộc tỉnh khác (Quảng Bình, Nghệ An) chỉ nhắc thoáng qua Hà Tĩnh
  const lead = extract.slice(0, 260).toLowerCase();
  if (
    /(tỉnh quảng bình|thuộc quảng bình|bố trạch|huyện kỳ sơn, tỉnh nghệ an|nóc nhà của nghệ an)/i.test(
      lead
    ) &&
    !/(tỉnh hà tĩnh|thuộc hà tĩnh|hà tĩnh,)/i.test(lead)
  ) {
    return false;
  }

  const positiveDomainSignals =
    /(danh lam thắng cảnh|thắng cảnh|địa điểm du lịch|khu du lịch|điểm du lịch|du lịch sinh thái|suối nước nóng|khu nghỉ dưỡng|làng du lịch|di tích lịch sử|di tích quốc gia|di tích văn hóa|di chỉ|di sản|chùa |đền |miếu |lăng |mộ |từ đường|khu lưu niệm|khu tưởng niệm|thành cổ|căn cứ|tượng đài|mộc bản|núi |đỉnh |bãi biển|bãi tắm|biển |vườn quốc gia|khu bảo tồn|hồ |sông |thác |suối |đèo |cửa biển|danh nhân|đại thi hào|đại danh y|nhà thơ|nhà văn|nhà cách mạng|nhà yêu nước|anh hùng|liệt sĩ|tổng bí thư|nhà sử học|sĩ phu|chí sĩ|nhà khoa học|nhà toán học|họa sĩ|giáo sư|tiến sĩ|trạng nguyên|tướng lĩnh|nghĩa quân)/i;

  return positiveDomainSignals.test(combined);
}

/**
 * Chuẩn hóa tên chủ thể gốc để phát hiện & khử trùng lặp bài viết
 * (ví dụ: "Biển Thiên Cầm", "Bãi biển Thiên Cầm", "Khu du lịch Thiên Cầm" -> "thien cam").
 */
export function extractCanonicalHeritageKey(rawTitle: string): string {
  let norm = normalizeImageSearchText(
    rawTitle
      .replace(/\([^)]*\)/g, " ")
      .replace(/&[^,;]+/g, " ")
  );

  const prefixPatterns = [
    /^khu du lich sinh thai\s+/,
    /^khu du lich nghi duong\s+/,
    /^khu du lich van hoa\s+/,
    /^khu du lich bien\s+/,
    /^khu du lich\s+/,
    /^diem du lich\s+/,
    /^dia diem du lich\s+/,
    /^khu di tich quoc gia dac biet\s+/,
    /^khu di tich lich su\s+/,
    /^khu di tich\s+/,
    /^di tich quoc gia dac biet\s+/,
    /^di tich lich su\s+/,
    /^di tich\s+/,
    /^khu luu niem\s+/,
    /^khu tuong niem\s+/,
    /^khu bao ton thien nhien\s+/,
    /^vuon quoc gia\s+/,
    /^day nui\s+/,
    /^nui\s+/,
    /^ho\s+(?=ke go\b)/,
    /^bai tam\s+/,
    /^bai bien\s+/,
    /^bien\s+/,
    /^co tong bi thu\s+/,
    /^dai thi hao\s+/,
    /^dai danh y\s+/,
    /^la son phu tu\s+/,
    /^van mieu ha tinh\s*/,
  ];

  let changed = true;
  while (changed) {
    changed = false;
    for (const pat of prefixPatterns) {
      if (pat.test(norm)) {
        norm = norm.replace(pat, "").trim();
        changed = true;
      }
    }
  }

  const trimmedLoc = norm
    .replace(/\b(tinh ha tinh|ha tinh|can loc|nghi xuan|cam xuyen|duc tho|huong son|loc ha|thach ha|ky anh)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (trimmedLoc.length >= 5) {
    return trimmedLoc;
  }
  return norm.trim();
}

/**
 * Danh thắng = danh lam thắng cảnh. Chỉ nhận khi tiêu đề là cảnh quan (núi, sông, hồ, biển...)
 * hoặc câu mở đầu mô tả rõ đó là cảnh quan. Người, thành phố, khái niệm văn hóa bị loại.
 */
const NATURAL_LANDMARK_TERMS =
  "dãy núi|núi|đỉnh|sông|hồ|suối|thác|đèo|hang|động|biển|bãi|cửa biển|cửa|vịnh|đầm|phá|đảo|kênh|rừng|vườn quốc gia|khu bảo tồn|danh thắng|thắng cảnh";

export function looksLikeNaturalLandmark(title: string, extract: string): boolean {
  const titleLower = title.toLowerCase().trim();
  if (
    new RegExp(`^(${NATURAL_LANDMARK_TERMS})(\\s|$)|\\((${NATURAL_LANDMARK_TERMS})\\)`, "i").test(titleLower)
  ) {
    return true;
  }
  const opening = extract.toLowerCase().slice(0, 220);
  return new RegExp(
    `là (một |một trong những |các )?(ngọn |dòng |con |khu |bãi |hệ thống )?(${NATURAL_LANDMARK_TERMS})(\\s|,|$)`,
    "i"
  ).test(opening);
}

export function inferCategoryFromText(
  title: string,
  extract: string
): HeritageCategory {
  const titleLower = title.toLowerCase();
  const combined = `${title} ${extract}`.toLowerCase();

  if (/\(dãy núi\)|^(dãy núi|núi|sông|hồ|suối|đèo|hang|động|vườn quốc gia|khu bảo tồn)\b/i.test(titleLower)) {
    return "landmark";
  }
  if (
    /(đại thi hào|đại danh y|chí sĩ|nhà cách mạng|nhà yêu nước|anh hùng|liệt sĩ|tổng bí thư|nhà sử học|nhà thơ|nhà văn|nhà khoa học|nhà toán học|họa sĩ|giáo sư|sĩ phu|sinh năm|sinh ngày|mất năm|tướng quân|danh thần|danh nhân|đồng tiến sĩ|tú tài|nhà nho|ca sĩ|nhạc sĩ|nghệ sĩ|giám mục|linh mục|chính trị gia|bí thư|chủ tịch|bộ trưởng|diễn viên|đạo diễn|cầu thủ|vận động viên|\bsinh\s+\d{4}\b)/i.test(
      combined
    )
  ) {
    return "celebrity";
  }
  if (
    /(khu du lịch|địa điểm du lịch|điểm du lịch|du lịch sinh thái|bãi biển|bãi tắm|suối nước nóng|khu nghỉ dưỡng|nghỉ mát|resort)/i.test(
      combined
    )
  ) {
    return "tourism";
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

export function inferDistrictAndFallbackCoords(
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

  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 1000;
  }
  const lngOffset = ((hash % 40) - 20) * 0.0012;
  const latOffset = ((Math.floor(hash / 40) % 40) - 20) * 0.0012;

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

export async function fetchWikipediaExtract(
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
    exchars: "6500",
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
 * Xóa an toàn một bài HeritageItem kèm toàn bộ QuizQuestion tham chiếu tới bài đó
 * để không bao giờ còn dữ liệu mồ côi gây lỗi trên frontend.
 */
/**
 * Slug bị loại vĩnh viễn: người bị xếp nhầm vào Danh thắng, địa danh ngoài tỉnh,
 * khái niệm văn hóa không phải địa điểm, hoặc bài trùng lặp.
 */
export const EXCLUDED_HERITAGE_SLUGS = [
  "a-pao",
  "louis-nguyen-anh-tuan",
  "hoang-trung-dung",
  "vinh",
  "xu-nghe",
  "dan-ca-vi-giam-nghe-tinh",
  "van-hoa-dong-son",
  "phan-dinh-phung",
];

export async function purgeHeritageItemsWithReferences(
  filter: Record<string, unknown>
): Promise<number> {
  const docs = await HeritageItem.find(filter, { _id: 1 }).lean();
  if (docs.length === 0) return 0;

  const ids = docs.map((d) => d._id);
  await Promise.all([
    HeritageItem.deleteMany({ _id: { $in: ids } }),
    QuizQuestion.deleteMany({
      relatedType: "heritage",
      relatedId: { $in: ids },
    }),
  ]);
  return ids.length;
}

async function discoverLiveWikiCandidates(
  existingSlugs: Set<string>,
  existingTitlesLower: Set<string>,
  existingCanonicalKeys: Set<string>,
  desiredCount: number
): Promise<Array<{ slug: string; wikiTitleVi: string; snippet: string }>> {
  const candidates: Array<{ slug: string; wikiTitleVi: string; snippet: string }> =
    [];
  const seenCandidateSlugs = new Set<string>();

  const tryPush = (title: string, snippet = "") => {
    const cleanTitle = title.trim();
    if (!cleanTitle || cleanTitle.includes(":")) return;
    const titleLower = cleanTitle.toLowerCase();
    const slug = toSlug(cleanTitle);
    const canonicalKey = extractCanonicalHeritageKey(cleanTitle);
    if (
      !slug ||
      existingSlugs.has(slug) ||
      existingTitlesLower.has(titleLower) ||
      seenCandidateSlugs.has(slug) ||
      (canonicalKey.length >= 5 && existingCanonicalKeys.has(canonicalKey))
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
  const secondaryCategoryTitle =
    WIKI_DISCOVERY_CATEGORIES[
      (slotIndex + 3) % (WIKI_DISCOVERY_CATEGORIES.length - 1)
    ];
  const searchKeyword =
    WIKI_DISCOVERY_SEARCHES[slotIndex % WIKI_DISCOVERY_SEARCHES.length];
  const searchOffset = ((Math.floor(slotIndex / 7) % 3) * 15).toString();
  const cmdir = slotIndex % 2 === 0 ? "ascending" : "descending";

  const catParams = new URLSearchParams({
    action: "query",
    format: "json",
    list: "categorymembers",
    cmtitle: categoryTitle,
    cmtype: "page",
    cmlimit: "100",
    cmsort: "sortkey",
    cmdir,
  });

  const secondaryCatParams = new URLSearchParams({
    action: "query",
    format: "json",
    list: "categorymembers",
    cmtitle: secondaryCategoryTitle,
    cmtype: "page",
    cmlimit: "60",
  });

  const searchParams = new URLSearchParams({
    action: "query",
    format: "json",
    list: "search",
    srsearch: searchKeyword,
    srlimit: "20",
    sroffset: searchOffset,
  });

  const wikiHeaders = {
    "User-Agent":
      "HaTinhHeritageApp/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
  };

  const [catRes, secCatRes, searchRes] = await Promise.all([
    fetch(`https://vi.wikipedia.org/w/api.php?${catParams.toString()}`, {
      headers: wikiHeaders,
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    }).catch(() => null),
    fetch(`https://vi.wikipedia.org/w/api.php?${secondaryCatParams.toString()}`, {
      headers: wikiHeaders,
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    }).catch(() => null),
    fetch(`https://vi.wikipedia.org/w/api.php?${searchParams.toString()}`, {
      headers: wikiHeaders,
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    }).catch(() => null),
  ]);

  if (secCatRes?.ok) {
    try {
      const secData = (await secCatRes.json()) as {
        query?: { categorymembers?: Array<{ title: string }> };
      };
      for (const m of secData.query?.categorymembers ?? []) {
        tryPush(m.title);
      }
    } catch {
      // ignore malformed JSON
    }
  }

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

export async function getUsedImageKeys(
  excludeSlug?: string
): Promise<Set<string>> {
  const filter = excludeSlug ? { slug: { $ne: excludeSlug } } : {};
  const docs = await HeritageItem.find(filter, {
    imageUrl: 1,
    "gallery.url": 1,
  }).lean();
  const used = new Set<string>();
  for (const doc of docs) {
    if (doc.imageUrl) {
      const k = canonicalImageKey(doc.imageUrl);
      if (k) used.add(k);
    }
    for (const g of doc.gallery ?? []) {
      if (g?.url) {
        const k = canonicalImageKey(g.url);
        if (k) used.add(k);
      }
    }
  }
  return used;
}

/**
 * Dọn nhanh các ảnh lặp lại chéo giữa nhiều bài viết hoặc ảnh lạc chủ thể
 * đang nằm sẵn trong MongoDB mà không cần gọi mạng ngoài.
 */
export async function sanitizeStoredHeritageGalleries(): Promise<number> {
  const allDocs = await HeritageItem.find(
    {},
    {
      _id: 1,
      slug: 1,
      title: 1,
      wikiSourceUrl: 1,
      imageUrl: 1,
      imageAttribution: 1,
      gallery: 1,
      isSeeded: 1,
      createdAt: 1,
    }
  )
    .sort({ isSeeded: -1, createdAt: 1 })
    .lean();

  const globalUsedKeys = new Set<string>();
  const bulkOps: Array<{
    updateOne: {
      filter: { _id: unknown };
      update: {
        $set: {
          gallery: Array<{
            url: string;
            caption: string;
            alt?: string;
            attribution: string;
            license?: string;
            source?: string;
          }>;
          imageUrl: string;
          imageAttribution: string;
        };
      };
    };
  }> = [];

  for (const doc of allDocs) {
    if (doc.isSeeded) {
      if (doc.imageUrl) {
        const k = canonicalImageKey(doc.imageUrl);
        if (k) globalUsedKeys.add(k);
      }
      for (const g of doc.gallery ?? []) {
        if (g?.url) {
          const k = canonicalImageKey(g.url);
          if (k) globalUsedKeys.add(k);
        }
      }
      continue;
    }

    const titleVi = doc.title?.vi ?? doc.slug;
    const wikiTitle = extractWikiTitleFromUrl(doc.wikiSourceUrl, titleVi);
    const subjectPhrases = buildSubjectMatchPhrases([
      titleVi,
      doc.title?.en ?? "",
      wikiTitle,
    ]);

    const currentGallery = doc.gallery ?? [];
    const seenLocal = new Set<string>();
    const cleanGallery: HeritageGalleryImage[] = [];

    for (const img of currentGallery) {
      if (!img?.url) continue;
      const rawCaption = stripInjectedCaptionSuffix(img.caption ?? "");
      if (!isValidSubjectForArticle({ slug: doc.slug, titleVi }, rawCaption, img.url)) {
        continue;
      }

      const key = canonicalImageKey(img.url);
      if (!key || seenLocal.has(key) || (globalUsedKeys.has(key) && img.verified !== false)) {
        continue;
      }

      const metaNorm = normalizeImageSearchText(`${rawCaption} ${key}`);
      const isVuQuangSpecies =
        doc.slug === "vuon-quoc-gia-vu-quang" &&
        /(pelodiscus|amolops|kurixalus|leptobrachium|quasipaa|xenophrys|pseudoryx|saola)/i.test(
          `${rawCaption} ${key}`
        );
      const isRelated =
        img.uploadedManually ||
        isVuQuangSpecies ||
        subjectPhrases.length === 0 ||
        subjectPhrases.some((p) => metaNorm.includes(p));
      if (!isRelated) continue;

      const cleanUrl = img.url.split("?")[0];
      const classified = extractLicenseFromAttribution(
        img.attribution,
        img.license,
        cleanUrl
      );
      const isVerified =
        img.verified === true
          ? classified.license !== "Unverified"
          : img.verified === false
          ? false
          : classified.verifiedByRule;
      const resolvedAuthor =
        img.author ||
        (img.attribution || "")
          .replace(/\([^)]*\)/g, "")
          .replace(/—.*$/, "")
          .trim() ||
        "Wikimedia Contributor";

      seenLocal.add(key);
      cleanGallery.push({
        locationName: img.locationName || titleVi,
        url: cleanUrl,
        caption: rawCaption || titleVi,
        description: img.description || rawCaption || titleVi,
        alt: img.alt || rawCaption || titleVi,
        author: resolvedAuthor,
        attribution: img.attribution || `${resolvedAuthor} (${classified.license})`,
        source: img.source || "Wikimedia Commons",
        originalUrl: img.originalUrl || deriveOriginalSourceUrl(cleanUrl),
        license: classified.license,
        licenseUrl: img.licenseUrl || classified.licenseUrl,
        permission: img.permission || classified.permission,
        verified: isVerified,
        verifiedAt: img.verifiedAt ?? (isVerified ? new Date() : null),
        isPrimary: Boolean(img.isPrimary),
        uploadedManually: Boolean(img.uploadedManually),
      });
    }

    if (doc.slug === "vuon-quoc-gia-vu-quang") {
      const curatedVuQuang = [
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Thuong_ngon_Ho_Ngan_Truoi_%285%29.jpg/960px-Thuong_ngon_Ho_Ngan_Truoi_%285%29.jpg",
          caption: "Toàn cảnh Thượng nguồn Hồ chứa nước Ngàn Trươi giữa núi rừng Vườn quốc gia Vũ Quang",
          alt: "Toàn cảnh Hồ Ngàn Trươi — Vườn quốc gia Vũ Quang",
          attribution: "Wikimedia Commons (CC BY-SA)",
          license: "CC BY-SA",
          source: "Wikimedia Commons",
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Thuong_ngon_Ho_Ngan_Truoi_%2838%29.jpg/960px-Thuong_ngon_Ho_Ngan_Truoi_%2838%29.jpg",
          caption: "Cảnh quan rừng nguyên sinh và khe suối trong Vườn quốc gia Vũ Quang",
          alt: "Rừng suối tự nhiên tại Vườn quốc gia Vũ Quang",
          attribution: "Wikimedia Commons (CC BY-SA)",
          license: "CC BY-SA",
          source: "Wikimedia Commons",
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/S%C3%B4ng_Ng%C3%A0n_S%C3%A2u%2C_%C4%91o%E1%BA%A1n_qua_V%C5%A9_Quang%2C_H%C3%A0_T%C4%A9nh.JPG/960px-S%C3%B4ng_Ng%C3%A0n_S%C3%A2u%2C_%C4%91o%E1%BA%A1n_qua_V%C5%A9_Quang%2C_H%C3%A0_T%C4%A9nh.JPG",
          caption: "Sông Ngàn Sâu chảy qua vùng rừng núi Vườn quốc gia Vũ Quang, Hà Tĩnh",
          alt: "Sông Ngàn Sâu đoạn qua Vũ Quang",
          attribution: "Wikimedia Commons (CC BY-SA)",
          license: "CC BY-SA",
          source: "Wikimedia Commons",
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Thuong_ngon_Ho_Ngan_Truoi_%2822%29.jpg/960px-Thuong_ngon_Ho_Ngan_Truoi_%2822%29.jpg",
          caption: "Nguồn nước xanh ngọc vùng thượng nguồn Hồ Ngàn Trươi — Vườn quốc gia Vũ Quang",
          alt: "Thượng nguồn Hồ Ngàn Trươi xanh ngọc",
          attribution: "Wikimedia Commons (CC BY-SA)",
          license: "CC BY-SA",
          source: "Wikimedia Commons",
        },
        {
          url: "https://upload.wikimedia.org/wikipedia/commons/7/72/Pseudoryx_nghetinhensis.PNG",
          caption: "Sao la (Pseudoryx nghetinhensis) còn sống ngoài tự nhiên — loài thú quý hiếm phát hiện tại Vũ Quang",
          alt: "Sao la sống ngoài tự nhiên tại Vườn quốc gia Vũ Quang",
          attribution: "Wikimedia Commons (CC BY-SA)",
          license: "CC BY-SA",
          source: "Wikimedia Commons",
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Trachypithecus_hatinhensis_64485672.jpg/960px-Trachypithecus_hatinhensis_64485672.jpg",
          caption: "Voọc Hà Tĩnh (Trachypithecus hatinhensis) sinh sống trên tán rừng Trường Sơn",
          alt: "Voọc Hà Tĩnh sống ngoài tự nhiên",
          attribution: "Wikimedia Commons / iNaturalist (CC BY)",
          license: "CC BY",
          source: "Wikimedia Commons",
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Nomascus_siki_%28subadult%29.jpg/960px-Nomascus_siki_%28subadult%29.jpg",
          caption: "Vượn đen má trắng Trường Sơn (Nomascus siki) trong môi trường sống tự nhiên",
          alt: "Vượn đen má trắng Trường Sơn",
          attribution: "Wikimedia Commons (CC BY-SA)",
          license: "CC BY-SA",
          source: "Wikimedia Commons",
        },
        {
          url: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Lophura_nycthemera%2C_Exiandong_reserve%2C_Fujian_1.jpg",
          caption: "Gà lôi trắng (Lophura nycthemera) — loài chim quý hiếm đặc trưng của rừng Vũ Quang",
          alt: "Gà lôi trắng sống ngoài tự nhiên",
          attribution: "Wikimedia Commons (CC0)",
          license: "CC0",
          source: "Wikimedia Commons",
        },
      ];

      cleanGallery.length = 0;
      seenLocal.clear();
      for (const item of curatedVuQuang) {
        const k = canonicalImageKey(item.url);
        if (!k || globalUsedKeys.has(k)) continue;
        seenLocal.add(k);
        const classified = extractLicenseFromAttribution(
          item.attribution,
          item.license,
          item.url
        );
        cleanGallery.push({
          ...item,
          locationName: titleVi,
          description: item.caption,
          author: "Wikimedia Commons Contributor",
          originalUrl: deriveOriginalSourceUrl(item.url),
          license: classified.license,
          licenseUrl: classified.licenseUrl,
          permission: classified.permission,
          verified: true,
          verifiedAt: new Date(),
          isPrimary: cleanGallery.length === 0,
        });
      }
    }

    for (const k of seenLocal) {
      globalUsedKeys.add(k);
    }

    const publicGallery = cleanGallery.filter((g) => isImagePubliclyPublishable(g));
    const primaryImg = publicGallery.find((g) => g.isPrimary) ?? publicGallery[0];
    const nextCover = primaryImg?.url ?? "";
    const nextAttr = primaryImg?.attribution ?? "";
    const galleryChanged =
      cleanGallery.length !== currentGallery.length ||
      cleanGallery.some(
        (g, idx) =>
          canonicalImageKey(g.url) !==
            canonicalImageKey(currentGallery[idx]?.url ?? "") ||
          !currentGallery[idx]?.originalUrl ||
          currentGallery[idx]?.verified === undefined
      );
    const coverChanged =
      canonicalImageKey(nextCover) !== canonicalImageKey(doc.imageUrl ?? "");

    if (galleryChanged || coverChanged) {
      bulkOps.push({
        updateOne: {
          filter: { _id: doc._id },
          update: {
            $set: {
              gallery: cleanGallery,
              imageUrl: nextCover,
              imageAttribution: nextAttr,
            },
          },
        },
      });
    }
  }

  if (bulkOps.length > 0) {
    await HeritageItem.bulkWrite(bulkOps, { ordered: false });
  }
  return bulkOps.length;
}

/**
 * Tự động bổ sung ảnh cho các bài hiện có trên DB đang bị trống ảnh (0 ảnh)
 * ngay khi hệ thống khởi động lại sau khi deploy.
 */
export async function backfillEmptyHeritageImages(
  maxItems = 5
): Promise<number> {
  const emptyItems = await HeritageItem.find({
    hasManualImageOverride: { $ne: true },
    $or: [
      { imageUrl: "" },
      { imageUrl: { $exists: false } },
      { gallery: { $size: 0 } },
    ],
  })
    .sort({ lastSyncedAt: 1 })
    .limit(maxItems);

  if (emptyItems.length === 0) return 0;

  const usedKeys = await getUsedImageKeys();
  let fixed = 0;

  const tasks = Promise.all(
    emptyItems.map(async (item) => {
      try {
        const excludeForThisItem = new Set(usedKeys);
        for (const g of item.gallery ?? []) {
          if (g?.url) excludeForThisItem.delete(canonicalImageKey(g.url));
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

        const gallery = await resolveContextualHeritageGallery({
          slug: item.slug,
          titleVi: item.title.vi,
          titleEn: enWiki?.title ?? enTitleToUse,
          wikiTitleVi: viWiki?.title ?? wikiSearchVi,
          category: item.category,
          district: item.district,
          summaryVi: item.summary?.vi ?? "",
          descriptionVi: item.description?.vi ?? "",
          historyVi: item.history?.vi ?? "",
          highlightsVi: item.highlights?.vi ?? [],
          viThumb: viWiki?.thumbnail,
          enThumb: enWiki?.thumbnail,
          wikibaseItem: viWiki?.wikibaseItem,
          existingGallery: item.gallery ?? [],
          excludeUrls: excludeForThisItem,
          verifyHttp: true,
        });

        const freshGallery = gallery.filter((g) => {
          const k = canonicalImageKey(g.url);
          if (!k || usedKeys.has(k)) return false;
          usedKeys.add(k);
          return true;
        });

        if (freshGallery.length > 0) {
          item.gallery = freshGallery;
          item.imageUrl = freshGallery[0].url;
          item.imageAttribution = freshGallery[0].attribution;
          item.lastSyncedAt = new Date();
          await item.save();
          fixed++;
        }
      } catch {
        // ignore transient fetch failure per item
      }
    })
  );

  // Giới hạn tối đa 5s để không làm chậm lần tải trang đầu tiên sau deploy
  await Promise.race([
    tasks,
    new Promise((resolve) => setTimeout(resolve, 5000)),
  ]);

  return fixed;
}

export async function runSyncBatch(maxItems = 1): Promise<SyncBatchReport> {
  const startedAt = Date.now();
  await connectDB();

  const limit = Math.min(Math.max(maxItems, 1), 2);
  const processedItems: string[] = [];
  const updatedImages: Array<{ slug: string; imageUrl: string }> = [];
  let newQuestionsCreated = 0;
  let mode: "discovery" | "refresh" = "discovery";

  // Dọn nhanh các bài cũ lạc chủ đề cùng QuizQuestion tham chiếu liên quan
  await purgeHeritageItemsWithReferences({
    isSeeded: false,
    $or: [
      { slug: { $in: EXCLUDED_HERITAGE_SLUGS } },
      {
        "title.vi":
          /^(xã|phường|thị trấn|huyện|thị xã|thành phố|tỉnh|trường|báo|tạp chí|đài|giáo phận|giáo xứ|nhà thờ chính tòa|bệnh viện|công an|ubnd|câu lạc bộ|kình địch)\b/i,
      },
      {
        "summary.vi":
          /\b(là một xã|là một phường|là một thị trấn|là một huyện|là một thị xã|là một thành phố|đơn vị hành chính|xã thuộc huyện|là một trường|là một tờ báo|là một giáo phận|thuộc tổng giáo phận)\b/i,
      },
    ],
  }).catch(() => undefined);

  const existingDocs = await HeritageItem.find(
    {},
    { slug: 1, "title.vi": 1, wikiSourceUrl: 1 }
  ).lean();
  const existingSlugs = new Set([
    ...existingDocs.map((d) => d.slug),
    ...EXCLUDED_HERITAGE_SLUGS,
  ]);
  const existingTitlesLower = new Set(
    existingDocs.map((d) => d.title.vi.toLowerCase())
  );
  const existingCanonicalKeys = new Set(
    existingDocs
      .map((d) => extractCanonicalHeritageKey(d.title.vi))
      .filter((k) => k.length >= 5)
  );
  const existingWikiUrls = new Set(
    existingDocs
      .map((d) => d.wikiSourceUrl?.trim().toLowerCase())
      .filter(Boolean)
  );

  // Luôn ưu tiên quét và phát hiện bài mới (không để các bài chờ xác minh ảnh chặn đứng việc quét bài mới)
  const rawCandidates = await discoverLiveWikiCandidates(
    existingSlugs,
    existingTitlesLower,
    existingCanonicalKeys,
    Math.max(limit * 6, 12)
  );

  let savedNewCount = 0;

  // Tải song song tối đa 6 bài ứng viên đầu tiên để lọc nhanh trong 1–2 giây, tránh hết timeout 20s
  const prefetched = await Promise.all(
    rawCandidates.slice(0, 8).map(async (candidate) => ({
      candidate,
      viWiki: await fetchWikipediaExtract("vi", candidate.wikiTitleVi),
    }))
  );

  for (const { candidate, viWiki } of prefetched) {
    if (savedNewCount >= limit || Date.now() - startedAt > 20000) break;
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

    // Chốt chặn Danh thắng: không phải cảnh quan thực sự thì bỏ qua, không tự rơi vào "landmark"
    if (
      finalCategory === "landmark" &&
      !looksLikeNaturalLandmark(viWiki.title, viWiki.extract)
    ) {
      continue;
    }

    const title = enriched?.title ?? {
      vi: viWiki.title,
      en: enWiki?.title ?? viWiki.enTitle ?? viWiki.title,
    };

    if (isExcludedTopicTitleOrText(title.vi, enriched?.summary?.vi ?? "")) {
      continue;
    }

    const canonicalKey = extractCanonicalHeritageKey(title.vi);
    const wikiCanonicalKey = extractCanonicalHeritageKey(viWiki.title);
    if (
      existingTitlesLower.has(title.vi.toLowerCase()) ||
      (canonicalKey.length >= 5 && existingCanonicalKeys.has(canonicalKey)) ||
      (wikiCanonicalKey.length >= 5 && existingCanonicalKeys.has(wikiCanonicalKey)) ||
      existingWikiUrls.has(viWiki.url.toLowerCase())
    ) {
      continue;
    }

    const fallbackBlocks = buildFallbackLongTextBlocks(
      viWiki.extract,
      enWiki?.extract ?? viWiki.extract
    );
    const summary = enriched?.summary ?? fallbackBlocks.summary;
    const description = enriched?.description ?? fallbackBlocks.description;
    const history = enriched?.history ?? fallbackBlocks.history;
    const finalDistrict = enriched?.resolvedDistrict || districtGeo.district;
    const finalEra = enriched?.resolvedEra || "Di sản Hà Tĩnh";
    const finalAddress = enriched?.resolvedAddress ?? {
      vi: `${finalDistrict}, tỉnh Hà Tĩnh`,
      en: `${finalDistrict}, Ha Tinh Province, Vietnam`,
    };
    const highlights = enriched?.highlights ?? {
      vi: [
        `Gắn liền với vùng đất ${finalDistrict}, tỉnh Hà Tĩnh`,
        `Thuộc nhóm ${
          finalCategory === "celebrity"
            ? "Danh nhân"
            : finalCategory === "relic"
            ? "Địa điểm lịch sử"
            : finalCategory === "tourism"
            ? "Địa điểm du lịch"
            : "Danh thắng"
        } tiêu biểu của Hà Tĩnh`,
      ],
      en: [
        `Associated with ${finalDistrict}, Ha Tinh Province`,
        `Notable cultural heritage of Ha Tinh`,
      ],
    };

    const usedKeys = await getUsedImageKeys(candidate.slug);
    const gallery = await resolveContextualHeritageGallery({
      slug: candidate.slug,
      titleVi: title.vi,
      titleEn: enWiki?.title ?? viWiki.enTitle,
      wikiTitleVi: viWiki.title,
      category: finalCategory,
      district: finalDistrict,
      summaryVi: summary.vi,
      descriptionVi: description.vi,
      historyVi: history.vi,
      highlightsVi: highlights.vi,
      viThumb: viWiki.thumbnail,
      enThumb: enWiki?.thumbnail,
      wikibaseItem: viWiki.wikibaseItem,
      excludeUrls: usedKeys,
      verifyHttp: true,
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
          wikiSourceUrl:
            resolveOfficialSourceUrl(candidate.slug, viWiki.url, title.vi) || "",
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

  if (savedNewCount === 0) {
    mode = "refresh";
    // Nếu không tìm thấy bài mới trong lượt này, làm mới các bài cũ nhất hoặc chưa có ảnh
    const underFilled = await HeritageItem.find({
      hasManualImageOverride: { $ne: true },
      $or: [
        { imageUrl: "" },
        { gallery: { $exists: false } },
        { "gallery.3": { $exists: false } },
      ],
    })
      .sort({ lastSyncedAt: 1 })
      .limit(limit);

    const oldestItems =
      underFilled.length > 0
        ? underFilled
        : await HeritageItem.find({}).sort({ lastSyncedAt: 1 }).limit(limit);

    for (const item of oldestItems) {
      if (Date.now() - startedAt > 22000) break;

      if (
        !item.isSeeded &&
        isExcludedTopicTitleOrText(item.title.vi, item.summary.vi)
      ) {
        await purgeHeritageItemsWithReferences({ _id: item._id }).catch(
          () => undefined
        );
        continue;
      }

      if (item.category === "festival") {
        item.category = "relic";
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

      const usedKeys = await getUsedImageKeys(item.slug);
      if (!item.hasManualImageOverride) {
        const resolvedGallery = await resolveContextualHeritageGallery({
          slug: item.slug,
          titleVi: item.title.vi,
          titleEn: enWiki?.title ?? enTitleToUse,
          wikiTitleVi: viWiki?.title ?? wikiSearchVi,
          category: item.category,
          district: item.district,
          summaryVi: item.summary.vi,
          descriptionVi: item.description.vi,
          historyVi: item.history.vi,
          highlightsVi: item.highlights?.vi ?? [],
          viThumb: viWiki?.thumbnail,
          enThumb: enWiki?.thumbnail,
          wikibaseItem: viWiki?.wikibaseItem,
          existingGallery: item.gallery ?? [],
          excludeUrls: usedKeys,
          verifyHttp: true,
        });

        const pendingPreserved = (item.gallery ?? []).filter(
          (g) =>
            g.verified === false &&
            !resolvedGallery.some(
              (r) => canonicalImageKey(r.url) === canonicalImageKey(g.url)
            )
        );
        item.gallery = [...resolvedGallery, ...pendingPreserved];
        const publicImgs = item.gallery.filter((g) => isImagePubliclyPublishable(g));
        if (publicImgs.length > 0) {
          item.imageUrl = publicImgs[0].url;
          item.imageAttribution = publicImgs[0].attribution;
          updatedImages.push({ slug: item.slug, imageUrl: publicImgs[0].url });
        } else {
          item.imageUrl = "";
        }
      }

      const curatedSource = resolveOfficialSourceUrl(
        item.slug,
        item.wikiSourceUrl,
        item.title?.vi
      );
      if (curatedSource) {
        item.wikiSourceUrl = curatedSource;
      } else {
        item.wikiSourceUrl = "";
      }

      const isCuratedRich = Boolean(HERITAGE_CONTENT_ENRICHMENTS[item.slug]);

      if (
        !isCuratedRich &&
        Date.now() - startedAt < 16000 &&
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
            await purgeHeritageItemsWithReferences({ _id: item._id }).catch(
              () => undefined
            );
            continue;
          }
          if (enriched.resolvedCategory !== "excluded") {
            item.category = enriched.resolvedCategory;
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
