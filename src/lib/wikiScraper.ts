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
  commonsCategory?: string;
  imageKeywords?: string[];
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
    imageKeywords: ["phan dinh phung", "dongthai", "tung anh", "song la", "duc tho"],
    category: "celebrity",
    district: "Đức Thọ",
    era: "1847 – 1896",
    addressVi: "Làng Đông Thái, xã Tùng Ảnh, huyện Đức Thọ, tỉnh Hà Tĩnh",
    addressEn: "Dong Thai Village, Tung Anh Commune, Duc Tho District, Ha Tinh Province",
    coordinates: [105.6225, 18.5321],
  },
  {
    slug: "khu-di-tich-ha-huy-tap",
    wikiTitleVi: "Hà Huy Tập",
    wikiTitleEn: "Hà Huy Tập",
    commonsQuery: "Ha Huy Tap",
    commonsCategory: "Category:Hà Huy Tập",
    imageKeywords: ["ha huy tap", "cam hung"],
    category: "celebrity",
    district: "Cẩm Xuyên",
    era: "1906 – 1941",
    addressVi: "Thôn Kim Nặc, xã Cẩm Hưng, huyện Cẩm Xuyên, tỉnh Hà Tĩnh",
    addressEn: "Kim Nac Village, Cam Hung Commune, Cam Xuyen District, Ha Tinh Province",
    coordinates: [105.9834, 18.2689],
  },
  {
    slug: "nui-hong-linh",
    wikiTitleVi: "Núi Hồng Lĩnh",
    wikiTitleEn: "Hồng Lĩnh mountain",
    commonsQuery: "Hong Linh Ha Tinh",
    imageKeywords: ["nui hong linh", "hong linh", "ngan hong"],
    category: "landmark",
    district: "Thị xã Hồng Lĩnh",
    era: "Danh thắng Non Hồng",
    addressVi: "Thị xã Hồng Lĩnh & huyện Nghi Xuân, tỉnh Hà Tĩnh",
    addressEn: "Hong Linh Town & Nghi Xuan District, Ha Tinh Province",
    coordinates: [105.7167, 18.5333],
  },
  {
    slug: "hoanh-son-quan-deo-ngang",
    wikiTitleVi: "Hoành Sơn quan",
    wikiTitleEn: "Ngang Pass",
    commonsQuery: "Hoanh Son Quan",
    imageKeywords: ["hoanh son quan", "hoanh son", "deo ngang", "ham deo ngang"],
    category: "relic",
    district: "Thị xã Kỳ Anh",
    era: "1833 (Thời Minh Mạng)",
    addressVi: "Đỉnh đèo Ngang, xã Kỳ Nam, thị xã Kỳ Anh, tỉnh Hà Tĩnh",
    addressEn: "Ngang Pass Summit, Ky Nam Commune, Ky Anh Town, Ha Tinh Province",
    coordinates: [106.4052, 17.9536],
  },
  {
    slug: "nguyen-cong-tru-nghi-xuan",
    wikiTitleVi: "Nguyễn Công Trứ",
    wikiTitleEn: "Nguyễn Công Trứ",
    commonsQuery: "Nguyen Cong Tru",
    commonsCategory: "Category:Nguyễn Công Trứ",
    imageKeywords: ["nguyen cong tru", "song lam", "nghi xuan"],
    category: "celebrity",
    district: "Nghi Xuân",
    era: "1778 – 1858",
    addressVi: "Thôn Lam Thủy, xã Xuân Giang, huyện Nghi Xuân, tỉnh Hà Tĩnh",
    addressEn: "Lam Thuy Village, Xuan Giang Commune, Nghi Xuan District, Ha Tinh Province",
    coordinates: [105.7812, 18.6624],
  },
  {
    slug: "vuon-quoc-gia-vu-quang",
    wikiTitleVi: "Vườn quốc gia Vũ Quang",
    wikiTitleEn: "Vũ Quang National Park",
    commonsQuery: "Vu Quang National Park",
    imageKeywords: ["vu quang", "song ngan sau", "ngan sau"],
    category: "landmark",
    district: "Vũ Quang",
    era: "Vườn Di sản ASEAN",
    addressVi: "Vùng núi Trường Sơn, huyện Vũ Quang, tỉnh Hà Tĩnh",
    addressEn: "Truong Son Range, Vu Quang District, Ha Tinh Province",
    coordinates: [105.415, 18.308],
  },
  {
    slug: "lang-co-truong-luu-moc-ban",
    wikiTitleVi: "Mộc bản trường học Phúc Giang",
    wikiTitleEn: "Truong Luu Village",
    commonsQuery: "Truong Luu Ha Tinh",
    imageKeywords: ["truong luu", "phuc giang", "moc ban", "quang thuan"],
    category: "relic",
    district: "Can Lộc",
    era: "Thế kỷ XVIII (Di sản UNESCO)",
    addressVi: "Làng Trường Lưu, xã Kim Song Trường, huyện Can Lộc, tỉnh Hà Tĩnh",
    addressEn: "Truong Luu Village, Kim Song Truong Commune, Can Loc District, Ha Tinh Province",
    coordinates: [105.7108, 18.4724],
  },
  {
    slug: "den-cho-cui-nghi-xuan",
    wikiTitleVi: "Đền Chợ Củi",
    wikiTitleEn: "Cho Cui Temple",
    commonsQuery: "Den Cho Cui Ha Tinh",
    imageKeywords: ["cho cui", "hoang muoi", "nghi xuan"],
    category: "relic",
    district: "Nghi Xuân",
    era: "Thế kỷ XV – XIX",
    addressVi: "Chân núi Ngũ Mã, xã Xuân Hồng, huyện Nghi Xuân, tỉnh Hà Tĩnh",
    addressEn: "Foot of Ngu Ma Mountain, Xuan Hong Commune, Nghi Xuan District, Ha Tinh Province",
    coordinates: [105.7176, 18.5839],
  },
  {
    slug: "khu-tuong-niem-ly-tu-trong",
    wikiTitleVi: "Lý Tự Trọng",
    wikiTitleEn: "Lý Tự Trọng",
    commonsQuery: "Ly Tu Trong",
    imageKeywords: ["ly tu trong", "cong vien ly tu trong", "thach ha"],
    category: "celebrity",
    district: "Thạch Hà",
    era: "1914 – 1931",
    addressVi: "Khu tưởng niệm xã Việt Tiến, huyện Thạch Hà, tỉnh Hà Tĩnh",
    addressEn: "Viet Tien Commune Memorial Site, Thach Ha District, Ha Tinh Province",
    coordinates: [105.8472, 18.4112],
  },
  {
    slug: "chua-chan-tien-loc-ha",
    wikiTitleVi: "Chùa Chân Tiên",
    wikiTitleEn: "Chan Tien Pagoda Ha Tinh",
    commonsQuery: "Chua Chan Tien Ha Tinh",
    imageKeywords: ["chan tien", "thinh loc", "loc ha"],
    category: "landmark",
    district: "Lộc Hà",
    era: "Thế kỷ XIII (Thời Trần)",
    addressVi: "Núi Tiên Am, xã Thịnh Lộc, huyện Lộc Hà, tỉnh Hà Tĩnh",
    addressEn: "Tien Am Mountain, Thinh Loc Commune, Loc Ha District, Ha Tinh Province",
    coordinates: [105.8758, 18.4819],
  },
  {
    slug: "nguyen-thiep-la-son-phu-tu",
    wikiTitleVi: "Nguyễn Thiếp",
    wikiTitleEn: "Nguyễn Thiếp",
    commonsQuery: "Nguyen Thiep Ha Tinh",
    imageKeywords: ["nguyen thiep", "la son phu tu", "song la", "duc tho"],
    category: "celebrity",
    district: "Đức Thọ",
    era: "1723 – 1804",
    addressVi: "Núi Thiên Nhẫn & xã Kim Song Trường, huyện Đức Thọ - Can Lộc, Hà Tĩnh",
    addressEn: "Thien Nhan Mountain & Duc Tho District, Ha Tinh Province",
    coordinates: [105.6291, 18.5082],
  },
  {
    slug: "den-tho-nguyen-bieu",
    wikiTitleVi: "Nguyễn Biểu",
    wikiTitleEn: "Nguyen Bieu",
    commonsQuery: "Nguyen Bieu Duc Tho",
    imageKeywords: ["nguyen bieu", "yen ho", "duc tho", "song la"],
    category: "celebrity",
    district: "Đức Thọ",
    era: "Thế kỷ XV (Thời Hậu Trần)",
    addressVi: "Đền thờ Nghĩa vương Nguyễn Biểu, xã Yên Hồ, huyện Đức Thọ, Hà Tĩnh",
    addressEn: "Nguyen Bieu Temple, Yen Ho Commune, Duc Tho District, Ha Tinh Province",
    coordinates: [105.6431, 18.5512],
  },
  {
    slug: "den-le-khoi-cua-sot",
    wikiTitleVi: "Lê Khôi",
    wikiTitleEn: "Le Khoi Temple Ha Tinh",
    commonsQuery: "Den Le Khoi Ha Tinh",
    imageKeywords: ["le khoi", "chieu trung", "cua sot"],
    category: "celebrity",
    district: "Lộc Hà",
    era: "Thế kỷ XV (Thời Lê sơ)",
    addressVi: "Đền Chiêu Trưng chân núi Long Ngâm, cửa biển Cửa Sót, Lộc Hà, Hà Tĩnh",
    addressEn: "Chieu Trung Temple at Cua Sot Estuary, Loc Ha District, Ha Tinh Province",
    coordinates: [105.9154, 18.4581],
  },
  {
    slug: "hoang-xuan-han-duc-tho",
    wikiTitleVi: "Hoàng Xuân Hãn",
    wikiTitleEn: "Hoàng Xuân Hãn",
    commonsQuery: "Hoang Xuan Han",
    commonsCategory: "Category:Hoàng Xuân Hãn",
    imageKeywords: ["hoang xuan han", "yen ho", "duc tho"],
    category: "celebrity",
    district: "Đức Thọ",
    era: "1908 – 1996",
    addressVi: "Làng Yên Hồ, huyện Đức Thọ, tỉnh Hà Tĩnh",
    addressEn: "Yen Ho Village, Duc Tho District, Ha Tinh Province",
    coordinates: [105.6361, 18.5458],
  },
  {
    slug: "nguyen-dong-chi-can-loc",
    wikiTitleVi: "Nguyễn Đổng Chi",
    wikiTitleEn: "Nguyễn Đổng Chi",
    commonsQuery: "Nguyen Dong Chi",
    commonsCategory: "Category:Nguyễn Đổng Chi",
    imageKeywords: ["nguyen dong chi", "ich hau", "loc ha"],
    category: "celebrity",
    district: "Lộc Hà",
    era: "1915 – 1984",
    addressVi: "Làng Ích Hậu, huyện Lộc Hà, tỉnh Hà Tĩnh",
    addressEn: "Ich Hau Village, Loc Ha District, Ha Tinh Province",
    coordinates: [105.8264, 18.4648],
  },
  {
    slug: "nha-tho-chinh-toa-van-hanh",
    wikiTitleVi: "Nhà thờ chính tòa Văn Hạnh",
    wikiTitleEn: "Văn Hạnh Cathedral",
    commonsQuery: "Van Hanh Cathedral",
    commonsCategory: "Category:Văn Hạnh Cathedral",
    imageKeywords: ["van hanh", "giao phan ha tinh"],
    category: "landmark",
    district: "TP. Hà Tĩnh",
    era: "Công trình kiến trúc tôn giáo",
    addressVi: "Xã Thạch Trung, TP. Hà Tĩnh, tỉnh Hà Tĩnh",
    addressEn: "Thach Trung Commune, Ha Tinh City, Ha Tinh Province",
    coordinates: [105.8935, 18.3742],
  },
  {
    slug: "phong-trao-xo-viet-nghe-tinh",
    wikiTitleVi: "Xô Viết Nghệ Tĩnh",
    wikiTitleEn: "Nghệ-Tĩnh Soviets",
    commonsQuery: "Xo Viet Nghe Tinh",
    commonsCategory: "Category:Nghệ Tĩnh Soviet",
    imageKeywords: ["xo viet nghe tinh", "nghe tinh soviet", "thanh nghe tinh"],
    category: "relic",
    district: "Can Lộc - Thạch Hà",
    era: "1930 – 1931",
    addressVi: "Ngã ba Nghèn (Can Lộc) & Khu lưu niệm Xô Viết Nghệ Tĩnh, Hà Tĩnh",
    addressEn: "Nghen Crossroads & Xo Viet Nghe Tinh Relic Sites, Ha Tinh Province",
    coordinates: [105.7641, 18.4485],
  },
  {
    slug: "ho-dac-di-duc-tho",
    wikiTitleVi: "Hồ Đắc Di",
    wikiTitleEn: "Hồ Đắc Di",
    commonsQuery: "Ho Dac Di",
    commonsCategory: "Category:Hồ Đắc Di",
    imageKeywords: ["ho dac di"],
    category: "celebrity",
    district: "Hà Tĩnh",
    era: "1900 – 1984",
    addressVi: "Danh nhân y khoa gắn với vùng đất Hà Tĩnh - Nghệ Tĩnh",
    addressEn: "Renowned Medical Pioneer honored in Ha Tinh",
    coordinates: [105.8965, 18.3422],
  },
  {
    slug: "thanh-son-phong-ham-nghi",
    wikiTitleVi: "Phong trào Cần Vương",
    wikiTitleEn: "Can Vuong movement",
    commonsQuery: "Ham Nghi Can Vuong",
    imageKeywords: ["ham nghi", "can vuong", "son phong"],
    category: "relic",
    district: "Hương Khê",
    era: "1885 – 1888",
    addressVi: "Thành Sơn Phòng, xã Phú Gia, huyện Hương Khê, tỉnh Hà Tĩnh",
    addressEn: "Son Phong Citadel, Phu Gia Commune, Huong Khe District, Ha Tinh Province",
    coordinates: [105.6264, 18.1337],
  },
];

