import type { HeritageCategory } from "@/models/HeritageItem";
import type { ViGiamGenre } from "@/models/ViGiamSong";

export interface SeedHeritageItem {
  slug: string;
  title: { vi: string; en: string };
  category: HeritageCategory;
  summary: { vi: string; en: string };
  description: { vi: string; en: string };
  history: { vi: string; en: string };
  highlights: { vi: string[]; en: string[] };
  address: { vi: string; en: string };
  district: string;
  era: string;
  imageUrl: string;
  imageAttribution: string;
  gallery: Array<{
    url: string;
    caption: string;
    attribution: string;
    alt?: string;
    license?: string;
    source?: string;
  }>;
  wikiSourceUrl: string;
  coordinates: [number, number]; // [lng, lat]
}

export interface SeedViGiamSong {
  slug: string;
  title: { vi: string; en: string };
  genre: ViGiamGenre;
  origin: { vi: string; en: string };
  artisticMeaning: { vi: string; en: string };
  lyrics: { vi: string; en: string };
  performanceContext: { vi: string; en: string };
  region: string;
  isCopyrighted: boolean;
  youtubeVideoId: string;
  listenUrl: string;
  originalSourceUrl: string;
  listenSourceName: string;
  referenceDocName: string;
  copyrightSource: string;
}

export interface SeedQuizQuestion {
  question: { vi: string; en: string };
  options: { vi: string[]; en: string[] };
  correctIndex: number;
  explanation: { vi: string; en: string };
  difficulty: "easy" | "medium" | "hard";
  relatedType: "heritage" | "vigiam";
  relatedTitle: string;
}

