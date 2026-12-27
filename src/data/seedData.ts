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
    category: "landmark",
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
      vi: "Ví phường vải Trường Lưu — Nguyệt dạ tỏ lòng",
      en: "Truong Luu Cotton-Spinning Vi — Moonlit Confession (Nguyet Da To Long)",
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
      vi: `[Lời cổ Ví phường vải Trường Lưu — Tiết mục "Nguyệt dạ tỏ lòng", biên soạn: NSƯT Hoàng Vinh]

Nữ (Hát dạo):
Người ơi... tắn tằn róc rách
Vì chưng kéo (ờ...ơ...ơ) vải...
Nên sinh ra (ờ...ơ) phường.
Nguyệt dạ canh (à) trường
Dăm ba o ngồi (ờ...ơ) lại
Trước là nghề (ơ) bông (ờ...ơ) vải
Sau đàn hát (à) vui (ờ...ơ) chơi (ơ)
Trăng gió mát (à) gởi (à ơ) lời
Xa quay nên (ơ) cung (ơ) vải
Khung dệt thành (ơ) tấm (ơ) vải.
Dừng xa (ơ...ơ) khoan kéo (ờ...ơ) phường
Hình như có khách, viễn phương tới nhà... đó.

Nam (Hát chào):
Người ơi... chứ đồn đây có gái (ì) hát (ơ...ơ) tài
Để ta đối (ờ...ơ) địch một vài (ơ) trống canh
Chứ dẫu thua dẫu được cũng đành
Bỏ công nghiên (ờ...ơ) bút sách đèn bấy lâu.`,
      en: `[Classic Truong Luu Cotton-Guild Verses — Performed in "Nguyet Da To Long", arranged by Meritorious Artist Hoang Vinh]

Woman (Opening chant):
Oh dear friend... spinning wheels hum softly,
Because of spinning cotton thread,
Our village weaving guild was born.
Beneath the long moonlit night,
Several young women gather together,
First to ply the cotton craft,
Then to share joyful songs and strings.
Cool moonlight and gentle breeze carry our words,
As the spinning wheel turns cotton into rhythm,
And the wooden loom weaves cloth into beauty.
Pause the wheel a moment, sisters of the guild,
It seems a traveler from afar has arrived at our gate...

Man (Greeting response):
Oh dear sisters... rumor spreads of gifted singers here,
Allow me to trade verses for a watch or two of the night.
Whether I win or yield in wit, I am content,
So my years of ink and lamp-lit study find true harmony.`,
    },
    performanceContext: {
      vi: "Hát không nhạc đệm hoặc hòa tấu dân tộc trong không gian sinh hoạt phường vải đêm trăng (Biên soạn: NSƯT Hoàng Vinh — Đạo diễn: Lê Thanh Phong).",
      en: "Performed during moonlit village spinning gatherings across formal opening and greeting stages (Arranged by Meritorious Artist Hoang Vinh).",
    },
    region: "Trường Lưu, Can Lộc, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "ZVjlD6leYwY",
    listenUrl: "https://www.youtube.com/watch?v=ZVjlD6leYwY",
    originalSourceUrl:
      "https://baohatinh.vn/truong-luu-cai-noi-cua-hat-vi-phuong-vai-post91908.html",
    listenSourceName: "YouTube — Ví phường vải Trường Lưu: Nguyệt dạ tỏ lòng (NSƯT Hoàng Vinh)",
    referenceDocName: "Báo Hà Tĩnh — Trường Lưu, cái nôi của hát Ví phường vải",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu Trường Lưu & UNESCO 2014",
  },
  {
    slug: "vi-phuong-vai-hat-xe-ket-tien",
    title: {
      vi: "Hát phường vải Trường Lưu — Chặng hát đố chữ & hát tiễn cổ truyền",
      en: "Truong Luu Cotton-Guild Vi — Traditional Riddle & Farewell Sequence",
    },
    genre: "Ví phường vải",
    origin: {
      vi: "Phục dựng và bảo tồn nguyên bản các lớp hát cổ truyền tiêu biểu trong một canh hát phường vải xưa ở làng Trường Lưu (Can Lộc, Hà Tĩnh) do CLB nghệ nhân xã Trường Lưu thể hiện (Biên soạn: Hoàng Vinh).",
      en: "Preserves classic traditional sequence verses performed during a traditional night session by the Truong Luu Village Artisans Club (Can Loc, Ha Tinh; arranged by Hoang Vinh).",
    },
    artisticMeaning: {
      vi: "Phản ánh nghi lễ ứng xử thanh lịch của người lao động Xứ Nghệ: trọng nghĩa tình, dùng câu đố văn chương thử tài trí lẫn nhau qua chữ 'Hoàng Tiên, Phụ Mẫu, Đá vàng, Duyên tình' và lưu luyến lúc chia tay.",
      en: "Highlights refined folk etiquette in Nghe Tinh: testing literary wit with poetic riddles before parting gracefully with pledges of lasting fidelity.",
    },
    lyrics: {
      vi: `[Lời cổ Hát phường vải Trường Lưu — CLB Nghệ nhân xã Trường Lưu, biên soạn: Hoàng Vinh]

Nữ (Hát đố chữ):
Hỏi chữ chi anh chôn xuống đất
Hỏi chữ chi anh cất lên đầu
Hỏi chữ chi anh mang không nổi
Hỏi chữ gì gió thổi không bay
Trai nam nhi đối đặng
Em trao tay lạng (ơ) vàng.

Nam (Giải đố):
Này em ơi,
Chữ Hoàng Tiên anh chôn xuống đất
Chữ Phụ Mẫu anh cất lên đầu
Chữ Đá vàng anh mang không nổi
Chữ Duyên tình gió thổi không bay
Em trao chi cho anh thỏa dạ
Chứ trao lạng vàng... anh nỏ ưng.

Nam & Nữ (Hát tiễn):
Người ơi, muối ba năm muối đương còn (ơ) mặn.
Gừng chín tháng gừng hãy còn cay.
Đôi ta tình nặng nghĩa dày
Dù có xa nhau đi chăng (ơ) nữa
Thì ba vạn sáu ngàn ngày nỏ (ơ) xa.`,
      en: `[Classic Truong Luu Weaving Guild Verses — Truong Luu Artisans Club, arranged by Hoang Vinh]

Woman (Word riddle):
Tell me which word is buried deep beneath the earth,
Which word is held respectfully above your head,
Which word proves too heavy to carry away,
And which word no wind can ever blow apart?
If you, a worthy scholar, answer well,
I shall place a bar of gold in your hands.

Man (Answering the riddle):
Oh dear maid,
Ancestors' name is laid gently to rest in earth,
Father and Mother are honored above our heads,
Steadfast Granite vows are too precious to weigh,
And Destined Love no wind can ever scatter.
Give me instead what truly gladdens my heart—
For mere bars of gold I have no wish at all.

Duet (Farewell):
Dear friend, salt aged three years still keeps its savor,
Ginger aged nine months keeps its fiery warmth.
Our bond is deep and heavy with devotion;
Even should distance part our steps awhile,
Thirty-six thousand days could never drift us apart.`,
    },
    performanceContext: {
      vi: "Canh hát đối đáp nam nữ bên khung cửi đêm trăng do CLB nghệ nhân xã Trường Lưu phục dựng bài bản theo quy trình cổ truyền.",
      en: "Full nocturnal courtship exchange around village looms presented by Truong Luu Village Folk Artisans.",
    },
    region: "Trường Lưu, Can Lộc, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "fp-WeCXOp9A",
    listenUrl: "https://www.youtube.com/watch?v=fp-WeCXOp9A",
    originalSourceUrl:
      "https://baohatinh.vn/con-ngan-vang-cau-vi-truong-luu-post269220.html",
    listenSourceName: "YouTube — Hát phường vải (CLB Nghệ nhân xã Trường Lưu)",
    referenceDocName: "Báo Hà Tĩnh — Còn ngân vang câu ví Trường Lưu",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — CLB Nghệ nhân Trường Lưu",
  },
  {
    slug: "vi-do-dua-song-la",
    title: {
      vi: "Ví đò đưa Sông La (Lời: Đức Huy — Biểu diễn: Hồng Lam)",
      en: "La River Ferryman's Vi Song (Lyrics: Duc Huy — Sung by Hong Lam)",
    },
    genre: "Ví đò đưa",
    origin: {
      vi: "Làn điệu Ví đò đưa đặc trưng trên dòng sông La hiền hòa (Đức Thọ, Hà Tĩnh) nối bến Tam Soa xuống sông Lam. Bản thu do nghệ sĩ Hồng Lam thể hiện với phần lời ca của tác giả Đức Huy (Ghi âm: Vi Phong) trên sóng Truyền Hình Hà Tĩnh.",
      en: "A characteristic La River ferryman's Vi rendition set along the serene La River in Duc Tho, Ha Tinh, performed by singer Hong Lam with lyrics by Duc Huy on Ha Tinh Television.",
    },
    artisticMeaning: {
      vi: "Âm hưởng phóng khoáng, dập dềnh theo nhịp chèo khua nước, ca ngợi dòng sông La rộng mở, ngọn núi Hồng Lĩnh, sóng nước Giang Đình và nghĩa tình quê hương sâu nặng.",
      en: "Carries a swaying cadence echoing river oars, praising the widening La River, towering Hong Linh peaks, Giang Dinh waves, and enduring homeland affection.",
    },
    lyrics: {
      vi: `Người ơi... ơ... ơ...
Dòng sông La càng ngày càng ơ rộng
Ngọn núi Hồng mỗi bậc mỗi cao (chư)...
Giang Đình sóng vỗ xôn xao
Trăng ngân câu ơ... Ví dạt dào tình quê

Thuyền anh xuôi... chế sáu chèo...
Thuyền em ngược... lạng cheo leo một mình...

Người ơi... ơ... ơ...
Nước sông La trong đục mặc dòng
Tình nghĩa gieo trồng giữ trọn người ơi...
Đò đưa mang nặng tình đời
Sông La ơi! Nhớ trọn lời hẹn hò...`,
      en: `Oh dear traveler... o... o...
Day by day the La River grows wider still,
Higher step by step rises Mount Hong Linh...
Beside Giang Dinh the waves stir joyfully,
Moonlight echoes a Vi song brimming with homeland love.

My boat glides downstream... six oars in rhythm...
Your skiff steers upstream... swaying gently alone...

Oh dear traveler... o... o...
Clear or silt-laden as the La River flows,
Affection once sown must be faithfully kept...
The ferry song carries life's deepest gratitude,
O La River! Forever remember our heartfelt vow...`,
    },
    performanceContext: {
      vi: "Bản thu diễn xướng làn điệu Ví đò đưa Sông La (Lời ca: Đức Huy | Ghi âm: Vi Phong | Biểu diễn: Hồng Lam) phát trên Truyền Hình Hà Tĩnh.",
      en: "Vocal performance of the La River Ferryman's Vi melody (Lyrics: Duc Huy; Recording: Vi Phong; Sung by Hong Lam).",
    },
    region: "Sông La, Đức Thọ, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "H4tqflgnbI0",
    listenUrl: "https://www.youtube.com/watch?v=H4tqflgnbI0",
    originalSourceUrl:
      "https://nhandan.vn/muot-ma-dieu-vi-giam-xu-nghe-post853821.html",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Ví đò đưa Sông La, Hồng Lam)",
    referenceDocName: "Báo Nhân Dân — Mượt mà điệu ví, giặm xứ Nghệ",
    copyrightSource:
      "Di sản Dân ca Nghệ Tĩnh — Tiết mục Ví đò đưa Sông La (Lời ca: Đức Huy, Truyền Hình Hà Tĩnh)",
  },
  {
    slug: "vi-do-dua-ben-tam-soa",
    title: {
      vi: "Ví đò đưa cổ truyền — Bản thu NSND Thu Hiền",
      en: "Traditional Ferryman's Vi Song — People's Artist Thu Hien",
    },
    genre: "Ví đò đưa",
    origin: {
      vi: "Làn điệu Ví đò đưa cổ truyền Xứ Nghệ được NSND Thu Hiền thể hiện mượt mà, sâu lắng, gắn với hình ảnh bến đò, giàn hoa, dãy Hồng Lĩnh và dòng Sông Lam – Sông La thủy chung.",
      en: "Classic Nghe-Tinh Ferryman's Vi tenderly performed by People's Artist Thu Hien, evoking river ferries, flowering trellises, the Hong Linh range, and the eternal Lam River.",
    },
    artisticMeaning: {
      vi: "Ngôn từ dân gian mộc mạc mà sâu sắc ('muối ba năm muối vẫn còn mặn, gừng chín tháng gừng hãy còn cay'), khẳng định tình nghĩa thủy chung son sắt của người Xứ Nghệ.",
      en: "Blends humble river imagery with timeless proverbs ('three-year salt stays salty, nine-month ginger stays fiery') to celebrate steadfast loyalty.",
    },
    lyrics: {
      vi: `Chứ anh đến giàn hoa thì hoa kia đã nở,
Chứ anh đến bến đò thì đò đã sang sông,
Chứ đến em thì em đã lấy chồng.
Chứ em yêu anh như rứa hỏi có mặn nồng mà lấy chi?!

Người là người ơi...
Qua đến thì hoa kia phải nở,
Chứ đò đầy chuyến thì đò phải sang sông,
Chứ đến duyên em thì em phải lấy chồng.
Chứ em yêu anh như rứa, giữ có mặn nồng thì tùy anh.

Hỡi người là người ơi...
Muối ba năm muối vẫn còn mặn,
Chứ gừng chín tháng chứ gừng hãy còn cay,
Chứ đôi ta tình nặng nghĩa dày,
Dù có xa nhau đi chăng nữa thì ba vạn sáu ngàn ngày tới nọ sao?

Hỡi là người ơi...
Bao giờ Hồng Lĩnh hết cây,
Chứ Sông Lam hết nước thì đó với đây mới hết tình!`,
      en: `Ah, you reached the trellis after flowers already bloomed,
You reached the river landing after the ferry crossed,
And you came to me after I had already wed.
Though my heart once held such warmth, what bond remains now?!

Oh dear friend...
In its season, every blossom must open,
Once a ferry fills with travelers, it must push off across,
And when fate called my hand, I had to take a husband.
My affection remains what it is—how tenderly you keep it rests with you.

Oh dear friend...
Salt aged three years still keeps its keen savor,
Ginger aged nine months still keeps its warm sting.
Between us, gratitude weighs deep and true;
Though thirty-six thousand days keep us apart, how could memories ever fade?

Oh dear friend...
Only when Mount Hong Linh loses every last tree,
And the Lam River runs dry, shall our devotion ever end!`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh nhạc dân gian lưu trữ trên kho tư liệu Bài Ca Đi Cùng Năm Tháng (Trình bày: NSND Thu Hiền).",
      en: "Archival folk recording preserved on Bai Ca Di Cung Nam Thang (Performed by People's Artist Thu Hien).",
    },
    region: "Sông Lam – Hồng Lĩnh (Nghệ Tĩnh)",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/vi-do-dua-2215.html",
    originalSourceUrl:
      "https://baohatinh.vn/lang-dong-dong-la-post175443.html",
    listenSourceName: "Bài Ca Đi Cùng Năm Tháng — Ví đò đưa (NSND Thu Hiền)",
    referenceDocName: "Báo Hà Tĩnh — Lắng đọng dòng La",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu BCĐCNT",
  },
  {
    slug: "vi-phuong-cay-dong-ruong",
    title: {
      vi: "Ví giặm phường cấy — Dân ca lao động Xứ Nghệ",
      en: "Rice-Planters' Vi Giam — Traditional Nghe-Tinh Work Song",
    },
    genre: "Ví phường cấy",
    origin: {
      vi: "Làn điệu ví lao động nông nghiệp cổ truyền ra đời trên các thửa ruộng lúa Nghệ Tĩnh khi từng tốp thợ cấy vừa cúi xuống cấy mạ vừa hát đối đáp hóm hỉnh với phường cày ở ruộng bên cạnh.",
      en: "Ancient agricultural work song born on Nghe-Tinh paddy fields, where planters sang witty call-and-response challenges with neighboring plowmen.",
    },
    artisticMeaning: {
      vi: "Gắn kết giữa âm nhạc và nhịp điệu lao động tập thể, toát lên nét dí dỏm, thông minh và tình nghĩa bà con nông dân vùng Hồng Lam.",
      en: "Unites folk melody with joyful collective farm labor, radiating rustic humor and sharp wit.",
    },
    lyrics: {
      vi: `Nam (Hát hỏi):
Trăng lên có chiếc sao chầu
Hỏi thăm đào liễu đã ăn trầu ai chưa?

Nam (Hỏi phường cấy):
Đến đây hỏi thật thợ cày
Một trăm mẫu ruộng mấy công cày bừa?

Nữ (Đáp lại):
Nhà nông đêm nghỉ ngày làm
Một trăm mẫu ruộng, một ngàn ngày công.

Nam (Đố vui):
Nghe tin anh hay hát hay hò
Đố anh đếm được cổ cò mấy lông?

Nữ (Đối đáp thông minh):
Em về đếm cá dưới sông
Thì anh sẽ đếm được lông cổ cò.`,
      en: `Man (Opening tease):
Moonlight rises with attendant stars beside it,
May I ask if young willow has shared anyone's betel leaf yet?

Man (Field challenge):
Come now, let me ask the plowmen straight,
How many workdays till a hundred acres are plowed and harrowed?

Woman (Reply):
Farmers rest at night and labor all day through,
A hundred acres take a thousand working hands.

Man (Playful riddle):
Hearing how gifted you are at singing and chanting,
I challenge you to count the feathers on a heron's neck!

Woman (Clever answer):
Go back and count every fish swimming down the river,
And I shall tell you every feather on the heron's neck.`,
    },
    performanceContext: {
      vi: "Hát đối đáp trực tiếp trên đồng ruộng trong vụ cấy hoặc diễn xướng lại trên sân khấu dân ca không cần nhạc cụ cầu kỳ.",
      en: "Sung antiphonally across rice paddies during planting season or staged in folk performances.",
    },
    region: "Can Lộc - Thạch Hà - Cẩm Xuyên, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "K06kgZPMJjI",
    listenUrl: "https://www.youtube.com/watch?v=K06kgZPMJjI",
    originalSourceUrl:
      "https://nhandan.vn/dan-ca-vi-giam-duoc-cong-nhan-la-di-san-van-hoa-phi-vat-the-dai-dien-cua-nhan-loai-post219241.html",
    listenSourceName: "YouTube — Ví giặm phường cấy (Dân ca Nghệ Tĩnh)",
    referenceDocName: "Báo Nhân Dân — Hồ sơ Di sản Dân ca Ví, Giặm UNESCO",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tuyển tập Dân ca lao động Xứ Nghệ",
  },
  {
    slug: "vi-phuong-non-tien-dien",
    title: {
      vi: "Diễn xướng: Ví phường nón (CLB Dân ca Ví, Giặm xã Thạch Hà)",
      en: "Conical-Hat Guild Vi Performance (Thach Ha Folk Club)",
    },
    genre: "Ví phường nón",
    origin: {
      vi: "Gắn liền với nghề chằm nón lá truyền thống vùng Nghi Xuân – Thạch Hà (Hà Tĩnh). Tiết mục 'Diễn xướng: Ví phường nón' (Tác giả: Sưu tầm | Dàn dựng: Thái Sơn) do CLB Dân ca Ví, Giặm xã Thạch Hà trình diễn trên Truyền Hình Hà Tĩnh.",
      en: "Rooted in traditional palm-leaf hat crafting across Nghi Xuan and Thach Ha (Ha Tinh). Staged by Thai Son from collected oral verses and performed by the Thach Ha Vi Giam Club.",
    },
    artisticMeaning: {
      vi: "Kết hợp giữa nhịp lao động vót vành, xếp lá, chằm nón với những câu ví giao duyên, đố hoa thông minh và tâm tình nhung nhớ người thương.",
      en: "Weaves gentle craft motions—splitting bamboo hoops and stitching leaves—with witty botanical riddles and tender longing.",
    },
    lyrics: {
      vi: `[Lời cổ sưu tầm tiêu biểu của Ví phường nón Xứ Nghệ — Tiết mục dàn dựng: Thái Sơn]

Mở đầu giao duyên:
Mấy khi nam nữ ngồi kề
Đêm khuya thanh vắng ta hề hỏi thăm...

Hát đố hoa:
Trăm hoa đua nở về xuân
Cớ sao Cúc lại muộn mằn về thu?
— Vì chưng tham chút nhụy vàng
Cho nên Cúc phải dềnh dàng về thu.

Tâm tình phường nón (Trích cổ từ vùng Nghi Xuân):
Quê nhà nắng sớm mưa mai
Đã buồn giở đến lịp tơi càng buồn
Thờ ơ bó vọt đống sườn
Đã nhàm bẹ móc lại hờn nắm giang.`,
      en: `[Collected Traditional Conical-Hat Guild Verses — Staged by Thai Son, Thach Ha Folk Club]

Opening greeting:
Seldom do young men and women sit so close together,
In the quiet late night, let us exchange warm greetings...

Flower riddle:
A hundred blossoms open proudly in spring,
Why does the chrysanthemum linger behind until autumn?
— Because it treasures a touch of golden stamen,
So it patiently waits to bloom in autumn's cool light.

Craftsman's longing (Traditional Nghi Xuan guild motif):
Back home through morning sun and evening rain,
Lonely hearts grow fonder beside unfinished hat frames;
Hands pause idly over bamboo strips and palm leaves,
Missing the dear voice across the river village.`,
    },
    performanceContext: {
      vi: "Diễn xướng sân khấu dân ca mô phỏng không gian chằm nón lá tại huyện Thạch Hà, Hà Tĩnh (CLB Dân ca Ví, Giặm xã Thạch Hà).",
      en: "Folk stage performance re-creating village palm-leaf hat stitching by the Thach Ha Vi Giam Club.",
    },
    region: "Thạch Hà – Nghi Xuân, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "LvKDjSbnvcE",
    listenUrl: "https://www.youtube.com/watch?v=LvKDjSbnvcE",
    originalSourceUrl:
      "https://hatinh.gov.vn/vi/emagazine/truong-luu---de-mach-nguon-di-san-tiep-noi-giua-dong-chay-thoi-gian",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Diễn xướng: Ví phường nón, CLB Thạch Hà)",
    referenceDocName: "Cổng TTĐT Tỉnh Hà Tĩnh — E-magazine Di sản Trường Lưu",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu Sưu tầm Hà Tĩnh",
  },
  {
    slug: "giam-ru-phu-tu-tinh-tham",
    title: {
      vi: "Giặm ru cổ truyền: Phụ tử tình thâm (CLB phường Hà Huy Tập)",
      en: "Ancient Giam Lullaby: Fatherly & Motherly Devotion (Ha Huy Tap Club)",
    },
    genre: "Giặm ru",
    origin: {
      vi: "Khúc giặm ru lời cổ kinh điển lưu truyền hàng trăm năm tại Hà Tĩnh và Nghệ An. Tiết mục tại liên hoan dân ca do CLB Dân ca Ví, Giặm phường Hà Huy Tập (TP Hà Tĩnh) thể hiện trên sóng Truyền Hình Hà Tĩnh.",
      en: "A centuries-old traditional Giam lullaby preserved across Ha Tinh and Nghe An households, performed here by the Ha Huy Tap Ward Folk Club on Ha Tinh Television.",
    },
    artisticMeaning: {
      vi: "Vận dụng thể thơ ngũ ngôn kết hợp làn điệu ru hời trầm ấm, sử dụng cổ ngữ xứ Nghệ để khắc sâu công lao sinh thành dưỡng dục và đạo hiếu.",
      en: "Blends five-syllable Giam cadence with soothing cradle timbre and classic Nghe-Tinh phrasing to teach lifelong filial devotion.",
    },
    lyrics: {
      vi: `À… á… à… ơi…
Công cha như núi Thái Sơn
Nghĩa mẹ như nước trong nguồn chảy ra
Một lòng thờ mẹ kính cha
Lo tròn chữ hiếu mới là đạo con…

Phụ tử tình thâm
Công thầy rồi nghĩa mẹ
Đừng có tiếng tăm chi nặng lời
Đừng cả tiếng dài hơi
Nói mẹ cha sao nên
Mà cãi mẹ thầy sao phải

Ơ… đêm nằm nghĩ lại
Nhớ đến cội thung uyên
Công cù lao ai đền
Nghĩa sinh thành ngày trước…
Khi ăn cơm rồi bát nước
Ước phụ tử tình thâm
Thầy đói rách nợ nần
Mẹ cũng đói rách nợ nần
Cũng vì con thơ ấu…

À… á… à… ơi…`,
      en: `A... a... a... oi...
A father's merit stands as towering as Mount Thai Son,
A mother's devotion flows endlessly like spring water from its source.
With all your heart revere both mother and father—
Fulfilling filial piety makes a worthy child...

Deep bond between parents and child,
Cherish father's guidance and mother's care.
Never utter harsh or bitter words,
Never raise a disrespectful voice;
How could speaking harshly to parents ever be right?

Oh... lying awake in the quiet night,
Remember the sheltering roots of your home;
Who can ever repay those years of toil and nurture?
With every humble meal and cup of water,
Honor this lifelong parent-child bond—
Enduring hardship, poverty, and debt alike,
All for the sake of raising a little child...

A... a... a... oi...`,
    },
    performanceContext: {
      vi: "Hát ru cổ truyền trong gia đình và biểu diễn bảo tồn bởi CLB Dân ca Ví, Giặm phường Hà Huy Tập.",
      en: "Traditional lullaby preserved in Ha Tinh homes and performed by the Ha Huy Tap Ward Vi Giam Club.",
    },
    region: "TP Hà Tĩnh (Lời cổ Nghệ Tĩnh)",
    isCopyrighted: false,
    youtubeVideoId: "3wPv8UqNemA",
    listenUrl: "https://www.youtube.com/watch?v=3wPv8UqNemA",
    originalSourceUrl: "https://dsvh.gov.vn/dan-ca-vi-giam-nghe-tinh-3029",
    listenSourceName: "Truyền Hình Hà Tĩnh (YouTube — Phụ tử tình thâm, CLB phường Hà Huy Tập)",
    referenceDocName: "Cục Di sản Văn hóa (Bộ VHTTDL) — Dân ca Ví, Giặm",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Kho tàng Di sản Phi vật thể Quốc gia",
  },
  {
    slug: "giam-ve-khuyen-hoc",
    title: {
      vi: "Ngày xuân nhớ Bác (Ví & Giặm vè — NSND Văn Sang)",
      en: "Remembering Uncle Ho in Spring (Vi & Giam Ve — People's Artist Van Sang)",
    },
    genre: "Giặm vè",
    origin: {
      vi: "Làn điệu Dân ca Nghệ Tĩnh kết hợp hát Ví mở đầu và thể Giặm 5 chữ dồn dập (Soạn lời: Phan Ngọc Cảnh), do NSND Văn Sang thể hiện và lưu giữ đầy đủ bản thu cùng lời ca trên kho tư liệu Bài Ca Đi Cùng Năm Tháng.",
      en: "A classic Nghe-Tinh folk composition combining lyric Vi opening with brisk five-syllable Giam ballad cadence (lyrics by Phan Ngoc Canh), performed by People's Artist Van Sang and archived on Bai Ca Di Cung Nam Thang.",
    },
    artisticMeaning: {
      vi: "Vận dụng nhuần nhuyễn âm hưởng Núi Hồng – Sông Lam trong điệu Ví cùng nhịp Giặm chắc khỏe, dứt khoát để ngợi ca quê hương cách mạng và lòng kính yêu Bác Hồ.",
      en: "Pairs iconic Hong Linh and Lam River imagery with driving five-syllable Giam rhythm to express devotion to homeland heritage and Uncle Ho.",
    },
    lyrics: {
      vi: `Ví:
Người ơi... Gửi về quê mẹ làng Sen
Đôi câu ví giặm từ miền xa xôi
Dẫu đi khắp bốn phương trời
Lòng con nhớ Bác khôn nguôi một ngày...

Núi Hồng Lĩnh càng thêm xanh tươi
Nước sông Lam muôn đời không cạn
Trên quê hương anh hùng cách mạng
Thấy tương lai rạng rỡ huy hoàng
Trời rạng rỡ ánh hào quang
Trời thêm rạng ánh hào quang
Đường tương lai thênh thang rộng mở
Dòng sông Lam dạt dào thương nhớ
Giọng đò đưa chan chứa bao tình

Giặm:
Mùa xuân về phơi phới
Cây nảy lộc đâm chồi
Đào mai nở đẹp trời
Chào mùa xuân thắng lợi
Xuân đón chào thắng lợi

Nhờ tư duy đổi mới
Nghị quyết Đảng ra đời
Như ánh đuốc sáng ngời
Soi rạng khắp muôn nơi
Cho đời ta sáng mãi
Cho cuộc đời sáng mãi

Công ơn Người vĩ đại
Như biển rộng sông dài
Xây hạnh phúc tương lai
Cho toàn dân no ấm
Cho mọi nhà no ấm
Như câu hò ví dặm
Như ánh sáng trăng rằm
Đang soi tỏ ngàn năm
Cho tình yêu thắm mãi
Để nghĩa tình thắm mãi

Ơ... ơi... Dòng sông Lam bên bồi bên lở
Đỉnh non Hồng trăm nhớ ngàn thương
Nghĩa tình sâu nặng quê hương
Bác đi để lại tấm gương cho đời...`,
      en: `Vi:
Oh dear friend... Sending back to Mother's Village Sen
A pair of Vi-Giam verses from afar;
Though wandering across the four corners of the earth,
Our hearts never forget Uncle Ho for a single day...

Mount Hong Linh grows greener still,
The Lam River flows endlessly through the ages;
Across this heroic homeland of ours,
We behold a radiant future shining bright.
Skies gleam with golden dawn,
Opening wide the road ahead,
While the Lam River brims with longing
And the ferryman's song swells with affection.

Giam:
Spring arrives radiant and joyful,
Trees burst into fresh buds and blossoms,
Peach and apricot blooms brighten the sky
To welcome a triumphant spring.

Through renewal and guiding light,
Truth shines like a bright torch
Illuminating every village and path
So life stays luminous forever.

His immense legacy stands
As wide as oceans and long as rivers,
Building a prosperous tomorrow
Like eternal Vi-Giam melodies,
Like full-moon radiance shining across a thousand years
To keep love and gratitude forever green.

Oh... beside the ever-changing Lam River banks,
And towering Hong Mountain full of memories,
Homeland bonds remain deep and true,
Leaving a shining example for generations to come...`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh Dân ca Nghệ Tĩnh (Trình bày: NSND Văn Sang — Soạn lời: Phan Ngọc Cảnh) lưu trữ trên Bài Ca Đi Cùng Năm Tháng.",
      en: "Archival Nghe-Tinh folk recording performed by People's Artist Van Sang on Bai Ca Di Cung Nam Thang.",
    },
    region: "Nghệ Tĩnh (Hồng Lĩnh – Sông Lam)",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/ngay-xuan-nho-bac-1954.html",
    originalSourceUrl:
      "https://baohatinh.vn/vi-giam-va-nhung-tho-san-cua-van-hoa-xu-nghe-post274079.html",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng — Ngày xuân nhớ Bác (NSND Văn Sang)",
    referenceDocName:
      "Báo Hà Tĩnh — Ví, giặm và những thổ sản văn hóa xứ Nghệ",
    copyrightSource:
      "Dân ca Nghệ Tĩnh (Soạn lời: Phan Ngọc Cảnh) — Bản thu & lời lưu trữ trên BCĐCNT",
  },
  {
    slug: "giam-ve-guong-chieu-dat-nghe",
    title: {
      vi: "Niềm vui bên bếp lửa hồng (Giặm vè & Ví giặm — Lệ Thanh & Bảo Hòa)",
      en: "Joy by the Warm Hearth (Giam Ve & Vi Giam Duet — Le Thanh & Bao Hoa)",
    },
    genre: "Giặm vè",
    origin: {
      vi: "Tác phẩm dân ca Nghệ Tĩnh giàu sức sống (Soạn lời: Nguyễn Viết Hoài), phối hợp liên hoàn các làn điệu Ví đò đưa, Ví phường vải, Giặm vè, Giận thương và Giặm kể qua giọng hát Lệ Thanh – Bảo Hòa.",
      en: "Vivid Nghe-Tinh folk suite arranged by Nguyen Viet Hoai, weaving together Ferryman's Vi, Cotton-Guild Vi, Giam Ve, Gian Thuong, and Narrative Giam as sung by Le Thanh and Bao Hoa.",
    },
    artisticMeaning: {
      vi: "Minh họa rõ sự chuyển hóa nhịp nhàng giữa nhịp Giặm vè dồn dập giàu khí thế lao động – hậu phương và điệu Ví ngọt ngào sâu lắng của người Xứ Nghệ.",
      en: "Demonstrates seamless rhythmic interplay between driving Giam Ve stanzas and tender lyrical Vi phrases.",
    },
    lyrics: {
      vi: `Ví đò đưa:
Ơ... Dưới ánh trăng vàng em trông
Trời phương Đông ráng hồng chưa nhuộm đỏ
Dòng suối nước mơ màng soi sáng tỏ ánh trăng
Văng vẳng xa xa khắp xóm làng gà đã gáy sang canh
Chúng em vui cùng nhau thức dậy để khơi nhanh ngọn lửa hồng.

Ví phường vải:
Bếp lửa hồng em nhen ngời tỏ
Soi tấm lòng sáng cả niềm tin
Bếp lửa yêu thương nặng nghĩa nặng tình
Cùng các anh khuya sớm
Luyện giỏi rèn nhanh trên thao trường.

Giặm vè:
Gà đã gáy sang canh
Dưới trời khuya giá lạnh
Chúng em vui thức dậy
Nhen sáng ngọn lửa hồng
Nhìn bếp lửa đêm đông
Bên ánh lửa bập bùng
Lòng em vui phấn khởi
Em thấy lòng phấn khởi.
Đây nồi cơm chín đợi
Kia bát nước thơm chờ
Dù sớm nắng chiều mưa
Dù vất vả sớm trưa
Khi sao tỏ, sao mờ…
Chúng em đâu có ngại
Chúng em nào có ngại.

Ví đò đưa:
Đêm đông gió thoảng cửa ngoài
Bếp hồng ngọn lửa thương ai... bập bùng?

Giận thương:
Nhìn ngọn lửa lòng em bâng khuâng
Nhớ thương anh trên thao trường luyện tập
Súng chắc tay trong mưa dồn gió dập
Đổ mồ hôi vẫn vượt suối băng đèo
Từ ngọn lửa em nhìn theo
Từ bếp lửa em nhìn theo
Trời càng khuya sương càng rơi ướt lạnh
Súng thép đây luôn bên mình giữ chặt
Nghĩ thương anh nên lửa cũng thêm hồng.

Ví phường vải:
Thương anh hôm sớm luyện rèn
Cơm ngon canh ngọt ngày đêm em sẵn sàng

Giặm kể:
Em hái ngọn rau xanh
Nấu nồi canh thơm ngọt
Gạo chiêm mùa trắng hạt
Hương thơm tỏa thơm lừng
Nhớ anh giữa thao trường
Có cơm em chín đợi
Cơm em còn chờ đợi…
Vầng trăng khuya vời vợi
Ngọn lửa bếp lên hồng
Như ngóng đợi chờ trông
Thầm nhắc nhủ chờ mong
Lòng lại dặn với lòng
Gắng thi đua tập luyện
Vui sớm chiều tập luyện.

Ví đò đưa:
Trăng khuya soi tỏ chiến hào
Lửa hồng thắm đượm biết bao nghĩa tình!`,
      en: `Ferryman's Vi:
Oh... Beneath golden moonlight I gaze outward,
Before dawn paints the eastern horizon rose;
Moonlit streams gleam clear and serene,
As distant roosters crow the changing watch,
Joyfully we wake together to kindle a bright warm hearth.

Cotton-Guild Vi:
This glowing hearth we kindle bright
Reflects hearts full of steadfast trust;
Warm embers carry deep care and devotion
Beside those training tirelessly morning and night.

Giam Ve:
Roosters crow across the watch,
Beneath the crisp chill of night;
Gladly we rise together
To brighten the glowing hearth.
Beside dancing winter flames,
Our spirits lift with joy;
Here waits warm steamed rice,
There waits a fragrant cup of tea—
Through scorching sun and sudden rain,
Beneath bright stars or fading dawn,
Hardship can never hold us back.

Ferryman's Vi:
Winter breezes whisper outside the door—
For whom does this warm hearth dance so brightly?

Gian Thuong:
Gazing into the flames stirs tender thoughts
Of you training bravely on distant fields;
Through driving rain and mountain passes,
Watching the glowing embers deepens our resolve.

Cotton-Guild Vi:
Feeling for your tireless dedication,
Warm meals and sweet broth stay ready day and night.

Narrative Giam Ke:
Gathering fresh green leaves
To simmer sweet savory soup,
Fragrant white rice steaming gently,
Thinking of you beneath the distant moon;
Glow softly, hearth fire,
Keep hope and diligence shining morning and evening.

Ferryman's Vi:
Late moonlight illuminates the peaceful post—
Warm embers carry boundless gratitude and love!`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh Dân ca Nghệ Tĩnh (Trình bày: Lệ Thanh & Bảo Hòa — Soạn lời: Nguyễn Viết Hoài) lưu trữ trên Bài Ca Đi Cùng Năm Tháng.",
      en: "Archival folk recording performed by Le Thanh and Bao Hoa on Bai Ca Di Cung Nam Thang.",
    },
    region: "Hà Tĩnh - Nghệ Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/niem-vui-ben-bep-lua-hong-1732.html",
    originalSourceUrl:
      "https://nhandan.vn/tu-tho-san-vung-mien-den-di-san-van-hoa-nhan-loai-post382935.html",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng — Niềm vui bên bếp lửa hồng (Lệ Thanh & Bảo Hòa)",
    referenceDocName:
      "Báo Nhân Dân — Từ thổ sản vùng miền đến di sản văn hóa nhân loại",
    copyrightSource:
      "Dân ca Nghệ Tĩnh (Soạn lời: Nguyễn Viết Hoài) — Bản thu & lời lưu trữ trên BCĐCNT",
  },
  {
    slug: "giam-ke-que-huong-ha-tinh",
    title: {
      vi: "Màu xanh trên quê mới (Giặm kể & Giặm vè — Minh Huệ)",
      en: "Verdant New Homeland (Narrative Giam Ke & Giam Ve — Minh Hue)",
    },
    genre: "Giặm kể",
    origin: {
      vi: "Tác phẩm Dân ca Nghệ Tĩnh kết hợp hát Cải biên, Giặm vè, Giặm kể 5 chữ và Ví đò đưa (Soạn lời: Nguyễn Viết Hoài), qua giọng hát sâu lắng của nghệ sĩ Minh Huệ trên kho tư liệu Bài Ca Đi Cùng Năm Tháng.",
      en: "Nghe-Tinh folk song arranged by Nguyen Viet Hoai blending adapted Vi singing, five-syllable Giam Ve, Narrative Giam Ke, and Ferryman's Vi, sung by artist Minh Hue on Bai Ca Di Cung Nam Thang.",
    },
    artisticMeaning: {
      vi: "Khắc họa rõ nét phong cách tự sự của điệu Giặm kể khi miêu tả từng mảnh đồi, vồng khoai sắn, nương dâu tằm, vườn cam bưởi trên quê hương xứ Nghệ.",
      en: "Highlights the vivid descriptive storytelling of Narrative Giam Ke as it celebrates terraced orchards, tea hills, mulberries, and rural renewal.",
    },
    lyrics: {
      vi: `Hát cải biên:
Rộn ràng tiếng hát lời ca
Tưng bừng thôn xóm đi tới tương lai huy hoàng
Đất này đất bạc đất vang
Ước mơ bao ngày ngóng đợi
Làm giàu quê hương
Kìa vùng cao đang gọi, kìa làng mới chờ ta
Rộn tiếng hát chan hòa đoàn ta vui mở hội
Cùng lên đường dựng xây…
- Này đây một dải non sông
Đang kêu gọi con Lạc, cháu Hồng cùng gìn giữ
Kìa trông đất trời đang tỏa hương sen
Ai về Nghệ Tĩnh mà xem
Màu xanh quê mới tay em bón trồng…

Hát giặm vè:
Đồi núi rộng mênh mông
Xưa một vùng hoang dã
Nơi cằn khô sỏi đá
Cây cối mọc âm thầm
Đất ngủ suốt ngàn năm
Chìm sâu trong yên lặng
Chịu bao đời yên lặng…

Giặm kể:
Nay nghe lời của Đảng
Cuộc sống mới sinh sôi
Bắt đất trả công người
Em phá núi san đồi
Trồng ngô lúa xanh tươi
Cạnh đồi cây dược liệu
Em cấy vườn dược liệu…
Đây hoài sơn, ích mẫu
Đó khoai, sắn tươi vồng
Đứng đọ lá, khoe bông
Trong nắng sớm mai hồng
Màu xanh trải mênh mông
Sườn dâu tơ kín bãi
Mượt dâu tằm kín bãi…
Cam đang mùa kết trái
Bưởi chớm nụ đơm hoa
Ong mật lượn lại qua
Mây gác núi hiền hòa
Đẹp biết bao quê mới
Cảnh hữu tình làng mới…

Ví đò đưa:
Ơ… Rừng miền Tây ngọt ngào câu hát
Núi điệp trùng bát ngát màu xanh
Đường về quê mới thênh thênh
Lòng vui nhắn chị, nhắn anh cùng về.`,
      en: `Adapted Folk Opening:
Voices ring out in joyful harmony,
As villages step brightly toward a radiant tomorrow;
This soil turned golden and fertile,
Fulfilling cherished dreams of building homeland prosperity.
Look across the fragrant lotus-scented land—
Whoever visits Nghe Tinh today, come behold
The vibrant green our hands have planted...

Giam Ve:
Vast rolling hills and ridges
Once lay barren and wild,
Stony dry earth where quiet trees stood alone,
Slumbering silently across a thousand years...

Narrative Giam Ke:
Today new life blooms everywhere,
Making the soil reward honest human toil;
Clearing hillsides and leveling slopes,
Planting lush corn, paddy rice, and medicinal herbs;
Fresh yams and cassava thrive in green ridges,
Leaves glistening beneath rosy morning sunlight.
Silkworm mulberries blanket the river flats,
Oranges hang heavy with ripening fruit,
Pomelo blossoms open sweet nectar,
Honeybees weave through gentle mountain mist—
How serene and radiant our renewed village shines!

Ferryman's Vi Closing:
Oh... Western forests echo with sweet melodies,
Layered peaks stretch endless in emerald green;
Wide roads lead joyfully back to our homeland,
Inviting every brother and sister home together.`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh Dân ca Nghệ Tĩnh (Trình bày: Minh Huệ — Soạn lời: Nguyễn Viết Hoài) lưu trữ chính thức trên Bài Ca Đi Cùng Năm Tháng.",
      en: "Official archival Nghe-Tinh folk recording performed by Minh Hue on Bai Ca Di Cung Nam Thang.",
    },
    region: "Nghệ Tĩnh (Hương Sơn – Miền Tây)",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/mau-xanh-tren-que-moi-1730.html",
    originalSourceUrl:
      "https://baohatinh.vn/vi-giam-hanh-trinh-tu-tho-san-vung-mien-den-di-san-van-hoa-nhan-loai-post89299.html",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng — Màu xanh trên quê mới (Minh Huệ)",
    referenceDocName:
      "Báo Hà Tĩnh — Ví, giặm hành trình từ thổ sản đến di sản nhân loại",
    copyrightSource:
      "Dân ca Nghệ Tĩnh (Soạn lời: Nguyễn Viết Hoài) — Bản thu & lời lưu trữ trên BCĐCNT",
  },
  {
    slug: "giam-ke-duong-len-xu-nghe",
    title: {
      vi: "Ví đò đưa — Dặm kể cổ truyền (NSND Thu Hiền)",
      en: "Traditional Ferryman's Vi & Narrative Giam (People's Artist Thu Hien)",
    },
    genre: "Giặm kể",
    origin: {
      vi: "Bản thu kinh điển kết hợp liền mạch giữa làn điệu Ví đò đưa phóng khoáng và lối hát Dặm kể (Giặm kể) 5 chữ dồn dập sâu lắng qua giọng hát ngọt ngào của NSND Thu Hiền.",
      en: "A classic recording seamlessly pairing the swaying Ferryman's Vi with brisk five-syllable Narrative Giam, sung by People's Artist Thu Hien.",
    },
    artisticMeaning: {
      vi: "Thể hiện rõ cấu trúc chuyển nhịp từ Ví sang Dặm kể — nét đặc trưng nghệ thuật tiêu biểu của Dân ca Ví, Giặm Nghệ Tĩnh cùng câu hát bất hủ về Hồng Lĩnh và Sông Lam.",
      en: "Demonstrates the iconic modal bridge between lyric Vi and narrative Giam, anchored by immortal verses on Hong Linh and the Lam River.",
    },
    lyrics: {
      vi: `Chứ anh đến giàn hoa thì hoa kia đã nở,
Chứ anh đến bến đò thì đò đã sang sông,
Chứ đến em thì em đã lấy chồng.
Chứ em yêu anh như rứa hỏi có mặn nồng mà lấy chi?!

Người là người ơi...
Qua đến thì hoa kia phải nở,
Chứ đò đầy chuyến thì đò phải sang sông,
Chứ đến duyên em thì em phải lấy chồng.
Chứ em yêu anh như rứa, giữ có mặn nồng thì tùy anh.

Hỡi người là người ơi...
Muối ba năm muối vẫn còn mặn,
Chứ gừng chín tháng chứ gừng hãy còn cay,
Chứ đôi ta tình nặng nghĩa dày,
Dù có xa nhau đi chăng nữa thì ba vạn sáu ngàn ngày tới nọ sao?

Hỡi là người ơi...
Bao giờ Hồng Lĩnh hết cây,
Chứ Sông Lam hết nước thì đó với đây mới hết tình!`,
      en: `Ah, you reached the trellis after flowers already bloomed,
You reached the river landing after the ferry crossed,
And you came to me after I had already wed.
Though my heart once held such warmth, what bond remains now?!

Oh dear friend...
In its season, every blossom must open,
Once a ferry fills with travelers, it must push off across,
And when fate called my hand, I had to take a husband.
My affection remains what it is—how tenderly you keep it rests with you.

Oh dear friend...
Salt aged three years still keeps its keen savor,
Ginger aged nine months still keeps its warm sting.
Between us, gratitude weighs deep and true;
Though thirty-six thousand days keep us apart, how could memories ever fade?

Oh dear friend...
Only when Mount Hong Linh loses every last tree,
And the Lam River runs dry, shall our devotion ever end!`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh nhạc dân gian (Ví đò đưa kết hợp Dặm kể) qua tiếng hát NSND Thu Hiền.",
      en: "Classic archival recording blending Ferryman's Vi and Narrative Giam by People's Artist Thu Hien.",
    },
    region: "Hồng Lĩnh – Sông Lam (Nghệ Tĩnh)",
    isCopyrighted: false,
    youtubeVideoId: "ZdH1B9m52lg",
    listenUrl: "https://www.youtube.com/watch?v=ZdH1B9m52lg",
    originalSourceUrl:
      "https://nhandan.vn/de-vi-giam-ngan-dai-cung-nam-thang-post932262.html",
    listenSourceName:
      "YouTube — Ví đò đưa - Dặm kể (NSND Thu Hiền)",
    referenceDocName: "Báo Nhân Dân — Để ví, giặm ngân dài cùng năm tháng",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Di sản Ví, Giặm Nghệ Tĩnh",
  },
  {
    slug: "vi-giam-doi-dap-mua-lua",
    title: {
      vi: "Bên nam bên nữ hỏi hay đáp tài (Hát đối đáp cổ truyền — Lệ Thanh & Ngọc Sở)",
      en: "Men & Women Asking and Answering Witty Riddles (Folk Duet — Le Thanh & Ngoc So)",
    },
    genre: "Ví giặm đối đáp",
    origin: {
      vi: "Làn điệu Dân ca Nghệ Tĩnh đối đáp giao duyên cổ truyền nổi tiếng, qua giọng hát mộc mạc, dí dỏm của hai nghệ sĩ Lệ Thanh (Đoàn QK4) và Ngọc Sở lưu giữ trọn vẹn âm thanh và nguyên văn lời ca trên Bài Ca Đi Cùng Năm Tháng.",
      en: "Classic Nghe-Tinh call-and-response folk duet celebrating rustic wit and agricultural labor, performed by Le Thanh and Ngoc So and preserved with complete audio and text on Bai Ca Di Cung Nam Thang.",
    },
    artisticMeaning: {
      vi: "Thể hiện trí tuệ thông minh, khả năng ứng đối dí dỏm với các câu đố dân gian quen thuộc ('một trăm gánh lúa mấy tay mấy gồi', 'cá kình mấy xương', 'đầu trời ở mô') của người dân Xứ Nghệ.",
      en: "Highlights sharp oral wit and playful folk riddles grounded in daily rural labor and nature imagery.",
    },
    lyrics: {
      vi: `Nữ (Hát hỏi):
Này là bạn tình ơi... ơ...
Bây giờ hỏi thật thợ tài, một trăm gánh lúa thì được mấy tay, mấy gồi?

Nam (Hát đáp):
Này là bạn tình ơi... ơ...
Hai tay gộp lại một bàn, một trăm gánh lúa được sáu ngàn tư tay.

Nữ (Đố tiếp):
Ơ... ơ... chứ em muốn hỏi anh một lời:
Mặt trời... ơ... đó, đầu trời mà ở mô?

Nam (Đáp tài):
Ơ... ơ... Chứ em về van đất, nếu đất ơi!
Thì ra đây anh sẽ... chỉ mà đầu trời cho em.

Nam (Đố lại):
Ơ... ơ... chớ nghe tin em buôn bán tài tình
Hỏi em con cá rô mấy vảy, mà con cá kình mấy xương?

Nữ (Đối đáp):
Ơ... ơ... chứ anh về đếm mạ cửa nương, đếm người giữa chợ
Thì em mới đếm được xương con cá kình.`,
      en: `Woman (Asking):
Oh dear friend... o...
Let me ask a truly skilled worker: in a hundred sheaves of rice, how many handfuls and bundles are tied?

Man (Answering):
Oh dear friend... o...
Two hands joined make one grip; a hundred sheaves of rice come to six thousand four hundred handfuls.

Woman (Next riddle):
Oh... let me ask you just one thing more:
There shines the sun—tell me, where does the very edge of heaven lie?

Man (Answering cleanly):
Oh... go ask Mother Earth gently first,
And step out here so I can point out heaven's edge for you!

Man (Turning the riddle):
Oh... hearing how clever you are at market trade,
Tell me how many scales coat a climbing perch, and how many bones fill a whale?

Woman (Witty reply):
Oh... go count every rice seedling by the hillside field, and every face in the crowded market—
And then I shall count every bone inside the whale for you!`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh Dân ca Nghệ Tĩnh (Trình bày: Lệ Thanh & Ngọc Sở) lưu trữ trên kho tư liệu Bài Ca Đi Cùng Năm Tháng.",
      en: "Archival antiphonal folk recording by Le Thanh and Ngoc So preserved on Bai Ca Di Cung Nam Thang.",
    },
    region: "Nghệ An - Hà Tĩnh (UNESCO 2014)",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/ben-nam-ben-nu-hoi-hay-dap-tai-483.html",
    originalSourceUrl:
      "https://ich.unesco.org/en/RL/vi-and-giam-folk-songs-of-nghe-tinh-01008",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng — Bên nam bên nữ hỏi hay đáp tài (Lệ Thanh & Ngọc Sở)",
    referenceDocName: "UNESCO Intangible Cultural Heritage Archive (ICH 2014)",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu BCĐCNT & UNESCO 2014",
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
(Quý độc giả vui lòng xem thêm tư liệu di sản qua liên kết tham khảo chính thống bên dưới.)`,
      en: `[Short excerpt for non-commercial cultural research]
"Because we cherish every parched hillside field,
Today they bloom into golden rice harvests..."
(Please read more about the Ke Go Lake heritage site via the official reference link below.)`,
    },
    performanceContext: {
      vi: "Tác phẩm thanh nhạc hiện đại mang âm hưởng Ví, Giặm — đính kèm liên kết trang tư liệu tham khảo chính thống về Hồ Kẻ Gỗ.",
      en: "Modern Vi-Giam-inspired vocal work — accompanied by an official heritage documentation reference link for Ke Go Lake.",
    },
    region: "Cẩm Xuyên, Hà Tĩnh",
    isCopyrighted: true,
    youtubeVideoId: "",
    listenUrl: "",
    originalSourceUrl: "https://baohatinh.vn/du-ngoan-ho-ke-go-post132530.html",
    listenSourceName: "",
    referenceDocName: "Báo Hà Tĩnh — Du ngoạn hồ Kẻ Gỗ",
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