const WIKI_DISCOVERY_KEYWORDS = [
  "danh lam thắng cảnh Hà Tĩnh",
  "khu du lịch sinh thái Hà Tĩnh",
  "di tích quốc gia đặc biệt Hà Tĩnh",
  "đền chùa nổi tiếng Hà Tĩnh",
  "danh nhân lịch sử Hà Tĩnh",
  "anh hùng liệt sĩ quê Hà Tĩnh",
  "núi sông hồ thác Hà Tĩnh",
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

interface WikiApiPage {
  title?: string;
  extract?: string;
  fullurl?: string;
  thumbnail?: { source?: string };
  coordinates?: Array<{ lat?: number; lon?: number }>;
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
} | null> {
  const endpoint = `https://${lang}.wikipedia.org/w/api.php`;
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    prop: "extracts|pageimages|info|coordinates",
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
    const coord = page.coordinates?.[0];
    const coordinates: [number, number] | undefined =
      typeof coord?.lon === "number" && typeof coord?.lat === "number"
        ? [coord.lon, coord.lat]
        : undefined;

    return {
      title: page.title ?? title,
      extract: cleanExtract,
      url:
        page.fullurl ??
        `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title)}`,
      thumbnail: validThumb,
      coordinates,
    };
  } catch {
    return null;
  }
}