export const SEED_HERITAGE_ITEMS: SeedHeritageItem[] = [
  {
    slug: "chua-huong-tich-ha-tinh",
    title: {
      vi: "Chùa Hương Tích (Hoan Châu Đệ Nhất Danh Lam)",
      en: "Huong Tich Pagoda (Foremost Scenic Pagoda of Hoan Chau)",
    },
    category: "landmark",
    summary: {
      vi: "Ngôi cổ tự linh thiêng tọa lạc trên đỉnh núi Hương Tích thuộc dãy Hồng Lĩnh ở độ cao hơn 650m, được mệnh danh là Hoan Châu đệ nhất danh lam.",
      en: "A sacred ancient pagoda perched over 650 meters high atop Huong Tich Peak in the Hong Linh range, celebrated as the foremost scenic pagoda of ancient Hoan Chau.",
    },
    description: {
      vi: "Chùa Hương Tích nằm giữa rừng thông và mây núi Ngàn Hống hùng vĩ, nổi bật với kiến trúc cổ kính gồm Thượng điện, Đền Thiên Vương, Am Thánh Mẫu và Động Tiên Nữ. Du khách có thể leo hơn 1.000 bậc đá hoặc đi thuyền trên đập Nhà Đường kết hợp cáp treo để chiêm bái.",
      en: "Nestled amid pine forests and misty peaks of the Hong Linh mountains, Huong Tich Pagoda features historic sanctuaries including the Upper Shrine, Thien Vuong Temple, and Fairy Cave. Visitors ascend via scenic stone steps or combine a boat ride across Nha Duong Lake with a cable car.",
    },
    history: {
      vi: "Tương truyền chùa được xây dựng từ thời nhà Trần (thế kỷ XIII), gắn liền với truyền thuyết Công chúa Diệu Thiện tu hành đắc đạo hóa thành Phật Bà Quan Âm. Bia ký và chuông cổ tại chùa lưu dấu qua nhiều triều đại Lê, Nguyễn.",
      en: "Legend dates the pagoda to the Tran Dynasty (13th century), linked to Princess Dieu Thien who attained enlightenment as Bodhisattva Avalokiteshvara. Ancient steles and bronze bells preserve inscriptions from the Le and Nguyen dynasties.",
    },
    highlights: {
      vi: [
        "Độ cao 650m trên đỉnh Ngàn Hống, tầm nhìn bao quát đồng bằng Can Lộc",
        "Động Tiên Nữ, Miếu Cô và suối Giải Oan quanh năm mát lành",
        "Lễ hội Chùa Hương Tích khai hội từ ngày 18 tháng Giêng âm lịch",
      ],
      en: [
        "650m elevation atop Hong Linh Mountain overlooking Can Loc valley",
        "Fairy Cave, Shrine of the Maiden, and Giai Oan spring",
        "Annual Huong Tich Pagoda Festival opening on the 18th day of the first lunar month",
      ],
    },
    address: {
      vi: "Xã Thiên Lộc, huyện Can Lộc, tỉnh Hà Tĩnh",
      en: "Thien Loc Commune, Can Loc District, Ha Tinh Province",
    },
    district: "Can Lộc",
    era: "Thế kỷ XIII (Thời Trần)",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch%2C_H%C3%A0_T%C4%A9nh.JPG/960px-Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch%2C_H%C3%A0_T%C4%A9nh.JPG",
    imageAttribution: "Wikimedia Commons (CC BY-SA)",
    gallery: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch%2C_H%C3%A0_T%C4%A9nh.JPG/960px-Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch%2C_H%C3%A0_T%C4%A9nh.JPG",
        caption: "Chính điện Chùa Hương Tích trên đỉnh Ngàn Hống",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch_1%2C_Can_L%E1%BB%99c%2C_H%C3%A0_T%C4%A9nh.JPG/960px-Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch_1%2C_Can_L%E1%BB%99c%2C_H%C3%A0_T%C4%A9nh.JPG",
        caption: "Không gian núi rừng Hồng Lĩnh quanh chùa",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Am_Ph%E1%BA%ADt_B%C3%A0%2C_ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch%2C_H%C3%A0_T%C4%A9nh.JPG",
        caption: "Am Phật Bà tại quần thể Chùa Hương Tích",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/6/6d/%C4%90%C6%B0%E1%BB%9Dng_l%C3%AAn_ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch_2%2C_H%C3%A0_T%C4%A9nh.JPG",
        caption: "Bậc đá hành hương xuyên rừng thông lên chùa",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch_H%C3%A0_T%C4%A9nh_N%C6%A1i_C%C3%B4ng_Ch%C3%BAa_Di%E1%BB%87u_Thi%E1%BB%87n_H%C3%B3a_Ph%E1%BA%ADt.jpg/960px-Ch%C3%B9a_H%C6%B0%C6%A1ng_T%C3%ADch_H%C3%A0_T%C4%A9nh_N%C6%A1i_C%C3%B4ng_Ch%C3%BAa_Di%E1%BB%87u_Thi%E1%BB%87n_H%C3%B3a_Ph%E1%BA%ADt.jpg",
        caption: "Không gian thờ tự Công chúa Diệu Thiện tại Chùa Hương Tích",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/N%C3%BAi_H%E1%BB%93ng_L%C4%A9nh%2C_nh%C3%ACn_t%E1%BB%AB_Can_L%E1%BB%99c.JPG/960px-N%C3%BAi_H%E1%BB%93ng_L%C4%A9nh%2C_nh%C3%ACn_t%E1%BB%AB_Can_L%E1%BB%99c.JPG",
        caption: "Toàn cảnh dãy Hồng Lĩnh nhìn từ phía Can Lộc",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/N%C3%BAi_H%E1%BB%93ng_L%C4%A9nh%2C_nh%C3%ACn_t%E1%BB%AB_x%C3%A3_V%C6%B0%E1%BB%A3ng_L%E1%BB%99c%2C_huy%E1%BB%87n_Can_L%E1%BB%99c%2C_t%E1%BB%89nh_H%C3%A0_T%C4%A9nh.jpg/960px-N%C3%BAi_H%E1%BB%93ng_L%C4%A9nh%2C_nh%C3%ACn_t%E1%BB%AB_x%C3%A3_V%C6%B0%E1%BB%A3ng_L%E1%BB%99c%2C_huy%E1%BB%87n_Can_L%E1%BB%99c%2C_t%E1%BB%89nh_H%C3%A0_T%C4%A9nh.jpg",
        caption: "Dãy Hồng Lĩnh hùng vĩ quanh vùng Can Lộc - Chùa Hương Tích",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
    ],
    wikiSourceUrl: "https://special.nhandan.vn/Chua-Huong-Tich-ngoi-co-tu-an-minh-giua-lung-chung-day-Hong-Linh/index.html",
    coordinates: [105.7885, 18.5142],
  },
  {
    slug: "nga-ba-dong-loc",
    title: {
      vi: "Khu di tích Quốc gia đặc biệt Ngã ba Đồng Lộc",
      en: "Dong Loc Junction Special National Relic",
    },
    category: "relic",
    summary: {
      vi: "Địa danh lịch sử thiêng liêng trên tuyến đường Trường Sơn huyền thoại, nơi 10 nữ thanh niên xung phong Tiểu đội 4 đã anh dũng hy sinh năm 1968.",
      en: "A sacred historical landmark on the legendary Truong Son Trail where ten young female volunteers of Squad 4 sacrificed their lives in 1968.",
    },
    description: {
      vi: "Nằm trên giao điểm chiến lược của Tỉnh lộ 15 và Quốc lộ 15A, Ngã ba Đồng Lộc ngày nay là khu tưởng niệm trang nghiêm gồm Tượng đài Chiến thắng, Nhà bia tưởng niệm Thanh niên xung phong toàn quốc, Khu mộ 10 nữ anh hùng và Bảo tàng Đồng Lộc.",
      en: "Situated at the strategic junction of Route 15, Dong Loc Junction is now a solemn memorial complex featuring the Victory Monument, National Youth Volunteer Memorial Stele, the graves of the ten heroines, and the Dong Loc Museum.",
    },
    history: {
      vi: "Trong năm 1968, Ngã ba Đồng Lộc hứng chịu hàng chục nghìn tấn bom đạn nhằm cắt đứt mạch máu giao thông chi viện miền Nam. Ngày 24/7/1968, Tiểu đội 4 gồm 10 cô gái trẻ tuổi từ 17 đến 24 đã ngã xuống khi đang san lấp hố bom thông đường cho đoàn xe qua.",
      en: "Throughout 1968, Dong Loc Junction endured relentless bombing aimed at severing the supply line to the South. On July 24, 1968, ten young women aged 17 to 24 in Squad 4 perished while repairing bomb craters to keep the convoy road open.",
    },
    highlights: {
      vi: [
        "Khu mộ 10 nữ anh hùng liệt sĩ Thanh niên xung phong Tiểu đội 4",
        "Tháp chuông Đồng Lộc và Nhà truyền thống lưu giữ bức thư chị Võ Thị Tần",
        "Tượng đài Chiến thắng vươn cao giữa vùng đồi Can Lộc",
      ],
      en: [
        "Memorial tombs of the 10 Youth Volunteer Heroines of Squad 4",
        "Dong Loc Bell Tower and Museum preserving Vo Thi Tan's historic letters",
        "Soaring Victory Monument overlooking the Can Loc hills",
      ],
    },
    address: {
      vi: "Thị trấn Đồng Lộc, huyện Can Lộc, tỉnh Hà Tĩnh",
      en: "Dong Loc Town, Can Loc District, Ha Tinh Province",
    },
    district: "Can Lộc",
    era: "1968 (Kháng chiến chống Mỹ)",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Nga_Ba_Dong_Loc.jpg/960px-Nga_Ba_Dong_Loc.jpg",
    imageAttribution: "Wikimedia Commons (CC BY-SA)",
    gallery: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Nga_Ba_Dong_Loc.jpg/960px-Nga_Ba_Dong_Loc.jpg",
        caption: "Cổng chào Khu di tích Quốc gia đặc biệt Ngã ba Đồng Lộc",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Lighting_incense_at_the_Dong_Loc_Junction_memorial.jpg/960px-Lighting_incense_at_the_Dong_Loc_Junction_memorial.jpg",
        caption: "Du khách dâng hương tưởng niệm 10 nữ anh hùng Thanh niên xung phong",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/T%C6%B0%E1%BB%A3ng_%C4%91%C3%A0i.jpg/960px-T%C6%B0%E1%BB%A3ng_%C4%91%C3%A0i.jpg",
        caption: "Tượng đài 10 nữ anh hùng liệt sĩ tại Khu di tích Ngã ba Đồng Lộc",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/vi/thumb/0/04/Ng%C3%A3_ba_%C4%90%E1%BB%93ng_L%E1%BB%99c.jpg/960px-Ng%C3%A3_ba_%C4%90%E1%BB%93ng_L%E1%BB%99c.jpg",
        caption: "Khu tượng đài và khuôn viên Ngã ba Đồng Lộc",
        attribution: "Wikipedia Tiếng Việt",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/S%C3%B4ng_Ngh%C3%A8n%2C_%C4%91o%E1%BA%A1n_qua_Can_L%E1%BB%99c.JPG/960px-S%C3%B4ng_Ngh%C3%A8n%2C_%C4%91o%E1%BA%A1n_qua_Can_L%E1%BB%99c.JPG",
        caption: "Cảnh quan sông Nghèn vùng Can Lộc gần Khu di tích Ngã ba Đồng Lộc",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
    ],
    wikiSourceUrl: "https://baohatinh.vn/quan-the-khu-di-tich-nga-ba-dong-loc-post250821.html",
    coordinates: [105.7294, 18.4317],
  },
  {
    slug: "khu-luu-niem-nguyen-du",
    title: {
      vi: "Khu lưu niệm Đại thi hào Nguyễn Du (Tiên Điền)",
      en: "Nguyen Du Memorial Site (Tien Dien)",
    },
    category: "celebrity",
    summary: {
      vi: "Di tích Quốc gia đặc biệt tại quê hương Danh nhân văn hóa thế giới Nguyễn Du - tác giả kiệt tác Truyện Kiều bất hủ.",
      en: "Special National Relic in the hometown of World Cultural Celebrity Nguyen Du, author of the immortal literary masterpiece The Tale of Kieu.",
    },
    description: {
      vi: "Khu lưu niệm tọa lạc tại làng cổ Tiên Điền (thị trấn Tiên Điền, huyện Nghi Xuân, Hà Tĩnh), nằm bên hạ lưu dòng sông Lam yên bình. Bao quanh quần thể là vườn cây cổ thụ rợp bóng mát, hồ sen thanh tịnh, Nhà thờ dòng họ Nguyễn Tiên Điền, Nhà tư văn, Đàn tế, khu mộ cụ Nguyễn Du giữa cánh đồng Cùng và Bảo tàng trưng bày hàng nghìn hiện vật quý cùng các ấn bản Truyện Kiều bằng hơn 20 ngôn ngữ.",
      en: "Located in historic Tien Dien Village (Nghi Xuan District, Ha Tinh) beside the tranquil lower Lam River, the memorial complex is framed by shaded heritage gardens, lotus ponds, the Nguyen Ancestral Temple, Literary Hall, and exhibition museum housing rare artifacts and over 20 language editions of The Tale of Kieu.",
    },
    history: {
      vi: "Nguyễn Du (1765–1820), tự Tố Như, hiệu Thanh Hiên, xuất thân trong dòng họ khoa bảng danh giá tại Tiên Điền — nơi cảnh sắc sông Lam, núi Hồng nuôi dưỡng hồn thơ nhân đạo sâu sắc của ông. Năm 2013, UNESCO đã vinh danh ông là Danh nhân văn hóa thế giới nhân dịp kỷ niệm 250 năm ngày sinh.",
      en: "Nguyen Du (1765–1820), pen name To Nhu and Thanh Hien, was born into the renowned scholarly lineage of Tien Dien, surrounded by the serene Lam River and Hong Linh mountains. In 2013, UNESCO honored him as a World Cultural Celebrity on the 250th anniversary of his birth.",
    },
    highlights: {
      vi: [
        "Bộ sưu tập Truyện Kiều cổ bản Nôm và bản dịch đa ngôn ngữ",
        "Khu mộ Đại thi hào Nguyễn Du tại cánh đồng Cùng, Tiên Điền",
        "Không gian diễn xướng Trò Kiều và ngâm vịnh Truyện Kiều",
      ],
      en: [
        "Collection of antique Nom-script and multilingual editions of The Tale of Kieu",
        "Resting place of Nguyen Du in Tien Dien",
        "Traditional Tro Kieu folk performances and poetry recitals",
      ],
    },
    address: {
      vi: "Thị trấn Tiên Điền, huyện Nghi Xuân, tỉnh Hà Tĩnh",
      en: "Tien Dien Town, Nghi Xuan District, Ha Tinh Province",
    },
    district: "Nghi Xuân",
    era: "1765 – 1820",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/e/e3/T%C6%B0%E1%BB%A3ng_%C4%91%C3%A0i_c%E1%BB%A5_Nguy%E1%BB%85n_Du.jpg",
    imageAttribution: "Wikimedia Commons (CC BY-SA)",
    gallery: [
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/e/e3/T%C6%B0%E1%BB%A3ng_%C4%91%C3%A0i_c%E1%BB%A5_Nguy%E1%BB%85n_Du.jpg",
        caption: "Tượng đài Đại thi hào Nguyễn Du tại Khu lưu niệm Tiên Điền",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Nh%C3%A0_th%E1%BB%9D_c%E1%BB%A5_Nguy%E1%BB%85n_Du.jpg/960px-Nh%C3%A0_th%E1%BB%9D_c%E1%BB%A5_Nguy%E1%BB%85n_Du.jpg",
        caption: "Nhà thờ Đại thi hào Nguyễn Du tại xã Tiên Điền, Nghi Xuân",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/b/b5/T%E1%BB%AB_%C4%91%C6%B0%E1%BB%9Dng_c%E1%BB%A5_Nguy%E1%BB%85n_Du.jpg",
        caption: "Không gian cổ kính Từ đường cụ Nguyễn Du",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/3/37/T%C6%B0%E1%BB%A3ng_%C4%90%E1%BA%A1i_thi_h%C3%A0o_Nguy%E1%BB%85n_Du.jpg",
        caption: "Tượng Đại thi hào Nguyễn Du trong khuôn viên di tích",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Tomb_of_Nguy%E1%BB%85n_Du_and_students_from_Vinh_Middle_School.jpg/960px-Tomb_of_Nguy%E1%BB%85n_Du_and_students_from_Vinh_Middle_School.jpg",
        caption: "Khu mộ Đại thi hào Nguyễn Du tại cánh đồng Cùng, Tiên Điền",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/3/31/Ti%C3%AAn_%C4%90i%E1%BB%81n.jpg",
        caption: "Khung cảnh vùng quê Tiên Điền, huyện Nghi Xuân",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/S%C3%B4ng_Lam%2C_%C4%91o%E1%BA%A1n_qua_Nghi_Xu%C3%A2n%2C_H%C3%A0_T%C4%A9nh.JPG/960px-S%C3%B4ng_Lam%2C_%C4%91o%E1%BA%A1n_qua_Nghi_Xu%C3%A2n%2C_H%C3%A0_T%C4%A9nh.JPG",
        caption: "Sông Lam đoạn qua Nghi Xuân — khung cảnh thiên nhiên quanh quê hương Nguyễn Du",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
    ],
    wikiSourceUrl: "https://tiendien.hatinh.gov.vn/vi/bai-viet/khu-di-tich-quoc-gia-dac-biet-nguyen-du-60-nam-gin-giu-toa-sang-gia-tri-di-san",
    coordinates: [105.7642, 18.6756],
  },
  {
    slug: "bien-thien-cam",
    title: {
      vi: "Biển Thiên Cầm",
      en: "Thien Cam Beach",
    },
    category: "tourism",
    summary: {
      vi: "Bãi biển hình cánh cung dài gần 3km với tên gọi mang nghĩa 'Cung đàn trời', nổi tiếng bởi nước biển trong xanh và bãi cát mịn êm.",
      en: "A crescent-shaped 3km coastline whose name means 'Heavenly Lute', renowned for crystal-clear waters and gentle golden sands.",
    },
    description: {
      vi: "Thiên Cầm được ôm ấp bởi núi Thiên Cầm ở phía Nam và núi Đầu Voi ở phía Bắc, đối diện là đảo Hòn Én và Hòn Bớc. Âm thanh sóng vỗ vào hang đá tạo nên tiếng ngân vang như tiếng đàn trời giữa biển khơi.",
      en: "Framed by Thien Cam Mountain to the south and Dau Voi Mountain to the north, facing En and Boc islets, waves resonating through coastal caves produce a natural melody like a heavenly lute.",
    },
    history: {
      vi: "Tương truyền xưa kia Vua Hùng và sau này là Hồ Quý Ly khi đi qua vùng biển này nghe tiếng gió, tiếng sóng hòa cùng thông reo êm ái tựa cung đàn trời nên đặt tên là Thiên Cầm (Đàn Trời). Trên núi còn có chùa Yên Lạc cổ kính.",
      en: "Legend recounts that ancient kings and Ho Quy Ly, enchanted by the harmony of ocean waves, wind, and whispering pines sounding like a celestial instrument, named the bay Thien Cam (Heavenly Lute).",
    },
    highlights: {
      vi: [
        "Bãi tắm thoai thoải an toàn với làn nước xanh ngọc đặc trưng miền Trung",
        "Đảo Hòn Bớc, Hòn Én và chùa Yên Lạc trên sườn núi Thiên Cầm",
        "Đặc sản hải sản tươi ngon: mực nhảy Vũng Áng, cua đá, ghẹ Thiên Cầm",
      ],
      en: [
        "Gentle sloping beach with clear emerald-blue waters",
        "Boc Islet, En Islet, and ancient Yen Lac Pagoda on Thien Cam slope",
        "Fresh coastal cuisine including jumping squid and local sea crabs",
      ],
    },
    address: {
      vi: "Thị trấn Thiên Cầm, huyện Cẩm Xuyên, tỉnh Hà Tĩnh",
      en: "Thien Cam Town, Cam Xuyen District, Ha Tinh Province",
    },
    district: "Cẩm Xuyên",
    era: "Danh thắng thiên nhiên",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Thiencambeach.jpg/960px-Thiencambeach.jpg",
    imageAttribution: "Wikimedia Commons (CC BY-SA)",
    gallery: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Thiencambeach.jpg/960px-Thiencambeach.jpg",
        caption: "Toàn cảnh bãi biển Thiên Cầm trong buổi sớm với bãi cát phẳng mịn và làn nước trong xanh",
        alt: "Bãi biển Thiên Cầm Hà Tĩnh trong nắng sớm",
        attribution: "Wikimedia Commons (CC BY-SA)",
        license: "CC BY-SA",
        source: "Wikimedia Commons",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Morning_of_Thiencam.jpg/960px-Morning_of_Thiencam.jpg",
        caption: "Bình minh trên Biển Thiên Cầm rực rỡ bên những con thuyền vùng biển Cẩm Xuyên",
        alt: "Bình minh trên Biển Thiên Cầm Hà Tĩnh",
        attribution: "Wikimedia Commons (CC BY-SA)",
        license: "CC BY-SA",
        source: "Wikimedia Commons",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Thiencam4.jpg/960px-Thiencam4.jpg",
        caption: "Sóng biển dịu êm và bờ cát hình cánh cung đặc trưng của Biển Thiên Cầm",
        alt: "Bờ biển hình cánh cung tại Thiên Cầm",
        attribution: "Wikimedia Commons (CC BY-SA)",
        license: "CC BY-SA",
        source: "Wikimedia Commons",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Gocbaibien.jpg/960px-Gocbaibien.jpg",
        caption: "Góc bãi đá tự nhiên cuối bãi biển Thiên Cầm dưới chân núi Đầu Voi và núi Thiên Cầm",
        alt: "Bãi đá cuối bãi biển Thiên Cầm",
        attribution: "Wikimedia Commons (CC BY-SA)",
        license: "CC BY-SA",
        source: "Wikimedia Commons",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Camson_Pagoda.jpg/960px-Camson_Pagoda.jpg",
        caption: "Chùa Cầm Sơn (chùa Yên Lạc) cổ kính trên sườn núi Thiên Cầm nhìn ra biển",
        alt: "Chùa Cầm Sơn trên núi Thiên Cầm",
        attribution: "Wikimedia Commons (CC BY-SA)",
        license: "CC BY-SA",
        source: "Wikimedia Commons",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/vi/thumb/7/73/Thiencam.jpg/960px-Thiencam.jpg",
        caption: "Cảnh quan bờ biển Thiên Cầm ôm ấp bởi núi non và biển xanh miền Trung",
        alt: "Toàn cảnh Khu du lịch Biển Thiên Cầm",
        attribution: "Wikipedia Tiếng Việt (CC BY-SA)",
        license: "CC BY-SA",
        source: "Wikipedia Tiếng Việt",
      },
    ],
    wikiSourceUrl: "https://baohatinh.vn/cam-nang-du-lich-bien-thien-cam-post308678.html",
    coordinates: [106.1061, 18.2583],
  },
  {
    slug: "ho-ke-go",
    title: {
      vi: "Hồ Kẻ Gỗ & Khu Bảo tồn Thiên nhiên Kẻ Gỗ",
      en: "Ke Go Lake & Nature Reserve",
    },
    category: "landmark",
    summary: {
      vi: "Công trình đại thủy nông nổi tiếng gắn liền với ca khúc bất hủ 'Người đi xây hồ Kẻ Gỗ', bao quanh bởi rừng nguyên sinh xanh thẳm.",
      en: "An iconic reservoir immortalized in the beloved song 'Builders of Ke Go Lake', surrounded by lush primeval forest.",
    },
    description: {
      vi: "Hồ Kẻ Gỗ trải dài gần 30km với dung tích hơn 345 triệu m³ nước, cung cấp tưới tiêu cho hàng chục nghìn hecta đất nông nghiệp Hà Tĩnh. Mặt hồ phẳng lặng soi bóng núi rừng tạo nên bức tranh sơn thủy hữu tình.",
      en: "Stretching nearly 30km with a capacity exceeding 345 million cubic meters, Ke Go Lake irrigates tens of thousands of hectares across Ha Tinh while offering serene lakeside vistas framed by protected forest.",
    },
    history: {
      vi: "Được khởi công xây dựng từ năm 1976 đến 1979 với sức lao động phi thường của hàng vạn thanh niên, công nhân và nhân dân Hà Tĩnh ngay sau ngày thống nhất đất nước. Nhạc sĩ Nguyễn Văn Tý đã sáng tác ca khúc 'Người đi xây hồ Kẻ Gỗ' ca ngợi công trình lịch sử này.",
      en: "Constructed between 1976 and 1979 through the collective dedication of tens of thousands of young workers and residents right after national reunification, inspiring composer Nguyen Van Ty's famous anthem.",
    },
    highlights: {
      vi: [
        "Đập chính và cầu tràn Kẻ Gỗ dài kỳ vĩ giữa đại ngàn",
        "Đền thờ Cố Tổng Bí thư Lê Duẩn trên đảo giữa lòng hồ",
        "Hệ sinh thái đa dạng của Khu Bảo tồn Thiên nhiên Kẻ Gỗ",
      ],
      en: [
        "Monumental main dam and spillway set against forested hills",
        "Memorial Temple dedicated to Party General Secretary Le Duan on a lake island",
        "Rich biodiversity inside Ke Go Nature Reserve",
      ],
    },
    address: {
      vi: "Xã Cẩm Mỹ, huyện Cẩm Xuyên, tỉnh Hà Tĩnh",
      en: "Cam My Commune, Cam Xuyen District, Ha Tinh Province",
    },
    district: "Cẩm Xuyên",
    era: "1976 – 1979",
    imageUrl: "",
    imageAttribution: "Chờ tư liệu ảnh được cấp phép cho Hồ Kẻ Gỗ",
    gallery: [],
    wikiSourceUrl: "https://baohatinh.vn/du-ngoan-ho-ke-go-post132530.html",
    coordinates: [105.9469, 18.1489],
  },
  {
    slug: "hai-thuong-lan-ong-le-huu-trac",
    title: {
      vi: "Khu di tích Hải Thượng Lãn Ông Lê Hữu Trác",
      en: "Hai Thuong Lan Ong Le Huu Trac Relic Site",
    },
    category: "celebrity",
    summary: {
      vi: "Quần thể mộ và nhà thờ Đại danh y Lê Hữu Trác tại Hương Sơn — bậc y tổ Việt Nam được UNESCO vinh danh năm 2023.",
      en: "Tomb and memorial complex of Great Physician Le Huu Trac in Huong Son — Vietnam's patron master of traditional medicine honored by UNESCO in 2023.",
    },
    description: {
      vi: "Khu di tích gồm hai cụm không gian đặc sắc tại Hương Sơn: Nhà thờ Đại danh y tại thôn Bảo Thượng (xã Quang Diệm) ẩn mình giữa vườn thuốc nam xanh mát, và Quần thể mộ - Tượng đài uy nghi tọa lạc trên sườn núi Minh Tự (xã Sơn Trung). Đứng từ khu mộ nhìn xuống là khung cảnh núi non trập trùng bao bọc dòng sông Ngàn Phố thơ mộng uốn lượn bên thung lũng Hương Sơn.",
      en: "The complex spans two scenic locations in Huong Son: the Ancestral Shrine nestled amid medicinal gardens in Bao Thuong Village (Quang Diem Commune) and the hillside tomb and monument on Minh Tu Mountain (Son Trung Commune), surrounded by lush pine hills overlooking the poetic Ngan Pho River valley.",
    },
    history: {
      vi: "Lê Hữu Trác (1724–1791) dành hơn 30 năm sống tại Bàu Thượng, Hương Sơn để chữa bệnh cứu người và biên soạn bộ 'Hải Thượng Y Tông Tâm Lĩnh' gồm 28 tập, 66 quyển. Tháng 11/2023, UNESCO thông qua nghị quyết vinh danh kỷ niệm 300 năm ngày sinh của ông.",
      en: "Le Huu Trac (1724–1791) spent over 30 years in Bau Thuong, Huong Son healing villagers and compiling the 66-volume 'Hai Thuong Y Tong Tam Linh'. In November 2023, UNESCO officially honored his 300th birth anniversary.",
    },
    highlights: {
      vi: [
        "Bộ sách y học kinh điển Hải Thượng Y Tông Tâm Lĩnh và Thượng Kinh Ký Sự",
        "Quần thể mộ đá và tượng đài trên núi Minh Tự nhìn ra sông Ngàn Phố",
        "Lễ hội Hải Thượng Lãn Ông diễn ra vào dịp Rằm tháng Giêng hằng năm",
      ],
      en: [
        "Monumental medical encyclopedia Hai Thuong Y Tong Tam Linh",
        "Stone tomb complex and statue on Minh Tu Mountain by the Ngan Pho River",
        "Annual Hai Thuong Lan Ong Festival on the 15th day of the first lunar month",
      ],
    },
    address: {
      vi: "Xã Sơn Trung & xã Quang Diệm, huyện Hương Sơn, tỉnh Hà Tĩnh",
      en: "Son Trung & Quang Diem Communes, Huong Son District, Ha Tinh Province",
    },
    district: "Hương Sơn",
    era: "1724 – 1791",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/T%C6%B0%E1%BB%A3ng_%C4%90%C3%A0i_H%E1%BA%A3i_Th%C6%B0%E1%BB%A3ng_L%C3%A3n_%C3%94ng.jpg/960px-T%C6%B0%E1%BB%A3ng_%C4%90%C3%A0i_H%E1%BA%A3i_Th%C6%B0%E1%BB%A3ng_L%C3%A3n_%C3%94ng.jpg",
    imageAttribution: "Wikimedia Commons (CC BY-SA)",
    gallery: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/T%C6%B0%E1%BB%A3ng_%C4%90%C3%A0i_H%E1%BA%A3i_Th%C6%B0%E1%BB%A3ng_L%C3%A3n_%C3%94ng.jpg/960px-T%C6%B0%E1%BB%A3ng_%C4%90%C3%A0i_H%E1%BA%A3i_Th%C6%B0%E1%BB%A3ng_L%C3%A3n_%C3%94ng.jpg",
        caption: "Tượng đài Đại danh y Hải Thượng Lãn Ông tại Hương Sơn, Hà Tĩnh",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/2/29/Danh-y-le-huu-trac.jpg",
        caption: "Chân dung Đại danh y Hải Thượng Lãn Ông Lê Hữu Trác",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/a/ac/H%E1%BA%A3i_Th%C6%B0%E1%BB%A3ng_y_t%C3%B4ng_t%C3%A2m_l%C4%A9nh%2C_q.28.jpg",
        caption: "Trang sách cổ bộ y thư Hải Thượng Y Tông Tâm Lĩnh",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Ngan_Pho_River.JPG/960px-Ngan_Pho_River.JPG",
        caption: "Dòng sông Ngàn Phố trước núi Minh Tự — khung cảnh thiên nhiên quanh khu mộ Hải Thượng Lãn Ông",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
    ],
    wikiSourceUrl: "https://baohatinh.vn/kham-pha-quan-the-khu-di-tich-hai-thuong-lan-ong-le-huu-trac-post277928.html",
    coordinates: [105.4517, 18.4986],
  },
  {
    slug: "khu-di-tich-tran-phu",
    title: {
      vi: "Khu di tích Cố Tổng Bí thư Trần Phú",
      en: "General Secretary Tran Phu Memorial Site",
    },
    category: "celebrity",
    summary: {
      vi: "Khu mộ và nhà tưởng niệm đồng chí Trần Phú — Tổng Bí thư đầu tiên của Đảng Cộng sản Việt Nam trên đồi Quần Hội bên sông La.",
      en: "Memorial and resting place of Tran Phu — the first General Secretary of the Communist Party of Vietnam, on Quan Hoi Hill beside the La River.",
    },
    description: {
      vi: "Khu di tích tọa lạc tại thôn Châu Phong, xã Tùng Ảnh, huyện Đức Thọ — khu lăng mộ nằm trang nghiêm trên đỉnh đồi Quần Hội xanh rì rặng thông, lưng tựa núi non và mặt hướng thẳng xuống dòng sông La hiền hòa nơi hợp lưu bến Tam Soa. Trong khuôn viên yên tĩnh rợp bóng cây cổ thụ còn có Nhà tưởng niệm và khu trưng bày nhiều tư liệu quý về cuộc đời hoạt động cách mạng của đồng chí Trần Phú.",
      en: "Located in Chau Phong Village, Tung Anh Commune, Duc Tho District, the memorial sits atop pine-shaded Quan Hoi Hill facing the tranquil La River at the Tam Soa confluence, surrounded by serene rural greenery and housing an exhibition hall chronicling Tran Phu's revolutionary life.",
    },
    history: {
      vi: "Trần Phú (1904–1931) là người soạn thảo Luận cương Chính trị năm 1930 và giữ cương vị Tổng Bí thư đầu tiên của Đảng khi mới 26 tuổi. Câu nói bất hủ của ông trước lúc hy sinh: 'Hãy giữ vững chí khí chiến đấu!' mãi khắc sâu trong lòng dân tộc.",
      en: "Tran Phu (1904–1931) drafted the 1930 Political Theses and became the Party's first General Secretary at age 26, leaving the enduring motto: 'Keep firm the fighting spirit!'",
    },
    highlights: {
      vi: [
        "Khu mộ uy nghiêm trên đồi Quần Hội nhìn xuống bến Tam Soa - sông La",
        "Nhà trưng bày tư liệu về Luận cương Chính trị tháng 10/1930",
        "Làng cổ Tùng Ảnh với truyền thống khoa bảng lâu đời",
      ],
      en: [
        "Dignified hilltop tomb overlooking the Tam Soa confluence on the La River",
        "Exhibition hall featuring the October 1930 Political Theses",
        "Historic Tung Anh scholarly village",
      ],
    },
    address: {
      vi: "Xã Tùng Ảnh, huyện Đức Thọ, tỉnh Hà Tĩnh",
      en: "Tung Anh Commune, Duc Tho District, Ha Tinh Province",
    },
    district: "Đức Thọ",
    era: "1904 – 1931",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Tr%E1%BA%A7n_Ph%C3%BA.jpg/960px-Tr%E1%BA%A7n_Ph%C3%BA.jpg",
    imageAttribution: "Wikimedia Commons (CC BY-SA)",
    gallery: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Tr%E1%BA%A7n_Ph%C3%BA.jpg/960px-Tr%E1%BA%A7n_Ph%C3%BA.jpg",
        caption: "Chân dung Cố Tổng Bí thư Trần Phú",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/TBT_Tr%E1%BA%A7n_Ph%C3%BA.jpg/960px-TBT_Tr%E1%BA%A7n_Ph%C3%BA.jpg",
        caption: "Tư liệu ảnh lịch sử đồng chí Trần Phú",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/vi/thumb/5/5c/M%E1%BB%99_Tr%E1%BA%A7n_Ph%C3%BA.jpg/960px-M%E1%BB%99_Tr%E1%BA%A7n_Ph%C3%BA.jpg",
        caption: "Khu mộ Cố Tổng Bí thư Trần Phú trên đồi Quần Hội, Đức Thọ",
        attribution: "Wikipedia Tiếng Việt",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/C%C3%B4ng_vi%C3%AAn_Tr%E1%BA%A7n_Ph%C3%BA%2C_H%C3%A0_T%C4%A9nh.jpeg/960px-C%C3%B4ng_vi%C3%AAn_Tr%E1%BA%A7n_Ph%C3%BA%2C_H%C3%A0_T%C4%A9nh.jpeg",
        caption: "Công viên Trần Phú tại tỉnh Hà Tĩnh",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/90_Th%E1%BB%A3_Nhu%E1%BB%99m.JPG/960px-90_Th%E1%BB%A3_Nhu%E1%BB%99m.JPG",
        caption: "Di tích 90 Thợ Nhuộm — nơi đồng chí Trần Phú viết Luận cương Chính trị 1930",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/S%C3%B4ng_La%2C_%C4%91o%E1%BA%A1n_qua_%C4%90%E1%BB%A9c_Th%E1%BB%8D%2C_H%C3%A0_T%C4%A9nh.JPG/960px-S%C3%B4ng_La%2C_%C4%91o%E1%BA%A1n_qua_%C4%90%E1%BB%A9c_Th%E1%BB%8D%2C_H%C3%A0_T%C4%A9nh.JPG",
        caption: "Sông La đoạn qua Đức Thọ — khung cảnh thiên nhiên ngay dưới chân đồi Quần Hội",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
    ],
    wikiSourceUrl: "https://chinhsachcuocsong.vnanet.vn/khu-di-tich-tong-bi-thu-tran-phu-dia-chi-do-giao-duc-truyen-thong-cach-mang/36647.html",
    coordinates: [105.6133, 18.5269],
  },
  {
    slug: "van-mieu-ha-tinh",
    title: {
      vi: "Văn Miếu Hà Tĩnh & Công viên Thành Sen",
      en: "Ha Tinh Temple of Literature & Thanh Sen Park",
    },
    category: "relic",
    summary: {
      vi: "Biểu tượng truyền thống hiếu học và khoa bảng của vùng đất Thành Sen giữa trung tâm thành phố Hà Tĩnh.",
      en: "A symbol of Ha Tinh's centuries-old scholarly tradition located in the heart of Ha Tinh City.",
    },
    description: {
      vi: "Văn Miếu Hà Tĩnh được phục dựng trang nghiêm theo kiến trúc truyền thống Bắc Trung Bộ với Nghi môn, Điện Đại Thành và Nhà bia tôn vinh các bậc đại khoa, trạng nguyên, bảng nhãn của quê hương Hà Tĩnh qua các triều đại phong kiến.",
      en: "Restored in classic North-Central Vietnamese architectural style, Ha Tinh Temple of Literature features ceremonial gates, Dai Thanh Hall, and steles honoring provincial doctoral laureates across feudal dynasties.",
    },
    history: {
      vi: "Xưa kia khu vực này gắn liền với Thành cổ Hà Tĩnh (Thành Sen) xây dựng từ thời nhà Nguyễn năm Minh Mạng thứ 12 (1831). Văn Miếu là nơi dâng hương Khổng Tử, Chu Văn An và các danh nhân khoa bảng đất Hồng Lam.",
      en: "Rooted in the historic Thanh Sen Citadel built in 1831 under Emperor Minh Mang, the Temple of Literature honors Confucius, Chu Van An, and distinguished scholars of Hong Lam.",
    },
    highlights: {
      vi: [
        "Bia đá khắc danh sách các vị tiến sĩ quê hương Hà Tĩnh",
        "Kiến trúc gỗ chạm khắc tinh xảo mang đậm bản sắc miền Trung",
        "Không gian tổ chức lễ tuyên dương học sinh giỏi và lễ hội đầu xuân",
      ],
      en: [
        "Stone steles inscribing imperial doctoral laureates from Ha Tinh",
        "Intricately carved timber architecture of Central Vietnam",
        "Center for annual scholarly honors and spring cultural ceremonies",
      ],
    },
    address: {
      vi: "Phường Thạch Linh, TP. Hà Tĩnh, tỉnh Hà Tĩnh",
      en: "Thach Linh Ward, Ha Tinh City, Ha Tinh Province",
    },
    district: "TP. Hà Tĩnh",
    era: "Thế kỷ XIX (Thời Nguyễn)",
    imageUrl:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/C%E1%BB%A7a_H%E1%BA%ADu_%28C%E1%BB%95ng_ph%C3%ADa_b%E1%BA%AFcTh%C3%A0nh_Sen%29_v%C3%A0_c%E1%BA%A7u_%C4%90%E1%BB%93ng_Vinh.jpg/960px-C%E1%BB%A7a_H%E1%BA%ADu_%28C%E1%BB%95ng_ph%C3%ADa_b%E1%BA%AFcTh%C3%A0nh_Sen%29_v%C3%A0_c%E1%BA%A7u_%C4%90%E1%BB%93ng_Vinh.jpg",
    imageAttribution: "Wikimedia Commons (CC BY-SA)",
    gallery: [
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/C%E1%BB%A7a_H%E1%BA%ADu_%28C%E1%BB%95ng_ph%C3%ADa_b%E1%BA%AFcTh%C3%A0nh_Sen%29_v%C3%A0_c%E1%BA%A7u_%C4%90%E1%BB%93ng_Vinh.jpg/960px-C%E1%BB%A7a_H%E1%BA%ADu_%28C%E1%BB%95ng_ph%C3%ADa_b%E1%BA%AFcTh%C3%A0nh_Sen%29_v%C3%A0_c%E1%BA%A7u_%C4%90%E1%BB%93ng_Vinh.jpg",
        caption: "Cửa Hậu (Cổng phía Bắc Thành Sen) và cầu Đồng Vinh",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/H%C3%A0o_Th%C3%A0nh_Sen.jpg/960px-H%C3%A0o_Th%C3%A0nh_Sen.jpg",
        caption: "Hệ thống hào nước bao quanh di tích Thành Sen cổ",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/C%E1%BB%ADa_Ti%E1%BB%81n_Th%C3%A0nh_Sen.png/960px-C%E1%BB%ADa_Ti%E1%BB%81n_Th%C3%A0nh_Sen.png",
        caption: "Di tích Cửa Tiền Thành cổ Hà Tĩnh (Thành Sen)",
        attribution: "Wikimedia Commons (CC BY-SA)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Kh%C3%B4ng_%E1%BA%A3nh_Th%C3%A0nh_Sen.png/960px-Kh%C3%B4ng_%E1%BA%A3nh_Th%C3%A0nh_Sen.png",
        caption: "Không ảnh tư liệu toàn cảnh Thành Sen lịch sử",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/S%C6%A1_%C4%91%E1%BB%93_Th%C3%A0nh_sen_%28theo_kh%C3%B4ng_%E1%BA%A3nh_1924-1928%29.png",
        caption: "Sơ đồ cấu trúc Thành Sen theo không ảnh 1924–1928",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/B%E1%BA%A3n_v%E1%BA%BD_th%C3%A0nh_H%C3%A0_T%C4%A9nh_01.jpg/960px-B%E1%BA%A3n_v%E1%BA%BD_th%C3%A0nh_H%C3%A0_T%C4%A9nh_01.jpg",
        caption: "Bản vẽ cổ Thành cổ Hà Tĩnh (tư liệu 01)",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://upload.wikimedia.org/wikipedia/commons/8/8b/B%E1%BA%A3n_v%E1%BA%BD_th%C3%A0nh_H%C3%A0_T%C4%A9nh_02.jpg",
        caption: "Bản vẽ cổ Thành cổ Hà Tĩnh (tư liệu 02)",
        attribution: "Wikimedia Commons (Public Domain)",
      },
      {
        url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/B%E1%BA%A3n_v%E1%BA%BD_th%C3%A0nh_H%C3%A0_Thanh%2C_H%C3%A0_T%C4%A9nh.jpg/960px-B%E1%BA%A3n_v%E1%BA%BD_th%C3%A0nh_H%C3%A0_Thanh%2C_H%C3%A0_T%C4%A9nh.jpg",
        caption: "Bản vẽ lịch sử thành Hà Thanh, Hà Tĩnh",
        attribution: "Wikimedia Commons (Public Domain)",
      },
    ],
    wikiSourceUrl: "https://hatinh.nssc.gov.vn/van-mieu-ha-tinh/",
    coordinates: [105.9014, 18.3428],
  },
];

