export interface PriorityLocationProfile {
  slug: string;
  locationName: string;
  aliases: string[];
  keywords: string[];
  mustContainAny: string[];
  forbiddenTerms: string[];
  categoryHint: "landmark" | "celebrity" | "relic" | "tourism";
  district: string;
  officialReferenceUrls: string[];
}

/**
 * 10 địa điểm ưu tiên cần xử lý riêng bộ từ khóa tìm kiếm (có dấu, không dấu,
 * tên gọi khác, nhân vật liên quan, địa danh Hà Tĩnh & tiếng Anh) và lọc sai lệch tuyệt đối.
 */
export const PRIORITY_LOCATION_PROFILES: PriorityLocationProfile[] = [
  {
    slug: "ho-ke-go",
    locationName: "Hồ Kẻ Gỗ",
    aliases: [
      "Hồ Kẻ Gỗ & Khu Bảo tồn Thiên nhiên Kẻ Gỗ",
      "Khu bảo tồn thiên nhiên Kẻ Gỗ",
      "Kẻ Gỗ",
    ],
    keywords: [
      "Hồ Kẻ Gỗ",
      "Ho Ke Go",
      "Hồ Kẻ Gỗ Cẩm Xuyên Hà Tĩnh",
      "Ho Ke Go Cam Xuyen Ha Tinh",
      "Khu bảo tồn thiên nhiên Kẻ Gỗ",
      "Ke Go Lake Ha Tinh Vietnam",
      "Ke Go Reservoir",
    ],
    mustContainAny: ["ke go", "kẻ gỗ"],
    forbiddenTerms: [
      "tau voi",
      "tàu voi",
      "ky anh",
      "kỳ anh",
      "ky thinh",
      "kỳ thịnh",
      "hoanh son",
      "hoành sơn",
      "pelodiscus",
      "do go",
      "đồ gỗ",
      "ke giay",
      "kệ giấy",
      "jaguar",
      "great lakes",
    ],
    categoryHint: "landmark",
    district: "Cẩm Xuyên",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/H%E1%BB%93_K%E1%BA%BB_G%E1%BB%97",
      "https://hatinh.gov.vn/",
      "https://baohatinh.vn/",
    ],
  },
  {
    slug: "den-cho-cui-nghi-xuan",
    locationName: "Đền Chợ Củi",
    aliases: ["Đền Củi", "Đền Quan Hoàng Mười Chợ Củi", "Thánh Mẫu Linh từ"],
    keywords: [
      "Đền Chợ Củi",
      "Den Cho Cui",
      "Đền Chợ Củi Hà Tĩnh",
      "Đền Chợ Củi Nghi Xuân",
      "Den Cho Cui Ha Tinh Vietnam",
      "Đền thờ Thánh Mẫu Chợ Củi",
      "Đền Quan Hoàng Mười Chợ Củi",
    ],
    mustContainAny: ["cho cui", "chợ củi", "den cui", "đền củi"],
    forbiddenTerms: ["hydrus", "mtskheta", "an sinh", "cho lon"],
    categoryHint: "relic",
    district: "Nghi Xuân",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/%C4%90%E1%BB%81n_Ch%E1%BB%A3_C%E1%BB%A7i",
      "https://hatinh.gov.vn/",
    ],
  },
  {
    slug: "den-tho-nguyen-bieu",
    locationName: "Đền thờ Nguyễn Biểu",
    aliases: ["Nguyễn Biểu", "Nghĩa vương Nguyễn Biểu", "Đền Nghĩa Vương"],
    keywords: [
      "Đền thờ Nguyễn Biểu",
      "Den tho Nguyen Bieu",
      "Nguyễn Biểu Hà Tĩnh",
      "Nguyen Bieu Duc Tho Ha Tinh",
      "Nghĩa vương Nguyễn Biểu",
      "Nguyen Bieu Ha Tinh Vietnam",
    ],
    mustContainAny: ["nguyen bieu", "nguyễn biểu", "nghia vuong"],
    forbiddenTerms: [
      "saigon",
      "tran hung dao",
      "shell gas",
      "ban nha",
      "mat pho",
      "cho quan",
      "quan 5",
    ],
    categoryHint: "celebrity",
    district: "Đức Thọ",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/Nguy%E1%BB%85n_Bi%E1%BB%83u",
      "https://hatinh.gov.vn/",
    ],
  },
  {
    slug: "chua-chan-tien-loc-ha",
    locationName: "Chùa Chân Tiên",
    aliases: ["Chùa Chân Tiên Lộc Hà", "Núi Tiên Am Chùa Chân Tiên"],
    keywords: [
      "Chùa Chân Tiên",
      "Chua Chan Tien",
      "Chùa Chân Tiên Hà Tĩnh",
      "Chùa Chân Tiên Lộc Hà",
      "Chan Tien Pagoda Ha Tinh Vietnam",
      "Núi Tiên Am Chân Tiên",
    ],
    mustContainAny: ["chan tien", "chân tiên"],
    forbiddenTerms: ["chua thay", "chùa thầy", "linh tien", "nha trang", "khanh ngoc"],
    categoryHint: "relic",
    district: "Lộc Hà",
    officialReferenceUrls: ["https://hatinh.gov.vn/", "https://baohatinh.vn/"],
  },
  {
    slug: "nguyen-thiep-la-son-phu-tu",
    locationName: "Nguyễn Thiếp (La Sơn Phu Tử)",
    aliases: ["Nguyễn Thiếp", "La Sơn Phu Tử", "Mộ Nguyễn Thiếp"],
    keywords: [
      "Nguyễn Thiếp",
      "Nguyen Thiep",
      "La Sơn Phu Tử",
      "La Son Phu Tu",
      "Nguyễn Thiếp Hà Tĩnh",
      "La Son Phu Tu Ha Tinh Vietnam",
      "Khu di tích Nguyễn Thiếp Can Lộc",
    ],
    mustContainAny: [
      "nguyen thiep",
      "nguyễn thiếp",
      "la son phu tu",
      "la sơn phu tử",
    ],
    forbiddenTerms: [
      "truong thcs",
      "trường thcs",
      "iaea",
      "yukiya amano",
      "la son phu tu street",
      "da lat",
      "kiet o to",
      "tp hue",
      "cholon",
      "michael adipo",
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
    ],
    categoryHint: "celebrity",
    district: "Đức Thọ",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/Nguy%E1%BB%85n_Thi%E1%BA%BFp",
      "https://hatinh.gov.vn/",
    ],
  },
  {
    slug: "den-le-khoi-cua-sot",
    locationName: "Nhà thờ Lê Khôi / Đền Chiêu Trưng Đại vương Lê Khôi",
    aliases: [
      "Đền thờ Lê Khôi",
      "Đền Chiêu Trưng",
      "Đền Chiêu Trưng Đại vương Lê Khôi",
      "Lê Khôi",
    ],
    keywords: [
      "Đền thờ Lê Khôi",
      "Den tho Le Khoi",
      "Nhà thờ Lê Khôi",
      "Đền Chiêu Trưng Đại vương Lê Khôi",
      "Den Chieu Trung Ha Tinh",
      "Lê Khôi Cửa Sót Hà Tĩnh",
      "Le Khoi Temple Ha Tinh Vietnam",
    ],
    mustContainAny: ["le khoi", "lê khôi", "chieu trung", "chiêu trưng"],
    forbiddenTerms: [],
    categoryHint: "celebrity",
    district: "Lộc Hà",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/L%C3%AA_Kh%C3%B4i",
      "https://hatinh.gov.vn/",
    ],
  },
  {
    slug: "den-ba-hai",
    locationName: "Đền Bà Hải / Đền thờ Chế Thắng phu nhân Nguyễn Thị Bích Châu",
    aliases: [
      "Đền Bà Hải",
      "Đền Chế Thắng phu nhân",
      "Nguyễn Thị Bích Châu",
    ],
    keywords: [
      "Đền Bà Hải",
      "Den Ba Hai",
      "Đền Bà Hải Kỳ Anh Hà Tĩnh",
      "Đền thờ Chế Thắng phu nhân Nguyễn Thị Bích Châu",
      "Che Thang Phu Nhan Nguyen Thi Bich Chau",
      "Den Ba Hai Ha Tinh Vietnam",
    ],
    mustContainAny: [
      "ba hai",
      "bà hải",
      "bich chau",
      "bích châu",
      "che thang",
      "chế thắng",
    ],
    forbiddenTerms: [],
    categoryHint: "relic",
    district: "Thị xã Kỳ Anh",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/%C4%90%E1%BB%81n_B%C3%A0_H%E1%BA%A3i",
      "https://hatinh.gov.vn/",
    ],
  },
  {
    slug: "den-nha-ba",
    locationName: "Đền Vại / Đền Nhà Bà",
    aliases: ["Đền Vại", "Đền Nhà Bà", "Đền Nhà Bà (Đền Vại)"],
    keywords: [
      "Đền Vại",
      "Den Vai",
      "Đền Nhà Bà",
      "Den Nha Ba",
      "Đền Vại Vũ Quang Hà Tĩnh",
      "Đền Nhà Bà Hương Sơn Vũ Quang Hà Tĩnh",
      "Den Vai Ha Tinh Vietnam",
    ],
    mustContainAny: ["den vai", "đền vại", "den nha ba", "đền nhà bà"],
    forbiddenTerms: ["quan thanh", "quán thánh", "hanoi"],
    categoryHint: "relic",
    district: "Vũ Quang",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/%C4%90%E1%BB%81n_Nh%C3%A0_B%C3%A0",
      "https://hatinh.gov.vn/",
    ],
  },
  {
    slug: "mieu-ao",
    locationName: "Miếu Oa / Miếu Ao (Đền Cả)",
    aliases: ["Miếu Oa", "Miếu Ao", "Miếu Ao (Đền Cả)", "Đền Cả Thạch Hà"],
    keywords: [
      "Miếu Oa",
      "Mieu Oa",
      "Miếu Ao",
      "Mieu Ao",
      "Đền Cả Thạch Hà Hà Tĩnh",
      "Miếu Ao Hà Tĩnh",
      "Mieu Oa Ha Tinh Vietnam",
    ],
    mustContainAny: ["mieu oa", "miếu oa", "mieu ao", "miếu ao", "den ca thach ha"],
    forbiddenTerms: [],
    categoryHint: "relic",
    district: "Thạch Hà",
    officialReferenceUrls: ["https://hatinh.gov.vn/", "https://baohatinh.vn/"],
  },
  {
    slug: "mieu-tram-lam",
    locationName: "Miếu Trầm Lâm",
    aliases: ["Đền Trầm Lâm", "Đền thờ Đức Thánh Mẫu Trầm Lâm"],
    keywords: [
      "Miếu Trầm Lâm",
      "Mieu Tram Lam",
      "Đền Trầm Lâm Hương Khê Hà Tĩnh",
      "Miếu Trầm Lâm Phú Gia Hương Khê",
      "Mieu Tram Lam Ha Tinh Vietnam",
    ],
    mustContainAny: ["tram lam", "trầm lâm"],
    forbiddenTerms: ["chuamotcot", "chùa một cột"],
    categoryHint: "relic",
    district: "Hương Khê",
    officialReferenceUrls: [
      "https://vi.wikipedia.org/wiki/Mi%E1%BA%BFu_Tr%E1%BA%A7m_L%C3%A2m",
      "https://hatinh.gov.vn/",
    ],
  },
];

export function findPriorityProfile(
  slug?: string,
  titleVi?: string
): PriorityLocationProfile | undefined {
  const s = (slug || "").toLowerCase().trim();
  const t = (titleVi || "").toLowerCase().trim();
  return PRIORITY_LOCATION_PROFILES.find(
    (p) =>
      p.slug === s ||
      p.locationName.toLowerCase() === t ||
      p.aliases.some((a) => t.includes(a.toLowerCase()))
  );
}
