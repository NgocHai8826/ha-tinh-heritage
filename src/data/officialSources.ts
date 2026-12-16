export interface OfficialSourceInfo {
  url: string;
  publisherName: string;
  title: string;
}

/**
 * Verified non-Wikipedia official and press introductory article URLs
 * for curated Ha Tinh heritage, scenic, tourism, and historical entries.
 * Every URL has been checked to return HTTP 200 with topic-specific content.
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
    url: "https://hatinh.nssc.gov.vn/van-mieu-ha-tinh/",
    publisherName: "Sở KH&CN Hà Tĩnh (NSSC)",
    title: "Văn miếu Hà Tĩnh - Biểu tượng đạo học truyền thống đất Hồng Lam",
  },
  "chua-huong-tich-ha-tinh": {
    url: "https://special.nhandan.vn/Chua-Huong-Tich-ngoi-co-tu-an-minh-giua-lung-chung-day-Hong-Linh/index.html",
    publisherName: "Báo Nhân Dân",
    title: "Chùa Hương Tích, ngôi cổ tự ẩn mình trên lưng chừng dãy Hồng Lĩnh",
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
    url: "https://baohatinh.vn/chieu-trung-dai-vuong-linh-thieng-mot-ngoi-den-post61105.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Chiêu Trưng Đại Vương - Linh thiêng một ngôi đền",
  },
  "khu-tuong-niem-ly-tu-trong": {
    url: "https://baohatinh.vn/tham-khu-tuong-niem-anh-hung-liet-sy-ly-tu-trong-o-ha-tinh-post208991.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Thăm Khu tưởng niệm Anh hùng liệt sỹ Lý Tự Trọng ở Hà Tĩnh",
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
  "chua-tuong-son": {
    url: "https://baohatinh.vn/tham-ngoi-chua-thieng-gan-lien-voi-dai-danh-y-le-huu-trac-post236257.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Thăm ngôi chùa thiêng gắn liền với Đại danh y Lê Hữu Trác",
  },
  "dang-tat": {
    url: "https://tungloc.hatinh.gov.vn/vi/bai-viet/di-tich-quoc-gia-den-tho-dang-tat-dang-dung---noi-ngan-vang-bai-tho-cam-hoai",
    publisherName: "Cổng TTĐT Tùng Lộc - Hà Tĩnh",
    title: "Di tích quốc gia đền thờ Đặng Tất, Đặng Dung - nơi ngân vang bài thơ Cảm hoài",
  },
  "thanh-sen": {
    url: "https://baohatinh.vn/thanh-co-ha-tinh-dau-tich-va-huyen-thoai-post171460.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Thành cổ Hà Tĩnh - dấu tích và huyền thoại",
  },
  "cua-khau": {
    url: "https://baohatinh.vn/cua-bien-nhung-dau-an-van-hoa-ha-tinh-post302338.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Cửa biển - những dấu ấn văn hóa Hà Tĩnh",
  },
  "song-la": {
    url: "https://baohatinh.vn/lang-dong-dong-la-post175443.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Lắng đọng dòng La",
  },
  "song-lam": {
    url: "https://baohatinh.vn/danh-thuc-tiem-nang-du-lich-ben-dong-lam-post315228.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Đánh thức tiềm năng du lịch bên dòng Lam",
  },
  "day-nui-hoanh-son": {
    url: "https://baohatinh.vn/hoanh-son-noi-bien-nui-giao-hoa-khoi-nguon-khat-vong-post292682.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Hoành Sơn - nơi biển núi giao hòa, khởi nguồn khát vọng",
  },
  "song-ngan-pho": {
    url: "https://vnexpress.net/ngoi-den-500-tuoi-ben-song-ngan-pho-4332177.html",
    publisherName: "Báo VnExpress",
    title: "Ngôi đền 500 tuổi bên sông Ngàn Phố",
  },
  "song-nghen": {
    url: "https://baohatinh.vn/dau-an-ben-dong-song-nghen-post261171.html",
    publisherName: "Báo Hà Tĩnh",
    title: "Dấu ấn bên dòng sông Nghèn",
  },
  "thien-nhan-day-nui": {
    url: "https://cms.baotangnghean.baotangso.com/vi/place/details/nui-thien-nhan-va-thanh-luc-nien-40",
    publisherName: "Bảo tàng Nghệ An - Di tích số",
    title: "Núi Thiên Nhẫn và Thành Lục Niên",
  },
};

function detectPublisherName(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes("baohatinh.vn")) return "Báo Hà Tĩnh";
  if (lower.includes("nssc.gov.vn")) return "Sở KH&CN Hà Tĩnh";
  if (lower.includes("hatinh.gov.vn")) return "Cổng TTĐT tỉnh Hà Tĩnh";
  if (lower.includes("nhandan.vn")) return "Báo Nhân Dân";
  if (lower.includes("vnanet.vn")) return "Thông tấn xã Việt Nam";
  if (lower.includes("baotang")) return "Bảo tàng Di tích số";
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
    /wikipedia\.org|wikimedia\.org|tim-kiem\.html|\/search\b/i.test(trimmed)
  ) {
    return null;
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