export const SEED_VIGIAM_SONGS: SeedViGiamSong[] = [
  {
    slug: "vi-phuong-vai-truong-luu",
    title: {
      vi: "Ví phường vải Trường Lưu (Giao duyên đêm trăng)",
      en: "Truong Luu Cotton-Spinning Vi Folk Song (Moonlit Courtship)",
    },
    genre: "Ví phường vải",
    origin: {
      vi: "Ra đời từ sinh hoạt kéo sợi, dệt vải ban đêm của các cô gái làng cổ Trường Lưu (huyện Can Lộc, Hà Tĩnh) cùng các chàng trai nho sĩ, nông dân tới hát đối đáp giao duyên từ thế kỷ XVIII. Đây là 'cái nôi' hát ví bác học bậc nhất Xứ Nghệ gắn liền với danh nhân Nguyễn Huy Oánh, Nguyễn Huy Tự và Đại thi hào Nguyễn Du.",
      en: "Originated in the 18th century from nighttime cotton-spinning gatherings in ancient Truong Luu Village (Can Loc, Ha Tinh), where young weavers and visiting scholars traded lyrical call-and-response verses—famously linked to literary masters Nguyen Huy Tu and Nguyen Du.",
    },
    artisticMeaning: {
      vi: "Thể hiện sự thông minh, tinh tế, ứng khẩu tài hoa trong ngôn từ và tình cảm thủy chung, thanh cao của người dân xứ Nghệ - Hà Tĩnh. Nhịp điệu khoan thai, luyến láy sâu lắng theo âm hưởng giọng Nghệ.",
      en: "Showcases wit, poetic improvisation, and sincere devotion among the people of Nghe Tinh. Its unhurried cadence and expressive vocal ornamentations mirror the distinctive local dialect.",
    },
    lyrics: {
      vi: `Nữ hát dạo mở đầu:
Trăng lên đỉnh núi Thiên Thai,
Phường em kéo sợi dệt vải đêm trường.
Ai qua bến vắng bên đường,
Nghe tiếng guồng quay, nhớ thương ghé vào.

Nữ hát mời:
Đêm khuya trăng đã xế tà,
Ai qua bến vắng ghé nhà phường em.
Quay tơ dệt sợi thâu đêm,
Nghe câu ví đợi, ấm êm tấc lòng.

Nam đối đáp:
Đường xa chẳng ngại gió sương,
Nghe tiếng phường vải tìm đường ghé thăm.
Tơ hồng xe mối trăm năm,
Trăng soi bóng nước, tình thâm nghĩa dày.`,
      en: `Woman's opening chant:
The moon rises above Mount Thien Thai,
Our spinning guild weaves cotton thread through the long night.
Whoever passes by the quiet lane,
Hear our spinning wheels and step inside awhile.

Woman's invitation:
Deep in the night as the moon dips low,
Step gently into our village weaving courtyard.
Spinning silk and cotton till dawn arrives,
Our waiting Vi melody warms every heart.

Man's response:
No distant road nor frost and wind can hold me back,
Guided by your guild's song, I found my way to visit.
May crimson silk bind our promise for a hundred years,
Moonlight rests on the water, our affection deep and true.`,
    },
    performanceContext: {
      vi: "Hát không nhạc đệm trong không gian sinh hoạt phường vải đêm trăng (đủ các chặng hát dạo, hát chào, hát mời trầu, hát đố, hát đối, hát xe kết và hát tiễn).",
      en: "Performed a cappella during moonlit village spinning gatherings across formal opening, greeting, riddle, courtship, and farewell stages.",
    },
    region: "Trường Lưu, Can Lộc, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "ZVjlD6leYwY",
    listenUrl: "https://www.youtube.com/watch?v=ZVjlD6leYwY",
    originalSourceUrl:
      "https://baohatinh.vn/truong-luu-cai-noi-cua-hat-vi-phuong-vai-post91908.html",
    listenSourceName: "YouTube (Ví phường vải Trường Lưu - Nguyệt dạ tỏ lòng)",
    referenceDocName: "Báo Hà Tĩnh — Trường Lưu, cái nôi của hát Ví phường vải",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu Trường Lưu & UNESCO 2014",
  },
  {
    slug: "vi-phuong-vai-hat-xe-ket-tien",
    title: {
      vi: "Ví phường vải cổ truyền: Chặng hát mời, hát đố & hát tiễn",
      en: "Ancient Cotton-Guild Vi: Invitation, Riddle & Farewell Stages",
    },
    genre: "Ví phường vải",
    origin: {
      vi: "Phục dựng và bảo tồn nguyên bản các lớp hát cổ truyền tiêu biểu trong một canh hát phường vải xưa ở vùng Can Lộc – Nghi Xuân (Hà Tĩnh). Lời hát lưu truyền qua nhiều thế hệ nghệ nhân trước khi được sưu tầm thành văn bản di sản phi vật thể.",
      en: "Preserves classic traditional sequence verses performed during a traditional night session of the Can Loc–Nghi Xuan weaving guilds, handed down orally across generations before UNESCO documentation.",
    },
    artisticMeaning: {
      vi: "Phản ánh nghi lễ ứng xử thanh lịch của người lao động Xứ Nghệ: trọng nghĩa tình, kín đáo trong trao gửi tình cảm, dùng câu đố văn chương thử tài trí lẫn nhau và lưu luyến lúc chia tay khi trời hửng sáng.",
      en: "Highlights refined folk etiquette in Nghe Tinh: expressing courtesy through betel-offering songs, testing literary wit with improvised riddles, and parting gracefully at dawn.",
    },
    lyrics: {
      vi: `Hát mời trầu (Nữ):
Miếng trầu têm cánh phượng hoàng,
Em xin dâng bạn đôi đàng làm duyên.
Dẫu rằng lá úa cau hèn,
Tình trong nghĩa nặng xin đừng phụ nhau.

Hát đố thử tài (Nam):
Hỏi cô ngồi dệt khung cửi,
Cây chi chín lá, quả thời chín môi?
Đố ai giải được cho rồi,
Thì em kết bạn cùng tôi trọn đời.

Hát tiễn lúc canh tàn (Nữ & Nam):
Gà gáy sáng, sao tàn cuối bãi,
Kẻ ra về nhớ lại người thương.
Dẫu xa cách mấy dặm trường,
Câu ví phường vải còn vương tấc lòng.`,
      en: `Betel invitation (Woman):
This betel leaf folded like phoenix wings,
I offer humbly to begin our bond.
Though simple the areca nut and leaf,
True warmth inside bids us stay faithful.

Poetic riddle (Man):
I ask you seated by the weaving loom:
What tree bears nine leaves and nine-lobed fruit?
Whoever solves this riddle cleanly,
Shall walk beside me all through life.

Dawn farewell (Duet):
Roosters crow as stars fade above the riverbanks,
Parting steps recall dear faces left behind.
Though many distant miles divide our paths,
The spinning guild's Vi song lingers in our hearts.`,
    },
    performanceContext: {
      vi: "Canh hát đối đáp nam nữ bên khung cửi đêm trăng theo quy trình bài bản cổ truyền từ lúc gặp gỡ đến lúc tiễn chân.",
      en: "Full nocturnal courtship exchange around village looms following classic welcoming, riddle, and dawn farewell sequence.",
    },
    region: "Can Lộc - Nghi Xuân, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "fp-WeCXOp9A",
    listenUrl: "https://www.youtube.com/watch?v=fp-WeCXOp9A",
    originalSourceUrl:
      "https://baohatinh.vn/con-ngan-vang-cau-vi-truong-luu-post269220.html",
    listenSourceName: "YouTube (Hát phường vải - Dân ca Ví, Giặm Nghệ Tĩnh)",
    referenceDocName: "Báo Hà Tĩnh — Còn ngân vang câu ví Trường Lưu",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Sưu tầm Nghệ nhân Hà Tĩnh",
  },
  {
    slug: "vi-do-dua-song-la",
    title: {
      vi: "Ví đò đưa Sông La (Gửi tình theo mái chèo)",
      en: "La River Ferryman's Vi Song (Drifting with the Oar)",
    },
    genre: "Ví đò đưa",
    origin: {
      vi: "Hình thành lâu đời trên những chuyến đò dọc, đò ngang qua dòng sông La hiền hòa (Đức Thọ, Hà Tĩnh) nối bến Tam Soa xuống sông Lam. Người lái đò và khách sang sông cất tiếng hát tự nhiên để xua tan nhọc nhằn sông nước.",
      en: "Born centuries ago aboard wooden ferries crossing the serene La River (Duc Tho, Ha Tinh) from Tam Soa confluence down to the Lam River, sung by boatmen and travelers to ease river labor.",
    },
    artisticMeaning: {
      vi: "Âm hưởng phóng khoáng, dập dềnh theo nhịp chèo khua nước, ca ngợi vẻ đẹp xanh trong của dòng sông La, tình nghĩa quê hương sâu nặng và tinh thần lạc quan của người lao động.",
      en: "Carries an airy, swaying cadence echoing river oars, praising the jade waters of the La River, lifelong homeland affection, and folk resilience.",
    },
    lyrics: {
      vi: `Đò em xuôi ngược sông La,
Nước xanh như ngọc, trăng ngà soi gương.
Ai về Đức Thọ thân thương,
Nghe câu đò đưa, vấn vương suốt đời.

Mái chèo khua sóng chơi vơi,
Gửi câu ân nghĩa cho người phương xa.
Dẫu đi muôn dặm sơn hà,
Nhớ dòng sông biếc, nhớ nhà Hà Tĩnh ơi!

Thuyền ai thấp thoáng bến sông,
Cho em gửi gắm tấm lòng thủy chung.
Nước chảy xuôi dòng về biển rộng,
Tình quê giữ trọn chẳng phai nhòa.`,
      en: `My ferry glides along the La River,
Waters bright as jade beneath an ivory moon.
Whoever returns to beloved Duc Tho,
Hears the boat song and treasures it for life.

Oars stir gentle ripples across the stream,
Sending heartfelt gratitude to travelers afar.
Though one journeys across ten thousand miles,
Remember this emerald river, remember home in Ha Tinh!

Whose boat gleams faintly beside the landing,
Let me entrust an ever-faithful heart.
Though waters rush onward toward the open sea,
Homeland affection never fades away.`,
    },
    performanceContext: {
      vi: "Hát xướng tự do theo nhịp chèo đò dọc, đò ngang trên bến nước Sông La – Bến Tam Soa không cần nhạc cụ.",
      en: "Sung a cappella in free swaying rhythm matching river oar strokes at Tam Soa confluence and La River ferries.",
    },
    region: "Sông La, Đức Thọ, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "H4tqflgnbI0",
    listenUrl: "https://www.youtube.com/watch?v=H4tqflgnbI0",
    originalSourceUrl:
      "https://nhandan.vn/muot-ma-dieu-vi-giam-xu-nghe-post853821.html",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Ví đò đưa Sông La)",
    referenceDocName: "Báo Nhân Dân — Mượt mà điệu ví, giặm xứ Nghệ",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Hội Văn nghệ Dân gian Việt Nam",
  },
  {
    slug: "vi-do-dua-ben-tam-soa",
    title: {
      vi: "Ví đò đưa cổ truyền: Gặp gỡ bến Tam Soa",
      en: "Traditional Ferryman's Vi: Meeting at Tam Soa Confluence",
    },
    genre: "Ví đò đưa",
    origin: {
      vi: "Câu ví đò ngang truyền miệng lâu đời tại vùng ngã ba sông Tam Soa — nơi dòng Ngàn Phố và Ngàn Sâu hội tụ thành sông La dưới chân núi Tùng Lĩnh (Đức Thọ, Hà Tĩnh). Lời hát mộc mạc phản ánh giao thương đường thủy xưa.",
      en: "Oral ferryboat folk song preserved around Tam Soa Confluence—where the Ngan Pho and Ngan Sau rivers merge into the La River in Duc Tho—reflecting lively historical river crossings.",
    },
    artisticMeaning: {
      vi: "Ngôn từ giàu chất trữ tình bình dị, ví von thiên nhiên sông núi xứ Nghệ với lòng người thủy chung, giúp hành trình vượt sông trở nên ấm áp tình người.",
      en: "Pairs vivid river imagery with down-to-earth warmth, transforming routine boat crossings into memorable poetic encounters.",
    },
    lyrics: {
      vi: `Đò ai đậu bến Tam Soa,
Để em cất tiếng gọi đò sang sông.
Trên bờ tre biếc rợp bóng,
Dưới dòng nước lặng soi lồng mây trôi.

Chèo lên khúc Ngàn Phố xa xôi,
Chèo xuống Ngàn Sâu thương người đợi trông.
Sông sâu còn đo được lòng,
Tình người Hà Tĩnh mênh mông khôn lường.`,
      en: `Whose ferry waits at Tam Soa landing,
Let me call softly to cross the river.
Green bamboo groves shade the upper banks,
Calm waters mirror drifting clouds below.

Rowing upstream toward distant Ngan Pho,
Gliding down Ngan Sau thinking of waiting hearts.
Deep rivers may yet be fathomed,
But Ha Tinh kindness knows no bounds.`,
    },
    performanceContext: {
      vi: "Hát gọi đò và đối đáp qua lại giữa hai bờ sông nước vào sáng sớm hoặc chiều muộn.",
      en: "Sung across riverbanks at dawn and dusk while calling ferries and conversing across the water.",
    },
    region: "Ngã ba Tam Soa, Đức Thọ, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/vi-do-dua-2215.html",
    originalSourceUrl:
      "https://baohatinh.vn/lang-dong-dong-la-post175443.html",
    listenSourceName: "Bài Ca Đi Cùng Năm Tháng (Bản thu Ví đò đưa dân ca)",
    referenceDocName: "Báo Hà Tĩnh — Lắng đọng dòng La",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Bảo tồn Di sản Hà Tĩnh",
  },
  {
    slug: "vi-phuong-cay-dong-ruong",
    title: {
      vi: "Ví phường cấy cổ truyền: Hỏi đáp mùa cấy đồng quê",
      en: "Traditional Rice-Planters' Vi: Field Work Call & Response",
    },
    genre: "Ví phường cấy",
    origin: {
      vi: "Làn điệu ví lao động nông nghiệp cổ truyền ra đời ngay trên các thửa ruộng lúa Hà Tĩnh khi từng tốp thợ cấy vừa cúi xuống cấy mạ vừa hát đối đáp với nhau hoặc với phường cày ở ruộng bên cạnh để quên đi cái nắng gió khắc nghiệt.",
      en: "Ancient agricultural work song born on Ha Tinh's paddy fields, where groups of rice-planters sang back and forth with nearby plowmen to lift spirits under harsh seasonal sun.",
    },
    artisticMeaning: {
      vi: "Gắn kết chặt chẽ giữa âm nhạc và nhịp điệu lao động tập thể, toát lên nét dí dỏm, hồn hậu, trân trọng giá trị hạt gạo và tình nghĩa bà con nông dân đất Hồng Lam.",
      en: "Unites melody directly with collective farming labor, radiating earthy humor, mutual respect, and deep pride in rustic rice farming.",
    },
    lyrics: {
      vi: `Phường cấy hát hỏi:
Đến đây hỏi thật thợ cày,
Một trăm mẫu ruộng mấy công cày bừa?
Trời trưa nắng rát lưng rồi,
Chàng đi đường ấy có lời chi chăng?

Thợ cày hát đáp:
Nhà nông đêm nghỉ ngày làm,
Một trăm mẫu ruộng, một ngàn ngày công.
Thương ai tay cấy trên đồng,
Mồ hôi thấm đất, lúa bông vàng mùa!

Cả phường hòa ca:
Tay cấy thẳng hàng mạ xanh,
Mai sau hạt ngọc nuôi thành quê hương.`,
      en: `Planters sing:
Let me ask the plowmen straight ahead,
How many workdays till a hundred acres?
The midday sun already burns our backs,
As you pass by, have you a word to share?

Plowman replies:
Farmers rest by night and toil by day,
A hundred acres take a thousand hands.
Warmest sympathy for gentle planting hands,
Whose sweat turns soil to golden harvest!

Chorus together:
Straight emerald rows of seedlings thrive,
Nurturing golden grain for our homeland.`,
    },
    performanceContext: {
      vi: "Hát trực tiếp giữa đồng ruộng trong vụ chiêm – vụ mùa không cần nhạc cụ, kết hợp lối hát ví ngân dài giữa trời rộng.",
      en: "Sung outdoors in open fields during planting seasons without instruments, letting resonant Vi phrases carry across the paddies.",
    },
    region: "Can Lộc - Thạch Hà - Cẩm Xuyên, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "K06kgZPMJjI",
    listenUrl: "https://www.youtube.com/watch?v=K06kgZPMJjI",
    originalSourceUrl:
      "https://nhandan.vn/dan-ca-vi-giam-duoc-cong-nhan-la-di-san-van-hoa-phi-vat-the-dai-dien-cua-nhan-loai-post219241.html",
    listenSourceName: "YouTube (Ví giặm phường cấy - Dân ca Nghệ Tĩnh)",
    referenceDocName: "Báo Nhân Dân — Hồ sơ Di sản Dân ca Ví, Giặm UNESCO",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tuyển tập Dân ca lao động Xứ Nghệ",
  },
  {
    slug: "vi-phuong-non-tien-dien",
    title: {
      vi: "Ví phường nón cổ truyền: Trai Tiên Điền hát ví chằm nón",
      en: "Traditional Conical-Hat Guild Vi: Tien Dien Craft Song",
    },
    genre: "Ví phường nón",
    origin: {
      vi: "Gắn liền với nghề làm nón lá truyền thống vùng Nghi Xuân (tiêu biểu là vùng Tiên Điền – quê hương Đại thi hào Nguyễn Du). Trong lúc vót vành, xếp lá, chằm nón, các chàng trai cô gái cất câu ví giao duyên đầy tài hoa giữa các phường nghề.",
      en: "Rooted in traditional palm-leaf conical hat making in Nghi Xuan—specifically Tien Dien, hometown of Great Poet Nguyen Du—sung as young artisans split bamboo hoops and stitched hat brims.",
    },
    artisticMeaning: {
      vi: "Kết hợp khéo léo giữa nét mộc mạc nghề thủ công với ngôn từ thi ca tinh tế, thể hiện sự gắn kết giao lưu văn hóa nổi tiếng giữa trai phường nón Tiên Điền và gái phường vải Trường Lưu.",
      en: "Marries humble artisan craft with refined literary phrasing, recalling historic cultural exchanges between Tien Dien's hat-makers and Truong Luu's cotton-weavers.",
    },
    lyrics: {
      vi: `Nam phường nón hát:
Tay chuốt vòng tre uốn vành,
Mười sáu nan nhỏ đan thành nón xinh.
Gửi sang bến nước hữu tình,
Che nắng che gió cho mình sớm trưa.

Nữ đáp lại:
Nhận nón mà thương công người,
Mũi kim sợi cước dệt lời thủy chung.
Ví dầu đi khắp tây đông,
Nón Tiên Điền đội, ấm lòng quê hương.`,
      en: `Man from the hat guild sings:
Hands shave bamboo strips into graceful rings,
Sixteen slender ribs woven into a lovely hat.
I send it across the friendly riverside landing,
To shelter you gently from sun and rain.

Woman replies:
Receiving this hat warms my heart for your craft,
Every stitch and thread weaves loyal affection.
Wherever one travels east or west,
Wearing a Tien Dien hat keeps homeland close.`,
    },
    performanceContext: {
      vi: "Hát trong không gian lao động thủ công chằm nón tại gia đình hoặc các đêm giao lưu giữa hai phường nghề Nghi Xuân - Can Lộc.",
      en: "Sung inside village craft courtyards while stitching hats or during cultural visits between neighboring guilds.",
    },
    region: "Tiên Điền, Nghi Xuân, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "LvKDjSbnvcE",
    listenUrl: "https://www.youtube.com/watch?v=LvKDjSbnvcE",
    originalSourceUrl:
      "https://hatinh.gov.vn/vi/emagazine/truong-luu---de-mach-nguon-di-san-tiep-noi-giua-dong-chay-thoi-gian",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Diễn xướng Ví phường nón)",
    referenceDocName: "Cổng TTĐT Tỉnh Hà Tĩnh — E-magazine Di sản Trường Lưu",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu Nghi Xuân & Hà Tĩnh",
  },
  {
    slug: "giam-ru-phu-tu-tinh-tham",
    title: {
      vi: "Giặm ru cổ truyền: Phụ tử tình thâm (Công cha nghĩa mẹ)",
      en: "Ancient Giam Lullaby: Fatherly & Motherly Devotion",
    },
    genre: "Giặm ru",
    origin: {
      vi: "Là khúc giặm cổ kinh điển lưu truyền hàng trăm năm trong các gia đình ở Hà Tĩnh và Nghệ An. Người mẹ, người bà thường ngân nga điệu Giặm ru bên cánh võng đưa nôi để ru con trẻ ngủ say đồng thời khắc sâu đạo hiếu.",
      en: "A centuries-old classic Giam chant passed down across Ha Tinh and Nghe An households, sung gently beside swaying hammocks and cradles to soothe infants while instilling filial gratitude.",
    },
    artisticMeaning: {
      vi: "Vận dụng cấu trúc thơ 5 chữ chặt chẽ của điệu Giặm hòa cùng âm hưởng ru hời êm dịu, sử dụng nhiều cổ ngữ xứ Nghệ sâu lắng để ca ngợi công lao sinh thành dưỡng dục.",
      en: "Blends five-syllable Giam cadence with tender lullaby phrasing and time-honored Nghe-Tinh vocabulary celebrating parental sacrifice.",
    },
    lyrics: {
      vi: `Phụ tử tình thâm,
Công thầy rồi nghĩa mẹ.
Đừng có tiếng tăm chi nặng lời,
Đừng cả tiếng dài hơi...

Đêm nằm nghĩ lại,
Nhớ đến cội thung uyên,
Công cù lao ai đền,
Chín chữ sinh thành nặng lắm con ơi!

Khi ăn cơm rồi bát nước,
Ước phụ tử tình thâm,
Giữ tròn hiếu đạo muôn năm chớ sờn.`,
      en: `Deep bond between parents and child,
Remember your father's care and mother's love.
Never speak harsh or thoughtless words,
Never raise a cold or bitter voice...

Lying awake in the quiet night,
Remember those who sheltered your youth,
Who can ever repay such boundless devotion?
Nine sacred virtues of birth and nurture remain forever!

With every humble bowl of rice and cup of water,
Cherish this lifelong family bond,
Keep filial loyalty bright through all your years.`,
    },
    performanceContext: {
      vi: "Hát ru bên nôi, võng đay trong không gian ấm áp gia đình nông thôn Hà Tĩnh với giọng trầm ấm, ngân rung sâu lắng.",
      en: "Sung quietly beside bamboo cradles in rural Ha Tinh homes with warm, tender vocal timbre.",
    },
    region: "Hà Tĩnh - Nghệ Tĩnh (Cổ truyền)",
    isCopyrighted: false,
    youtubeVideoId: "3wPv8UqNemA",
    listenUrl: "https://www.youtube.com/watch?v=3wPv8UqNemA",
    originalSourceUrl: "https://dsvh.gov.vn/dan-ca-vi-giam-nghe-tinh-3029",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Phụ tử tình thâm)",
    referenceDocName: "Cục Di sản Văn hóa (Bộ VHTTDL) — Dân ca Ví, Giặm",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Kho tàng Di sản Phi vật thể Quốc gia",
  },
  {
    slug: "giam-ve-khuyen-hoc",
    title: {
      vi: "Giặm vè cổ truyền: Khuyên học đất Hồng Lam",
      en: "Traditional Giam Ve Chant: Encouraging Scholarship in Hong Lam",
    },
    genre: "Giặm vè",
    origin: {
      vi: "Lưu truyền rộng rãi trong dân gian Hà Tĩnh — vùng đất nổi tiếng hiếu học với nhiều dòng họ khoa bảng ở Đức Thọ, Can Lộc, Nghi Xuân. Các bậc cha ông thường đọc hát vè điệu giặm để khuyên răn con cháu vượt khó đèn sách.",
      en: "Widely preserved across Ha Tinh's storied scholarly districts of Duc Tho, Can Loc, and Nghi Xuan, recited by elders to inspire perseverance in study despite rural hardship.",
    },
    artisticMeaning: {
      vi: "Thể Giặm vè có nhịp phách rõ chữ, chắc nhịp và giàu tính giáo huấn, giúp người nghe thuộc lòng những đạo lý quý báu về sự học và lòng tôn sư trọng đạo.",
      en: "Features crisp five-syllable rhythm and clear diction ideal for memorable moral lessons and veneration of learning.",
    },
    lyrics: {
      vi: `Nghe vẻ nghe ve, nghe vè khuyến học:
Đất Hồng Lam ta truyền thống lâu đời,
Chữ nghĩa làm đầu, rạng rỡ quê hương.
Dẫu ăn cơm độn khoai lang,
Cũng lo đèn sách cho sáng đường tương lai.

Núi Hồng sừng sững hôm mai,
Sông Lam uốn khúc nhắc ai chuyên cần.
Kính thầy, trọng bạn, giữ thân,
Mai sau giúp nước, góp phần dựng xây.`,
      en: `Listen closely to the ballad of learning:
Our Hong Lam homeland holds an ancient heritage,
Knowledge comes first, bringing honor to our native soil.
Even when meals are humble with sweet potatoes,
Keep the study lamp burning bright for tomorrow's path.

Hong Mountain stands tall morning and night,
The winding Lam River reminds us to persevere.
Respect your teachers, value your friends, keep integrity,
So one day you may serve and build our nation.`,
    },
    performanceContext: {
      vi: "Hát nhịp chắc theo thể thơ 5 chữ, gõ phách giữ nhịp trong sinh hoạt gia đình và hội làng hiếu học.",
      en: "Rhythmic five-syllable chant with percussive wooden clappers in family gatherings and scholarly village festivals.",
    },
    region: "Hồng Lĩnh - Đức Thọ, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "F0ElWiDRoAo",
    listenUrl: "https://www.youtube.com/watch?v=F0ElWiDRoAo",
    originalSourceUrl:
      "https://baohatinh.vn/vi-giam-va-nhung-tho-san-cua-van-hoa-xu-nghe-post274079.html",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Giặm vè lời cổ)",
    referenceDocName:
      "Báo Hà Tĩnh — Ví, giặm và những thổ sản văn hóa xứ Nghệ",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Trung tâm Bảo tồn Ví, Giặm Nghệ Tĩnh",
  },
  {
    slug: "giam-ve-guong-chieu-dat-nghe",
    title: {
      vi: "Giặm vè dân gian: Nghĩa tình làng xóm & Đạo làm người",
      en: "Folk Giam Ve: Neighborly Solidarity & Moral Integrity",
    },
    genre: "Giặm vè",
    origin: {
      vi: "Làn điệu giặm vè truyền khẩu cổ trong sinh hoạt cộng đồng làng xã Hà Tĩnh xưa, răn dạy nếp sống cần kiệm, thương yêu đùm bọc nhau lúc thiên tai gió bão và giữ trọn nhân cách ngay thẳng.",
      en: "Ancient oral Giam Ve verses sung at Ha Tinh village gatherings, teaching diligence, mutual aid during harsh storms, and upright moral character.",
    },
    artisticMeaning: {
      vi: "Lối vè ngắn gọn, tiết tấu khỏe khoắn dễ nhớ, phác họa chân thực cốt cách thẳng thắn, 'đói cho sạch, rách cho thơm' của người dân miền Trung.",
      en: "Lively, memorable cadence reflecting the straightforward honesty and enduring dignity of Central Vietnamese villagers.",
    },
    lyrics: {
      vi: `Nghe vẻ nghe ve, nghe vè ở đời:
Làng trên xóm dưới, tắt lửa tối đèn có nhau,
Bát cơm sẻ nửa, củ khoai chia đôi.
Dẫu qua nắng hạn gió Lào,
Nghĩa tình giữ trọn không phai tấm lòng.

Chớ thấy giàu sang mà ham,
Đói cho sạch sẽ, rách thơm tiếng đời.
Làm ăn ngay thẳng ở đời,
Xóm làng quý mến, muôn đời lưu danh.`,
      en: `Hearken to these village verses on how to live:
Neighbors up and down the lane help when lights go out,
Sharing half a bowl of rice and dividing humble yams.
Even through scorching drought and fierce dry winds,
Our community warmth never grows cold.

Do not covet fleeting wealth,
Stay clean in poverty, fragrant in hardship.
Live honestly and work uprightly every day,
And neighborhood respect endures forever.`,
    },
    performanceContext: {
      vi: "Hát tập thể hoặc đối đáp vè trong những buổi lao động cộng đồng, họp xóm, sửa đường đê làng.",
      en: "Recited or sung in village work parties, neighborhood gatherings, and communal dike repairs.",
    },
    region: "Thạch Hà - Cẩm Xuyên, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "ANU1g1upn0M",
    listenUrl: "https://www.youtube.com/watch?v=ANU1g1upn0M",
    originalSourceUrl:
      "https://nhandan.vn/tu-tho-san-vung-mien-den-di-san-van-hoa-nhan-loai-post382935.html",
    listenSourceName:
      "Truyền Hình Hà Tĩnh (YouTube — Tuyển tập Dân ca Ví, Giặm Nghệ Tĩnh)",
    referenceDocName:
      "Báo Nhân Dân — Từ thổ sản vùng miền đến di sản văn hóa nhân loại",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Sưu tầm Văn nghệ Dân gian Hà Tĩnh",
  },
  {
    slug: "giam-ke-que-huong-ha-tinh",
    title: {
      vi: "Giặm kể: Đất và Người Hà Tĩnh",
      en: "Giam Ke Narrative: Land and People of Ha Tinh",
    },
    genre: "Giặm kể",
    origin: {
      vi: "Làn điệu Giặm kể truyền thống thường được trình diễn tại các sân đình, hội làng và sinh hoạt cộng đồng tại Hà Tĩnh để kể lại lịch sử địa danh, danh nhân và vẻ đẹp núi sông quê hương theo thể thơ ngũ ngôn.",
      en: "A traditional narrative Giam style performed at communal courtyards and village festivals in Ha Tinh to recount local landmarks, historical heroes, and natural beauty in five-syllable verse.",
    },
    artisticMeaning: {
      vi: "Kết hợp lối kể chuyện mộc mạc theo thể thơ ngũ ngôn với âm sắc mộc mạc của nhị và sáo trúc, khắc họa bức tranh toàn cảnh tự hào về vùng đất địa linh nhân kiệt.",
      en: "Combines five-syllable poetic narration with traditional two-string fiddle and bamboo flute, painting a proud portrait of Ha Tinh's resilient culture.",
    },
    lyrics: {
      vi: `Kể từ núi Hồng Lĩnh,
Chín mươi chín ngọn xanh,
Xuống biển lớn Thiên Cầm,
Sóng ngân vang cung đàn.

Ghé sang vùng Tiên Điền,
Nhớ Nguyễn Du thi hào,
Lên miền sơn Hương Sơn,
Nhớ Lãn Ông danh y.

Qua Ngã ba Đồng Lộc,
Thắp nén hương thành kính,
Đất Hà Tĩnh anh linh,
Nghĩa tình sâu như biển!`,
      en: `Starting from Hong Linh Mountain,
With ninety-nine verdant peaks,
Down to the sea of Thien Cam,
Where waves echo like a heavenly lute.

Stopping in Tien Dien,
We honor great poet Nguyen Du,
Ascending highland Huong Son,
We remember master physician Lan Ong.

Passing Dong Loc Junction,
We light incense in deep reverence,
Sacred land of Ha Tinh,
Whose warmth runs deeper than the sea!`,
    },
    performanceContext: {
      vi: "Diễn xướng tự sự tại hội làng, sinh hoạt câu lạc bộ ví, giặm kết hợp gõ phách, nhị và sáo trúc.",
      en: "Narrative community performance accompanied by rhythmic clappers, two-string fiddle, and bamboo flute.",
    },
    region: "Toàn tỉnh Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "tzb1r456q2c",
    listenUrl: "https://www.youtube.com/watch?v=tzb1r456q2c",
    originalSourceUrl:
      "https://baohatinh.vn/vi-giam-hanh-trinh-tu-tho-san-vung-mien-den-di-san-van-hoa-nhan-loai-post89299.html",
    listenSourceName: "Hà Tĩnh TV (YouTube — Trọn tình Ví, Giặm)",
    referenceDocName:
      "Báo Hà Tĩnh — Ví, giặm hành trình từ thổ sản đến di sản nhân loại",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Bảo tàng Tỉnh Hà Tĩnh",
  },
  {
    slug: "giam-ke-duong-len-xu-nghe",
    title: {
      vi: "Giặm kể cổ truyền: Đường lên Xứ Nghệ non xanh nước biếc",
      en: "Traditional Giam Ke: Journey Through Verdant Nghe-Tinh",
    },
    genre: "Giặm kể",
    origin: {
      vi: "Khúc giặm kể cổ truyền lưu truyền rộng rãi dọc theo tuyến đường thiên lý Bắc – Nam từ Hoành Sơn, Đèo Ngang ngược lên sông La, núi Hồng, phản ánh ký ức cảnh quan và nếp sống cần cù của người Hà Tĩnh xưa.",
      en: "Classic folk narrative Giam passed down along the ancient north-south road from Hoanh Son and Ngang Pass up to the La River and Hong Linh peaks.",
    },
    artisticMeaning: {
      vi: "Nhịp điệu dồn dập mà trầm ấm, mỗi khổ 5 chữ lặp lại câu kết tạo hiệu ứng ngân vang sâu sắc — nét đặc trưng độc đáo chỉ có ở hát Giặm Nghệ Tĩnh.",
      en: "Its signature five-line stanza with repeated closing motif amplifies emotional resonance—a hallmark structure unique to Nghe-Tinh Giam singing.",
    },
    lyrics: {
      vi: `Đường lên xứ Nghệ quanh quanh,
Non xanh nước biếc như tranh họa đồ.
Ai qua Đèo Ngang Hoành Sơn,
Ghé thăm Đồng Lộc, Hương Sơn núi ngàn,
Đường lên xứ Nghệ chứa chan ân tình.

Dù cho gió bụi dặm nghìn,
Chân quê vẫn giữ nghĩa tình sắt son.
Ngọt câu ví dặm sớm hôm,
Nhớ đất Hà Tĩnh, nhớ non Hồng Lĩnh xanh.`,
      en: `Winding roads lead upward through Nghe-Tinh,
Green peaks and emerald rivers like a painted scroll.
Whoever crosses Ngang Pass and Hoanh Son ridge,
Visits Dong Loc and highland Huong Son forests,
Finds heartfelt kindness at every turn.

Though distant roads bring wind and dust,
Country folk guard steadfast loyalty.
Sweet Vi and Giam echoes morning and night,
Remember Ha Tinh, remember verdant Hong Linh.`,
    },
    performanceContext: {
      vi: "Hát giặm 5 chữ có câu kết nhắc lại nhấn mạnh ý tại các buổi diễn xướng cộng đồng và giao lưu văn nghệ làng.",
      en: "Five-syllable narrative Giam featuring repeated closing emphasis in community gatherings.",
    },
    region: "Hoành Sơn - Hương Sơn - Hồng Lĩnh, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/vi-phuong-vai-2179.html",
    originalSourceUrl:
      "https://nhandan.vn/de-vi-giam-ngan-dai-cung-nam-thang-post932262.html",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng (Bản thu dân ca cổ — NSND Thanh Huyền)",
    referenceDocName: "Báo Nhân Dân — Để ví, giặm ngân dài cùng năm tháng",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Di sản Ví, Giặm Nghệ Tĩnh",
  },
  {
    slug: "vi-giam-doi-dap-mua-lua",
    title: {
      vi: "Ví giặm đối đáp: Nhịp cầu quê hương",
      en: "Responsive Vi Giam: Bridge of Homeland",
    },
    genre: "Ví giặm đối đáp",
    origin: {
      vi: "Làn điệu hát giao lưu giữa hai nhóm nam nữ trong mùa gặt hái và hội làng ven sông Ngàn Sâu, Ngàn Phố. Năm 2014, Dân ca Ví, Giặm Nghệ Tĩnh được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.",
      en: "An antiphonal folk duet sung during harvest seasons and village festivals along the Ngan Sau and Ngan Pho rivers. Inscribed by UNESCO in 2014 as Intangible Cultural Heritage of Humanity.",
    },
    artisticMeaning: {
      vi: "Thể hiện tinh thần gắn kết cộng đồng, kết hợp nhuần nhuyễn giữa lối hát Ví ngân dài tự do và lối hát Giặm chặt chẽ, dứt khoát — cấu trúc song hành làm nên giá trị kiệt tác của Dân ca Ví, Giặm.",
      en: "Unites free-flowing lyricism of Vi with the brisk rhythmic drive of Giam—capturing the signature dual structure recognized worldwide by UNESCO.",
    },
    lyrics: {
      vi: `Ví (Nữ):
Ai về Hà Tĩnh quê ta,
Nghe câu ví giặm đậm đà tình quê.
Nắng mưa dãi dầu bờ đê,
Tiếng ca vẫn ngọt, câu thề vẫn son.

Giặm (Nam đáp):
Quê mình tuy lắm gió Lào,
Mà tình người ấm, ngọt ngào kẹo cu đơ.
Chung tay giữ lấy hồn thơ,
Di sản nhân loại muôn đời tỏa hương!`,
      en: `Vi (Woman):
Whoever returns to our homeland Ha Tinh,
Hears Vi and Giam rich with native affection.
Through sun and rain along the river dikes,
Our song stays sweet, our promises remain true.

Giam (Man replies):
Though our land faces fierce Lao winds,
Human kindness stays warm and sweet as cu do candy.
Hand in hand we guard this poetic soul,
A heritage of humanity shining forevermore!`,
    },
    performanceContext: {
      vi: "Hát đối đáp giao lưu giữa hai nhóm nam – nữ bên bờ đê sau vụ gặt, kết hợp tự nhiên giữa điệu Ví và điệu Giặm.",
      en: "Antiphonal exchange between male and female singers along village dikes after harvest, weaving Vi and Giam forms.",
    },
    region: "Nghệ An - Hà Tĩnh (UNESCO 2014)",
    isCopyrighted: false,
    youtubeVideoId: "ZPt2STxDU7Q",
    listenUrl: "https://www.youtube.com/watch?v=ZPt2STxDU7Q",
    originalSourceUrl:
      "https://ich.unesco.org/en/RL/vi-and-giam-folk-songs-of-nghe-tinh-01008",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Đối đáp giao duyên)",
    referenceDocName: "UNESCO Intangible Cultural Heritage Archive (ICH 2014)",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Hồ sơ Di sản UNESCO 2014",
  },
  {
    slug: "khuc-hat-song-que-nguoi-di-xay-ho-ke-go",
    title: {
      vi: "Tư liệu nghiên cứu: Âm hưởng dân ca trong ca khúc về Hồ Kẻ Gỗ",
      en: "Research Excerpt: Folk Modalities in Ke Go Lake Musical Heritage",
    },
    genre: "Khác",
    origin: {
      vi: "Tác phẩm âm nhạc hiện đại lấy cảm hứng trực tiếp từ âm hưởng dân ca Ví, Giặm Nghệ Tĩnh và công cuộc kiến thiết Hồ Kẻ Gỗ (Cẩm Xuyên, Hà Tĩnh) giai đoạn 1976–1979. Bản ghi thuộc diện bảo hộ quyền tác giả nên hệ thống chỉ hiển thị đoạn trích ngắn phục vụ nghiên cứu.",
      en: "A modern musical composition deeply inspired by Nghe Tinh Vi-Giam folk motifs and the construction of Ke Go Lake (Cam Xuyen, Ha Tinh) in 1976–1979. Because this work is copyrighted, only a brief research excerpt and official source link are shown.",
    },
    artisticMeaning: {
      vi: "Minh họa sự kế thừa mượt mà chất liệu Ví, Giặm truyền thống vào thanh nhạc hiện đại, khắc họa khí thế lao động lạc quan và tình yêu quê hương Hà Tĩnh.",
      en: "Illustrates how traditional Vi-Giam melodic inflections seamlessly enrich modern vocal music, capturing optimistic civic spirit and love for Ha Tinh.",
    },
    lyrics: {
      vi: `[Trích đoạn ngắn phục vụ nghiên cứu phi thương mại]
"Bởi chúng mình thương bao nhiêu mảnh đất cằn,
Mà đời nay đã nên mùa lúa chín..."
(Quý độc giả vui lòng thưởng thức trọn vẹn tác phẩm qua liên kết nguồn chính thống bên dưới.)`,
      en: `[Short excerpt for non-commercial cultural research]
"Because we cherish every parched hillside field,
Today they bloom into golden rice harvests..."
(Please listen to the complete licensed recording via the official source link below.)`,
    },
    performanceContext: {
      vi: "Tác phẩm thanh nhạc hiện đại mang âm hưởng Ví, Giặm — người dùng mở nghe bản thu đầy đủ trực tiếp tại trang nguồn bên ngoài.",
      en: "Modern Vi-Giam-inspired vocal work — listen to the full authorized recording directly via the external source link.",
    },
    region: "Cẩm Xuyên, Hà Tĩnh",
    isCopyrighted: true,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/bai-hat/nguoi-di-xay-ho-ke-go-65.html",
    originalSourceUrl: "https://baohatinh.vn/du-ngoan-ho-ke-go-post132530.html",
    listenSourceName: "Bài Ca Đi Cùng Năm Tháng (Trang nghe bản thu chính thống)",
    referenceDocName: "Báo Hà Tĩnh — Tư liệu Hồ Kẻ Gỗ",
    copyrightSource:
      "Nhạc sĩ Nguyễn Văn Tý — Tư liệu nghiên cứu âm nhạc dân gian & hiện đại Hà Tĩnh",
  },
];