interface GalleryEntry {
  url: string;
  caption: string;
  attribution: string;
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

function buildSubjectMatchPhrases(rawTitle: string): string[] {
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
    "danh",
    "thang",
    "lam",
    "co",
    "tong",
    "bi",
    "thu",
    "dai",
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
    "thi",
    "tran",
    "ha",
    "tinh",
    "viet",
    "nam",
    "cong",
    "vien",
    "du",
    "va",
  ]);

  const clean = normalizeSearchText(rawTitle.replace(/\([^)]*\)/g, " "));
  const phrases = new Set<string>();
  if (clean.length >= 4) phrases.add(clean);

  const tokens = clean.split(" ").filter((t) => t.length >= 2 && !stopWords.has(t));
  if (tokens.length >= 2) {
    phrases.add(tokens.join(" "));
    // Thêm cụm 2 từ liên tiếp quan trọng (vd: "huong tich", "dong loc", "nguyen du", "tran phu", "hong linh")
    for (let i = 0; i < tokens.length - 1; i++) {
      phrases.add(`${tokens[i]} ${tokens[i + 1]}`);
    }
  } else if (tokens.length === 1 && tokens[0].length >= 4) {
    phrases.add(tokens[0]);
  }

  return Array.from(phrases);
}

function isCleanPhotoCandidate(fileTitle: string, imageUrl: string): boolean {
  if (!imageUrl || !/\.(jpg|jpeg|png|webp)(\?|$)/i.test(imageUrl)) {
    return false;
  }
  const lower = `${fileTitle} ${imageUrl}`.toLowerCase();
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
    "da lat",
    "nha_trang",
    "nha trang",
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
    "trường_mầm_non",
    "truong_mam_non",
    "trường_tiểu_học",
    "truong_tieu_hoc",
    "trường_thpt",
    "truong_thpt",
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
  ];
  return !blockedPatterns.some((pat) => lower.includes(pat));
}

