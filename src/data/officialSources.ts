export interface OfficialSourceInfo {
  url: string;
  publisherName: string;
  title: string;
}

/**
 * Verified non-Wikipedia official and press source URLs for all 27 Ha Tinh heritage entries.
 * Every URL has been resolved and verified to return HTTP 200 without Wikimedia 403 robot blocks.
 */
export const OFFICIAL_HERITAGE_SOURCE_MAP: Record<string, OfficialSourceInfo> = {
  "nga-ba-dong-loc": {
    url: "https://baohatinh.vn/quan-the-khu-di-tich-nga-ba-dong-loc-post250821.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Quần thể Khu di tích Ngã ba Đồng Lộc",
  },
  "khu-luu-niem-nguyen-du": {
    url: "https://tiendien.hatinh.gov.vn/vi/bai-viet/khu-di-tich-quoc-gia-dac-biet-nguyen-du-60-nam-gin-giu-toa-sang-gia-tri-di-san",
    publisherName: "Cổng TTĐT Tiên Điền - Hà Tĩnh",
    title: "Khu di tích Quốc gia đặc biệt Nguyễn Du 60 năm gìn giữ, tỏa sáng giá trị di sản",
  },
  "bien-thien-cam": {
    url: "https://baohatinh.vn/cam-nang-du-lich-bien-thien-cam-post308678.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Cẩm nang du lịch biển Thiên Cầm Hà Tĩnh",
  },
  "ho-ke-go": {
    url: "https://baohatinh.vn/du-ngoan-ho-ke-go-post132530.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Du ngoạn hồ Kẻ Gỗ",
  },
  "hai-thuong-lan-ong-le-huu-trac": {
    url: "https://baohatinh.vn/kham-pha-quan-the-khu-di-tich-hai-thuong-lan-ong-le-huu-trac-post277928.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Khám phá quần thể Khu di tích Hải Thượng Lãn Ông Lê Hữu Trác",
  },
  "khu-di-tich-tran-phu": {
    url: "https://chinhsachcuocsong.vnanet.vn/khu-di-tich-tong-bi-thu-tran-phu-dia-chi-do-giao-duc-truyen-thong-cach-mang/36647.html",
    publisherName: "Thông tấn xã Việt Nam",
    title: "Khu di tích Tổng Bí thư Trần Phú - địa chỉ đỏ giáo dục truyền thống cách mạng",
  },
  "van-mieu-ha-tinh": {
    url: "https://baohatinh.vn/cho-ngay-khai-hoi-van-mieu-o-ha-tinh-post307758.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Chờ ngày khai hội Văn Miếu ở Hà Tĩnh",
  },
  "chua-huong-tich-ha-tinh": {
    url: "https://baohatinh.vn/can-loc-to-chuc-le-khanh-dan-chua-huong-tich-nam-2025-post284380.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Can Lộc tổ chức lễ khánh đản chùa Hương Tích",
  },
  "phan-dinh-phung-ha-tinh": {
    url: "https://ductho.hatinh.gov.vn/vi/bai-viet/tham-khu-di-tich-nha-tho-dinh-nguyen-tien-sy-phan-dinh-phung-tai-lang-dong-thai",
    publisherName: "Cổng TTĐT Đức Thọ - Hà Tĩnh",
    title: "Thăm khu di tích nhà thờ Đình nguyên Tiến sỹ Phan Đình Phùng tại làng Đông Thái",
  },
  "khu-di-tich-ha-huy-tap": {
    url: "https://baohatinh.vn/ve-ha-tinh-tham-khu-di-tich-co-tong-bi-thu-ha-huy-tap-post210155.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Về Hà Tĩnh thăm Khu di tích cố Tổng Bí thư Hà Huy Tập",
  },
  "nui-hong-linh": {
    url: "https://nhandan.vn/chuyen-ghi-duoi-chan-nui-hong-linh-post439121.html",
    publisherName: "Báo Nhân Dân",
    title: "Chuyện ghi dưới chân núi Hồng Lĩnh",
  },
  "hoanh-son-quan-deo-ngang": {
    url: "https://baohatinh.vn/thuc-giac-don-binh-minh-o-hoanh-son-quan-post293708.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Thức giấc đón bình minh ở Hoành Sơn Quan",
  },
  "nguyen-cong-tru-nghi-xuan": {
    url: "https://baohatinh.vn/kham-pha-noi-tho-tu-danh-than-nguyen-cong-tru-post254891.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Khám phá nơi thờ tự danh thần Nguyễn Công Trứ",
  },
  "vuon-quoc-gia-vu-quang": {
    url: "https://nhandan.vn/vuon-quoc-gia-vu-quang-bao-ton-thien-nhien-va-phat-trien-du-lich-ben-vung-post853748.html",
    publisherName: "Báo Nhân Dân",
    title: "Vườn Quốc gia Vũ Quang: Bảo tồn thiên nhiên và phát triển du lịch bền vững",
  },
  "den-cho-cui-nghi-xuan": {
    url: "https://hatinh.gov.vn/vi/page/du-lich/diem-den/den-cho-cui-diem-den-tam-linh-ben-dong-lam",
    publisherName: "Cổng TTĐT tỉnh Hà Tĩnh",
    title: "Đền Chợ Củi - điểm đến tâm linh bên dòng Lam",
  },
  "chua-chan-tien-loc-ha": {
    url: "https://baohatinh.vn/kham-pha-tien-am-de-nhat-danh-lam-o-ha-tinh-post307963.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Khám phá Tiên Am đệ nhất danh lam ở Hà Tĩnh",
  },
  "nguyen-thiep-la-son-phu-tu": {
    url: "https://baohatinh.vn/la-son-phu-tu-nguyen-thiep-voi-danh-nhan-ho-nguyen-tien-dien-post256027.html",
    publisherName: "Báo Hà Tĩnh",
    title: "La Sơn phu tử Nguyễn Thiếp với danh nhân họ Nguyễn Tiên Điền",
  },
  "den-tho-nguyen-bieu": {
    url: "https://baohatinh.vn/muc-so-thi-ngoi-den-gan-600-nam-tuoi-o-ha-tinh-post233865.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Mục sở thị ngôi đền gần 600 năm tuổi ở Hà Tĩnh",
  },
  "den-le-khoi-cua-sot": {
    url: "https://baotanglichsu.vn/vi/Articles/3098/19477/danh-tuong-le-khoi-va-djen-tho-569-nam-tuoi.html",
    publisherName: "Bảo tàng Lịch sử Quốc gia",
    title: "Danh tướng Lê Khôi và đền thờ 569 năm tuổi",
  },
  "khu-tuong-niem-ly-tu-trong": {
    url: "https://baohatinh.vn/tinh-than-anh-ly-tu-trong-khat-vong-cua-thanh-nien-ha-tinh-post222825.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Tinh thần anh Lý Tự Trọng - khát vọng của thanh niên Hà Tĩnh",
  },
  "hoang-xuan-han-duc-tho": {
    url: "https://special.nhandan.vn/giao-su-hoang-xuan-han-mot-su-nghiep-mot-nguoi-con-dat-viet/index.html",
    publisherName: "Báo Nhân Dân",
    title: "Giáo sư Hoàng Xuân Hãn - một sự nghiệp, một người con đất Việt",
  },
  "nguyen-dong-chi-can-loc": {
    url: "https://baohatinh.vn/nguyen-dong-chi-1915-1984-post47600.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Nguyễn Đổng Chi (1915-1984)",
  },
  "den-ba-hai": {
    url: "https://baohatinh.vn/den-tho-nguyen-thi-bich-chau-post47610.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Đền thờ Nguyễn Thị Bích Châu",
  },
  "den-nha-ba": {
    url: "https://baohatinh.vn/le-hoi-truyen-thong-den-vai-post78802.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Lễ hội truyền thống Đền Vại (Đền Nhà Bà)",
  },
  "kenh-nha-le": {
    url: "https://vnexpress.net/dau-tich-kenh-nha-le-tai-ha-tinh-3300789.html",
    publisherName: "Báo VnExpress",
    title: "Dấu tích kênh nhà Lê tại Hà Tĩnh",
  },
  "mieu-ao": {
    url: "https://dongtien.hatinh.gov.vn/vi/bai-viet/mieu-ao---noi-luu-giu-hon-thieng-va-dau-xua-tren-manh-dat-dong-tien",
    publisherName: "Cổng TTĐT Đồng Tiến - Hà Tĩnh",
    title: "Miếu Ao - Nơi lưu giữ hồn thiêng và dấu xưa trên mảnh đất Đồng Tiến",
  },
  "mieu-tram-lam": {
    url: "https://baohatinh.vn/ve-tham-den-tram-lam-nghe-su-tich-ngam-bau-vat-vua-ban-post277975.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Về thăm đền Trầm Lâm nghe sử tích, ngắm báu vật vua ban",
  },
};