export const SEED_QUIZ_QUESTIONS: SeedQuizQuestion[] = [
  {
    question: {
      vi: "Chùa Hương Tích ở huyện Can Lộc (Hà Tĩnh) được mệnh danh là gì?",
      en: "What honorary title is given to Huong Tich Pagoda in Can Loc, Ha Tinh?",
    },
    options: {
      vi: [
        "Hoan Châu đệ nhất danh lam",
        "Nam Thiên đệ nhất động",
        "Kinh Bắc cổ tự",
        "Tây Thiên thiền viện",
      ],
      en: [
        "Foremost Scenic Pagoda of Hoan Chau",
        "Foremost Cave Under Southern Heaven",
        "Ancient Pagoda of Kinh Bac",
        "Tay Thien Zen Monastery",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Chùa Hương Tích tọa lạc trên đỉnh núi thuộc dãy Hồng Lĩnh (Can Lộc, Hà Tĩnh) ở độ cao hơn 650m và được mệnh danh là 'Hoan Châu đệ nhất danh lam'.",
      en: "Perched over 650m high in the Hong Linh range (Can Loc, Ha Tinh), Huong Tich Pagoda is celebrated as the 'Foremost Scenic Pagoda of Hoan Chau'.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Chùa Hương Tích",
  },
  {
    question: {
      vi: "Sự kiện 10 nữ thanh niên xung phong Tiểu đội 4 anh dũng hy sinh tại Ngã ba Đồng Lộc diễn ra vào ngày nào?",
      en: "On what date did the 10 young female volunteers of Squad 4 sacrifice their lives at Dong Loc Junction?",
    },
    options: {
      vi: ["24/7/1968", "30/4/1975", "19/5/1969", "02/9/1965"],
      en: ["July 24, 1968", "April 30, 1975", "May 19, 1969", "September 2, 1965"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Chiều ngày 24/7/1968, 10 cô gái Tiểu đội 4 Thanh niên xung phong đã anh dũng hy sinh tại Ngã ba Đồng Lộc trong khi làm nhiệm vụ san lấp hố bom thông đường.",
      en: "On the afternoon of July 24, 1968, the ten young women of Youth Volunteer Squad 4 perished at Dong Loc Junction while repairing bomb craters to keep supply routes open.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Ngã ba Đồng Lộc",
  },
  {
    question: {
      vi: "Quê hương của Đại thi hào Nguyễn Du (tác giả Truyện Kiều) nằm ở đâu tại Hà Tĩnh?",
      en: "Where in Ha Tinh is the hometown of Great Poet Nguyen Du, author of The Tale of Kieu?",
    },
    options: {
      vi: [
        "Làng Tiên Điền, huyện Nghi Xuân",
        "Xã Tùng Ảnh, huyện Đức Thọ",
        "Xã Quang Diệm, huyện Hương Sơn",
        "Thị trấn Thiên Cầm, huyện Cẩm Xuyên",
      ],
      en: [
        "Tien Dien Village, Nghi Xuan District",
        "Tung Anh Commune, Duc Tho District",
        "Quang Diem Commune, Huong Son District",
        "Thien Cam Town, Cam Xuyen District",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Nguyễn Du xuất thân từ dòng họ Nguyễn ở làng Tiên Điền, huyện Nghi Xuân, tỉnh Hà Tĩnh, nơi hiện có Khu lưu niệm Quốc gia đặc biệt mang tên ông.",
      en: "Nguyen Du belonged to the scholarly Nguyen clan of Tien Dien Village, Nghi Xuan District, Ha Tinh, home to the Special National Memorial Site dedicated to him.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Khu lưu niệm Nguyễn Du",
  },
  {
    question: {
      vi: "Tên gọi 'Thiên Cầm' của bãi biển nổi tiếng tại huyện Cẩm Xuyên, Hà Tĩnh mang ý nghĩa gì?",
      en: "What does the name 'Thien Cam' of the famous beach in Cam Xuyen, Ha Tinh mean?",
    },
    options: {
      vi: ["Cung đàn trời", "Cánh buồm bạc", "Biển ngọc xanh", "Gió ngàn phương"],
      en: ["Heavenly Lute", "Silver Sail", "Emerald Sea", "Thousand Winds"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Thiên Cầm có nghĩa là 'Cung đàn trời', bắt nguồn từ âm thanh sóng biển vỗ vào hang đá kết hợp tiếng thông reo trên núi tạo nên bản nhạc tự nhiên du dương.",
      en: "'Thien Cam' literally translates to 'Heavenly Lute', inspired by ocean waves resonating inside coastal caves alongside whispering mountain pines.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Biển Thiên Cầm",
  },
  {
    question: {
      vi: "Dân ca Ví, Giặm Nghệ Tĩnh được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại vào năm nào?",
      en: "In what year did UNESCO inscribe Nghe Tinh Vi and Giam Folk Songs as Intangible Cultural Heritage of Humanity?",
    },
    options: {
      vi: ["Năm 2014", "Năm 2009", "Năm 2011", "Năm 2018"],
      en: ["2014", "2009", "2011", "2018"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Ngày 27/11/2014, tại Paris, UNESCO chính thức ghi danh Dân ca Ví, Giặm Nghệ Tĩnh (của hai tỉnh Nghệ An và Hà Tĩnh) là Di sản văn hóa phi vật thể đại diện của nhân loại.",
      en: "On November 27, 2014, UNESCO officially inscribed Nghe Tinh Vi and Giam Folk Songs (shared by Nghe An and Ha Tinh) as Intangible Cultural Heritage of Humanity.",
    },
    difficulty: "easy",
    relatedType: "vigiam",
    relatedTitle: "Ví giặm đối đáp",
  },
  {
    question: {
      vi: "Bộ y thư đồ sộ gồm 28 tập, 66 quyển do Hải Thượng Lãn Ông Lê Hữu Trác biên soạn tại Hương Sơn tên là gì?",
      en: "What is the title of the monumental 66-volume medical treatise compiled by Hai Thuong Lan Ong Le Huu Trac in Huong Son?",
    },
    options: {
      vi: [
        "Hải Thượng Y Tông Tâm Lĩnh",
        "Nam Dược Thần Hiệu",
        "Hồng Đức Quốc Âm Thi Tập",
        "Vân Đài Loại Ngữ",
      ],
      en: [
        "Hai Thuong Y Tong Tam Linh",
        "Nam Duoc Than Hieu",
        "Hong Duc Quoc Am Thi Tap",
        "Van Dai Loai Ngu",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Hải Thượng Lãn Ông đã dành hơn 30 năm ở Hương Sơn (Hà Tĩnh) để nghiên cứu y học và hoàn thành bộ 'Hải Thượng Y Tông Tâm Lĩnh' gồm 28 tập, 66 quyển.",
      en: "Le Huu Trac spent over 30 years in Huong Son, Ha Tinh compiling 'Hai Thuong Y Tong Tam Linh', comprising 28 volumes and 66 books.",
    },
    difficulty: "medium",
    relatedType: "heritage",
    relatedTitle: "Hải Thượng Lãn Ông Lê Hữu Trác",
  },
  {
    question: {
      vi: "Làn điệu 'Ví phường vải' nổi tiếng ở Trường Lưu (Can Lộc, Hà Tĩnh) gắn liền với sinh hoạt lao động nào của người dân xưa?",
      en: "The famous 'Vi Phuong Vai' folk song in Truong Luu (Can Loc, Ha Tinh) originated from which traditional nighttime activity?",
    },
    options: {
      vi: [
        "Kéo sợi, dệt vải ban đêm",
        "Đánh cá ngoài khơi",
        "Đúc đồng truyền thống",
        "Chèo thuyền vượt thác",
      ],
      en: [
        "Nighttime cotton spinning and weaving",
        "Deep-sea fishing",
        "Traditional bronze casting",
        "Rowing boats across rapids",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Ví phường vải ra đời trong các buổi quay tơ, kéo sợi, dệt vải thâu đêm ở làng Trường Lưu, nơi các cô gái và nho sĩ hát đối đáp giao duyên đầy trí tuệ.",
      en: "Vi Phuong Vai evolved from late-night cotton-spinning gatherings in Truong Luu where village women and scholars exchanged improvised poetic verses.",
    },
    difficulty: "easy",
    relatedType: "vigiam",
    relatedTitle: "Ví phường vải Trường Lưu",
  },
  {
    question: {
      vi: "Nhạc sĩ nào đã sáng tác ca khúc nổi tiếng 'Người đi xây hồ Kẻ Gỗ' ca ngợi công trình đại thủy nông tại Cẩm Xuyên?",
      en: "Which Vietnamese composer wrote the famous song 'Builders of Ke Go Lake' honoring the landmark reservoir in Cam Xuyen?",
    },
    options: {
      vi: ["Nguyễn Văn Tý", "Phạm Tuyên", "Hoàng Hiệp", "Trịnh Công Sơn"],
      en: ["Nguyen Van Ty", "Pham Tuyen", "Hoang Hiep", "Trinh Cong Son"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Nhạc sĩ Nguyễn Văn Tý sáng tác ca khúc 'Người đi xây hồ Kẻ Gỗ' năm 1976, trở thành bài ca đi cùng năm tháng gắn với mảnh đất Hà Tĩnh.",
      en: "Composer Nguyen Van Ty wrote 'Builders of Ke Go Lake' in 1976, creating an enduring musical tribute to Ha Tinh's people.",
    },
    difficulty: "medium",
    relatedType: "heritage",
    relatedTitle: "Hồ Kẻ Gỗ",
  },
  {
    question: {
      vi: "Cố Tổng Bí thư đầu tiên của Đảng Cộng sản Việt Nam Trần Phú an nghỉ tại ngọn đồi nào bên dòng sông La?",
      en: "On which hill beside the La River is the memorial tomb of the first Party General Secretary Tran Phu located?",
    },
    options: {
      vi: ["Đồi Quần Hội", "Đồi Thiên Ấn", "Núi Quyết", "Núi Thành"],
      en: ["Quan Hoi Hill", "Thien An Hill", "Quyet Mountain", "Thanh Mountain"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Khu mộ và tượng đài Cố Tổng Bí thư Trần Phú nằm uy nghiêm trên đồi Quần Hội, xã Tùng Ảnh, huyện Đức Thọ, nhìn xuống bến Tam Soa - sông La.",
      en: "The tomb and monument of Tran Phu stand on Quan Hoi Hill in Tung Anh Commune, Duc Tho District, overlooking the Tam Soa confluence on the La River.",
    },
    difficulty: "medium",
    relatedType: "heritage",
    relatedTitle: "Khu di tích Trần Phú",
  },
  {
    question: {
      vi: "Dãy núi nổi tiếng ở phía Bắc tỉnh Hà Tĩnh với truyền thuyết 99 ngọn núi và chim phượng hoàng là dãy núi nào?",
      en: "Which famous mountain range in northern Ha Tinh is known for the legend of 99 peaks and phoenixes?",
    },
    options: {
      vi: ["Dãy Hồng Lĩnh", "Dãy Bạch Mã", "Dãy Hoàng Liên Sơn", "Dãy Tam Điệp"],
      en: ["Hong Linh Range", "Bach Ma Range", "Hoang Lien Son Range", "Tam Diep Range"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Núi Hồng Lĩnh (còn gọi là Ngàn Hống) có 99 ngọn núi hùng vĩ, cùng với sông Lam tạo thành biểu tượng 'Non Hồng - Sông Lam' của xứ Nghệ - Hà Tĩnh.",
      en: "Hong Linh Mountain (Ngan Hong), famed for its 99 peaks, forms the timeless 'Hong Mountain - Lam River' emblem of Nghe Tinh.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Chùa Hương Tích",
  },
  {
    question: {
      vi: "Điểm khác biệt đặc trưng nhất về nhịp điệu giữa lối hát 'Ví' và lối hát 'Giặm' là gì?",
      en: "What is the primary rhythmic distinction between 'Vi' singing and 'Giam' singing?",
    },
    options: {
      vi: [
        "Ví có nhịp điệu tự do, ngân nga; Giặm có nhịp phách dồn dập, rõ chữ",
        "Ví chỉ hát vào ban ngày; Giặm chỉ hát trên thuyền",
        "Ví dùng tiếng Anh; Giặm dùng chữ Hán",
        "Ví chỉ dành cho nam; Giặm chỉ dành cho trẻ em",
      ],
      en: [
        "Vi features free-flowing lyrical melodies; Giam features brisk, rhythmic beats and clear diction",
        "Vi is sung only at noon; Giam only on boats",
        "Vi uses foreign rhymes; Giam has no lyrics",
        "Vi is only for men; Giam only for children",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Hát Ví thường không bị gò bó bởi nhịp phách cố định, giai điệu bay bổng; còn hát Giặm giữ nhịp phách chặt chẽ, dứt khoát theo thể thơ 5 chữ để kể chuyện hoặc răn dạy.",
      en: "Vi flows freely without strict metered beats, whereas Giam maintains a tight, brisk five-syllable rhythmic pulse well suited for storytelling.",
    },
    difficulty: "medium",
    relatedType: "vigiam",
    relatedTitle: "Ví giặm đối đáp",
  },
  {
    question: {
      vi: "Bến Tam Soa ở Đức Thọ (Hà Tĩnh) là nơi hợp lưu của hai con sông nào để tạo thành sông La?",
      en: "At Tam Soa confluence in Duc Tho (Ha Tinh), which two rivers merge to form the La River?",
    },
    options: {
      vi: [
        "Sông Ngàn Sâu và sông Ngàn Phố",
        "Sông Mã và sông Chu",
        "Sông Gianh và sông Nhật Lệ",
        "Sông Hương và sông Bồ",
      ],
      en: [
        "Ngan Sau River and Ngan Pho River",
        "Ma River and Chu River",
        "Gianh River and Nhat Le River",
        "Perfume River and Bo River",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Tại ngã ba Tam Soa (Đức Thọ), sông Ngàn Sâu (từ Hương Khê) và sông Ngàn Phố (từ Hương Sơn) hợp lưu tạo thành dòng sông La xanh biếc trước khi đổ vào sông Lam.",
      en: "At Tam Soa in Duc Tho, the Ngan Sau and Ngan Pho rivers converge to form the emerald La River before joining the Lam River.",
    },
    difficulty: "hard",
    relatedType: "vigiam",
    relatedTitle: "Ví đò đưa Sông La",
  },
  {
    question: {
      vi: "Năm 2023, UNESCO đã thông qua nghị quyết vinh danh danh nhân nào của Hà Tĩnh nhân dịp kỷ niệm 300 năm ngày sinh?",
      en: "Which Ha Tinh historical figure did UNESCO honor in 2023 on the 300th anniversary of his birth?",
    },
    options: {
      vi: [
        "Hải Thượng Lãn Ông Lê Hữu Trác",
        "Nguyễn Công Trứ",
        "Phan Đình Phùng",
        "Nguyễn Thiếp",
      ],
      en: [
        "Hai Thuong Lan Ong Le Huu Trac",
        "Nguyen Cong Tru",
        "Phan Dinh Phung",
        "Nguyen Thiep",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Tháng 11/2023, Đại hội đồng UNESCO lần thứ 42 đã vinh danh Đại danh y Hải Thượng Lãn Ông Lê Hữu Trác (1724–2024) là Danh nhân văn hóa thế giới.",
      en: "In November 2023, UNESCO's 42nd General Conference honored Great Physician Le Huu Trac for his 300th birth anniversary.",
    },
    difficulty: "medium",
    relatedType: "heritage",
    relatedTitle: "Hải Thượng Lãn Ông Lê Hữu Trác",
  },
  {
    question: {
      vi: "Thành cổ Hà Tĩnh (Thành Sen) được xây dựng lần đầu vào triều đại nào?",
      en: "Under which dynasty was the ancient Ha Tinh Citadel (Thanh Sen) originally constructed?",
    },
    options: {
      vi: [
        "Triều Nguyễn (năm Minh Mạng thứ 12 - 1831)",
        "Triều Lý (thế kỷ XI)",
        "Triều Trần (thế kỷ XIII)",
        "Triều Hồ (đầu thế kỷ XV)",
      ],
      en: [
        "Nguyen Dynasty (1831, 12th year of Minh Mang)",
        "Ly Dynasty (11th century)",
        "Tran Dynasty (13th century)",
        "Ho Dynasty (early 15th century)",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Năm 1831 (Minh Mạng thứ 12), triều Nguyễn lập tỉnh Hà Tĩnh và xây dựng Thành cổ Hà Tĩnh bao quanh bởi hào sen, từ đó có tên gọi thân thương là Thành Sen.",
      en: "In 1831 under Emperor Minh Mang, Ha Tinh Province was established and its citadel surrounded by lotus moats—earning the affectionate name Thanh Sen (Lotus Citadel).",
    },
    difficulty: "hard",
    relatedType: "heritage",
    relatedTitle: "Văn Miếu Hà Tĩnh",
  },
  {
    question: {
      vi: "Câu nói nổi tiếng của Tổng Bí thư Trần Phú trước lúc hy sinh năm 1931 là gì?",
      en: "What were the famous final words of General Secretary Tran Phu before his death in 1931?",
    },
    options: {
      vi: [
        "Hãy giữ vững chí khí chiến đấu!",
        "Không có gì quý hơn độc lập, tự do!",
        "Nhằm thẳng quân thù mà bắn!",
        "Chết vinh còn hơn sống nhục!",
      ],
      en: [
        "Keep firm the fighting spirit!",
        "Nothing is more precious than independence and freedom!",
        "Aim straight at the enemy and fire!",
        "Better to die with honor than live in shame!",
      ],
    },
    correctIndex: 0,
    explanation: {
      vi: "Trước lúc hy sinh ngày 6/9/1931 tại Bệnh viện Chợ Quán, đồng chí Trần Phú đã nhắn nhủ đồng chí của mình: 'Hãy giữ vững chí khí chiến đấu!'.",
      en: "Before passing away on September 6, 1931, Tran Phu left his comrades the immortal words: 'Keep firm the fighting spirit!'.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Khu di tích Trần Phú",
  },
  {
    question: {
      vi: "Ngoài Chùa Hương Tích, huyện Can Lộc còn nổi tiếng với di tích cách mạng cấp Quốc gia đặc biệt nào?",
      en: "Besides Huong Tich Pagoda, which Special National Revolutionary Relic is located in Can Loc District?",
    },
    options: {
      vi: ["Ngã ba Đồng Lộc", "Thành cổ Quảng Trị", "Hang Pác Bó", "Địa đạo Củ Chi"],
      en: ["Dong Loc Junction", "Quang Tri Citadel", "Pac Bo Cave", "Cu Chi Tunnels"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Cả Chùa Hương Tích (xã Thiên Lộc) và Khu di tích Ngã ba Đồng Lộc (thị trấn Đồng Lộc) đều nằm trên địa bàn huyện Can Lộc, tỉnh Hà Tĩnh.",
      en: "Both Huong Tich Pagoda and Dong Loc Junction Special National Relic are situated in Can Loc District, Ha Tinh Province.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Ngã ba Đồng Lộc",
  },
  {
    question: {
      vi: "Trong bài 'Giặm kể: Đất và Người Hà Tĩnh', đặc sản dân dã nào thường được nhắc tới cùng tình người xứ Nghệ - Hà Tĩnh?",
      en: "In Ha Tinh folk verses, which rustic local sweet is famously paired with the warmth of Ha Tinh people?",
    },
    options: {
      vi: ["Kẹo cu đơ", "Bánh đậu xanh", "Mè xửng Huế", "Cốm làng Vòng"],
      en: ["Cu Do peanut brittle", "Mung bean cake", "Hue sesame candy", "Vong village green rice"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Kẹo cu đơ (làm từ mật mía, lạc rang, gừng tươi và bánh tráng vừng) là đặc sản trứ danh gắn với lòng hiếu khách nồng hậu của người Hà Tĩnh.",
      en: "Cu Do candy—made from sugarcane molasses, roasted peanuts, ginger, and sesame rice paper—is Ha Tinh's signature treat symbolizing warm hospitality.",
    },
    difficulty: "easy",
    relatedType: "vigiam",
    relatedTitle: "Ví giặm đối đáp",
  },
  {
    question: {
      vi: "Hồ Kẻ Gỗ nằm chủ yếu trên địa bàn huyện nào của tỉnh Hà Tĩnh?",
      en: "In which district of Ha Tinh Province is Ke Go Lake primarily located?",
    },
    options: {
      vi: ["Huyện Cẩm Xuyên", "Huyện Kỳ Anh", "Huyện Vũ Quang", "Huyện Lộc Hà"],
      en: ["Cam Xuyen District", "Ky Anh District", "Vu Quang District", "Loc Ha District"],
    },
    correctIndex: 0,
    explanation: {
      vi: "Hồ Kẻ Gỗ nằm tại xã Cẩm Mỹ, huyện Cẩm Xuyên, tỉnh Hà Tĩnh, cách không xa Khu du lịch biển Thiên Cầm.",
      en: "Ke Go Lake sits in Cam My Commune, Cam Xuyen District, Ha Tinh Province, not far from Thien Cam Beach.",
    },
    difficulty: "easy",
    relatedType: "heritage",
    relatedTitle: "Hồ Kẻ Gỗ",
  },
];