function isImageStrictlyRelevantToSubject(
  fileTitle: string,
  descriptionText: string,
  subjectTitle: string,
  extraKeywords: string[] = []
): boolean {
  const haystack = normalizeSearchText(`${fileTitle} ${descriptionText}`);
  const phrases = new Set(buildSubjectMatchPhrases(subjectTitle));
  for (const kw of extraKeywords) {
    const cleanKw = normalizeSearchText(kw);
    if (cleanKw.length >= 4) phrases.add(cleanKw);
  }
  if (phrases.size === 0) return false;
  for (const phrase of phrases) {
    if (haystack.includes(phrase)) return true;
  }
  return false;
}

async function fetchWikipediaArticleImages(
  lang: "vi" | "en",
  title: string,
  subjectTitle: string,
  extraKeywords: string[] = []
): Promise<GalleryEntry[]> {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    generator: "images",
    gimlimit: "18",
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
        signal: AbortSignal.timeout(3000),
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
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
                ImageDescription?: { value?: string };
              };
            }>;
          }
        >;
      };
    };
    const pages = data.query?.pages;
    if (!pages) return [];

    const results: GalleryEntry[] = [];
    for (const key of Object.keys(pages)) {
      const pageTitle = pages[key]?.title ?? "";
      const info = pages[key]?.imageinfo?.[0];
      const imageUrl = info?.thumburl || info?.url || "";
      if (!isCleanPhotoCandidate(pageTitle, imageUrl)) continue;

      const desc = stripHtml(info?.extmetadata?.ImageDescription?.value ?? "");
      if (
        !isImageStrictlyRelevantToSubject(
          pageTitle,
          desc,
          subjectTitle,
          extraKeywords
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
        url: imageUrl.split("?")[0],
        caption: desc ? desc.slice(0, 120) : cleanName.slice(0, 120),
        attribution: `${artist} (${license}) — Wikipedia / Wikimedia Commons`,
      });
    }
    return results;
  } catch {
    return [];
  }
}