function detectPublisherName(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes("baohatinh.vn")) return "Báo Hà Tĩnh";
  if (lower.includes("hatinh.gov.vn")) return "Cổng TTĐT tỉnh Hà Tĩnh";
  if (lower.includes("nhandan.vn")) return "Báo Nhân Dân";
  if (lower.includes("vnanet.vn")) return "Thông tấn xã Việt Nam";
  if (lower.includes("baotanglichsu.vn")) return "Bảo tàng Lịch sử Quốc gia";
  if (lower.includes("vnexpress.net")) return "Báo VnExpress";
  return "Tư liệu chính thống";
}

export function resolveOfficialSourceInfo(
  slug: string,
  fallbackUrl?: string | null,
  titleVi?: string | null
): OfficialSourceInfo | null {
  const mapped = OFFICIAL_HERITAGE_SOURCE_MAP[slug];
  if (mapped) return mapped;
  const trimmed = String(fallbackUrl || "").trim();
  if (
    !trimmed ||
    /wikipedia\.org|wikimedia\.org/i.test(trimmed) ||
    (titleVi && /baohatinh\.vn\/tim-kiem\.html\?q=/i.test(trimmed))
  ) {
    const queryText = (titleVi || slug.replace(/-/g, " ")).trim();
    if (!queryText) return null;
    return {
      url: `https://baohatinh.vn/tim-kiem.html?q=${encodeURIComponent(queryText)}`,
      publisherName: "Báo Hà Tĩnh",
      title: `Tra cứu tư liệu ${queryText} trên Báo Hà Tĩnh`,
    };
  }
  return {
    url: trimmed,
    publisherName: detectPublisherName(trimmed),
    title: titleVi ? `Bài viết tư liệu về ${titleVi}` : "Trang tư liệu tham khảo",
  };
}

export function resolveOfficialSourceUrl(
  slug: string,
  fallbackUrl?: string | null,
  titleVi?: string | null
): string {
  return resolveOfficialSourceInfo(slug, fallbackUrl, titleVi)?.url || "";
}