async function fetchWikimediaCommonsImages(
  query: string,
  subjectTitle: string,
  limit = 16,
  extraKeywords: string[] = []
): Promise<GalleryEntry[]> {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: `intitle:"${query}"`,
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
                ImageDescription?: { value?: string };
              };
            }>;
          }
        >;
      };
    };
    const pages = data.query?.pages;
    if (!pages) return [];

    const results: GalleryEntry[] = [];
    for (const key of Object.keys(pages)) {
      const pageTitle = pages[key]?.title ?? "";
      const info = pages[key]?.imageinfo?.[0];
      const imageUrl = info?.thumburl || info?.url || "";
      if (!isCleanPhotoCandidate(pageTitle, imageUrl)) continue;

      const desc = stripHtml(info?.extmetadata?.ImageDescription?.value ?? "");
      if (
        !isImageStrictlyRelevantToSubject(
          pageTitle,
          desc,
          subjectTitle,
          extraKeywords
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
        url: imageUrl.split("?")[0],
        caption: desc ? desc.slice(0, 120) : cleanName.slice(0, 120),
        attribution: `${artist} (${license}) — Wikimedia Commons`,
      });
    }
    return results;
  } catch {
    return [];
  }
}

async function fetchWikimediaCategoryImages(
  categoryTitle: string | undefined,
  subjectTitle: string,
  extraKeywords: string[] = [],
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
                ImageDescription?: { value?: string };
              };
            }>;
          }
        >;
      };
    };
    const pages = data.query?.pages;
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
          subjectTitle,
          extraKeywords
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
        attribution: `${artist} (${license}) — Wikimedia Commons`,
      });
    }
    return results;
  } catch {
    return [];
  }
}

async function discoverDynamicWikiTargets(
  existingSlugs: Set<string>,
  existingTitlesLower: Set<string>,
  limit: number
): Promise<WikiTarget[]> {
  const keyword =
    WIKI_DISCOVERY_KEYWORDS[
      Math.floor(Date.now() / (1000 * 60)) % WIKI_DISCOVERY_KEYWORDS.length
    ];

  const params = new URLSearchParams({
    action: "query",
    format: "json",
    list: "search",
    srsearch: keyword,
    srlimit: "10",
  });

  try {
    const res = await fetch(
      `https://vi.wikipedia.org/w/api.php?${params.toString()}`,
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
      query?: { search?: Array<{ title: string; snippet: string }> };
    };
    const candidates = data.query?.search ?? [];
    const found: WikiTarget[] = [];

    for (const c of candidates) {
      if (found.length >= limit) break;
      const titleLower = c.title.toLowerCase();
      const slug = toSlug(c.title);
      if (
        !slug ||
        existingSlugs.has(slug) ||
        existingTitlesLower.has(titleLower)
      ) {
        continue;
      }
      // Bỏ qua tuyệt đối đơn vị hành chính (huyện, xã, thị trấn, phường, tỉnh...), bóng đá, Hà Nội hoặc bài không phải danh thắng/di tích/danh nhân Hà Tĩnh
      const snippetText = stripHtml(c.snippet ?? "").toLowerCase();
      const combined = `${titleLower} ${snippetText}`;
      const isAdministrativeUnit =
        /^(xã|phường|thị trấn|huyện|thị xã|thành phố|tỉnh)\b/i.test(titleLower) ||
        /\b(là một xã|là một phường|là một thị trấn|là một huyện|là một thị xã|là một thành phố|đơn vị hành chính|xã thuộc huyện|phường thuộc|thị trấn thuộc|huyện thuộc tỉnh|tỉnh lộ|quốc lộ|ủy ban nhân dân|ubnd|công an|bệnh viện|trường thpt|trường thcs|trường tiểu học)\b/i.test(
          combined
        );
      if (
        isAdministrativeUnit ||
        titleLower === "hà tĩnh" ||
        titleLower === "chùa hương" ||
        titleLower.startsWith("chùa hà") ||
        titleLower.startsWith("danh sách") ||
        titleLower.startsWith("bản mẫu") ||
        /bóng đá|câu lạc bộ|kình địch|v\.league|hà nội|mỹ đức/i.test(combined) ||
        (!titleLower.includes("hà tĩnh") && !snippetText.includes("hà tĩnh"))
      ) {
        continue;
      }

      found.push({
        slug,
        wikiTitleVi: c.title,
        wikiTitleEn: c.title,
        commonsQuery: `${c.title} Ha Tinh`,
        category: /đền|di tích|thành|căn cứ/i.test(c.title)
          ? "relic"
          : /nguyễn|phan|trần|hà huy|lê/i.test(c.title)
          ? "celebrity"
          : "landmark",
        district: "Hà Tĩnh",
        era: "Di sản Hà Tĩnh",
        addressVi: "Tỉnh Hà Tĩnh, Việt Nam",
        addressEn: "Ha Tinh Province, Vietnam",
        coordinates: [105.9014, 18.3428],
      });
    }

    return found;
  } catch {
    return [];
  }
}

function buildGalleryList(params: {
  titleVi: string;
  viThumb?: string;
  enThumb?: string;
  articleImages?: GalleryEntry[];
  commonsImages?: GalleryEntry[];
  existingGallery?: GalleryEntry[];
}): GalleryEntry[] {
  const seen = new Set<string>();
  const combined: GalleryEntry[] = [];

  const pushUnique = (entry: GalleryEntry) => {
    const normalized = entry.url.split("?")[0];
    if (!entry.url || seen.has(normalized)) return;
    seen.add(normalized);
    combined.push(entry);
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
  for (const img of params.articleImages ?? []) {
    pushUnique(img);
  }
  for (const img of params.commonsImages ?? []) {
    pushUnique(img);
  }
  for (const img of params.existingGallery ?? []) {
    pushUnique(img);
  }

  return combined.slice(0, 8);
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

  const existingDocs = await HeritageItem.find(
    {},
    { slug: 1, "title.vi": 1 }
  ).lean();
  const existingSlugs = new Set(existingDocs.map((d) => d.slug));
  const existingTitlesLower = new Set(
    existingDocs.map((d) => d.title.vi.toLowerCase())
  );

  let pendingTargets = DISCOVERY_TARGETS.filter(
    (t) => !existingSlugs.has(t.slug)
  ).slice(0, limit);

  if (pendingTargets.length === 0) {
    pendingTargets = await discoverDynamicWikiTargets(
      existingSlugs,
      existingTitlesLower,
      limit
    );
  }

  if (pendingTargets.length > 0) {
    for (const target of pendingTargets) {
      if (Date.now() - startedAt > 7200) break;

      const kw = target.imageKeywords ?? [];
      const [viWiki, enWiki, viArticleImgs, enArticleImgs, commonsImgs, categoryImgs] =
        await Promise.all([
          fetchWikipediaExtract("vi", target.wikiTitleVi),
          fetchWikipediaExtract("en", target.wikiTitleEn),
          fetchWikipediaArticleImages("vi", target.wikiTitleVi, target.wikiTitleVi, kw),
          fetchWikipediaArticleImages("en", target.wikiTitleEn, target.wikiTitleVi, kw),
          fetchWikimediaCommonsImages(
            target.commonsQuery ||
              target.wikiTitleVi.replace(/\([^)]*\)/g, "").trim(),
            target.wikiTitleVi,
            16,
            kw
          ),
          fetchWikimediaCategoryImages(
            target.commonsCategory,
            target.wikiTitleVi,
            kw,
            20
          ),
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

      const gallery = buildGalleryList({
        titleVi: title.vi,
        viThumb: viWiki?.thumbnail,
        enThumb: enWiki?.thumbnail,
        articleImages: [...viArticleImgs, ...enArticleImgs],
        commonsImages: [...categoryImgs, ...commonsImgs],
      });
      const coverImage = gallery[0];

      const resolvedCoords =
        viWiki?.coordinates ?? enWiki?.coordinates ?? target.coordinates;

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
            imageUrl: coverImage?.url ?? "",
            imageAttribution:
              coverImage?.attribution ?? "Wikimedia Commons / Wikipedia",
            gallery,
            wikiSourceUrl:
              viWiki?.url ??
              `https://vi.wikipedia.org/wiki/${encodeURIComponent(
                target.wikiTitleVi
              )}`,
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

      processedItems.push(title.vi);
      if (coverImage?.url) {
        updatedImages.push({ slug: target.slug, imageUrl: coverImage.url });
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
    // Ưu tiên làm mới các bài chưa đủ 5 ảnh trước, sau đó tới bài đồng bộ lâu nhất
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

      const matchedTarget = DISCOVERY_TARGETS.find((t) => t.slug === item.slug);
      const kw = matchedTarget?.imageKeywords ?? [];

      const wikiSearchVi = extractWikiTitleFromUrl(
        item.wikiSourceUrl,
        item.title.vi
      );
      const cleanSubjectQuery =
        matchedTarget?.commonsQuery ||
        wikiSearchVi.replace(/\([^)]*\)/g, "").trim();

      const [
        viWiki,
        enWiki,
        viArticleImgs,
        enArticleImgs,
        commonsImgs,
        categoryImgs,
      ] = await Promise.all([
        fetchWikipediaExtract("vi", wikiSearchVi),
        fetchWikipediaExtract("en", item.title.en),
        fetchWikipediaArticleImages("vi", wikiSearchVi, item.title.vi, kw),
        fetchWikipediaArticleImages("en", item.title.en, item.title.vi, kw),
        fetchWikimediaCommonsImages(cleanSubjectQuery, item.title.vi, 16, kw),
        fetchWikimediaCategoryImages(
          matchedTarget?.commonsCategory,
          item.title.vi,
          kw,
          20
        ),
      ]);

      // Lọc lại cả gallery cũ nếu từng dính ảnh không đúng chủ đề
      const cleanedExisting = (item.gallery ?? []).filter((g) => {
        if (!isCleanPhotoCandidate(g.caption || "", g.url)) return false;
        if (item.isSeeded) return true;
        return isImageStrictlyRelevantToSubject(
          g.caption || "",
          g.url,
          item.title.vi,
          kw
        );
      });

      const gallery = buildGalleryList({
        titleVi: item.title.vi,
        viThumb: viWiki?.thumbnail,
        enThumb: enWiki?.thumbnail,
        articleImages: [...viArticleImgs, ...enArticleImgs],
        commonsImages: [...categoryImgs, ...commonsImgs],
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
