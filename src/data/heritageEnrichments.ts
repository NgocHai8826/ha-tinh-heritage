import type { HeritageCategory } from "@/models/HeritageItem";

export interface HeritageRichContentEntry {
  category?: HeritageCategory;
  era?: string;
  address?: { vi: string; en: string };
  district?: string;
  summary: { vi: string; en: string };
  description: { vi: string; en: string };
  history: { vi: string; en: string };
  highlights: { vi: string[]; en: string[] };
}

/**
 * Bộ dữ liệu nội dung chuyên sâu đa đoạn văn (Việt - Anh) cho toàn bộ 41 di sản,
 * danh thắng, địa điểm lịch sử, điểm du lịch và danh nhân Hà Tĩnh.
 */
export const HERITAGE_CONTENT_ENRICHMENTS: Record<
  string,
  HeritageRichContentEntry
> = {
  "chua-huong-tich-ha-tinh": {
    summary: {
      vi: "Ngôi cổ tự linh thiêng tọa lạc trên đỉnh núi Hương Tích thuộc dãy Hồng Lĩnh ở độ cao hơn 650m, được mệnh danh là Hoan Châu đệ nhất danh lam và nổi tiếng với truyền thuyết Công chúa Diệu Thiện.",
      en: "A sacred ancient pagoda perched over 650 meters high atop Huong Tich Peak in the Hong Linh range, celebrated as the foremost scenic pagoda of ancient Hoan Chau and tied to the legend of Princess Dieu Thien.",
    },
    description: {
      vi: [
        "Chùa Hương Tích tọa lạc lưng chừng đỉnh Hương Tích thuộc dãy núi Ngàn Hống hùng vĩ ở xã Thiên Lộc, huyện Can Lộc, tỉnh Hà Tĩnh, ở độ cao khoảng 650m so với mực nước biển. Bao quanh ngôi cổ tự là rừng thông xanh ngắt, sương mù bảng lảng và tầm nhìn khoáng đạt hướng về vùng đồng bằng Can Lộc trù phú cùng dòng sông Lam phía xa.",
        "Quần thể kiến trúc chùa được chia thành ba cụm chính hài hòa theo triền núi gồm Thượng điện thờ Phật Bà Quan Âm thiên thủ thiên nhãn, Đền Thiên Vương và Am Thánh Mẫu, kết nối với các thắng tích tự nhiên như Động Tiên Nữ, Miếu Cô, am Phổ Đà và dòng suối Giải Oan quanh năm mát lành.",
        "Hành trình chiêm bái Chùa Hương Tích mang đến trải nghiệm kết hợp độc đáo giữa du lịch sinh thái và hành hương tâm linh: du khách có thể du thuyền trên hồ Nhà Đường phẳng lặng, đi cáp treo ngắm toàn cảnh đại ngàn Hồng Lĩnh hoặc chinh phục hơn 1.000 bậc đá cổ kính dưới tán thông reo.",
      ].join("\n\n"),
      en: [
        "Huong Tich Pagoda stands near the summit of Huong Tich Peak in the majestic Hong Linh mountain range (Ngan Hong) in Thien Loc Commune, Can Loc District, Ha Tinh Province, at roughly 650 meters above sea level. Surrounded by fragrant pine forests and drifting mountain mist, the sanctuary commands sweeping views across the Can Loc plains toward the Lam River.",
        "The temple complex unfolds across terraced mountainside levels featuring the Upper Shrine dedicated to Thousand-Armed Bodhisattva Avalokiteshvara, the Thien Vuong Temple, and the Holy Mother Pavilion, alongside revered natural sites such as the Fairy Cave, Shrine of the Maiden, and Giai Oan Stream.",
        "Pilgrims and travelers can approach the pagoda either via a serene boat crossing on Nha Duong Lake followed by a scenic cable-car ride over wooded ridges, or on foot along more than a thousand stone steps shaded by centuries-old pines.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Tương truyền Chùa Hương Tích được khởi dựng vào thời nhà Trần (thế kỷ XIII), gắn liền với huyền tích Công chúa Diệu Thiện — con gái vua Trang Vương nước Sở đã rời bỏ cung cấm lên núi Hương Tích tu hành khổ hạnh, cứu giúp muôn dân rồi đắc đạo hóa thân thành Phật Bà Quan Thế Âm.",
        "Qua nhiều triều đại Lý, Trần, Lê, Nguyễn, ngôi chùa nhiều lần được tu bổ, lưu giữ hệ thống bia ký, tượng pháp cổ, chuông đồng và sắc phong quý giá. Vào năm 1990, Chùa Hương Tích được Bộ Văn hóa công nhận là Di tích Lịch sử - Văn hóa và Danh thắng cấp Quốc gia, mở hội thường niên từ ngày 18 tháng Giêng âm lịch.",
      ].join("\n\n"),
      en: [
        "Local tradition traces Huong Tich Pagoda back to the Tran Dynasty (13th century) and links it closely to the legend of Princess Dieu Thien, who renounced royal life to practice asceticism atop the mountain before attaining enlightenment as Bodhisattva Avalokiteshvara.",
        "Restored across the Le and Nguyen dynasties, the sanctuary preserves historic stone steles, sacred statues, and bronze bells. Designated a National Historic-Cultural and Scenic Relic in 1990, its annual pilgrimage festival opens on the 18th day of the first lunar month.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Tọa lạc ở độ cao khoảng 650m trên đỉnh Ngàn Hống, bao quát toàn cảnh Can Lộc",
        "Huyền tích Công chúa Diệu Thiện hóa Phật và danh hiệu Hoan Châu đệ nhất danh lam",
        "Quần thể Am Thánh Mẫu, Đền Thiên Vương, Động Tiên Nữ và suối Giải Oan",
        "Trải nghiệm hành hương kết hợp thuyền hồ Nhà Đường, cáp treo và bậc đá xuyên rừng thông",
      ],
      en: [
        "Perched 650m high on Hong Linh Mountain overlooking Can Loc valley",
        "Celebrated as the Foremost Scenic Pagoda of Hoan Chau linked to Princess Dieu Thien",
        "Includes Thien Vuong Temple, Fairy Cave, Shrine of the Maiden, and Giai Oan Spring",
        "Accessible by boat across Nha Duong Lake, cable car, and mountain stone stairs",
      ],
    },
  },
  "nga-ba-dong-loc": {
    summary: {
      vi: "Địa chỉ đỏ thiêng liêng trên tuyến đường Trường Sơn huyền thoại tại huyện Can Lộc, nơi 10 nữ thanh niên xung phong Tiểu đội 4 đã anh dũng hy sinh ngày 24/7/1968 để giữ vững mạch máu giao thông ra tiền tuyến.",
      en: "A sacred historical monument on the legendary Truong Son supply corridor in Can Loc District, where ten young female Youth Volunteers of Squad 4 gave their lives on July 24, 1968 to keep convoys moving.",
    },
    description: {
      vi: [
        "Khu di tích Quốc gia đặc biệt Ngã ba Đồng Lộc nằm trên giao điểm chiến lược giữa Tỉnh lộ 15 và Quốc lộ 15A thuộc thị trấn Đồng Lộc, huyện Can Lộc, tỉnh Hà Tĩnh, trên tổng diện tích quy hoạch gần 50 ha giữa vùng đồi bát úp miền Trung.",
        "Quần thể tưởng niệm được quy hoạch trang nghiêm với nhiều công trình tiêu biểu: Khu mộ 10 nữ anh hùng liệt sĩ Tiểu đội 4 ngay dưới chân đồi Trọ Voi, Tượng đài Chiến thắng vươn cao uy nghi, Nhà bia tưởng niệm Thanh niên xung phong toàn quốc, Đền thờ Ngã ba Đồng Lộc và Tháp chuông Đồng Lộc ngân vang giữa nắng gió.",
        "Bên cạnh không gian tâm linh tưởng niệm, Nhà truyền thống và Bảo tàng Đồng Lộc lưu giữ hàng trăm hiện vật chiến tranh, vỏ bom, dụng cụ san lấp hố bom cùng những trang nhật ký và bức thư xúc động của chị Võ Thị Tần gửi mẹ trước ngày hy sinh, giáo dục sâu sắc lòng yêu nước cho các thế hệ.",
      ].join("\n\n"),
      en: [
        "Dong Loc Junction Special National Relic sits at the strategic intersection of Provincial Road 15 and National Highway 15A in Dong Loc Town, Can Loc District, Ha Tinh Province, spanning nearly 50 hectares of rolling hills along the historic supply corridor.",
        "The solemn memorial park brings together the ten graves of Squad 4's heroines beneath Tro Voi Hill, the soaring Victory Monument, the National Youth Volunteer Memorial Stele Pavilion, a commemorative temple, and the resonant Dong Loc Bell Tower.",
        "Inside the Dong Loc Museum and Exhibition Hall, visitors find wartime artifacts, bomb fragments, road-repair tools, and poignant personal letters—including squad leader Vo Thi Tan's letter to her mother written days before her sacrifice.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Trong cuộc kháng chiến chống Mỹ cứu nước, đặc biệt giai đoạn cao điểm từ tháng 4 đến tháng 10 năm 1968, Ngã ba Đồng Lộc là 'tọa độ chết' hứng chịu gần 50.000 quả bom các loại khi không quân Mỹ tìm cách cắt đứt tuyến đường chi viện miền Nam. Bất chấp bom đạn, hàng vạn chiến sĩ bộ đội, thanh niên xung phong và dân công hỏa tuyến vẫn ngày đêm bám trụ san đường, phá bom nổ chậm.",
        "Chiều ngày 24/7/1968, 10 nữ thanh niên xung phong Tiểu đội 4 (tuổi đời mới từ 17 đến 24, do Tiểu đội trưởng Võ Thị Tần chỉ huy) đang làm nhiệm vụ san lấp hố bom thì một quả bom rơi trúng cửa hầm nơi các chị tạm tránh, khiến cả 10 cô gái anh dũng hy sinh. Năm 2013, Ngã ba Đồng Lộc được Thủ tướng Chính phủ xếp hạng Di tích Quốc gia đặc biệt.",
      ].join("\n\n"),
      en: [
        "During the Vietnam War—most fiercely from April to October 1968—Dong Loc Junction became a heavily bombarded chokepoint struck by nearly 50,000 bombs aimed at halting supply trucks bound for the South. Youth Volunteers, soldiers, and civilians worked tirelessly through relentless air raids to clear craters and defuse unexploded ordnance.",
        "On the afternoon of July 24, 1968, while ten young women of Squad 4 aged 17 to 24 were filling bomb craters, a direct blast collapsed their shelter, claiming all ten lives. In 2013, Dong Loc Junction was officially designated a Special National Relic.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Khu mộ 10 nữ anh hùng liệt sĩ Thanh niên xung phong Tiểu đội 4 dưới chân đồi Trọ Voi",
        "Nhà truyền thống lưu giữ bức thư lịch sử của Tiểu đội trưởng Võ Thị Tần",
        "Tượng đài Chiến thắng, Tháp chuông Đồng Lộc và Nhà bia tưởng niệm TNXP toàn quốc",
        "Di tích Quốc gia đặc biệt (xếp hạng năm 2013) trên tuyến đường Trường Sơn huyền thoại",
      ],
      en: [
        "Memorial tombs of the ten heroines of Squad 4 beneath Tro Voi Hill",
        "Museum preserving Vo Thi Tan's historic wartime letters and artifacts",
        "Victory Monument, Dong Loc Bell Tower, and National Youth Volunteer Stele",
        "Designated a Special National Relic in 2013 on the Ho Chi Minh Trail",
      ],
    },
  },
  "khu-luu-niem-nguyen-du": {
    summary: {
      vi: "Quần thể di tích Quốc gia đặc biệt tại làng cổ Tiên Điền (Nghi Xuân) tôn vinh Đại thi hào Nguyễn Du — Danh nhân văn hóa thế giới được UNESCO vinh danh, tác giả kiệt tác Truyện Kiều bất hủ.",
      en: "Special National Relic complex in historic Tien Dien Village (Nghi Xuan) honoring Great Poet Nguyen Du — UNESCO World Cultural Celebrity and author of the immortal The Tale of Kieu.",
    },
    description: {
      vi: [
        "Khu lưu niệm Đại thi hào Nguyễn Du tọa lạc trên khu đất rộng gần 3 ha tại làng cổ Tiên Điền, thị trấn Tiên Điền, huyện Nghi Xuân, tỉnh Hà Tĩnh — nơi kề cận hạ lưu dòng sông Lam êm đềm và hướng nhìn về dãy Hồng Lĩnh 99 ngọn. Bao quanh khuôn viên di tích là những hàng cây cổ thụ rợp bóng mát, hồ sen tỏa hương và khung cảnh làng quê khoa bảng yên bình.",
        "Quần thể di tích quy tụ nhiều hạng mục kiến trúc truyền thống và công trình văn hóa giàu giá trị gồm: Nhà thờ Đại thi hào Nguyễn Du, Tư văn chỉ (thờ Khổng Tử và các bậc tiên hiền), Đàn tế, Nhà thờ dòng họ Nguyễn Tiên Điền, Tượng đài Nguyễn Du và Nhà trưng bày bảo tàng được bài trí trang trọng.",
        "Tại khu trưng bày, du khách được chiêm ngưỡng hơn 1.000 hiện vật, thư tịch cổ liên quan đến thân thế cụ Nguyễn Du cùng bộ sưu tập các ấn bản Truyện Kiều bằng chữ Nôm, chữ Quốc ngữ và bản dịch ra hơn 20 ngôn ngữ trên thế giới, đồng thời thưởng thức không gian ngâm vịnh Truyện Kiều và diễn xướng Trò Kiều.",
      ].join("\n\n"),
      en: [
        "The Nguyen Du Memorial Site spans nearly three hectares in historic Tien Dien Village, Nghi Xuan District, Ha Tinh Province, beside the tranquil lower Lam River with views toward the Hong Linh peaks. Shaded heritage trees, lotus ponds, and traditional courtyards preserve the serene atmosphere of a scholarly countryside village.",
        "The complex brings together key architectural landmarks including the Nguyen Du Shrine, Literary Hall (Tu Van Chi), ancestral temple of the Nguyen Tien Dien lineage, monument square, and a dedicated exhibition museum.",
        "Inside the museum halls, more than 1,000 artifacts and antique manuscripts illuminate Nguyen Du's life alongside rare Nom-script editions and translations of The Tale of Kieu in over 20 world languages, enriched by folk Tro Kieu recitations.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Nguyễn Du (1765–1820), tên chữ Tố Như, hiệu Thanh Hiên, sinh ra trong gia đình vọng tộc khoa bảng tại Tiên Điền — cha là Xuân Quận công Nguyễn Nghiễm từng giữ chức Tể tướng triều Lê, anh trai là Nguyễn Khản làm quan đầu triều. Trải qua biến cố thời cuộc cuối Lê đầu Nguyễn, quãng đời phiêu bạt 'mười năm gió bụi' đã hun đúc nên tấm lòng nhân đạo sâu thẳm và thiên tài văn chương lỗi lạc trong Truyện Kiều (Đoạn trường tân thanh).",
        "Sau khi cụ mất, di hài được đưa về an táng tại cánh đồng Cùng, làng Tiên Điền. Năm 2012, Khu lưu niệm Nguyễn Du được xếp hạng Di tích Quốc gia đặc biệt, và đến năm 2013 Đại hội đồng UNESCO chính thức thông qua nghị quyết vinh danh Nguyễn Du là Danh nhân văn hóa thế giới nhân kỷ niệm 250 năm ngày sinh.",
      ].join("\n\n"),
      en: [
        "Nguyen Du (1765–1820), known by his literary names To Nhu and Thanh Hien, was born into Tien Dien's most illustrious scholarly clan. Living through dynastic upheaval between the Late Le, Tay Son, and Nguyen eras, his experiences forged profound compassion and literary mastery embodied in his 3,254-line verse epic The Tale of Kieu.",
        "After his death, Nguyen Du was laid to rest in his ancestral hometown of Tien Dien. Designated a Special National Relic in 2012, he was formally honored by UNESCO in 2013 as a World Cultural Celebrity commemorating the 250th anniversary of his birth.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Di tích Quốc gia đặc biệt và quê hương Danh nhân văn hóa thế giới UNESCO Nguyễn Du",
        "Bảo tàng trưng bày hơn 1.000 hiện vật cùng ấn bản Truyện Kiều bằng hơn 20 ngôn ngữ",
        "Quần thể Nhà thờ dòng họ Nguyễn Tiên Điền, Tư văn chỉ và khu mộ tại cánh đồng Cùng",
        "Không gian văn hóa làng Tiên Điền bên sông Lam gắn với ngâm Kiều và Trò Kiều",
      ],
      en: [
        "Special National Relic honoring UNESCO World Cultural Celebrity Nguyen Du",
        "Museum housing 1,000+ artifacts and translations of The Tale of Kieu in 20+ languages",
        "Nguyen Ancestral Shrine, Literary Hall, and Nguyen Du's resting place in Tien Dien",
        "Living cultural tradition of Kieu chanting and Tro Kieu folk theatre",
      ],
    },
  },
  "bien-thien-cam": {
    summary: {
      vi: "Bãi biển hình cánh cung dài gần 3km thuộc huyện Cẩm Xuyên, được ví như 'Cung đàn trời' nhờ tiếng sóng vỗ hang đá hòa cùng rặng phi lao tạo âm thanh ngân vang kỳ thú.",
      en: "A crescent-shaped 3km coastline in Cam Xuyen District poetically named 'Heavenly Lute', famed for crystal-clear waters and the resonant harmony of waves and coastal caves.",
    },
    description: {
      vi: [
        "Biển Thiên Cầm trải dài gần 3km theo hình cánh cung mềm mại tại thị trấn Thiên Cầm, huyện Cẩm Xuyên, cách trung tâm thành phố Hà Tĩnh khoảng 20 km về phía Đông Nam. Bãi biển được ôm trọn bởi hai khối núi hùng vĩ là núi Thiên Cầm ở phía Nam và núi Đầu Voi ở phía Bắc, tạo nên vịnh biển kín gió với làn nước trong xanh nhìn thấu đáy và triền cát trắng mịn thoai thoải.",
        "Phía ngoài khơi là các đảo nhỏ như Hòn Bớc, Hòn Én án ngữ, tạo cảnh quan sơn thủy thơ mộng và thuận lợi cho du khách đi thuyền khám phá, câu mực đêm hay ngắm bình minh trên Biển Đông. Sát chân núi Thiên Cầm là quần thể tâm linh Chùa Yên Lạc (Chùa Cầm Sơn) cổ kính lưu giữ nhiều bức họa Thập điện Diêm Vương quý giá.",
        "Bên cạnh nghỉ dưỡng và tắm biển, Thiên Cầm còn níu chân du khách bởi ẩm thực hải sản tươi sống của ngư dân Cẩm Nhượng như mực nhảy Vũng Áng, cua đá, ghẹ xanh, cá đục nướng và các món đặc sản đậm đà hương vị miền Trung.",
      ].join("\n\n"),
      en: [
        "Thien Cam Beach sweeps in a gentle 3km crescent along Cam Xuyen District, about 20km southeast of Ha Tinh City. Framed by Thien Cam Mountain to the south and Dau Voi Mountain to the north, the sheltered cove boasts remarkably clear emerald waters and fine gently sloping sands.",
        "Offshore lie En and Boc islets, creating picturesque coastal horizons ideal for boat excursions, sunrise viewing, and night squid fishing. On the hillside overlooking the sea stands ancient Yen Lac (Cam Son) Pagoda, housing prized historic woodblock paintings.",
        "Visitors also enjoy vibrant fishing-village culture at nearby Cam Nhuong Port along with freshly landed seafood specialties including jumping squid, stone crabs, and grilled coastal fish.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Tên gọi 'Thiên Cầm' mang nghĩa 'Cung đàn trời'. Truyền thuyết kể rằng từ thời Vua Hùng và sau này là Hồ Quý Ly khi tuần du qua vùng biển Cẩm Xuyên, nghe tiếng gió thổi qua khe núi Thiên Cầm hòa với tiếng sóng vỗ vào các hang đá và rừng thông reo rì rào tựa như bản hòa tấu đàn cầm từ cõi trời vọng xuống, liền đặt tên vùng đất là Thiên Cầm.",
        "Dưới chân núi Thiên Cầm, Chùa Cầm Sơn được dựng từ thế kỷ XIII thời nhà Trần, minh chứng cho bề dày cư trú và đời sống văn hóa tâm linh lâu đời của cư dân vùng biển Cẩm Xuyên.",
      ].join("\n\n"),
      en: [
        "The name 'Thien Cam' literally translates to 'Heavenly Lute'. Legend relates that ancient sovereigns—and later ruler Ho Quy Ly—were captivated here by ocean winds whistling through rocky caverns and coastal pines, sounding like celestial strings resonating across the bay.",
        "On the southern headland, Cam Son (Yen Lac) Pagoda dates back to the 13th-century Tran Dynasty, reflecting centuries of spiritual devotion among Cam Xuyen's coastal communities.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Bãi tắm hình cánh cung dài gần 3km nước xanh trong và bãi cát thoải an toàn",
        "Vẻ đẹp sơn thủy giao hòa giữa núi Thiên Cầm, núi Đầu Voi và đảo Hòn Bớc, Hòn Én",
        "Chùa Yên Lạc (Chùa Cầm Sơn) cổ kính từ thời Trần nằm bên sườn núi nhìn ra biển",
        "Ẩm thực hải sản tươi ngon vùng biển Cẩm Nhượng — Thiên Cầm nổi tiếng",
      ],
      en: [
        "3km crescent beach with crystal-clear water and gentle safe sands",
        "Scenic interplay of Thien Cam & Dau Voi mountains and offshore Boc & En islets",
        "Historic Yen Lac (Cam Son) Pagoda overlooking the coastline",
        "Renowned coastal seafood cuisine from nearby Cam Nhuong Port",
      ],
    },
  },
  "ho-ke-go": {
    summary: {
      vi: "Hồ thủy nông lớn nhất tỉnh Hà Tĩnh nằm giữa Khu Bảo tồn Thiên nhiên Kẻ Gỗ rộng lớn, là biểu tượng cho ý chí lao động kiến thiết quê hương và nguồn cảm hứng của ca khúc 'Người đi xây hồ Kẻ Gỗ'.",
      en: "Ha Tinh's largest artificial reservoir nestled inside the expansive Ke Go Nature Reserve, an enduring monument to collective reconstruction immortalized in the song 'Builders of Ke Go Lake'.",
    },
    description: {
      vi: [
        "Hồ Kẻ Gỗ trải dài gần 30km thuộc địa bàn xã Cẩm Mỹ, huyện Cẩm Xuyên (và lan sang vùng rừng núi Hương Khê, Kỳ Anh) trên lưu vực sông Rào Cái. Với chiều dài đập chính hơn 1km, hàng chục đập phụ và dung tích trữ nước khoảng 345 triệu m³, công trình cung cấp nước tưới cho hơn 21.000 ha đất canh tác của nhiều huyện miền xuôi Hà Tĩnh.",
        "Mặt hồ rộng lớn xanh ngắt soi bóng những dãy núi trập trùng của Khu Bảo tồn Thiên nhiên Kẻ Gỗ (diện tích hơn 21.700 ha rừng đặc dụng), nơi cư trú của nhiều loài động thực vật quý hiếm thuộc dãy Trường Sơn Bắc như vượn má trắng, trĩ sao, gà lôi lam mào trắng cùng thảm thực vật phong phú.",
        "Giữa lòng hồ mênh mông có hòn đảo nhỏ xanh mát đặt Đền thờ Cố Tổng Bí thư Lê Duẩn, nối với bờ bằng cầu bộ hành uốn lượn thơ mộng, trở thành điểm du lịch sinh thái, vãn cảnh và tìm hiểu lịch sử thu hút đông đảo du khách.",
      ].join("\n\n"),
      en: [
        "Ke Go Lake stretches nearly 30km across Cam My Commune in Cam Xuyen District along the Rao Cai River basin. Featuring a main dam over one kilometer long and a storage capacity of 345 million cubic meters, the reservoir irrigates more than 21,000 hectares of farmland across lowland Ha Tinh.",
        "Its vast emerald waters mirror the wooded ridges of the 21,700-hectare Ke Go Nature Reserve, a sanctuary for rare Truong Son wildlife including white-cheeked gibbons, crested argus, and endemic forest flora.",
        "A tranquil wooded island in the center of the lake houses the Memorial Temple dedicated to Party General Secretary Le Duan, linked to the shore by a graceful curving bridge ideal for eco-tourism and sightseeing.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Chỉ ít lâu sau ngày đất nước thống nhất, công trình đại thủy nông Kẻ Gỗ được khởi công ngày 26/3/1976 và hoàn thành vào đầu năm 1979. Hơn 25.000 cán bộ, công nhân, thanh niên và nhân dân Hà Tĩnh đã làm việc hăng say suốt ngày đêm bằng sức người và dụng cụ thô sơ để ngăn dòng Rào Cái.",
        "Chính không khí lao động hào hùng ấy đã khơi nguồn cảm hứng để nhạc sĩ Nguyễn Văn Tý sáng tác ca khúc bất hủ 'Người đi xây hồ Kẻ Gỗ' (năm 1976), đưa hình ảnh hồ Kẻ Gỗ trở thành bản hùng ca quen thuộc trong lòng người Việt.",
      ].join("\n\n"),
      en: [
        "Shortly after national reunification, construction on the monumental Ke Go irrigation project began on March 26, 1976 and concluded in early 1979. More than 25,000 workers, youths, and local citizens labored relentlessly with hand tools to dam the Rao Cai River.",
        "Their heroic dedication inspired composer Nguyen Van Ty to write the timeless song 'Builders of Ke Go Lake' in 1976, turning the reservoir into an iconic cultural symbol across Vietnam.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Công trình đại thủy nông có dung tích 345 triệu m³, tưới tiêu cho hơn 21.000 ha ruộng đồng",
        "Bao bọc bởi Khu Bảo tồn Thiên nhiên Kẻ Gỗ giàu đa dạng sinh học vùng Trường Sơn Bắc",
        "Đền thờ Cố Tổng Bí thư Lê Duẩn trên đảo giữa hồ nối bằng cầu bộ hành thơ mộng",
        "Biểu tượng lao động kiến thiết sau thống nhất gắn với ca khúc 'Người đi xây hồ Kẻ Gỗ'",
      ],
      en: [
        "Monumental 345-million-cubic-meter reservoir irrigating over 21,000 hectares",
        "Surrounded by the biodiverse Ke Go Nature Reserve in the Northern Truong Son",
        "Memorial Temple to General Secretary Le Duan on a peaceful central lake island",
        "Immortalized by Nguyen Van Ty's classic anthem 'Builders of Ke Go Lake'",
      ],
    },
  },
  "hai-thuong-lan-ong-le-huu-trac": {
    summary: {
      vi: "Quần thể di tích Quốc gia đặc biệt tại Hương Sơn tưởng niệm Đại danh y Lê Hữu Trác — bậc y tổ nền y học cổ truyền Việt Nam được UNESCO vinh danh nhân kỷ niệm 300 năm ngày sinh.",
      en: "Special National Relic complex in Huong Son honoring Great Physician Le Huu Trac — revered founder of Vietnamese traditional medicine recognized by UNESCO on his 300th birth anniversary.",
    },
    description: {
      vi: [
        "Quần thể di tích Hải Thượng Lãn Ông Lê Hữu Trác gồm các cụm điểm quan trọng trải dọc theo lưu vực sông Ngàn Phố thơ mộng thuộc huyện Hương Sơn: Khu Nhà thờ và khu lưu niệm tại thôn Bảo Thượng (xã Quang Diệm) ẩn mình giữa vườn cây thuốc nam xanh mát, và Khu mộ cùng Tượng đài uy nghi trên sườn núi Minh Tự (xã Sơn Trung).",
        "Đứng từ khu mộ và tượng đài đá hoa cương trên núi Minh Tự, du khách có thể thu vào tầm mắt bức tranh sơn thủy trập trùng của thung lũng Hương Sơn với dòng sông Ngàn Phố uốn lượn phía trước và đỉnh Giăng Màn phía xa. Khu nhà thờ lưu giữ nhiều bản mộc bản cổ, sắc phong, câu đối ca ngợi y đức cao quý.",
        "Hằng năm vào dịp Rằm tháng Giêng âm lịch, Lễ hội Hải Thượng Lãn Ông (Di sản văn hóa phi vật thể quốc gia) được tổ chức trang trọng với lễ rước, dâng hương, hội thi thuốc nam và hoạt động tri ân nghề y, thu hút đông đảo thầy thuốc và du khách cả nước.",
      ].join("\n\n"),
      en: [
        "The Hai Thuong Lan Ong complex spans scenic sites along the Ngan Pho River in Huong Son District: the Ancestral Shrine amid medicinal herb gardens in Bao Thuong Village (Quang Diem Commune) and the dignified hillside tomb and granite monument atop Minh Tu Mountain (Son Trung Commune).",
        "From the Minh Tu hillside memorial, visitors overlook lush mountain ridges and the winding Ngan Pho valley, while the ancestral shrine preserves historic woodblocks, royal edicts, and calligraphic tributes to his medical ethics.",
        "Every year on the 15th day of the first lunar month, the Hai Thuong Lan Ong Festival—recognized as National Intangible Cultural Heritage—gathers physicians and pilgrims for traditional processions and herbal medicine exchanges.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Lê Hữu Trác (1724–1791), hiệu Hải Thượng Lãn Ông, nguyên quán Liêu Xá (Hưng Yên) nhưng chọn quê mẹ ở Bàu Thượng (Hương Sơn, Hà Tĩnh) làm nơi ẩn cư, mở phòng mạch bốc thuốc cứu người hơn 30 năm cuối đời. Ông là tác giả bộ bách khoa y học cổ truyền 'Hải Thượng Y Tông Tâm Lĩnh' (28 tập, 66 quyển) và tập ký sự văn học đặc sắc 'Thượng Kinh Ký Sự'.",
        "Đề cao phương châm 'Đạo làm thuốc là một nhân thuật chuyên bảo vệ sinh mạng con người', ông để lại 9 điều Y huấn cách ngôn chuẩn mực cho các thế hệ lương y. Tháng 11/2023, UNESCO chính thức thông qua nghị quyết vinh danh Lê Hữu Trác, và cuối năm 2024 Thủ tướng Chính phủ xếp hạng quần thể mộ và khu lưu niệm của ông là Di tích Quốc gia đặc biệt.",
      ].join("\n\n"),
      en: [
        "Le Huu Trac (1724–1791), known as Hai Thuong Lan Ong, spent more than thirty years in his maternal homeland of Bau Thuong, Huong Son healing the poor and authoring the monumental 66-volume 'Hai Thuong Y Tong Tam Linh' alongside the literary classic 'Thuong Kinh Ky Su'.",
        "Championing medical ethics centered on compassion for patients regardless of wealth, his nine medical precepts remain foundational in Vietnam. Honored by UNESCO in November 2023, his Huong Son memorial complex was elevated to Special National Relic status in 2024.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Quần thể Khu mộ trên núi Minh Tự và Nhà thờ tại Bàu Thượng, Hương Sơn",
        "Tác giả bộ 'Hải Thượng Y Tông Tâm Lĩnh' (66 quyển) và 'Thượng Kinh Ký Sự'",
        "Được UNESCO vinh danh Danh nhân văn hóa thế giới nhân 300 năm ngày sinh (2023)",
        "Lễ hội Hải Thượng Lãn Ông Rằm tháng Giêng — Di sản văn hóa phi vật thể quốc gia",
      ],
      en: [
        "Tomb complex on Minh Tu Mountain and ancestral shrine in Bau Thuong, Huong Son",
        "Author of the 66-volume medical encyclopedia Hai Thuong Y Tong Tam Linh",
        "Honored by UNESCO in 2023 for the 300th anniversary of his birth",
        "Annual festival on the 15th of the first lunar month celebrating medical heritage",
      ],
    },
  },
  "khu-di-tich-tran-phu": {
    summary: {
      vi: "Quần thể lăng mộ và nhà tưởng niệm đồng chí Trần Phú — Tổng Bí thư đầu tiên của Đảng Cộng sản Việt Nam, nằm trên đồi Quần Hội xanh mát soi bóng xuống dòng sông La lịch sử.",
      en: "Memorial and resting place of Tran Phu — the first General Secretary of the Communist Party of Vietnam, resting atop pine-covered Quan Hoi Hill overlooking the historic La River.",
    },
    description: {
      vi: [
        "Khu di tích Cố Tổng Bí thư Trần Phú tọa lạc tại thôn Châu Phong, xã Tùng Ảnh, huyện Đức Thọ — mảnh đất văn hiến nổi tiếng bên ngã ba sông Tam Soa. Khu mộ nằm trang nghiêm trên đỉnh đồi Quần Hội rợp bóng thông xanh, lưng tựa dãy núi non trùng điệp và mặt hướng thẳng xuống dòng sông La hiền hòa lượn quanh làng cổ.",
        "Dưới chân đồi là Nhà tưởng niệm, khuôn viên tượng đài và Nhà trưng bày khang trang lưu giữ hàng trăm hình ảnh, tài liệu và kỷ vật quý giá về thân thế, gia đình và chặng đường hoạt động cách mạng sôi nổi của đồng chí Trần Phú từ thuở thiếu thời đến khi lãnh đạo phong trào cách mạng cả nước.",
        "Không gian di tích kết hợp hài hòa giữa kiến trúc tưởng niệm trang trọng với vườn cây bản địa, tạo điểm về nguồn đầy ý nghĩa cho học sinh, sinh viên và du khách khi ghé thăm vùng đất Đức Thọ.",
      ].join("\n\n"),
      en: [
        "The Tran Phu Memorial Site lies in Chau Phong Village, Tung Anh Commune, Duc Tho District—a storied scholarly homeland overlooking the Tam Soa river confluence. His dignified tomb sits atop pine-shaded Quan Hoi Hill facing the serene La River.",
        "Below the hill stand the Memorial Hall, statue courtyard, and exhibition museum preserving hundreds of photographs, archival records, and personal artifacts tracing Tran Phu's youth and revolutionary leadership.",
        "Set amid quiet groves of native trees and gentle river breezes, the complex serves as an inspiring destination for historical education and reflection in Duc Tho.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Trần Phú (1904–1931) quê gốc ở xã Tùng Ảnh, huyện Đức Thọ, tỉnh Hà Tĩnh, sinh ra tại Tuy An (Phú Yên) khi thân phụ làm giáo thụ. Sớm giác ngộ lý tưởng cứu nước, ông tham gia Hội Phục Việt, sang Quảng Châu dự lớp huấn luyện của lãnh tụ Nguyễn Ái Quốc rồi theo học tại Trường Đại học Phương Đông (Matxcơva).",
        "Trở về nước năm 1930, khi mới 26 tuổi, ông trực tiếp dự thảo Luận cương Chính trị tháng 10/1930 và được bầu làm Tổng Bí thư đầu tiên của Đảng tại Hội nghị Trung ương lần thứ nhất. Bị thực dân Pháp bắt năm 1931 và mất tại Nhà thương Chợ Quán ngày 6/9/1931, lời căn dặn bất tử của ông 'Hãy giữ vững chí khí chiến đấu!' mãi vang vọng; đến năm 1999 hài cốt ông được đưa về an táng trang trọng tại quê nhà Đức Thọ.",
      ].join("\n\n"),
      en: [
        "Tran Phu (1904–1931), whose ancestral home is Tung Anh Commune in Duc Tho, joined patriotic movements early, trained under Nguyen Ai Quoc in Guangzhou, and studied in Moscow.",
        "Returning in 1930 at age 26, he authored the October 1930 Political Theses and became the Party's first General Secretary. Arrested and tortured in Saigon, he died on September 6, 1931, leaving the immortal call: 'Keep firm the fighting spirit!' His remains were reinterred at Quan Hoi Hill in 1999.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Khu mộ uy nghiêm trên đỉnh đồi Quần Hội nhìn xuống hợp lưu sông La - bến Tam Soa",
        "Soạn giả Luận cương Chính trị 10/1930 và Tổng Bí thư đầu tiên của Đảng ở tuổi 26",
        "Nhà trưng bày lưu giữ tư liệu lịch sử cách mạng và câu nói bất hủ năm 1931",
        "Tọa lạc tại làng cổ Tùng Ảnh giàu truyền thống hiếu học và khoa bảng Đức Thọ",
      ],
      en: [
        "Dignified hilltop tomb on Quan Hoi Hill overlooking the La River at Tam Soa",
        "Author of the 1930 Political Theses and first General Secretary at age 26",
        "Exhibition hall documenting his revolutionary legacy and 1931 rallying words",
        "Situated in historic Tung Anh scholarly village of Duc Tho District",
      ],
    },
  },
  "van-mieu-ha-tinh": {
    summary: {
      vi: "Không gian tôn vinh đạo học và truyền thống khoa bảng đất Hồng Lam ngay giữa lòng thành phố Hà Tĩnh, kết nối hài hòa với dấu tích Thành cổ Thành Sen thế kỷ XIX.",
      en: "A solemn cultural landmark honoring the centuries-old scholarly heritage of Hong Lam in the heart of Ha Tinh City, closely linked with the 19th-century Thanh Sen Citadel.",
    },
    description: {
      vi: [
        "Văn Miếu Hà Tĩnh tọa lạc tại phường Thạch Linh, thành phố Hà Tĩnh trong khuôn viên xanh mát rộng khoảng 1,7 ha ngay cạnh khu vực Công viên Thành Sen. Công trình được kiến tạo theo lối kiến trúc truyền thống Bắc Trung Bộ với Nghi môn tứ trụ, sân chầu lát đá rộng rãi, Nhà Tả vu - Hữu vu và Điện Đại Thành mái ngói mũi hài cổ kính.",
        "Điểm nhấn đặc biệt của Văn Miếu là hệ thống Nhà bia Tiến sĩ chạm khắc tinh xảo trên nền đá xanh, ghi danh trang trọng hơn 150 vị đại khoa (trạng nguyên, bảng nhãn, thám hoa, hoàng giáp, tiến sĩ) người Hà Tĩnh đã làm rạng danh nền khoa bảng nước nhà qua các triều đại Lý, Trần, Lê, Mạc, Nguyễn.",
        "Ngày nay, Văn Miếu Hà Tĩnh không chỉ là biểu tượng văn hóa kiến trúc của đô thị Thành Sen mà còn là nơi tổ chức Lễ Khai bút đầu xuân, lễ tuyên dương học sinh giỏi quốc gia - quốc tế và sinh hoạt truyền thống hiếu học của toàn tỉnh.",
      ].join("\n\n"),
      en: [
        "Ha Tinh Temple of Literature occupies a 1.7-hectare landscaped compound in Thach Linh Ward at the heart of Ha Tinh City near Thanh Sen Park. Built in traditional North-Central Vietnamese architecture, it features a four-pillar ceremonial gate, spacious stone courtyard, flanking pavilions, and the curved-tiled Dai Thanh Sanctuary.",
        "Its centerpiece is the Doctoral Stele Gallery carved from bluestone, permanently inscribing the names of more than 150 top imperial examination laureates born in Ha Tinh across the Ly, Tran, Le, Mac, and Nguyen dynasties.",
        "Today the temple serves as the province's premier venue for spring calligraphy-opening ceremonies, academic honors for outstanding students, and cultural heritage education.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Tên gọi truyền thống của vùng đất tỉnh lỵ Hà Tĩnh là Thành Sen — bắt nguồn từ tòa tỉnh thành được nhà Nguyễn khởi dựng vào năm Minh Mạng thứ 14 (1833) sau khi thành lập tỉnh Hà Tĩnh năm 1831, quanh thành có hệ thống hào nước trồng sen xanh mát.",
        "Nhằm kế thừa tinh hoa Văn Miếu tỉnh Hà Tĩnh xưa và tôn vinh vùng đất 'địa linh nhân kiệt', công trình Văn Miếu Hà Tĩnh ngày nay được khởi công phục dựng và khánh thành vào dịp cuối thập niên 2010, trở thành nơi dâng hương Khổng Tử, Chu Văn An cùng các danh sĩ tiêu biểu như Nguyễn Thiếp, Nguyễn Du, Phan Đình Phùng.",
      ].join("\n\n"),
      en: [
        "The historic name Thanh Sen (Lotus Citadel) derives from Ha Tinh's provincial seat erected in 1833 under Emperor Minh Mang—shortly after Ha Tinh Province was founded in 1831—framed by protective lotus moats.",
        "Restoring the historic provincial Temple of Literature tradition, the modern complex honors Confucius, master educator Chu Van An, and illustrious Ha Tinh scholars including Nguyen Thiep, Nguyen Du, and Phan Dinh Phung.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Hệ thống bia đá ghi danh hơn 150 vị đại khoa Hà Tĩnh qua các triều đại phong kiến",
        "Kiến trúc gỗ truyền thống Bắc Trung Bộ gồm Nghi môn, Tả - Hữu vu và Điện Đại Thành",
        "Gắn liền với di sản Thành Sen (xây dựng năm 1833) và Công viên Thành Sen trung tâm",
        "Trung tâm tổ chức Lễ Khai bút đầu xuân và tôn vinh tài năng trẻ Hà Tĩnh",
      ],
      en: [
        "Stone steles inscribing over 150 imperial doctoral laureates from Ha Tinh",
        "Traditional timber craftsmanship across Ceremonial Gate and Dai Thanh Hall",
        "Connected with historic 1833 Thanh Sen Citadel heritage in central Ha Tinh City",
        "Host venue for annual Spring Calligraphy ceremonies and student honor awards",
      ],
    },
  },
  "phan-dinh-phung-ha-tinh": {
    summary: {
      vi: "Đình nguyên Tiến sĩ Phan Đình Phùng (1847–1896) — thủ lĩnh tối cao của cuộc khởi nghĩa Hương Khê kéo dài hơn 10 năm trong phong trào Cần Vương chống thực dân Pháp.",
      en: "Imperial Top Graduate Phan Dinh Phung (1847–1896) — supreme commander of the decade-long Huong Khe Uprising during Vietnam's anti-colonial Can Vuong movement.",
    },
    description: {
      vi: [
        "Khu di tích Nhà thờ Đình nguyên Tiến sĩ Phan Đình Phùng tọa lạc tại làng Đông Thái, xã Tùng Ảnh, huyện Đức Thọ, tỉnh Hà Tĩnh — ngôi làng khoa bảng trứ danh nằm cạnh dòng sông La êm ả và rặng tre xanh yên bình. Trong khuôn viên rợp bóng cây cổ thụ còn lưu giữ gian nhà thờ cổ kính, nhà bia tưởng niệm cùng nhiều hiện vật, câu đối và sắc phong quý.",
        "Ngoài di tích tại quê hương Đông Thái, hình ảnh và chiến công của cụ Phan còn in đậm tại vùng núi rừng Vụ Quang - Hương Khê (nơi nghĩa quân lập căn cứ Cồn Chùa, Đá Bàn, chế tạo súng trường theo mẫu phương Tây nhờ tài năng của Cao Thắng) cũng như tại Tượng đài Phan Đình Phùng ở thành phố Hà Tĩnh.",
        "Không gian di tích tại làng Đông Thái mở cửa quanh năm đón du khách và thế hệ trẻ đến dâng hương, tìm hiểu khí phách thanh liêm, cương trực 'uy vũ bất năng khuất' của vị quan Ngự sử đứng đầu Đô sát viện năm xưa.",
      ].join("\n\n"),
      en: [
        "The Ancestral Shrine of Top Scholar Phan Dinh Phung stands in historic Dong Thai Village, Tung Anh Commune, Duc Tho District, beside the tranquil La River. Shaded by ancient trees, the compound preserves traditional wooden halls, memorial steles, royal edicts, and calligraphic plaques.",
        "Beyond his hometown shrine, Phan Dinh Phung's legacy resonates across the rugged Vu Quang and Huong Khe mountain strongholds—where his insurgent forces famously manufactured European-style rifles under commander Cao Thang—and at his public monument in Ha Tinh City.",
        "Today Dong Thai Shrine welcomes visitors and students seeking to honor a magistrate celebrated for uncompromising integrity and steadfast patriotism.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Phan Đình Phùng (1847–1896), tự Châu Pha, sinh tại làng Đông Thái, huyện La Sơn (nay là Đức Thọ). Năm 1877 (đời Tự Đức), ông đỗ đầu kỳ thi Đình (Đình nguyên Tiến sĩ), được bổ làm Tri phủ rồi giữ chức Ngự sử trong Đô sát viện — nổi tiếng cương trực, dám vạch trần quan lại tham nhũng và thẳng thắn phản đối việc phế lập trái di chiếu sau khi vua Tự Đức mất.",
        "Khi kinh thành Huế thất thủ và vua Hàm Nghi ban chiếu Cần Vương (1885), Phan Đình Phùng dựng cờ khởi nghĩa tại quê nhà, chọn vùng núi Hương Khê - Vũ Quang lập căn cứ địa suốt 10 năm (1885–1896), lập nhiều chiến công vang dội như trận Vụ Quang (1894). Ngay cả khi thực dân Pháp bắt giữ thân nhân và khai quật mộ tổ ép hàng, ông vẫn kiên trung cho đến lúc lâm bệnh nặng và qua đời trên núi Quạt ngày 28/12/1895 (tính dương lịch đầu năm 1896). Nhà thờ của ông được xếp hạng Di tích lịch sử cấp Quốc gia năm 2006.",
      ].join("\n\n"),
      en: [
        "Born in 1847 in Dong Thai Village, Duc Tho, Phan Dinh Phung placed first in the 1877 imperial doctoral examination and rose to Chief Censor at the Nguyen court, revered for exposing corruption and resisting court intrigue after Emperor Tu Duc's death.",
        "Answering Emperor Ham Nghi's 1885 Can Vuong edict, he led the Huong Khe Uprising across Vu Quang's mountains for ten years (1885–1896), winning notable victories such as the 1894 Battle of Vu Quang. Unbroken despite French reprisals, he died of illness in the mountains at the end of 1895; his family shrine became a National Historic Relic in 2006.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Đỗ Đình nguyên Tiến sĩ năm 1877 và giữ chức Ngự sử nổi tiếng thanh liêm triều Nguyễn",
        "Lãnh đạo cuộc khởi nghĩa Hương Khê kéo dài 10 năm (1885–1896) trong phong trào Cần Vương",
        "Nhà thờ tại làng khoa bảng Đông Thái (Tùng Ảnh, Đức Thọ) xếp hạng Di tích Quốc gia 2006",
        "Biểu tượng cho tinh thần bất khuất, 'vị quốc vong thân' của sĩ phu xứ Nghệ - Hà Tĩnh",
      ],
      en: [
        "Earned the highest imperial doctoral rank (Dinh Nguyen) in 1877",
        "Commanded the decade-long Huong Khe Uprising (1885–1896) against colonial rule",
        "Ancestral shrine in Dong Thai Village recognized as a National Historic Relic in 2006",
        "Enduring symbol of integrity and scholarly patriotism in Ha Tinh",
      ],
    },
  },
  "khu-di-tich-ha-huy-tap": {
    summary: {
      vi: "Khu lưu niệm và khu mộ Cố Tổng Bí thư Hà Huy Tập tại xã Cẩm Hưng (Cẩm Xuyên) — nhà lý luận xuất sắc và Tổng Bí thư thứ ba của Đảng Cộng sản Đông Dương.",
      en: "Memorial and resting place of late General Secretary Ha Huy Tap in Cam Hung Commune (Cam Xuyen) — a brilliant theorist and third General Secretary of the Indochinese Communist Party.",
    },
    description: {
      vi: [
        "Khu di tích Cố Tổng Bí thư Hà Huy Tập tọa lạc tại thôn 8 (làng Kim Nặc), xã Cẩm Hưng, huyện Cẩm Xuyên, cách trung tâm thành phố Hà Tĩnh khoảng 20 km về phía Nam theo trục Quốc lộ 1A. Quần thể nằm giữa vùng đồng quê thoáng đãng, yên tĩnh với hồ sen, rặng tre và hàng cây xanh tỏa bóng mát quanh năm.",
        "Di tích gồm hai cụm liên hoàn: Nhà lưu niệm gia đình với ngôi nhà tranh vách đất mộc mạc tái hiện không gian tuổi thơ hiếu học của đồng chí Hà Huy Tập cùng Nhà trưng bày tư liệu - hiện vật cách mạng; và Khu mộ an táng đồng chí trên đồi cao trang nghiêm cách đó không xa (sau khi tìm thấy và quy tập hài cốt từ Hóc Môn về quê hương năm 2009).",
        "Tại Nhà trưng bày, du khách có thể tiếp cận nhiều tài liệu quý về hoạt động báo chí cách mạng, văn kiện Hội nghị Trung ương và công lao khôi phục tổ chức Đảng của người con ưu tú vùng đất Cẩm Xuyên.",
      ].join("\n\n"),
      en: [
        "Located in Kim Nac Village, Cam Hung Commune, Cam Xuyen District—roughly 20km south of Ha Tinh City off Highway 1A—the Ha Huy Tap Memorial Complex rests amid peaceful countryside, lotus ponds, and shaded bamboo groves.",
        "The heritage site encompasses two key areas: his preserved childhood thatched-roof family home paired with a documentary museum hall, and his solemn hillside tomb built after his remains were repatriated from Hoc Mon to his native village in 2009.",
        "Exhibition galleries display archival newspapers, Party congress documents, and personal keepsakes honoring his vital contributions to political theory and leadership.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Hà Huy Tập (1906–1941) sinh ra trong một gia đình nhà nho nghèo ở làng Kim Nặc, tổng Thổ Ngọa (nay là xã Cẩm Hưng, Cẩm Xuyên). Sau khi tốt nghiệp Trường Quốc học Huế và dạy học ở Nha Trang, Vinh, ông dấn thân vào phong trào yêu nước và sang Liên Xô học tập tại Trường Đại học Phương Đông.",
        "Giai đoạn 1936–1938, ông giữ cương vị Tổng Bí thư thứ ba của Đảng Cộng sản Đông Dương kiêm Bí thư Ban Chỉ huy hải ngoại, có đóng góp xuất sắc trong việc chuyển hướng chỉ đạo chiến lược thời kỳ Mặt trận Dân chủ Đông Dương và viết tác phẩm nổi tiếng 'Sơ thảo lịch sử phong trào cộng sản ở Đông Dương'. Ông bị thực dân Pháp bắt và xử bắn tại Bà Điểm (Hóc Môn, Gia Định) ngày 28/8/1941 khi mới 35 tuổi. Khu di tích tại Cẩm Hưng được xếp hạng Di tích lịch sử cấp Quốc gia.",
      ].join("\n\n"),
      en: [
        "Born in 1906 in Kim Nac Village, Cam Xuyen, Ha Huy Tap graduated from Quoc Hoc Hue before teaching in Nha Trang and Vinh, joining patriotic organizations, and studying at the Communist University of the Toilers of the East in Moscow.",
        "Serving from 1936 to 1938 as the third General Secretary of the Indochinese Communist Party, he guided strategic shifts during the Indochinese Democratic Front era and authored key historical studies. Executed by French colonial authorities in Hoc Mon on August 28, 1941 at age 35, his birthplace is preserved as a National Historic Relic.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Quê hương thôn Kim Nặc, xã Cẩm Hưng (Cẩm Xuyên) — cách TP. Hà Tĩnh 20 km về phía Nam",
        "Tổng Bí thư thứ ba của Đảng Cộng sản Đông Dương (1936–1938) và nhà lý luận sắc bén",
        "Khu mộ và Nhà lưu niệm lưu giữ ngôi nhà tranh thời niên thiếu cùng tư liệu 1930–1941",
        "Hài cốt được quy tập từ Hóc Môn về an táng tại quê hương năm 2009",
      ],
      en: [
        "Memorial complex in Cam Hung Commune, 20km south of Ha Tinh City",
        "Third General Secretary of the Indochinese Communist Party (1936–1938)",
        "Preserves his modest childhood family home alongside 1930–1941 archival documents",
        "Remains solemnly repatriated from Saigon's Hoc Mon to Cam Xuyen in 2009",
      ],
    },
  },
  "nui-hong-linh": {
    summary: {
      vi: "Dãy núi Ngàn Hống gồm 99 đỉnh nhấp nhô thuộc thị xã Hồng Lĩnh và huyện Nghi Xuân — biểu tượng địa linh nhân kiệt của Xứ Nghệ được triều Nguyễn khắc hình lên Cửu Đỉnh ở Huế.",
      en: "The 99-peak Hong Linh range ('Ngan Hong') spanning Hong Linh Town and Nghi Xuan District — an iconic cultural emblem of Nghe-Tinh carved onto the Nine Dynastic Urns in Hue.",
    },
    description: {
      vi: [
        "Dãy núi Hồng Lĩnh (còn gọi là Hồng Sơn, Ngàn Hống hay Rú Hống) chạy dọc bờ Nam hạ lưu sông Lam qua địa bàn thị xã Hồng Lĩnh, huyện Can Lộc và huyện Nghi Xuân với chiều dài gần 30km và đỉnh cao nhất đạt khoảng 678m. Theo truyền thuyết dân gian, dãy núi có 99 ngọn tựa đàn chim phượng hoàng tung cánh — gắn với huyền tích trăm chim phượng hoàng tìm đất đóng đô cho kinh thành Văn Lang xưa.",
        "Nằm trên sườn và trong thung lũng núi Hồng Lĩnh là hàng trăm ngôi chùa, đền miếu, am tự và thắng cảnh nổi tiếng như Chùa Hương Tích (Hoan Châu đệ nhất danh lam), Chùa Thiên Tượng, Chùa Hang, Chùa Chân Tiên, Chùa Long Đàm cùng suối Tiên, đập Thiên Tượng, hồ Đá Bạc tạo nên hệ sinh thái sơn thủy hữu tình.",
        "Cùng với dòng sông Lam xanh biếc uốn lượn dưới chân núi, cặp biểu tượng 'Non Hồng - Sông Lam' đã đi sâu vào thơ ca, dân ca Ví Giặm và bản sắc tâm hồn của người dân Hà Tĩnh.",
      ].join("\n\n"),
      en: [
        "Stretching nearly 30km south of the lower Lam River across Hong Linh Town, Can Loc, and Nghi Xuan, the Hong Linh range rises to about 678 meters and is famed in legend for its 99 peaks shaped like alighting phoenixes.",
        "Folded among pine-covered ridges and serene valleys are historic sanctuaries including Huong Tich Pagoda, Thien Tuong Pagoda, Chua Hang, Chan Tien Pagoda, Long Dam Pagoda, and scenic lakes and springs such as Thien Tuong Dam and Fairy Stream.",
        "Paired with the blue waters of the Lam River below, the poetic motif 'Hong Mountain and Lam River' embodies the enduring cultural soul of Ha Tinh.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Từ thời cổ đại, dãy núi Hồng Lĩnh đã giữ vị thế quan trọng trong không gian văn hóa Việt cổ vùng Hoan Châu - Nghệ Tĩnh, từng được nhắc đến trong nhiều thư tịch địa chí như Dư Địa Chí của Nguyễn Trãi và Đại Nam nhất thống chí.",
        "Năm 1836 dưới triều vua Minh Mạng, khi cho đúc Cửu Đỉnh đặt trước Thế Tổ Miếu trong Hoàng thành Huế để biểu trưng cho non sông gấm vóc Đại Nam, nhà Nguyễn đã trân trọng chạm khắc hình tượng núi Hồng Lĩnh lên Chương Đỉnh. Hiện nay, nhiều cụm thắng cảnh thuộc núi Hồng Lĩnh đã được xếp hạng Di tích Lịch sử - Danh thắng cấp Quốc gia.",
      ].join("\n\n"),
      en: [
        "Celebrated since antiquity in chronicles from Nguyen Trai's Du Dia Chi to Dai Nam Nhat Thong Chi, the Hong Linh massif shaped centuries of spiritual and literary life in historic Hoan Chau.",
        "In 1836, Emperor Minh Mang honored the mountain's national stature by having Hong Linh Mountain cast in relief onto one of the Nine Dynastic Urns at Hue's Imperial Citadel. Multiple sanctuaries across the range carry National Scenic and Historic Relic status.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Quần thể 99 đỉnh núi huyền thoại gắn với biểu tượng 'Non Hồng - Sông Lam' xứ Nghệ",
        "Được vua Minh Mạng chọn khắc hình tượng lên Cửu Đỉnh tại Kinh thành Huế (năm 1836)",
        "Quy tụ hàng loạt cổ tự nổi tiếng: Chùa Hương Tích, Chùa Thiên Tượng, Chùa Hang, Chùa Chân Tiên",
        "Điểm đến lý tưởng cho du lịch sinh thái, leo núi, săn mây và hành hương tâm linh",
      ],
      en: [
        "Fabled 99-peak massif anchoring Ha Tinh's 'Hong Mountain – Lam River' identity",
        "Engraved onto Emperor Minh Mang's Nine Dynastic Urns in Hue in 1836",
        "Home to revered temples including Huong Tich, Thien Tuong, and Chan Tien pagodas",
        "Premier destination for eco-hiking, sightseeing, and cultural pilgrimage",
      ],
    },
  },
  "hoanh-son-quan-deo-ngang": {
    summary: {
      vi: "Cửa ải đá cổ kính trên đỉnh Đèo Ngang thuộc dãy Hoành Sơn — ranh giới tự nhiên giữa Hà Tĩnh và Quảng Trị/Quảng Bình, nơi ghi dấu áng thơ bất hủ 'Qua Đèo Ngang' của Bà Huyện Thanh Quan.",
      en: "Historic stone mountain pass gate atop Ngang Pass in the Hoanh Son range along the Ha Tinh–Quang Binh border, immortalized in Ba Huyen Thanh Quan's classic poem 'Crossing Ngang Pass'.",
    },
    description: {
      vi: [
        "Đèo Ngang nằm ở độ cao khoảng 250m trên đỉnh dãy Hoành Sơn (thuộc xã Kỳ Nam, thị xã Kỳ Anh, Hà Tĩnh giáp huyện Quảng Trạch), dài khoảng 6km trên tuyến đường thiên lý Bắc - Nam xưa. Từ đỉnh đèo nhìn về phía Đông là Biển Đông xanh thẳm với đảo Hòn La, còn phía Bắc và Nam là thung lũng núi non trùng điệp.",
        "Ngay trên đỉnh đèo sừng sững cổng thành đá Hoành Sơn Quan được xây bằng gạch vồ và đá hộc vững chãi, gồm vòm cửa chính cao gần 4m, hai bức tường thành chạy dài theo sườn núi và hai lối bậc đá cổ dành cho lữ khách hành quân qua ải.",
        "Ngày nay, dù phần lớn phương tiện lưu thông qua hầm đường bộ Đèo Ngang (khánh thành năm 2004), cung đèo cũ và Hoành Sơn Quan vẫn thu hút đông đảo du khách leo núi ngắm bình minh, tìm lại cảm hứng thi ca giữa mây trời giao hòa biển núi.",
      ].join("\n\n"),
      en: [
        "Rising roughly 250 meters high along the Hoanh Son spur in Ky Nam Commune, Ky Anh Town, Ngang Pass once carried Vietnam's historic north-south mandarin highway between Ha Tinh and Quang Binh. From its crest, views sweep eastward across the blue sea toward La Islet.",
        "Standing sentinel atop the ridge is Hoanh Son Quan, a stone-and-brick frontier gatehouse built with a four-meter archway, flanking defensive walls hugging the slope, and ancient stone-step approaches.",
        "While modern traffic passes beneath through the 2004 Ngang Pass Tunnel, the scenic old pass and Hoanh Son Quan remain beloved stops for sunrise views and literary pilgrimage.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Trong lịch sử, Đèo Ngang từng nhiều thế kỷ đóng vai trò phên dậu chiến lược phân chia lãnh thổ Đại Việt và Chiêm Thành thời Lý - Trần, sau đó là tuyến giao thông huyết mạch thời Lê - Trịnh - Nguyễn. Người Pháp từng gọi cửa ải này là 'Porte d'Annam' (Cửa ngõ An Nam).",
        "Năm Minh Mạng thứ 14 (1833), triều đình nhà Nguyễn cho xây dựng cửa ải Hoành Sơn Quan trên đỉnh đèo để kiểm soát việc qua lại và phòng thủ biên ải. Địa danh này còn vang bóng muôn đời qua bài thơ thất ngôn bát cú 'Qua Đèo Ngang' của nữ sĩ Bà Huyện Thanh Quan vào thế kỷ XIX.",
      ].join("\n\n"),
      en: [
        "For centuries Ngang Pass served as a vital natural frontier between Dai Viet and Champa, and later a strategic north-south corridor known in French colonial records as 'Porte d'Annam'.",
        "In 1833 under Emperor Minh Mang, the Nguyen Dynasty erected the Hoanh Son Quan checkpoint on its summit to guard and regulate passage. The pass gained eternal literary fame through 19th-century poetess Ba Huyen Thanh Quan's verse 'Crossing Ngang Pass'.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Cửa ải đá Hoành Sơn Quan xây dựng năm 1833 thời Minh Mạng trên độ cao 250m",
        "Nguồn cảm hứng của kiệt tác thơ Đường luật 'Qua Đèo Ngang' (Bà Huyện Thanh Quan)",
        "Tầm nhìn ngoạn mục giao hòa giữa Biển Đông, đảo Hòn La và dãy Trường Sơn",
        "Di tích lịch sử gắn liền với con đường thiên lý Bắc - Nam và hầm Đèo Ngang hiện đại",
      ],
      en: [
        "Stone gatehouse Hoanh Son Quan built in 1833 under Emperor Minh Mang at 250m elevation",
        "Setting of Ba Huyen Thanh Quan's celebrated poem 'Crossing Ngang Pass'",
        "Panoramic vistas uniting the East Sea, La Islet, and Truong Son ridges",
        "Historic corridor bypassed in 2004 by the modern Ngang Pass Road Tunnel",
      ],
    },
  },
  "nguyen-cong-tru-nghi-xuan": {
    summary: {
      vi: "Khu di tích Quốc gia tại xã Xuân Giang (Nghi Xuân) tôn vinh Uy Viễn Tướng công Nguyễn Công Trứ — nhà chính trị, nhà quân sự, nhà khai hoang vĩ đại và thi hào thể hát nói bậc thầy thời Nguyễn.",
      en: "National Relic in Xuan Giang Commune (Nghi Xuan) honoring Uy Vien Tuong Cong Nguyen Cong Tru — brilliant Nguyen statesman, coastal land-reclamation pioneer, general, and master of 'ca tru' hat noi poetry.",
    },
    description: {
      vi: [
        "Khu di tích Nguyễn Công Trứ tọa lạc tại làng Uy Viễn, xã Xuân Giang, huyện Nghi Xuân, tỉnh Hà Tĩnh, giữa vùng quê thanh bình sát hạ lưu sông Lam. Bao quanh ngôi đền thờ cổ kính là khuôn viên rợp bóng cây xanh, ao cá, giếng cổ và không gian tĩnh lặng thấm đẫm truyền thống văn hóa Xứ Nghệ.",
        "Khu di tích lưu giữ phần mộ, nhà thờ ba gian lợp ngói âm dương, bia đá, đại tự, sắc phong và nhiều hiện vật, ấn bản thơ văn của cụ Nguyễn Công Trứ. Kiến trúc mộc mạc mà trang nghiêm nơi đây gợi nhớ nếp sống thanh liêm, khí phách ngang tàng của bậc danh thần 'chí làm trai' vang danh thiên hạ.",
        "Đây là địa điểm giáo dục truyền thống và tham quan văn hóa đặc sắc, thường xuyên đón học sinh, nhà nghiên cứu văn học và người dân các tỉnh Tiền Hải (Thái Bình), Kim Sơn (Ninh Bình) về dâng hương tưởng nhớ vị 'Doanh điền sứ' có công mở đất.",
      ].join("\n\n"),
      en: [
        "The Nguyen Cong Tru Memorial Relic stands in Uy Vien Village, Xuan Giang Commune, Nghi Xuan District, near the tranquil lower Lam River. Its historic shrine sits within leafy gardens, traditional ponds, and ancient village lanes rich in Nghe-Tinh heritage.",
        "Preserved within the three-bay tile-roofed sanctuary are his tomb, memorial steles, royal edicts, and literary manuscripts celebrating an extraordinary statesman famed for boldness and integrity.",
        "Besides local residents, delegations from coastal districts he founded—such as Tien Hai (Thai Binh) and Kim Son (Ninh Binh)—regularly visit to pay tribute to the visionary land-reclamation pioneer.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Nguyễn Công Trứ (1778–1858), hiệu Ngộ Trai, tự Tồn Chất, tước Uy Viễn Tướng công, sinh tại Thái Bình khi thân phụ làm quan nhưng quê gốc tại làng Uy Viễn (Nghi Xuân). Năm 41 tuổi mới đỗ Giải nguyên (1819), ông nhanh chóng thể hiện tài năng xuất chúng dưới các triều Gia Long, Minh Mạng, Thiệu Trị, Tự Đức với nhiều chức vụ trọng yếu như Dinh điền sứ, Tham tán đại thần, Tổng đốc Hải An.",
        "Dấu ấn lẫy lừng nhất của ông là công cuộc quai đê lấn biển, chiêu dân lập ấp khai sinh nên hai huyện trù phú Tiền Hải (Thái Bình) và Kim Sơn (Ninh Bình) vào năm 1828–1829, đồng thời là cây đại thụ đưa thể loại Hát nói (Ca trù) lên đỉnh cao nghệ thuật với các thi phẩm để đời như 'Bài ca ngất ngưởng', 'Chí làm trai'. Khu di tích của ông được xếp hạng Di tích Lịch sử - Văn hóa cấp Quốc gia năm 1991.",
      ].join("\n\n"),
      en: [
        "Nguyen Cong Tru (1778–1858), titled Uy Vien Tuong Cong, passed the regional examination at age 41 in 1819 and rose through top military and administrative posts across four Nguyen reigns despite multiple demotions and recalls.",
        "His greatest legacy was leading massive sea-reclamation projects in 1828–1829 that founded the prosperous districts of Tien Hai and Kim Son, alongside elevating Vietnamese 'hat noi' poetry to artistic perfection. His Nghi Xuan memorial was designated a National Relic in 1991.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Khu di tích và đền thờ tại làng Uy Viễn, xã Xuân Giang (Nghi Xuân) xếp hạng Quốc gia 1991",
        "Người khai hoang lập ra hai huyện trù phú Tiền Hải (Thái Bình) và Kim Sơn (Ninh Bình)",
        "Tác giả kiệt xuất nâng tầm thể loại Hát nói (Ca trù) với 'Bài ca ngất ngưởng', 'Chí nam nhi'",
        "Tấm gương 'lên voi xuống chó' vẫn giữ trọn khí phách và tấm lòng vì dân vì nước",
      ],
      en: [
        "Ancestral shrine in Uy Vien Village, Nghi Xuan recognized as a National Relic in 1991",
        "Pioneered sea-dike land reclamation founding Tien Hai and Kim Son districts",
        "Master of Vietnamese 'hat noi' literary verse and Ca tru heritage",
        "Celebrated for unwavering public devotion and fearless candor at court",
      ],
    },
  },
  "vuon-quoc-gia-vu-quang": {
    summary: {
      vi: "Vườn Di sản ASEAN rộng khoảng 57.000 ha thuộc huyện Vũ Quang, nổi tiếng toàn cầu là 'cái nôi' phát hiện loài Sao la (Kỳ lân châu Á) và Mang lớn trong rừng nguyên sinh Trường Sơn.",
      en: "An ASEAN Heritage Park spanning roughly 57,000 hectares in Vu Quang District, globally renowned as the birthplace of modern discoveries of the Saola ('Asian Unicorn') and Giant Muntjac.",
    },
    description: {
      vi: [
        "Vườn quốc gia Vũ Quang nằm ở phía Tây Bắc tỉnh Hà Tĩnh, trải rộng trên vùng núi cao hiểm trở sườn Đông dãy Trường Sơn giáp biên giới Việt - Lào, thuộc địa bàn các huyện Vũ Quang, Hương Khê và Hương Sơn với diện tích hơn 55.000–57.000 ha. Nơi đây được bao phủ bởi những cánh rừng kín thường xanh mưa ẩm á nhiệt đới ít bị tác động nhất khu vực.",
        "Nhờ hệ sinh thái đặc hữu quý giá gồm hơn 1.800 loài thực vật và gần 100 loài thú, hơn 300 loài chim cùng hàng trăm loài bò sát - lưỡng cư, Vũ Quang được ví như 'bảo tàng sống' của thiên nhiên Trường Sơn. Du khách yêu thiên nhiên có thể khám phá thác Thang Đáy, sông Ngàn Trươi trong xanh, đỉnh Rào Cỏ hùng vĩ và hồ chứa nước Ngàn Trươi gần kề.",
        "Không chỉ giàu giá trị sinh học, khu vực Vườn quốc gia Vũ Quang còn gắn liền với dấu tích căn cứ địa của nghĩa quân Phan Đình Phùng thời Cần Vương cuối thế kỷ XIX như thành Cồn Chùa và đồn Đá Bàn.",
      ].join("\n\n"),
      en: [
        "Vu Quang National Park spans roughly 55,000–57,000 hectares across the rugged eastern slopes of the Truong Son mountains bordering Laos, encompassing Vu Quang, Huong Khê, and Huong Son districts with some of Vietnam's finest untouched evergreen broadleaf forests.",
        "Recognized as a living biodiversity vault harboring over 1,800 plant species, nearly 100 mammal species, and over 300 bird species, the park surrounds scenic landmarks such as Thang Day Waterfall, the Ngan Truoi reservoir valley, and Rao Co ridges.",
        "Deep inside these mountain forests also lie historical vestiges of Phan Dinh Phung's 19th-century Can Vuong anti-colonial resistance bases.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Khu vực rừng Vũ Quang ban đầu được thành lập thành Khu bảo tồn thiên nhiên vào năm 1986. Đến năm 1992, đoàn khảo sát liên ngành của Bộ Lâm nghiệp và Quỹ Quốc tế Bảo vệ Thiên nhiên (WWF) đã gây chấn động giới khoa học toàn cầu khi phát hiện loài Sao la (Pseudoryx nghetinhensis) — loài thú lớn mới đầu tiên được tìm thấy trên thế giới sau hơn nửa thế kỷ, tiếp theo là Mang lớn và Mang Vũ Quang.",
        "Ngày 30/7/2002, Thủ tướng Chính phủ ký Quyết định số 102/2002/QĐ-TTg nâng cấp nơi đây thành Vườn quốc gia Vũ Quang. Năm 2019, Vườn quốc gia Vũ Quang vinh dự được công nhận là Vườn Di sản ASEAN.",
      ].join("\n\n"),
      en: [
        "Originally protected as a nature reserve in 1986, Vu Quang stunned international zoologists in May 1992 when joint Vietnamese and WWF researchers discovered the Saola (Pseudoryx nghetinhensis)—the first large mammal species new to science in over fifty years—followed shortly by the Giant Muntjac.",
        "Upgraded to National Park status on July 30, 2002 under Prime Ministerial Decision 102/2002/QD-TTg, Vu Quang National Park was officially designated an ASEAN Heritage Park in 2019.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Nơi phát hiện loài Sao la (1992) và Mang lớn chấn động giới sinh học thế giới",
        "Công nhận Vườn Di sản ASEAN năm 2019 với hơn 1.800 loài thực vật và hàng trăm loài thú, chim",
        "Cảnh quan thiên nhiên hùng vĩ kết nối thác Thang Đáy và hồ chứa nước Ngàn Trươi",
        "Lưu giữ dấu tích căn cứ địa Cần Vương của nghĩa quân Phan Đình Phùng thế kỷ XIX",
      ],
      en: [
        "Global discovery site of the critically rare Saola ('Asian Unicorn') in 1992",
        "Designated an ASEAN Heritage Park in 2019 protecting rich Truong Son biodiversity",
        "Scenic wilderness linking Thang Day Waterfall and Ngan Truoi Reservoir",
        "Preserves 19th-century Can Vuong resistance strongholds deep in the forest",
      ],
    },
  },
  "den-cho-cui-nghi-xuan": {
    summary: {
      vi: "Ngôi đền linh thiêng bậc nhất Bắc Trung Bộ thờ Thánh Mẫu và Quan Hoàng Mười, tọa lạc theo thế phong thủy 'tựa sơn hướng thủy' lưng dựa núi Hồng Lĩnh, mặt nhìn ra dòng sông Lam.",
      en: "One of North-Central Vietnam's most revered spiritual sanctuaries dedicated to the Holy Mothers and Lord Hoang Muoi, nestled between Hong Linh Mountain and the Lam River.",
    },
    description: {
      vi: [
        "Đền Chợ Củi (tên chữ là Thánh Mẫu Linh Từ) tọa lạc bên bờ Nam sông Lam, dưới chân ngọn Ngũ Mã thuộc dãy Hồng Lĩnh, thuộc xã Xuân Hồng, huyện Nghi Xuân, tỉnh Hà Tĩnh. Với địa thế 'tựa sơn đạp thủy' hiếm có — lưng dựa vách núi Ngũ Mã hùng vĩ, mặt hướng dòng Lam Giang thơ mộng và Quốc lộ 1A — ngôi đền quanh năm tỏa khói hương trầm mặc giữa cảnh quan sơn thủy hữu tình.",
        "Quần thể kiến trúc đền được bố trí liên hoàn gồm Nghi môn, Hạ điện, Trung điện, Thượng điện (cung Cấm), cung Quan Hoàng Mười, lầu Cô và lầu Cậu, nổi bật với nghệ thuật chạm khắc gỗ, sơn son thếp vàng công phu mang đậm dấu ấn tín ngưỡng Tứ Phủ.",
        "Đền Chợ Củi còn là không gian thực hành sinh động Di sản văn hóa phi vật thể đại diện của nhân loại — Tín ngưỡng thờ Mẫu Tam phủ và nghi lễ Hầu đồng, Hát văn xứ Nghệ, đón hàng vạn du khách hành hương vào các kỳ lễ hội lớn trong năm.",
      ].join("\n\n"),
      en: [
        "Den Cho Cui (historically Thanh Mau Linh Tu) rests at the foot of Ngu Ma Peak in the Hong Linh range along the southern bank of the Lam River in Xuan Hong Commune, Nghi Xuan District. Its auspicious 'mountain-backed, river-facing' setting creates a tranquil and deeply spiritual atmosphere.",
        "The architectural ensemble includes ceremonial gates, Lower, Middle, and Upper Sanctuaries, and dedicated shrines for Lord Hoang Muoi, decorated with intricate gilded lacquerwork and traditional wood carvings of the Four Palaces pantheon.",
        "Today the temple serves as a major living center for Vietnam's UNESCO-listed practice of the Mother Goddesses of Three Realms, drawing thousands of pilgrims year-round.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Theo ngọc phả và truyền thuyết dân gian, Đền Chợ Củi có nguồn gốc lâu đời từ cuối thời Hậu Lê, thờ Tam Tòa Thánh Mẫu, Đức Thánh Trần Hưng Đạo và đặc biệt là Quan Hoàng Mười (tương truyền gắn với danh tướng Lê Khôi hoặc uy linh đức thánh bảo trợ vùng Nghệ Tĩnh).",
        "Trải qua nhiều lần trùng tu qua các triều đại, ngôi đền vẫn bảo tồn nhiều sắc phong, câu đối và đồ tế tự cổ quý giá. Ngày 18/01/1993, Bộ Văn hóa - Thông tin đã ban hành Quyết định số 57/QĐ-VH xếp hạng Đền Chợ Củi là Di tích Lịch sử - Văn hóa cấp Quốc gia. Các kỳ lễ hội chính diễn ra vào ngày 3/3 âm lịch (giỗ Thánh Mẫu), 20/8 âm lịch (giỗ Đức Thánh Trần) và trọng hội 10/10 âm lịch (giỗ Quan Hoàng Mười).",
      ].join("\n\n"),
      en: [
        "Dating back to the Late Le era according to local annals, Cho Cui Temple honors the Three Holy Mothers, national hero Tran Hung Dao, and most famously Lord Hoang Muoi—beloved guardian figure of Nghe-Tinh folklore.",
        "Designated a National Historic-Cultural Relic in January 1993, the sanctuary celebrates major annual festivals on the 3rd day of the third lunar month, the 20th day of the eighth lunar month, and its grand festival on the 10th day of the tenth lunar month.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Thế đất phong thủy 'tựa núi Ngũ Mã - Hồng Lĩnh, hướng sông Lam' kỳ vĩ tại Nghi Xuân",
        "Trung tâm tín ngưỡng thờ Thánh Mẫu và Quan Hoàng Mười nổi tiếng vùng Bắc Trung Bộ",
        "Xếp hạng Di tích Lịch sử - Văn hóa cấp Quốc gia từ năm 1993",
        "Ba kỳ đại lễ thu hút đông đảo khách hành hương: 3/3, 20/8 và 10/10 âm lịch",
      ],
      en: [
        "Auspicious geomantic site backed by Hong Linh Mountain and facing the Lam River",
        "Foremost sanctuary of Mother Goddess worship and Lord Hoang Muoi in Central Vietnam",
        "Designated a National Historic-Cultural Relic since 1993",
        "Hosts three major pilgrimage festivals every lunar year (3/3, 20/8, and 10/10)",
      ],
    },
  },
  "chua-chan-tien-loc-ha": {
    summary: {
      vi: "Ngôi cổ tự thời Trần tọa lạc trên đỉnh núi Tiên An (dãy Hồng Lĩnh) ở Lộc Hà, nổi danh 'Tiên Am đệ nhất danh lam' với truyền thuyết dấu chân tiên trên đá và là cái nôi cách mạng 1930.",
      en: "A Tran-era mountain pagoda perched atop Tien An Peak (Hong Linh range) in Loc Ha, famed as 'Tien Am's Foremost Scenic Pagoda', legendary fairy footprints on stone, and a 1930 revolutionary cradle.",
    },
    description: {
      vi: [
        "Chùa Chân Tiên (Chân Tiên tự) tọa lạc trên đỉnh núi Tiên An — một nhánh vươn ra biển Đông của dãy núi Hồng Lĩnh thuộc xã Thịnh Lộc, huyện Lộc Hà, tỉnh Hà Tĩnh, cách trung tâm thành phố Hà Tĩnh khoảng 12 km về phía Đông Bắc. Xung quanh chùa là rừng thông xanh thẫm rì rào gió biển và nhiều tảng đá tự nhiên kỳ thú in dấu Bàn cờ tiên, Giếng tiên và vết 'chân tiên' trên đá.",
        "Kiến trúc chùa bố cục hài hòa gồm hai nếp nhà chính song song quay hướng Đông Nam: ngôi bên trái là Nhà Tam Bảo 3 gian kết cấu tứ trụ thờ 14 pho tượng Phật cổ bằng gỗ mít cùng nhiều đồ thờ tự lâu đời; ngôi bên phải là hệ thống Bái Đường - Trung Điện - Thượng Điện thờ Thánh Mẫu chạm trổ rồng phượng tinh xảo.",
        "Nằm gần bãi biển Xuân Hải (Lộc Hà), hành trình thăm Chùa Chân Tiên mang đến trải nghiệm vừa tĩnh tại dưới bóng thông cổ, vừa phóng tầm mắt ngắm nhìn biển Đông bao la lấp lánh dưới ánh mặt trời.",
      ].join("\n\n"),
      en: [
        "Chan Tien Pagoda rests atop Tien An Peak, an eastern coastal spur of the Hong Linh mountains in Thinh Loc Commune, Loc Ha District, about 12km from Ha Tinh City. Framed by whispering pines overlooking the East Sea, its rocky summit features natural formations nicknamed the Fairy Chessboard, Fairy Well, and 'Fairy Footprints'.",
        "The sanctuary comprises two parallel traditional halls: a three-bay Buddha Shrine housing 14 antique jackfruit-wood statues on the left, and a richly carved Mother Goddess complex spanning front, middle, and upper halls on the right.",
        "Situated close to Xuan Hai Beach, visitors easily combine tranquil mountain pilgrimage with coastal scenery along Loc Ha's shoreline.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Chùa Chân Tiên được khởi dựng từ thế kỷ XIII dưới thời nhà Trần và được mệnh danh xưa là 'Tiên Am đệ nhất danh lam', gắn liền với câu chuyện dân gian về các nàng tiên nữ giáng trần du ngoạn cảnh đẹp non Hồng biển biếc rồi kết duyên nơi hạ giới.",
        "Không chỉ linh thiêng, ngôi chùa còn là địa chỉ đỏ của phong trào yêu nước Hà Tĩnh: từng là nơi nghĩa quân Cần Vương hội tụ, địa điểm biểu tình chống thuế năm 1908 và đặc biệt vào ngày 25/4/1930, Chi bộ Đảng Yên Điềm được thành lập ngay tại đây, góp phần thổi bùng cao trào Xô Viết Nghệ Tĩnh 1930–1931. Chùa được xếp hạng Di tích cấp Quốc gia năm 1992.",
      ].join("\n\n"),
      en: [
        "Founded in the 13th century under the Tran Dynasty, Chan Tien Pagoda was long praised as 'Tien Am's Foremost Scenic Monastery' and celebrated in folklore recounting celestial maidens descending to admire the harmony of mountain pines and sea.",
        "During modern times, the secluded mountain temple sheltered Can Vuong insurgents, 1908 anti-tax scholars, and—on April 25, 1930—the founding meeting of the Yen Diem Communist Party Cell ahead of the Nghe Tinh Soviet movement. It became a National Relic in 1992.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Tọa lạc trên đỉnh núi Tiên An (dãy Hồng Lĩnh) ngắm biển Xuân Hải - Lộc Hà tuyệt đẹp",
        "Dấu tích huyền thoại Bàn cờ tiên, Bàu Tiên và dấu chân tiên in hằn trên đá",
        "Lưu giữ 14 pho tượng Phật cổ bằng gỗ mít và kiến trúc chạm khắc gỗ truyền thống",
        "Nơi thành lập Chi bộ Đảng Yên Điềm (25/4/1930), Di tích Quốc gia từ năm 1992",
      ],
      en: [
        "Scenic summit ridge overlooking Xuan Hai Beach and the East Sea in Loc Ha",
        "Fabled rock formations including the Fairy Chessboard and Fairy Footprints",
        "Preserves 14 historic jackfruit-wood Buddha statues and carved timber shrines",
        "Site of the April 1930 Yen Diem Party Cell founding; National Relic since 1992",
      ],
    },
  },
  "nguyen-thiep-la-son-phu-tu": {
    summary: {
      vi: "Quần thể di tích gắn với La Sơn Phu Tử Nguyễn Thiếp (1723–1804) — bậc đại trí thức, quân sư tin cậy của Hoàng đế Quang Trung trong công cuộc đại phá quân Thanh và dựng Phượng Hoàng Trung Đô.",
      en: "Historic relic honoring La Son Phu Tu Nguyen Thiep (1723–1804) — revered scholar-statesman and trusted advisor to Emperor Quang Trung during the 1789 victory and founding of Phuong Hoang Trung Do.",
    },
    description: {
      vi: [
        "Khu lưu niệm và đền thờ danh sĩ Nguyễn Thiếp gắn liền với hai vùng đất giàu truyền thống hiếu học ở Can Lộc (xã Kim Song Trường — nơi sinh ra tại làng Mật Thôn) và huyện Đức Thọ (xã Tùng Ảnh - núi Bùi Phong thuộc vùng Thiên Nhẫn), nơi ông từng ẩn cư đọc sách và mở trường dạy học suốt hàng chục năm.",
        "Khu mộ và đền thờ La Sơn Phu Tử nằm giữa không gian sơn thủy thanh bình của miền quê xứ Nghệ, xung quanh có núi non xanh biếc, tán cây cổ thụ rợp bóng mát và những con đường làng tĩnh lặng. Kiến trúc gỗ truyền thống mộc mạc tôn vinh cốt cách thanh cao, coi nhẹ công danh phú quý nhưng nặng lòng với vận mệnh dân tộc của bậc hiền tài.",
        "Di tích hiện là địa chỉ văn hóa ý nghĩa nơi thế hệ trẻ tìm hiểu tư tưởng 'Học đi đôi với hành' và bản 'Chiếu cầu hiền' gắn liền với sự nghiệp chấn hưng giáo dục thời Tây Sơn.",
      ].join("\n\n"),
      en: [
        "Sites honoring La Son Phu Tu Nguyen Thiep span his birthplace in Kim Song Truong Commune (Can Loc) and his famed mountain hermitage along the Bui Phong ridge in Duc Tho, where he taught scholars for decades.",
        "His tomb and memorial shrine rest within serene rural landscapes framed by wooded hills, shady village groves, and traditional timber architecture reflecting his austere, principled character.",
        "The heritage site vividly preserves his progressive philosophy uniting scholarship with civic service and his pivotal educational reforms under the Tay Son dynasty.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Nguyễn Thiếp (1723–1804), tự Khải Xuyên, hiệu Lạp Phong Cư Sĩ, người đời kính trọng gọi là La Sơn Phu Tử. Đỗ Hương cống từ năm 21 tuổi và từng làm quan thời Lê - Trịnh đến chức Tri phủ Anh Đô, ông sớm nhận ra triều chính suy đồi nên cáo quan về núi Thiên Nhẫn ẩn cư dạy học.",
        "Cảm phục ba lần chiêu hiền cầu sĩ chân thành của Bắc Bình Vương Nguyễn Huệ, Nguyễn Thiếp rời núi ra phò tá nhà Tây Sơn: khuyên vua tiến quân thần tốc đại phá 29 vạn quân Thanh mùa xuân Kỷ Dậu (1789), chọn vùng Yên Trường - Nghệ An xây dựng Phượng Hoàng Trung Đô và làm Viện trưởng Sùng Chính Viện chuyên dịch kinh sách ra chữ Nôm để chấn hưng quốc học.",
      ].join("\n\n"),
      en: [
        "Born in 1723 and widely revered as 'Master of La Son' (La Son Phu Tu), Nguyen Thiep passed the regional examination at 21 and served briefly as a magistrate before retreating to Mt. Thien Nhan to teach.",
        "Moved by three earnest royal invitations from Nguyen Hue (Emperor Quang Trung), he emerged to advise the decisive 1789 campaign against the Qing, survey the site for Phuong Hoang Trung Do citadel, and direct the Sung Chinh Institute translating classics into Nom script.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Bậc hiền tài đất La Sơn, Can Lộc được Hoàng đế Quang Trung ba lần viết thư mời xuất sơn",
        "Tham mưu cuộc tiến quân đại phá quân Thanh năm 1789 và xây dựng Phượng Hoàng Trung Đô",
        "Viện trưởng Sùng Chính Viện tiên phong dịch sách sang chữ Nôm và cải cách giáo dục",
        "Không gian di tích tại Can Lộc - Đức Thọ lưu giữ tấm gương thanh liêm trọng nghĩa",
      ],
      en: [
        "Revered scholar-sage sought three times by Emperor Quang Trung",
        "Key advisor on the 1789 victory and siting of Phuong Hoang Trung Do",
        "Directed the Sung Chinh Institute translating classic works into Vietnamese Nom script",
        "Heritage sites across Can Loc and Duc Tho honoring civic virtue and learning",
      ],
    },
  },
  "den-tho-nguyen-bieu": {
    summary: {
      vi: "Ngôi đền gần 600 năm tuổi tại xã Yên Hồ (Đức Thọ) thờ Nghĩa Vương Nguyễn Biểu — bậc trung thần nhà Hậu Trần đi sứ vào thành giặc Minh năm 1413 và anh dũng hy sinh không khuất phục.",
      en: "A nearly 600-year-old temple in Yen Ho Commune (Duc Tho) honoring Righteous Lord Nguyen Bieu — the heroic Late Tran envoy who faced Ming general Zhang Fu fearlessly in 1413.",
    },
    description: {
      vi: [
        "Đền thờ Nghĩa Vương Nguyễn Biểu tọa lạc tại thôn Tiến Thọ, xã Yên Hồ, huyện Đức Thọ, tỉnh Hà Tĩnh, trên vùng đất ven sông La quanh năm xanh mướt đồng lúa và lũy tre làng thanh bình. Cổng đền cổ kính rợp bóng đa cổ thụ mở vào khuôn viên trang nghiêm giữ nguyên nét kiến trúc truyền thống thế kỷ XV–XIX.",
        "Bên trong ngôi đền còn lưu giữ nhiều hiện vật lịch sử vô giá như hệ thống long ngai, bài vị, sắc phong các triều đại, câu đối ca ngợi tiết nghĩa trung quân ái quốc cùng bản sao bài thơ 'Ăn cỗ đầu người' đầy khí phách lưu truyền trong dân gian.",
        "Hằng năm, chính quyền và nhân dân Đức Thọ đều trang trọng tổ chức lễ giỗ tưởng niệm vào ngày 1/7 âm lịch, biến ngôi đền trở thành địa chỉ văn hóa tâm linh gắn kết cộng đồng và bồi đắp lòng tự hào dân tộc.",
      ].join("\n\n"),
      en: [
        "Nguyen Bieu Temple lies in Tien Tho Village, Yen Ho Commune, Duc Tho District, amid peaceful rice fields and tree-lined lanes along the La River. Beneath ancient banyan trees, its weathered gates lead into a well-preserved traditional courtyard.",
        "The sanctuary preserves royal edicts, ancestral tablets, imperial thrones, and carved couplets commemorating his unyielding loyalty, alongside accounts of his famous poem composed during his final banquet.",
        "Every year on the first day of the seventh lunar month, local residents gather at the shrine for solemn memorial ceremonies honoring one of Ha Tinh's noblest martyrs.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Nguyễn Biểu quê ở làng Bình Hồ, huyện La Sơn (nay thuộc xã Yên Hồ, Đức Thọ), đỗ Thái học sinh cuối thời Trần và giữ chức Điện tiền Ngự sử dưới triều vua Trùng Quang (nhà Hậu Trần). Năm 1413, khi giặc Minh do Trương Phụ cầm đầu tàn phá Nghệ An, ông nhận mệnh làm sứ giả vào thành giặc thương lượng để bảo toàn lực lượng.",
        "Để uy hiếp tinh thần sứ thần Đại Việt, Trương Phụ bày tiệc 'cỗ đầu người'. Nguyễn Biểu điềm nhiên ứng tác bài thơ Nôm lừng danh 'Ăn cỗ đầu người' rồi khoét mắt đầu người ăn trước mặt giặc khiến quân Minh kinh hãi. Không mua chuộc nổi ông, Trương Phụ trói ông dưới chân cầu Lam cho nước triều dâng dìm chết ngày 1/7 năm Quý Tỵ (1413). Cảm phục trung tiết ấy, vua Lê Thái Tổ cho lập đền thờ năm 1428 và phong ông là Nghĩa Vương.",
      ].join("\n\n"),
      en: [
        "Born in Binh Ho Village (now Yen Ho, Duc Tho), Nguyen Bieu served as Censor under the Late Tran Dynasty. In 1413 he volunteered as envoy to parley with occupying Ming general Zhang Fu in Nghe An.",
        "Confronted with a gruesome feast of a severed human head meant to intimidate him, Nguyen Bieu composed a defiant poem on the spot and ate unflinchingly. Unable to break his spirit, Zhang Fu executed him by drowning at Lam Bridge in 1413. In 1428, Emperor Le Thai To ordered a shrine erected and posthumously honored him as Nghia Vuong (Righteous King).",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Ngôi đền cổ được khởi lập từ năm 1428 dưới triều Lê Thái Tổ tại xã Yên Hồ, Đức Thọ",
        "Gắn với điển tích anh hùng 'Ăn cỗ đầu người' trước tướng giặc Minh Trương Phụ năm 1413",
        "Được các triều đại phong kiến ban nhiều sắc phong tôn hiệu Nghĩa Vương",
        "Địa chỉ giáo dục truyền thống trung nghĩa sáng ngời bên dòng sông La",
      ],
      en: [
        "Ancient sanctuary originally founded in 1428 under Emperor Le Thai To",
        "Famous for Nguyen Bieu's fearless defiance before Ming general Zhang Fu in 1413",
        "Preserves historical royal edicts granting the title Righteous King (Nghia Vuong)",
        "Beloved civic landmark along the La River in Duc Tho District",
      ],
    },
  },
  "den-le-khoi-cua-sot": {
    summary: {
      vi: "Đền Chiêu Trưng tọa lạc trên sườn núi Nam Giới ngay cửa biển Cửa Sót (Lộc Hà) — một trong bốn ngôi đền linh thiêng bậc nhất Xứ Nghệ, thờ danh tướng khai quốc nhà Lê sơ Lê Khôi.",
      en: "Chieu Trung Temple on Nam Gioi headland overlooking Cua Sot Estuary (Loc Ha) — one of the four most sacred temples of historic Nghe-Tinh, honoring founding Le general Le Khoi.",
    },
    description: {
      vi: [
        "Đền thờ Chiêu Trưng Đại vương Lê Khôi tọa lạc trên sườn núi Nam Giới (núi Long Ngâm) sát cửa biển Cửa Sót thuộc xã Thạch Kim, huyện Lộc Hà (giáp địa bàn xã Mai Phụ), tỉnh Hà Tĩnh. Ngôi đền sở hữu cảnh quan sơn thủy tuyệt mỹ: lưng tựa vách núi đá trầm mặc, phía trước nhìn thẳng ra cửa biển Cửa Sót tấp nập thuyền bè và Biển Đông bao la.",
        "Theo cấu trúc cổ truyền, quần thể gồm cổng Tam quan, Đền Thượng, Đền Trung, Đền Hạ hòa hợp giữa cây cổ thụ lâu năm và tiếng sóng vỗ rì rào dưới chân núi. Dân gian Xứ Nghệ từ xưa đã truyền tụng câu ca: 'Nhất Cờn, nhì Quả, tam Bạch Mã, tứ Chiêu Trưng' để ca ngợi sự linh ứng của bốn ngôi đại đền.",
        "Bên trong đền bảo lưu nhiều đạo sắc phong, câu đối, bia ký khắc họa chiến công lẫy lừng của vị tướng thanh liêm hết lòng vì dân. Lễ hội Đền Chiêu Trưng tổ chức trọng thể vào dịp đầu tháng 5 âm lịch với lễ rước thần trên biển độc đáo của ngư dân Lộc Hà.",
      ].join("\n\n"),
      en: [
        "Chieu Trung Temple perches on the rocky slope of Nam Gioi Mountain beside Cua Sot Estuary in Loc Ha District. Backed by forested stone cliffs and gazing straight across Cua Sot Harbor into the East Sea, it is ranked in folk rhyme among Nghe-Tinh's four most sacred temples.",
        "Tiered sanctuaries—Lower, Middle, and Upper halls connected via coastal stone paths—preserve antique thrones, stone steles, and imperial decrees framed by sea pines and ocean surf.",
        "Each early fifth lunar month, the Chieu Trung Festival brings coastal processions on water and land as fishing communities honor their revered guardian general.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Lê Khôi (?–1446) là cháu gọi Bình Định Vương Lê Lợi bằng chú, tham gia khởi nghĩa Lam Sơn ngay từ buổi đầu đầy gian khổ và lập nhiều đại công trong các trận Tốt Động - Chúc Động, Xương Giang. Sau khi lập nhà Lê sơ, ông giữ nhiều trọng trách như Nhập nội Thiếu úy, Đình Thượng hầu và nhận mệnh trấn thủ vùng Hoan Châu (Nghệ An - Hà Tĩnh).",
        "Năm 1446, sau khi đánh thắng giặc Chiêm Thành trên đường kéo quân về Bắc, đến chân núi Long Ngâm cửa biển Cửa Sót, ông lâm bệnh nặng rồi qua đời. Nhân dân vô cùng thương tiếc, chôn cất và dựng đền thờ ngay bên cửa biển để tưởng nhớ công đức an dân, dẹp giặc; triều đình truy phong ông là Chiêu Trưng Đại Vương.",
      ].join("\n\n"),
      en: [
        "Le Khoi (?–1446), nephew of King Le Loi, fought from the earliest days of the Lam Sơn uprising and played decisive roles in major victories before governing the Hoan Chau frontier (modern Nghe An and Ha Tinh).",
        "Returning victorious from a southern campaign in 1446, he fell fatally ill near Nam Gioi headland at Cua Sot Estuary. Grieving locals erected a shrine by the sea in his honor, and the court posthumously canonized him as Chieu Trung Dai Vuong.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Thuộc 'tứ đại linh từ' Xứ Nghệ: 'Nhất Cờn, nhì Quả, tam Bạch Mã, tứ Chiêu Trưng'",
        "Vị trí ngoạn mục trên núi Nam Giới nhìn thẳng ra cửa biển Cửa Sót (Lộc Hà)",
        "Thờ danh tướng khai quốc triều Lê sơ Lê Khôi — vị quan trấn thủ liêm chính vùng Hoan Châu",
        "Lễ hội đầu tháng 5 âm lịch đặc sắc với nghi lễ rước trên biển của ngư dân",
      ],
      en: [
        "Ranked among the four greatest sacred temples of historic Nghe-Tinh",
        "Dramatic coastal setting on Nam Gioi headland overlooking Cua Sot Estuary",
        "Honors founding Le general Le Khoi, beloved governor of ancient Hoan Chau",
        "Features traditional maritime processions each fifth lunar month",
      ],
    },
  },
  "khu-tuong-niem-ly-tu-trong": {
    summary: {
      vi: "Khu tưởng niệm và phần mộ Anh hùng liệt sĩ Lý Tự Trọng tại xã Việt Tiến (Thạch Hà) — người đoàn viên Thanh niên Cộng sản đầu tiên với câu nói bất hủ 'Con đường của thanh niên chỉ là con đường cách mạng'.",
      en: "Memorial park and resting place of young revolutionary hero Ly Tu Trong in Viet Tien Commune (Thach Ha) — Vietnam's first Communist Youth Union member famed for declaring 'The path of youth can only be the revolutionary path.'",
    },
    description: {
      vi: [
        "Khu tưởng niệm Anh hùng liệt sĩ Lý Tự Trọng tọa lạc trên khuôn viên rộng hơn 5 ha tại quê hương xã Việt Tiến (trước đây là Việt Xuyên), huyện Thạch Hà, tỉnh Hà Tĩnh, cách trung tâm thành phố Hà Tĩnh khoảng 15 km về phía Bắc. Khu di tích được quy hoạch khang trang, khoáng đạt giữa vùng quê thanh bình rợp bóng cây xanh.",
        "Trung tâm khu di tích là Khu mộ Anh hùng Lý Tự Trọng trang nghiêm cùng Đền thờ, Quảng trường tượng đài hướng ra không gian thoáng rộng và Nhà trưng bày tư liệu lưu giữ nhiều hình ảnh, hiện vật quý giá tái hiện tuổi thơ ở Thái Lan, thời kỳ học tập ở Quảng Châu và quãng thời gian hoạt động kiên cường tại Sài Gòn.",
        "Nơi đây đã trở thành địa chỉ đỏ thiêng liêng bậc nhất của tuổi trẻ cả nước, thường xuyên diễn ra lễ kết nạp Đoàn, các hoạt động giáo dục lý tưởng sống cao đẹp và tưởng niệm người anh hùng trẻ tuổi.",
      ].join("\n\n"),
      en: [
        "Spanning over five hectares in Viet Tien Commune, Thach Ha District—roughly 15km north of Ha Tinh City—the Ly Tu Trong Memorial Complex rises amid serene countryside and manicured parkland.",
        "Its centerpiece includes his dignified tomb, commemorative shrine, monumental statue plaza, and archival exhibition hall chronicling his childhood abroad in Thailand, schooling in Guangzhou, and courageous underground work in Saigon.",
        "Today the site stands as a premier civic landmark for Vietnamese youth organizations, welcoming student delegations and visitors year-round.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Lý Tự Trọng (tên thật là Lê Hữu Trọng, sinh năm 1914) quê gốc ở xã Việt Xuyên, huyện Thạch Hà, tỉnh Hà Tĩnh, sinh ra trong gia đình Việt kiều yêu nước tại Thái Lan. Năm 1926, anh được cử sang Quảng Châu (Trung Quốc) học tập dưới sự dìu dắt trực tiếp của lãnh tụ Nguyễn Ái Quốc và gia nhập nhóm Thiếu niên Tiền phong.",
        "Năm 1929, anh về nước hoạt động tại Sài Gòn - Chợ Lớn làm liên lạc cho Xứ ủy Nam Kỳ và vận động thành lập Đoàn Thanh niên Cộng sản. Tháng 2/1931, trong một cuộc mít tinh ở Sài Gòn, anh đã bắn chết tên mật thám Le Grand để bảo vệ diễn giả Phan Bôi rồi bị bắt. Trước tòa án thực dân, anh dõng dạc khẳng định: 'Con đường của thanh niên chỉ là con đường cách mạng, không thể có con đường nào khác!' và anh dũng hy sinh ngày 21/11/1931 khi mới 17 tuổi. Năm 2010, hài cốt anh được tìm thấy và đưa về an táng tại quê hương Thạch Hà.",
      ].join("\n\n"),
      en: [
        "Born in 1914 to patriotic Vietnamese expatriates in Thailand with ancestral roots in Thach Ha, Ha Tinh, Ly Tu Trong studied under Nguyen Ai Quoc in Guangzhou from 1926 before returning to Saigon in 1929 as a liaison for revolutionary youth.",
        "Arrested in February 1931 after shooting French inspector Le Grand to protect a comrade at a rally, he famously told his colonial judges: 'The path of youth can only be the revolutionary path!' Executed on November 21, 1931 at age 17, his remains were recovered and returned to Thach Ha in 2010.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Người đoàn viên Thanh niên Cộng sản đầu tiên với câu nói bất hủ ở tuổi 17",
        "Khuôn viên hơn 5 ha tại xã Việt Tiến (Thạch Hà) gồm Đền thờ, Tượng đài và Nhà trưng bày",
        "Hài cốt được tìm thấy tại TP.HCM và an táng trang trọng tại quê nhà năm 2010",
        "'Địa chỉ đỏ' truyền thống tiêu biểu của tuổi trẻ Việt Nam tại Hà Tĩnh",
      ],
      en: [
        "Honors Vietnam's first Communist Youth Union member, martyred at age 17",
        "Over five hectares in Thach Ha featuring shrine, statue plaza, and museum",
        "Remains repatriated from Ho Chi Minh City to his hometown in 2010",
        "Inspiring national landmark for youth education and remembrance",
      ],
    },
  },
  "hoang-xuan-han-duc-tho": {
    summary: {
      vi: "Giáo sư Hoàng Xuân Hãn (1908–1996) quê làng Yên Hồ (Đức Thọ) — nhà toán học, sử học, ngôn ngữ học lỗi lạc, tác giả bộ 'Danh từ khoa học' và người soạn Chương trình Trung học Việt Nam đầu tiên.",
      en: "Professor Hoang Xuan Han (1908–1996) of Yen Ho Village (Duc Tho) — polymath mathematician, historian, linguist, author of Vietnam's foundational 'Scientific Vocabulary' and architect of the first Vietnamese high school curriculum.",
    },
    description: {
      vi: [
        "Di sản văn hóa và khu tưởng niệm Giáo sư Hoàng Xuân Hãn gắn liền với quê hương làng cổ Yên Hồ (thị trấn Đức Thọ - xã Yên Hồ, huyện Đức Thọ, Hà Tĩnh), vùng đất ven sông La nổi tiếng với truyền thống 'Đông Thái, Yên Hồ' hiếu học bậc nhất miền Trung. Bối cảnh đồng quê rợp bóng tre xanh và sông nước hiền hòa nơi đây đã nuôi dưỡng tâm hồn, cốt cách học giả lớn suốt cả cuộc đời ông.",
        "Tại quê hương Đức Thọ, nhà thờ dòng họ Hoàng và góc trưng bày tư liệu về cuộc đời Giáo sư lưu giữ nhiều bản thảo, tác phẩm nghiên cứu kinh điển và kỷ vật gắn liền với hành trình phụng sự văn hóa dân tộc dù ông sinh sống, nghiên cứu lâu năm tại Pháp.",
        "Tài năng toàn diện của Giáo sư trải rộng từ khoa học tự nhiên (toán học, cơ học) đến khoa học xã hội - nhân văn (sử học, văn học cổ chữ Nôm, lịch pháp cổ Việt Nam), góp phần khẳng định bản sắc và sức sống của tiếng Việt hiện đại trong giảng dạy đại học và phổ thông.",
      ].join("\n\n"),
      en: [
        "The legacy of Professor Hoang Xuan Han is rooted in ancient Yen Ho Village beside the La River in Duc Tho District—celebrated alongside neighboring Dong Thai as one of Central Vietnam's finest cradles of scholarship.",
        "Family memorial halls and local archival collections in Duc Tho preserve manuscripts, classic monographs, and memorabilia honoring a lifelong cultural patriot whose scholarly devotion bridged Vietnam and France.",
        "Spanning mathematics and mechanics to medieval history, Nom literature, and traditional lunisolar calendars, his work laid essential foundations for modern Vietnamese academic expression.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Hoàng Xuân Hãn (1908–1996) sinh tại xã Yên Hồ, huyện Đức Thọ, đỗ đầu tú tài toán rồi du học tại Pháp, tốt nghiệp Trường Bách khoa Paris (École Polytechnique), Trường Cầu đường Quốc gia và nhận bằng Thạc sĩ Toán học tại Đại học Sorbonne. Trở về nước năm 1936, ông dạy học tại Trường Bưởi - Hà Nội và biên soạn cuốn 'Danh từ khoa học' (1942) quy tụ hơn 6.000 thuật ngữ khoa học tiếng Việt lần đầu tiên được hệ thống hóa.",
        "Năm 1945, khi làm Bộ trưởng Bộ Giáo dục và Mỹ thuật, chỉ trong hơn hai tháng ông đã chủ trì soạn thảo và ban hành Chương trình Trung học Việt Nam đầu tiên giảng dạy hoàn toàn bằng tiếng Việt — công trình có giá trị lịch sử lâu dài cho nền giáo dục độc lập. Về sau sang Pháp định cư nghiên cứu, ông tiếp tục hoàn thành nhiều bộ sách đồ sộ như 'Lý Thường Kiệt', 'La Sơn Phu Tử', 'Chinh Phụ Ngâm bị khảo' và được truy tặng Giải thưởng Hồ Chí Minh năm 2000.",
      ].join("\n\n"),
      en: [
        "Born in 1908 in Yen Ho, Duc Tho, Hoang Xuan Han trained at France's École Polytechnique and earned his master's in mathematics at the Sorbonne before returning to teach in Hanoi in 1936. His 1942 dictionary 'Danh tu khoa hoc' systematically coined more than 6,000 Vietnamese scientific terms.",
        "As Minister of Education in 1945, he swiftly drafted Vietnam's first Vietnamese-medium high school curriculum. Later based in Paris, he authored definitive historical studies including 'Ly Thuong Kiet' and 'La Son Phu Tu', receiving the posthumous Ho Chi Minh Prize in 2000.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Tốt nghiệp Trường Bách khoa Paris, tác giả bộ sách 'Danh từ khoa học' (1942) khai mở giáo dục tiếng Việt",
        "Chủ trì biên soạn Chương trình Trung học hoàn toàn bằng tiếng Việt đầu tiên năm 1945",
        "Tác giả nhiều công trình sử học - văn học kinh điển: 'Lý Thường Kiệt', 'La Sơn Phu Tử'",
        "Được truy tặng Giải thưởng Hồ Chí Minh về Khoa học & Công nghệ năm 2000",
      ],
      en: [
        "Polytechnique-trained mathematician who pioneered Vietnamese scientific terminology (1942)",
        "Created the nation's first Vietnamese-language secondary school curriculum in 1945",
        "Authored landmark historical and literary monographs on Ly Thuong Kiet and Nguyen Thiep",
        "Posthumously awarded the prestigious Ho Chi Minh Prize in 2000",
      ],
    },
  },
  "nguyen-dong-chi-can-loc": {
    summary: {
      vi: "Giáo sư Nguyễn Đổng Chi (1915–1984) quê làng Ích Hậu (Lộc Hà) — cây đại thụ hàng đầu của ngành nghiên cứu văn hóa dân gian, văn học sử và Hán Nôm Việt Nam, tác giả bộ 'Kho tàng truyện cổ tích Việt Nam'.",
      en: "Professor Nguyen Dong Chi (1915–1984) of Ich Hau Village (Loc Ha) — pioneering scholar of Vietnamese folklore, literary history, and Han-Nom studies, famed for compiling 'Treasury of Vietnamese Folktales'.",
    },
    description: {
      vi: [
        "Khu lưu niệm Giáo sư Nguyễn Đổng Chi tọa lạc tại quê hương làng Ích Hậu, xã Ích Hậu, huyện Lộc Hà (trước đây thuộc huyện Can Lộc), tỉnh Hà Tĩnh — vùng quê cổ kính giàu truyền thống văn hóa nằm giữa vùng sông Hồng Lĩnh và cửa biển Cửa Sót. Khu lưu niệm giữ nét bình dị của ngôi nhà truyền thống, vườn cây rợp bóng mát và tủ sách trưng bày công trình nghiên cứu trọn đời của ông.",
        "Di sản học thuật của Giáo sư Nguyễn Đổng Chi đặc biệt đồ sộ ở nhiều lĩnh vực: văn học dân gian, dân ca Ví Giặm Nghệ Tĩnh, sử học và Hán Nôm, là nguồn tài liệu gốc không thể thiếu đối với bất kỳ ai nghiên cứu bản sắc văn hóa dân tộc.",
        "Nơi đây còn là điểm kết nối sinh động để thế hệ trẻ tìm hiểu phương pháp điền dã, sưu tầm văn hóa dân gian mà ông đã dày công thực hiện qua hàng chục năm trên khắp mọi miền đất nước.",
      ].join("\n\n"),
      en: [
        "The Memorial Site of Professor Nguyen Dong Chi stands in his native Ich Hau Village, Loc Ha District, Ha Tinh Province—an ancient rural commune between the Hong Linh ridges and Cua Sot coast.",
        "Set amid quiet family courtyards and shaded village greenery, the memorial honors a lifetime devoted to Vietnamese folklore, Nghe-Tinh Vi Giam folk songs, literary history, and Han-Nom philology.",
        "Visitors and scholars find here a deeply inspiring tribute to systematic fieldwork and preservation of Vietnam's oral and written cultural treasures.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Nguyễn Đổng Chi (1915–1984) xuất thân trong gia đình Nho học yêu nước tại làng Ích Hậu (thân phụ là chí sĩ Nguyễn Hiệt Chi tham gia Duy Tân). Từ những năm 1940, ông đã ghi dấu ấn với tác phẩm 'Việt Nam cổ văn học sử' và sau Cách mạng tháng Tám trở thành nhà nghiên cứu chủ chốt tại Ban Sử - Địa, Viện Sử học rồi Trưởng ban Hán Nôm, Quyền Viện trưởng Viện Nghiên cứu Hán Nôm.",
        "Tên tuổi của ông gắn liền với công trình đồ sộ gồm 5 tập 'Kho tàng truyện cổ tích Việt Nam' (hơn 200 truyện cùng hệ thống khảo dị khoa học), 'Hát dặm Nghệ Tĩnh', 'Lược khảo về thần thoại Việt Nam' và 'Địa chí văn hóa dân gian Nghệ Tĩnh'. Ông được Nhà nước truy tặng Giải thưởng Hồ Chí Minh đợt I (năm 1996) về Khoa học Xã hội và Nhân văn.",
      ].join("\n\n"),
      en: [
        "Born in 1915 in Ich Hau Village to a patriotic scholarly family, Nguyen Dong Chi authored the landmark 'History of Ancient Vietnamese Literature' by 1942 and later served as Acting Director of the Institute of Han-Nom Studies.",
        "His monumental five-volume 'Treasury of Vietnamese Folktales' alongside pioneering books on Vietnamese mythology and Nghe-Tinh Vi Giam folk songs earned him the inaugural Ho Chi Minh Prize in Social Sciences and Humanities in 1996.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Quê hương làng văn hóa Ích Hậu (Lộc Hà) với khu lưu niệm trang nghiêm giàu tư liệu",
        "Tác giả bộ sách kinh điển 'Kho tàng truyện cổ tích Việt Nam' (5 tập)",
        "Có công sưu tầm, khảo cứu sâu sắc Dân ca Ví, Giặm Nghệ Tĩnh và di sản Hán Nôm",
        "Được truy tặng Giải thưởng Hồ Chí Minh đợt I (năm 1996)",
      ],
      en: [
        "Ancestral memorial in historic Ich Hau Village, Loc Ha District",
        "Author of the landmark five-volume Treasury of Vietnamese Folktales",
        "Pioneered foundational scholarship on Nghe-Tinh Vi Giam folk songs",
        "Awarded the inaugural Ho Chi Minh Prize in 1996",
      ],
    },
  },
  "den-ba-hai": {
    summary: {
      vi: "Đền thờ Chế Thắng phu nhân Nguyễn Thị Bích Châu (Đền Bà Hải) bên cửa biển Kỳ Ninh, thị xã Kỳ Anh — ngôi đền cổ thời Trần nổi tiếng linh thiêng gắn với bản 'Kê minh thập sách' dâng vua.",
      en: "Ba Hai Temple by Ky Ninh Estuary in Ky Anh Town honoring Che Thang Phu Nhan Nguyen Thi Bich Chau — the wise 14th-century Tran royal consort famed for her ten-point statecraft memorial.",
    },
    description: {
      vi: [
        "Đền Bà Hải (còn gọi là Đền Hải Khẩu hay Đền thờ Chế Thắng phu nhân) tọa lạc trên cồn cát cao ráo ngay sát cửa biển thôn Hải Khẩu, xã Kỳ Ninh, thị xã Kỳ Anh, tỉnh Hà Tĩnh. Ngôi đền mang thế địa linh hiếm thấy: lưng tựa vào dãy núi Ô Tôn vững chãi, mặt hướng thẳng ra vùng cửa biển sóng vỗ quanh năm.",
        "Kiến trúc đền mang đậm phong cách nghệ thuật truyền thống thời Lê - Nguyễn, bao gồm hệ thống cổng tam quan, miếu quan tả, gác chuông và ba tòa Hạ điện - Trung điện - Thượng điện nối liền theo hình chữ 'Công', với nhiều mảng chạm trổ gỗ đá hình tứ linh (long, ly, quy, phượng) vô cùng tinh xảo.",
        "Không gian linh thiêng bên tiếng sóng biển và những rặng phi lao xanh ngắt biến Đền Bà Hải thành điểm hành hương tâm linh đặc sắc, đặc biệt sôi động trong lễ hội giỗ chính ngày 11–12 tháng Giêng âm lịch hằng năm.",
      ].join("\n\n"),
      en: [
        "Ba Hai Temple (Hai Khau Temple) stands atop high coastal sands overlooking the sea at Hai Khau Village, Ky Ninh Commune, Ky Anh Town. Backed by Mount O Ton and facing the East Sea estuary, the shrine enjoys serene coastal breezes year-round.",
        "Its traditional Le–Nguyen architecture follows a classic 'Cong'-shaped ground plan uniting ceremonial triple gates, bell tower, and three sequential sanctuaries adorned with finely carved dragons and phoenixes.",
        "Each year on the 11th and 12th days of the first lunar month, tens of thousands gather here for vibrant coastal rituals and prayers for safe voyages.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Đền thờ bà Nguyễn Thị Bích Châu (hiệu Phù Dung), con gái đại thần triều Trần ở Hải Hậu (Nam Định), năm 1373 được tuyển vào cung làm cung phi vua Trần Duệ Tông. Không chỉ tài sắc vẹn toàn, bà từng dâng lên nhà vua bản sớ 'Kê minh thập sách' gồm 10 kế sách giữ nước, thương dân, chỉnh đốn triều chính được sử sách đánh giá rất cao.",
        "Năm 1377, khi vua Trần Duệ Tông thân chinh đi đánh Chiêm Thành qua vùng cửa biển Kỳ Anh, bà xin theo hộ giá. Khi bão lớn và chiến sự xảy ra khiến nhà vua tử trận, bà đã anh dũng hy sinh tiết nghĩa; thi hài trôi dạt vào cửa biển Hải Khẩu và được nhân dân lập miếu thờ. Vua Lê Thánh Tông từng tặng danh hiệu 'Nữ trung hào kiệt' và sắc phong Chế Thắng phu nhân. Năm 1991, đền được xếp hạng Di tích Lịch sử - Văn hóa cấp Quốc gia.",
      ].join("\n\n"),
      en: [
        "The temple honors Nguyen Thi Bich Chau, appointed royal consort to Emperor Tran Due Tong in 1373. Renowned for wisdom as well as grace, she presented the throne with 'Ke Minh Thap Sach'—ten lucid reforms for good governance and defense.",
        "Accompanying the king's southern campaign in 1377, she perished off Ky Anh's coast after the king fell in battle, and locals buried her and built this sanctuary. Later honored by Emperor Le Thanh Tong as a 'Heroic Woman among Women', the temple became a National Relic in 1991.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Ngôi đền cổ linh thiêng bên cửa biển Kỳ Ninh, lưng tựa núi Ô Tôn hướng Biển Đông",
        "Thờ Chế Thắng phu nhân Nguyễn Thị Bích Châu — tác giả bản 'Kê minh thập sách' dâng vua Trần",
        "Được vua Lê Thánh Tông ban tặng 4 chữ vàng 'Nữ trung hào kiệt'",
        "Di tích Quốc gia (xếp hạng 1991), đại lễ chính diễn ra vào ngày 11–12 tháng Giêng âm lịch",
      ],
      en: [
        "Sacred coastal sanctuary backed by Mount O Ton facing Ky Ninh Estuary",
        "Honors Consort Nguyen Thi Bich Chau, author of the ten-point 'Ke Minh' statecraft petition",
        "Praised by Emperor Le Thanh Tong as a 'Heroic Woman among Women'",
        "National Relic since 1991; major annual festival on the 11th–12th of the first lunar month",
      ],
    },
  },
  "den-nha-ba": {
    summary: {
      vi: "Ngôi đền cổ hơn 500 năm tuổi tại xã Ân Phú, huyện Vũ Quang, thờ bà Lê Thị Ngọc Điệp (chị ruột Hoàng hậu Ngô Thị Ngọc Giao) cùng Binh bộ Thượng thư Lê Ngọc Xán và lưu giữ 34 đạo sắc phong cổ.",
      en: "A more-than-500-year-old historic temple in An Phu Commune, Vu Quang District honoring Lady Le Thi Ngoc Diep and Minister Le Ngoc Xan, preserving 34 royal feudal edicts.",
    },
    description: {
      vi: [
        "Đền Nhà Bà (còn gọi thân thuộc là Đền Vại) tọa lạc dưới chân dãy núi xanh mướt thuộc xã Ân Phú, huyện Vũ Quang, tỉnh Hà Tĩnh. Không gian ngôi đền tách biệt giữa khung cảnh thôn quê miền núi thanh bình, bao quanh bởi những tán cây cổ thụ lâu năm tạo cảm giác u tịch và trang nghiêm.",
        "Kiến trúc ngôi đền giữ nét truyền thống của vùng trung du Vũ Quang với khuôn viên thờ tự nhiều ban công thần, danh nhân và các vị sơn thần hộ trì cho xóm làng yên ổn, mùa màng bội thu.",
        "Đặc biệt, Đền Vại hiện còn bảo tồn được kho báu tư liệu quý giá gồm **34 đạo sắc phong** qua nhiều triều đại phong kiến cùng các đồ tế tự cổ, là tâm điểm sinh hoạt văn hóa tâm linh trong Lễ hội Đền Vại ngày 12 tháng 2 âm lịch hằng năm.",
      ].join("\n\n"),
      en: [
        "Den Nha Ba (commonly known as Den Vai) sits beside lush foothills in An Phu Commune, Vu Quang District. Surrounded by ancient shade trees in a quiet valley setting, the sanctuary conveys timeless tranquility and reverence.",
        "Its traditional midland shrine halls encompass altars dedicated both to founding patron spirits and celebrated local benefactors and scholars.",
        "Remarkably, the temple safeguards **34 imperial royal edicts** alongside historical ceremonial artifacts, drawing communities together each year for the traditional festival on the 12th day of the second lunar month.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Theo ngọc phả lưu truyền, Đền Nhà Bà hình thành từ cuối thế kỷ XV - đầu thế kỷ XVI. Nhân vật thờ chính ban đầu là bà Lê Thị Ngọc Điệp (tức Ngô Thị Quận Quân — chị ruột của Thái hậu Ngô Thị Ngọc Giao, thân mẫu vua Lê Thánh Tông) và phu quân là Bình bộ Thượng thư Lê Ngọc Xán (gốc họ Cù, được vua Lê ban quốc tính và gia phong công thần).",
        "Trải qua hàng trăm năm, ngôi đền được nhân dân các dòng họ ở Vũ Quang trùng tu và phối thờ thêm nhiều vị thần linh, danh nhân địa phương (trong đó có cả nhà thơ - Bộ trưởng Cù Huy Cận ở thời hiện đại). Năm 2009, Đền Nhà Bà (Đền Vại) được UBND tỉnh Hà Tĩnh xếp hạng Di tích Lịch sử - Văn hóa cấp tỉnh.",
      ].join("\n\n"),
      en: [
        "Tracing back to the late 15th or early 16th century, the shrine originally honored Lady Le Thi Ngoc Diep (elder sister of Queen Mother Ngo Thi Ngoc Giao) and her husband Le Ngoc Xan, Minister of War granted the royal Le surname.",
        "Over centuries, local clans expanded the sanctuary to venerate regional guardian deities and notable figures of An Phu and Vu Quang. It was designated a Provincial Historic-Cultural Relic in 2009.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Ngôi đền cổ từ thế kỷ XV–XVI gắn liền với vùng đất sơn thủy xã Ân Phú (Vũ Quang)",
        "Thờ bà Lê Thị Ngọc Điệp và Binh bộ Thượng thư Lê Ngọc Xán triều Lê sơ",
        "Bảo tồn 34 đạo sắc phong phong kiến quý giá, xếp hạng Di tích cấp tỉnh năm 2009",
        "Lễ hội truyền thống Đền Vại ngày 12/2 âm lịch gắn kết cộng đồng miền núi Vũ Quang",
      ],
      en: [
        "Ancient 15th–16th century sanctuary in An Phu Commune, Vu Quang District",
        "Honors Lady Le Thi Ngoc Diep and Early Le Minister of War Le Ngoc Xan",
        "Safeguards 34 royal edicts; designated a Provincial Relic in 2009",
        "Annual traditional festival on the 12th day of the second lunar month",
      ],
    },
  },
  "kenh-nha-le": {
    summary: {
      vi: "Hệ thống đường thủy nhân tạo cổ xưa bậc nhất Việt Nam do vua Lê Hoàn khởi đào từ năm 983 qua Ninh Bình, Thanh Hóa, Nghệ An đến Đèo Ngang (Hà Tĩnh) — được ví như 'Đường mòn Hồ Chí Minh trên sông'.",
      en: "Vietnam's earliest monumental inland waterway begun in 983 under King Le Hoan linking Ninh Binh, Thanh Hoa, Nghe An, and Ha Tinh's Ngang Pass — famously called the 'Ho Chi Minh Trail on the River'.",
    },
    description: {
      vi: [
        "Kênh Nhà Lê là hệ thống kết nối các đoạn kênh đào và sông tự nhiên chạy song song bờ biển từ Ninh Bình qua Thanh Hóa, Nghệ An vào tới tận chân dãy Hoành Sơn - Kỳ Anh (Hà Tĩnh). Trên địa bàn Hà Tĩnh, tuyến kênh gắn chặt với sông Nghèn, sông Hạ Vàng, sông Rào Cái và hệ thống sông nội đồng nối thông các cửa biển.",
        "Không chỉ là tuyến vận tải đường thủy nội địa tránh sóng gió Biển Đông và chiến hạm đối phương, tuyến Kênh Nhà Lê ngày nay còn đóng vai trò quan trọng trong tiêu úng, cấp nước tưới tiêu nông nghiệp và hình thành nên bức tranh làng quê trù phú dọc đôi bờ.",
        "Nhiều đoạn kênh cổ rêu phong qua Can Lộc, Thạch Hà, Cẩm Xuyên, Kỳ Anh vẫn lưu giữ chứng tích lao động sáng tạo kỳ vĩ của cha ông suốt hơn một thiên niên kỷ dựng nước và giữ nước.",
      ].join("\n\n"),
      en: [
        "The Le Dynasty Canal links excavated channels and natural coastal rivers from Ninh Binh through Thanh Hoa and Nghe An all the way down to Ky Anh at the foot of Hoanh Son in Ha Tinh. Across Ha Tinh, it flows through the Nghen, Ha Vang, and Rao Cai waterways.",
        "Engineered as a sheltered inland corridor avoiding rough offshore seas and naval blockades, the waterway continues today to support rural irrigation, flood drainage, and quiet riverside agriculture.",
        "Surviving historic sections through Can Loc, Thach Ha, Cam Xuyen, and Ky Anh testify to over a millennium of Vietnamese hydraulic engineering.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Năm 983 dưới triều Tiền Lê, khi chuẩn bị bình định phương Nam và đảm bảo mạch máu lương thảo từ kinh đô Hoa Lư vào Hoan Châu, Vua Lê Đại Hành (Lê Hoàn) đã huy động quân dân đào con kênh lớn từ vùng đồng bằng Bắc Bộ nối sông Mã vào tới tận Đèo Ngang — ghi dấu tuyến thủy lộ quy mô đầu tiên trong quốc sử.",
        "Qua các triều đại Lý, Trần, Hậu Lê, nhà Nguyễn rồi đặc biệt trong cuộc kháng chiến chống Mỹ cứu nước (1965–1973), hàng vạn dân công Hà Tĩnh đã tiếp tục khơi thông, mở rộng lòng kênh phục vụ chuyển quân, tải lương thực, vũ khí qua tuyến lửa Khu IV, khiến nơi đây được tôn vinh là 'Đường mòn Hồ Chí Minh trên sông'.",
      ].join("\n\n"),
      en: [
        "In 983 under King Le Dai Hanh (Le Hoan), soldiers and villagers dug the first large-scale strategic inland canal connecting the Hoa Lu capital basin to Hoan Chau and Ngang Pass for safe military logistics.",
        "Successive dynasties—including the Ly, Tran, Le, and Nguyen—dredged and extended the system. During the Vietnam War (1965–1973), Ha Tinh residents kept barges moving silently along this corridor through heavy air raids, earning it the title 'Ho Chi Minh Trail on the River'.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Tuyến đường thủy chiến lược quy mô đầu tiên của Việt Nam do vua Lê Hoàn khởi đào năm 983",
        "Chảy xuyên suốt từ Ninh Bình vào tới chân Đèo Ngang - Kỳ Anh (Hà Tĩnh)",
        "Được ví như 'Đường mòn Hồ Chí Minh trên sông' trong kháng chiến chống Mỹ",
        "Kết nối chặt chẽ với sông Nghèn, phục vụ giao thông thủy và thủy lợi địa phương",
      ],
      en: [
        "Vietnam's earliest strategic inland canal system initiated by King Le Hoan in 983",
        "Connects Ninh Binh southward to Ky Anh and Ngang Pass in Ha Tinh",
        "Celebrated as the 'Ho Chi Minh Trail on the River' during wartime supply runs",
        "Links directly with the Nghen River to serve navigation and farm irrigation",
      ],
    },
  },
  "mieu-ao": {
    summary: {
      vi: "Ngôi miếu cổ bên hồ nước xanh trong giữa vùng cát trắng xã Đồng Tiến (trước là Thạch Trị, Thạch Hà), thờ Tam Lang Long Vương và nổi tiếng từng lưu giữ 131 đạo sắc phong qua các triều đại Lê - Nguyễn.",
      en: "An ancient sanctuary beside a crystal-clear pond amid white sands in Dong Tien Commune (formerly Thach Tri, Thach Ha), honoring Tam Lang Long Vuong and famed for preserving 131 royal feudal edicts.",
    },
    description: {
      vi: [
        "Miếu Ao (hay Đền Cả, Đền thờ Tam Lang Long Vương) tọa lạc trên khu đất rộng khoảng 2 ha giữa dải cồn cát trắng ven biển thuộc xã Đồng Tiến (xã Thạch Trị cũ), huyện Thạch Hà, tỉnh Hà Tĩnh. Bao quanh ngôi miếu là thảm cây cổ thụ xanh um soi bóng xuống mặt ao nước quanh năm trong vắt, không bao giờ cạn ngay cả vào mùa khô hạn nhất — tựa như một 'ốc đảo xanh' thanh mát.",
        "Kiến trúc cổ kính rêu phong của ngôi miếu hòa quyện cùng mặt hồ phẳng lặng mang lại không khí trầm mặc, mát mẻ về mùa hè và ấm áp khi đông sang, gắn bó sâu sắc với tín ngưỡng thờ thủy thần cầu mưa thuận gió hòa của cư dân nông nghiệp vùng biển ngang Thạch Hà.",
        "Hằng năm vào dịp rằm tháng Giêng và các kỳ lễ Kỳ phúc lục ngoạt, người dân Đồng Tiến cùng du khách thập phương nô nức về Miếu Ao dâng hương, chiêm bái và cầu cho xóm làng bình an, mùa màng bội thu.",
      ].join("\n\n"),
      en: [
        "Mieu Ao (also called Den Ca or the Shrine of Tam Lang Long Vuong) stands on two hectares amid coastal white sands in Dong Tien Commune (formerly Thach Tri), Thach Ha District. Lush ancient trees shade a spring-fed pond whose water stays clear year-round, turning the compound into a tranquil green oasis.",
        "Its weathered traditional architecture beside the still pond fosters a deeply serene atmosphere, central to coastal villagers' traditional reverence for water spirits ensuring favorable rains and harvests.",
        "During the first full moon of the lunar year and traditional seasonal peace festivals, locals and visitors gather at Mieu Ao for incense offerings and community celebrations.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Ngôi miếu được ghi chép trong nhiều thư tịch cổ như An Tĩnh cổ lục và Nghệ An phong thổ ký. Theo truyền tích dân gian, khi vua Lê Thánh Tông trên đường nam chinh qua vùng biển này từng gặp gió lặng khiến đoàn thuyền dừng lại; sau khi nhà vua làm lễ cầu khấn tại nơi thờ Tam Lang Long Vương thì gió thuận nổi lên giúp hạm đội vượt sóng an toàn, từ đó nhà vua ban sắc phong tôn vinh.",
        "Điểm đặc biệt hiếm có trong lịch sử bảo tồn di sản ở Hà Tĩnh là cụm di tích Miếu Ao - Thạch Trị được ghi nhận lưu giữ số lượng đạo sắc phong cực lớn lên tới **131 đạo sắc phong** từ thời Lê Trung hưng (Chính Hòa, Cảnh Hưng), Tây Sơn đến các đời vua Minh Mạng, Thiệu Trị, Tự Đức, Khải Định nhà Nguyễn.",
      ].join("\n\n"),
      en: [
        "Mentioned in classic chronicles including 'An Tinh Co Luc', the temple features a well-known royal legend recounting Emperor Le Thanh Tong praying here for favorable winds during a coastal expedition before bestowing official honors.",
        "Exceptionally among provincial heritage sites, the Mieu Ao - Thach Tri sanctuary cluster is renowned for safeguarding **131 imperial edicts** spanning the Later Le, Tay Son, and Nguyen dynasties.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Vị trí 'ốc đảo xanh' rộng 2 ha giữa bãi cát trắng bên hồ nước trong vắt tại Đồng Tiến (Thạch Hà)",
        "Từng lưu giữ số lượng sắc phong kỷ lục tới 131 đạo qua các triều đại Lê - Tây Sơn - Nguyễn",
        "Thờ Tam Lang Long Vương gắn với tín ngưỡng cầu mưa thuận gió hòa vùng biển ngang",
        "Điểm sinh hoạt văn hóa tâm linh và lễ hội Kỳ phúc đặc sắc của địa phương",
      ],
      en: [
        "A lush 2-hectare green oasis beside a clear perennial pond in Thach Ha",
        "Famous for preserving a remarkable collection of 131 royal feudal edicts",
        "Honors guardian water deity Tam Lang Long Vuong of coastal agricultural traditions",
        "Vibrant venue for annual lunar New Year and seasonal peace festivals",
      ],
    },
  },
  "mieu-tram-lam": {
    summary: {
      vi: "Ngôi đền cổ linh thiêng tại xã Phú Gia (Hương Khê), gắn liền với huyền tích vua Hàm Nghi dừng chân năm 1885 ban sắc phong cùng hai tượng voi vàng trong phong trào Cần Vương.",
      en: "An ancient sacred sanctuary in Phu Gia Commune (Huong Khe), famous for Emperor Ham Nghi's 1885 stay during the Can Vuong uprising and his royal gifts including two golden elephants.",
    },
    description: {
      vi: [
        "Miếu Trầm Lâm (thường gọi là Đền Trầm Lâm hoặc Miếu Trăm Năm) tọa lạc tại thôn Phú Thành, xã Phú Gia, huyện Hương Khê, tỉnh Hà Tĩnh, nằm trong cụm di tích Thành Sơn Phòng - Đền Công Đồng - Đền Trầm Lâm giữa vùng thung lũng núi rừng Trường Sơn xanh thẳm.",
        "Ngôi đền được dựng theo lối nhà gỗ truyền thống quay hướng Nam với cổng tam quan, tường bao cổ kính, hệ thống chuông đồng, trống lớn và đặc biệt là 'giếng thần' hình bán nguyệt ngay phía trước sân đền tương truyền nước không bao giờ cạn.",
        "Đền Trầm Lâm không chỉ là nơi bảo tồn nhiều báu vật triều Nguyễn mà còn lưu giữ ký ức cách mạng vẻ vang, thu hút đông đảo du khách về tìm hiểu lịch sử căn cứ địa Cần Vương vùng rừng núi Hương Khê.",
      ].join("\n\n"),
      en: [
        "Tram Lam Temple (Mieu Tram Lam) stands in Phu Thanh Village, Phu Gia Commune, Huong Khe District, forming part of the historic Son Phong Citadel heritage cluster nestled deep among forested valleys.",
        "Built in traditional south-facing timber style with a triple entrance gate, ancient bronze bell, and ceremonial drum, the temple courtyard is especially known for its crescent-shaped 'sacred well' said never to run dry.",
        "Blending imperial relics with 20th-century revolutionary history, the shrine draws visitors tracing the mountain trail of the Can Vuong resistance.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Ghi chép trong Đại Nam nhất thống chí cho thấy đền có từ lâu đời và nổi tiếng linh ứng. Bước ngoặt lịch sử gắn với ngôi đền diễn ra vào mùa thu năm 1885, khi kinh thành Huế thất thủ, Tôn Thất Thuyết phò tá vua Hàm Nghi vượt núi rừng ra Hương Khê lập căn cứ Thành Sơn Phòng và xuống Chiếu Cần Vương. Trong đêm nghỉ lại đền Trầm Lâm, tương truyền nhà vua được Thánh Mẫu báo mộng cảnh báo quân Pháp phục kích để kịp thời dời quân an toàn.",
        "Cảm kích ân đức thần linh, vua Hàm Nghi liền ban sắc phong cùng nhiều báu vật quý cho đền, tiêu biểu là **hai con voi bằng vàng** (nặng 27 đồng cân và 17 đồng cân) được dân làng Phú Gia truyền đời gìn giữ nguyên vẹn qua hơn một thế kỷ. Thời kỳ 1930–1931 và kháng chiến chống Mỹ, đền còn là cơ sở hội họp cách mạng và điểm cất giữ quân lương, đã được xếp hạng Di tích Lịch sử - Văn hóa cấp Quốc gia.",
      ].join("\n\n"),
      en: [
        "Recorded in 'Dai Nam Nhat Thong Chi', the sanctuary gained lasting national fame in late 1885 when Emperor Ham Nghi and regent Ton That Thuyet stopped here while establishing the nearby Son Phong fortress for the Can Vuong movement. Guided by a protective dream, the young king escaped an ambush and rewarded the shrine.",
        "His royal offerings—highlighted by two solid gold elephants carefully guarded by Phu Gia villagers for generations—survive as treasured heirlooms alongside the shrine's later service as a 1930–1931 and wartime revolutionary base. The temple holds National Historic-Cultural Relic status.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Nằm trong quần thể Thành Sơn Phòng - Đền Công Đồng - Đền Trầm Lâm tại Phú Gia, Hương Khê",
        "Gắn với huyền tích vua Hàm Nghi ban sắc phong và hai báu vật voi vàng năm 1885",
        "Giếng nước bán nguyệt trước sân đền gắn với truyền thuyết dân gian độc đáo",
        "Di tích Lịch sử - Văn hóa cấp Quốc gia từng là cơ sở cách mạng 1930–1931",
      ],
      en: [
        "Part of the historic Son Phong – Tram Lam complex in Phu Gia, Huong Khe",
        "Linked to Emperor Ham Nghi's 1885 Can Vuong stay and two royal golden elephant gifts",
        "Features an iconic crescent-shaped courtyard well steeped in local lore",
        "National Relic that also served as a 1930–1931 revolutionary meeting site",
      ],
    },
  },
  "chua-tuong-son": {
    summary: {
      vi: "Ngôi cổ tự thời Lê tại xã Sơn Giang (Hương Sơn) do Đại danh y Hải Thượng Lãn Ông Lê Hữu Trác gắn bó xây dựng, tọa lạc dưới chân núi Voi bên dòng sông Ngàn Phố và khe suối Đại Huệ.",
      en: "An ancient Le-era Buddhist monastery in Son Giang Commune (Huong Son) built and cherished by Great Physician Le Huu Trac at the foot of Elephant Mountain beside the Ngan Pho River.",
    },
    description: {
      vi: [
        "Chùa Tượng Sơn (còn gọi dân gian là chùa Ầm Ầm) tọa lạc trên khu đất rộng khoảng 1,5 ha tại thôn 1, xã Sơn Giang, huyện Hương Sơn, tỉnh Hà Tĩnh. Ngôi chùa sở hữu thế phong thủy tuyệt đẹp: phía sau tựa dãy núi Voi trùng điệp (nên gọi Tượng Sơn), phía trước hướng ra dòng sông Ngàn Phố êm đềm, còn bên cạnh có khe suối bắt nguồn từ dãy Đại Huệ chảy qua ghềnh đá rộn rã ngày đêm.",
        "Không gian chùa chia thành các hạng mục cổ kính: Chùa Thượng (Chính điện) thờ Phật Thích Ca cùng ban thờ thân mẫu Bùi Thị Thưởng và tổ tiên hai họ Bùi - Lê Hữu; Nhà Tổ tôn trí tượng Tổ Đạt Ma và pho Bồ Tát Chuẩn Đề 18 tay; cùng Chùa Hạ (Lầu chuông) kiến trúc tám mái chạm khắc tứ linh tinh xảo.",
        "Tách biệt với khu dân cư đông đúc dưới tán cổ thụ xanh mát, Chùa Tượng Sơn vừa là nơi lễ Phật thanh tịnh vừa là điểm hành hương giàu ý nghĩa dành cho các thế hệ thầy thuốc tìm về dấu chân Hải Thượng Lãn Ông.",
      ].join("\n\n"),
      en: [
        "Tuong Son Pagoda (popularly called Am Am Pagoda) occupies 1.5 peaceful hectares in Son Giang Commune, Huong Son District. Backed by the Elephant Mountain ridge (Tuong Son) and facing the tranquil Ngan Pho River, it borders a mountain cascade tumbling noisily over rocks from the Dai Hue range.",
        "Its serene compound comprises the Upper Sanctuary honoring Shakyamuni Buddha alongside shrines to Le Huu Trac's mother Bui Thi Thuong and the Bui–Le Huu clans, an Ancestral Hall housing an 18-armed Cundi Bodhisattva statue, and an intricately carved eight-roofed Bell Pavilion.",
        "Set apart amid shady groves, the monastery remains both a quiet retreat and a pilgrimage site closely tied to Vietnamese medical heritage.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Chùa Tượng Sơn được khởi dựng vào thời Hậu Lê (đời vua Lê Dụ Tông, đầu thế kỷ XVIII) gắn liền với dòng họ ngoại họ Bùi của Đại danh y Lê Hữu Trác. Khi rời chốn quan trường về quê mẹ ở Hương Sơn ẩn cư, chính ông đã mở rộng, tôn tạo ngôi chùa để thờ Phật và phụng tự tổ tiên hai họ Bùi - Lê Hữu.",
        "Trong những năm tháng sống tại đây, Hải Thượng Lãn Ông thường lấy am nhỏ bên chùa làm nơi bốc thuốc chữa bệnh cứu người, đàm đạo y lý cùng học trò và dành tâm huyết biên soạn nhiều phần quan trọng trong bộ 'Hải Thượng Y Tông Tâm Lĩnh'. Công trình đã được xếp hạng Di tích Lịch sử - Văn hóa cấp Quốc gia.",
      ].join("\n\n"),
      en: [
        "Constructed during the 18th-century Later Le reign of Emperor Le Du Tong by the maternal Bui family of Great Physician Le Huu Trac, the monastery was later restored and expanded by the physician himself upon settling in Huong Son.",
        "Over many years there, Le Huu Trac operated a charitable clinic beside the temple, mentored medical disciples, and drafted portions of his masterpiece 'Hai Thuong Y Tong Tam Linh'. Today the pagoda holds National Historic-Cultural Relic status.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Ngôi cổ tự do Hải Thượng Lãn Ông Lê Hữu Trác tôn tạo và lưu dấu bốc thuốc cứu người",
        "Địa thế lưng tựa núi Voi, mặt hướng sông Ngàn Phố và khe suối Đại Huệ nước reo quanh năm",
        "Kiến trúc Chùa Thượng, Nhà Tổ và Lầu chuông tám mái chạm khắc tứ linh độc đáo",
        "Di tích Lịch sử - Văn hóa cấp Quốc gia nổi tiếng tại xã Sơn Giang, Hương Sơn",
      ],
      en: [
        "Historic pagoda developed by Great Physician Le Huu Trac as a sanctuary and clinic",
        "Backed by Elephant Mountain facing the Ngan Pho River and rushing mountain streams",
        "Features an ornate eight-roofed Bell Pavilion and rare 18-armed Bodhisattva sculpture",
        "National Historic-Cultural Relic in Son Giang Commune, Huong Son",
      ],
    },
  },
  "dang-tat": {
    district: "Can Lộc",
    era: "1357 – 1409 (Thời Hậu Trần)",
    address: {
      vi: "Xã Tùng Lộc, huyện Can Lộc, tỉnh Hà Tĩnh",
      en: "Tung Loc Commune, Can Loc District, Ha Tinh Province",
    },
    summary: {
      vi: "Quốc công Đặng Tất (1357–1409) quê Tùng Lộc (Can Lộc) — bậc danh tướng kiệt xuất cùng con trai Đặng Dung lãnh đạo nhà Hậu Trần đánh thắng trận Bô Cô vang dội chống quân Minh.",
      en: "Duke Dang Tat (1357–1409) of Tung Loc (Can Loc) — towering Later Tran general who alongside his son Dang Dung led landmark victories against Ming invaders, notably the Battle of Bo Co.",
    },
    description: {
      vi: [
        "Di tích Đền thờ hai cha con danh tướng Đặng Tất và Đặng Dung tọa lạc tại làng Tả Hạ, xã Tùng Lộc, huyện Can Lộc, tỉnh Hà Tĩnh. Nằm giữa đồng quê thanh bình dưới bóng cây xanh mát của vùng đất Can Lộc giàu truyền thống, ngôi đền mang kiến trúc gỗ cổ truyền uy nghiêm, giản dị mà đầy hào khí.",
        "Bên trong khu di tích lưu giữ bài vị, sắc phong và bản khắc bài thơ 'Cảm hoài' (Thuật hoài) bất hủ của con trai ông là Đặng Dung — tác phẩm kết tinh nỗi niềm ưu thời mẫn thế và khát vọng phò vua cứu nước của cha con họ Đặng.",
        "Trải qua đợt trùng tu lớn vào năm 2018 với sự chung tay của ngành văn hóa tỉnh Hà Tĩnh và con cháu dòng họ Đặng Việt Nam, ngôi đền đã trở thành địa chỉ đỏ khang trang giáo dục lòng yêu nước và niềm tự hào lịch sử quê hương.",
      ].join("\n\n"),
      en: [
        "The Memorial Temple dedicated to father-and-son generals Dang Tat and Dang Dung stands in Ta Ha Village, Tung Loc Commune, Can Loc District. Set among peaceful countryside gardens, its dignified timber halls embody classical Nghe-Tinh architectural restraint and martial honor.",
        "Inside the sanctuary are preserved ancestral tablets, imperial honors, and inscribed verses of Dang Dung's immortal poem 'Cam Hoai'—echoing both generals' patriotic resolve.",
        "Extensively restored in 2018 by Ha Tinh cultural authorities and the Dang lineage, the shrine serves today as an inspiring educational heritage site.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Đặng Tất (1357–1409) sinh tại xã Phù Lưu (nay là xã Tùng Lộc, Can Lộc), từng giữ chức Châu phán Hóa Châu thời nhà Hồ. Khi giặc Minh xâm lược nước ta và ép ông làm Đại tri châu năm 1407, ông nhanh chóng quy thuận Giản Định Đế Trần Ngỗi dựng nên triều Hậu Trần, giữ chức Quốc công thống lĩnh quân đội chống giặc ngoại xâm.",
        "Tháng Chạp năm 1408, bằng tài mưu lược xuất sắc, Đặng Tất chỉ huy quân dân Đại Việt đại phá 5 vạn quân Minh do Mộc Thạnh chỉ huy trong trận Bô Cô lừng lẫy. Không may sau chiến thắng, Giản Định Đế nghe lời sàm tấu nghi kỵ nên sát hại oan ức Đặng Tất vào đầu năm 1409; con trai ông là Bình Chương sự Đặng Dung tiếp tục phò vua Trùng Quang chiến đấu kiên cường đến hơi thở cuối cùng. Đền thờ hai cha con ông được xếp hạng Di tích Quốc gia năm 1991.",
      ].join("\n\n"),
      en: [
        "Born in 1357 in today's Tung Loc Commune, Can Loc, Dang Tat briefly governed Hoa Chau before rallying to Emperor Gian Dinh in 1407 to lead the Later Tran resistance as Grand Duke and chief military commander.",
        "In December 1408, Dang Tat masterminded the decisive victory over Ming general Mu Sheng's 50,000-man army at the Battle of Bo Co. Tragically executed in early 1409 due to court slander, his patriotic mantle passed immediately to his son Dang Dung. Their Can Loc ancestral shrine became a National Relic in 1991.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Đền thờ hai cha con anh hùng Đặng Tất - Đặng Dung tại xã Tùng Lộc (Can Lộc)",
        "Chỉ huy chiến thắng vang dội đánh bại đại quân Mộc Thạnh tại trận Bô Cô (1408)",
        "Gắn liền với thiên cổ hùng thi 'Cảm hoài' của danh tướng Đặng Dung",
        "Xếp hạng Di tích Lịch sử - Văn hóa cấp Quốc gia từ năm 1991",
      ],
      en: [
        "Joint memorial shrine to heroes Dang Tat and Dang Dung in Tung Loc, Can Loc",
        "Architect of the sweeping 1408 victory over Ming general Mu Sheng at Bo Co",
        "Connected with Dang Dung's timeless patriotic poem 'Cam Hoai'",
        "Designated a National Historic-Cultural Relic in 1991",
      ],
    },
  },
  "thanh-sen": {
    district: "TP. Hà Tĩnh",
    era: "1833 (Thời vua Minh Mạng)",
    address: {
      vi: "Phường Tân Giang & Trung tâm TP. Hà Tĩnh, tỉnh Hà Tĩnh",
      en: "Tan Giang Ward & Central Ha Tinh City, Ha Tinh Province",
    },
    summary: {
      vi: "Thành cổ Hà Tĩnh (dân gian gọi Thành Sen) được triều Nguyễn xây dựng năm 1833 theo kiến trúc Vauban sau cuộc cải cách hành chính lập tỉnh Hà Tĩnh của vua Minh Mạng.",
      en: "Ancient Ha Tinh Citadel (popularly 'Thanh Sen' or Lotus Citadel), built by the Nguyen Dynasty in 1833 in star-shaped Vauban military style shortly after Emperor Minh Mang founded Ha Tinh Province.",
    },
    description: {
      vi: [
        "Thành cổ Hà Tĩnh — tên thân thuộc gắn liền với tâm thức người dân là Thành Sen — nằm ngay vùng trung tâm thành phố Hà Tĩnh ngày nay (thuộc địa bàn các phường Tân Giang, Nam Hà, Bắc Hà xưa). Trước khi xây thành, nơi đây có đầm sen rộng lớn bao quanh nên tên gọi Thành Sen ra đời vừa mang nét quân sự uy nghi vừa đậm chất thơ.",
        "Thành được thiết kế theo kiểu kiến trúc thành lũy Vauban hình vuông gồm bốn cửa (Tiền, Hậu, Tả, Hữu), có hệ thống hào nước sâu bao quanh bảo vệ cùng các dinh thự hành chính, kho vũ khí, kỳ đài ở bên trong.",
        "Ngày nay, dù phần lớn tường thành đã đổi thay cùng quá trình đô thị hóa và chiến tranh, dấu tích hào thành cổ, cổng Cửa Tiền, Cửa Hậu và không gian Công viên Thành Sen xanh mát vẫn hiện diện ngay giữa lòng đô thị, kết nối với Văn Miếu Hà Tĩnh để kể lại câu chuyện hơn 190 năm hình thành tỉnh lỵ.",
      ].join("\n\n"),
      en: [
        "Ancient Ha Tinh Citadel—affectionately known as Thanh Sen (Lotus Citadel)—stands at the historic heart of modern Ha Tinh City. Named for the lush lotus lagoons surrounding its original moats, the stronghold united defensive geometry with tranquil water scenery.",
        "Constructed on a square Vauban bastion blueprint with four cardinal gates (Front, Rear, Left, Right), the perimeter moats enclosed administrative offices, barracks, arsenals, and a central flag tower.",
        "Although time and wartime transformations reshaped the city center, surviving moat segments, historic gate landmarks, and the verdant Thanh Sen Park anchor Ha Tinh City's nearly two-century provincial heritage.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Năm 1831 (Minh Mạng thứ 12), trong cuộc cải cách hành chính toàn quốc, triều đình nhà Nguyễn tách hai phủ Đức Thọ và Hà Hoa ra khỏi trấn Nghệ An để chính thức thành lập tỉnh Hà Tĩnh. Sau thời gian đóng tạm tại thành Đại Nài, đến năm 1833, Tổng đốc Tạ Quang Cự đã chỉ huy xây dựng tỉnh thành chính thức tại xã Trung Tiết — tức Thành Sen.",
        "Ban đầu thành đắp bằng đất, đến năm 1881 dưới triều vua Tự Đức được tu bổ kiên cố hơn bằng gạch và đá ong. Trong thời kỳ phong trào Cần Vương (1885) và cao trào Cách mạng tháng Tám năm 1945, Thành Sen là tâm điểm chính trị - quân sự chứng kiến cuộc giành chính quyền thắng lợi của nhân dân Hà Tĩnh ngày 18/8/1945.",
      ].join("\n\n"),
      en: [
        "In 1831, Emperor Minh Mang carved Duc Tho and Ha Hoa prefectures out of Nghe An to establish Ha Tinh Province. After briefly quartering officials at Dai Nai, Governor-General Ta Quang Cu oversaw completion of the permanent provincial seat at Trung Tiet (Thanh Sen) in 1833.",
        "Initially built of rammed earth and later reinforced with brick and laterite under Emperor Tu Duc in 1881, the citadel witnessed key turning points from the 1885 Can Vuong movement to Ha Tinh's triumphant August Revolution uprising on August 18, 1945.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Tỉnh lỵ đầu tiên của tỉnh Hà Tĩnh được xây dựng năm 1833 dưới triều Minh Mạng",
        "Thiết kế theo kiểu thành quân sự Vauban 4 cửa Tiền - Hậu - Tả - Hữu giữa đầm sen cổ",
        "Chứng nhân lịch sử Cách mạng tháng Tám 1945 và gần hai thế kỷ đô thị Thành Sen",
        "Hiện còn dấu tích hào thành, không gian Công viên Thành Sen kết nối Văn Miếu Hà Tĩnh",
      ],
      en: [
        "Ha Tinh's historic provincial capital stronghold built in 1833 under Emperor Minh Mang",
        "Laid out in four-gate Vauban bastion architecture ringed by lotus moats",
        "Key historical witness to the August 18, 1945 uprising in Ha Tinh",
        "Preserved moat features and leafy Thanh Sen Park linked with the Temple of Literature",
      ],
    },
  },
  "cua-khau": {
    district: "Thị xã Kỳ Anh",
    era: "Danh thắng cửa biển tự nhiên",
    address: {
      vi: "Phường Hải Ninh / Vùng biển Vũng Áng, thị xã Kỳ Anh, tỉnh Hà Tĩnh",
      en: "Hai Ninh Ward / Vung Ang Coast, Ky Anh Town, Ha Tinh Province",
    },
    summary: {
      vi: "Cửa Khẩu (còn gọi Hải Khẩu hay Cửa Quyền) tại Kỳ Anh — một trong bốn cửa biển trọng yếu nhất về ngư nghiệp của Hà Tĩnh, nơi hợp lưu sông Trí và sông Quyền đổ ra vịnh Vũng Áng.",
      en: "Cua Khau (also called Hai Khau or Cua Quyen) in Ky Anh Town — one of Ha Tinh's four foremost fishing estuaries, where the Tri and Quyen rivers meet Vung Ang Bay.",
    },
    description: {
      vi: [
        "Cửa Khẩu (tên xưa là Hải Khẩu hoặc Cửa Quyền) là cửa biển lớn nằm ở phía Nam tỉnh Hà Tĩnh thuộc khu vực thị xã Kỳ Anh, kề cận vịnh Vũng Áng và Đền Bà Hải cổ kính. Đây là điểm đổ ra Biển Đông của hệ thống sông Cửa Khẩu được hợp thành từ dòng sông Trí và sông Quyền với diện tích lưu vực khoảng 510 km².",
        "Khu vực quanh cửa biển hình thành vùng đầm phá, bãi triều và thảm thực vật ngập mặn ven bờ khá đa dạng — môi trường sinh cư tự nhiên giàu nguồn lợi thủy hải sản từ hàng trăm năm nay của bà con ngư dân Kỳ Anh.",
        "Cùng với Cửa Hội, Cửa Sót và Cửa Nhượng, Cửa Khẩu hợp thành 'tứ đại cửa biển' trứ danh gắn liền với nghề đánh bắt xa bờ, chế biến nước mắm truyền thống và nhịp sống làng chài đặc trưng miền Trung.",
      ].join("\n\n"),
      en: [
        "Cua Khau (historically Hai Khau or Cua Quyen) sits on Ha Tinh's southern coast in Ky Anh Town adjacent to Vung Ang Bay and historic Ba Hai Temple. It marks the marine outlet of the Tri and Quyen river system spanning roughly 510 square kilometers.",
        "Tidal flats and coastal mangrove habitats around the estuary sustain abundant marine life and serve as traditional nursery waters for regional fisheries.",
        "Alongside Cua Hoi, Cua Sot, and Cua Nhuong, Cua Khau completes Ha Tinh's quartet of premier fishing estuaries rooted in traditional offshore sailing and seafood crafts.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Từ xa xưa trong các sách địa chí cổ, vùng Hải Khẩu - Cửa Quyền đã giữ vị trí cửa ngõ hàng hải quan trọng ở cực Nam Hoan Châu, vừa là bến đậu tránh bão của tàu thuyền trên tuyến hải hành Bắc - Nam, vừa gắn với sự kiện lịch sử thời Trần nơi bờ biển Kỳ Ninh.",
        "Trải qua hàng thế kỷ phát triển, nơi đây chứng kiến bao thế hệ ngư dân bám biển vươn khơi giữ nghề truyền thống. Hiện nay địa phương kết hợp bảo vệ hệ sinh thái cửa biển với nạo vét luồng lạch giúp tàu cá ra vào thuận lợi gắn với phát triển kinh tế biển Vũng Áng.",
      ].join("\n\n"),
      en: [
        "Cited in ancient chronicles as a vital southern maritime gateway of Hoan Chau, Hai Khau offered sheltered anchorage along north-south coastal shipping lanes and witnessed 14th-century Tran naval campaigns.",
        "Through generations, fishing communities here have preserved sea-faring traditions while modern harbor maintenance balances coastal livelihoods with the broader development of Vung Ang Bay.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Một trong bốn cửa biển ngư nghiệp trọng yếu của Hà Tĩnh (Cửa Hội, Cửa Sót, Cửa Nhượng, Cửa Khẩu)",
        "Điểm hợp lưu sông Trí và sông Quyền đổ ra vùng biển Kỳ Anh - Vũng Áng",
        "Hệ sinh thái vùng ngập mặn ven biển và làng chài truyền thống đậm nét miền Trung",
        "Gắn kết không gian văn hóa tâm linh liền kề với Đền Bà Hải (Chế Thắng phu nhân)",
      ],
      en: [
        "One of Ha Tinh's four major coastal fishing estuaries",
        "Confluence of the Tri and Quyen rivers emptying toward Vung Ang Bay",
        "Rich coastal mangrove habitats supporting longstanding fishing villages",
        "Geographically and culturally paired with nearby Ba Hai Temple",
      ],
    },
  },
  "song-la": {
    summary: {
      vi: "Dòng sông huyền thoại dài khoảng 12,5 km qua huyện Đức Thọ — hợp lưu giữa sông Ngàn Phố và sông Ngàn Sâu tại bến Tam Soa trước khi hòa vào sông Lam, nguồn cảm hứng của nhiều nhạc phẩm nổi tiếng.",
      en: "Fabled 12.5km river flowing through Duc Tho District formed at the Tam Soa confluence of the Ngan Pho and Ngan Sau rivers before joining the Lam River — celebrated in timeless Vietnamese music and poetry.",
    },
    description: {
      vi: [
        "Sông La có chiều dài tuy chỉ khoảng 12,5 km nhưng giữ vị trí độc đáo trong tâm thức văn hóa và địa lý Hà Tĩnh. Bắt đầu từ ngã ba Tam Soa — nơi dòng Ngàn Phố từ Hương Sơn và dòng Ngàn Sâu từ Hương Khê - Vũ Quang hội tụ ngay dưới chân núi Tùng Lĩnh — sông La uốn lượn mềm mại qua vùng đất học Đức Thọ trước khi đổ vào sông Cả (sông Lam) tại ngã ba Linh Cảm.",
        "Hai bên bờ sông La xanh mướt bóng tre làng, bãi bồi ngô khoai trù phú và quần tụ dày đặc các di tích danh nhân kiệt xuất như Khu di tích Cố Tổng Bí thư Trần Phú trên đồi Quần Hội, Đền thờ Nguyễn Biểu (Yên Hồ) hay làng cổ Đông Thái - quê hương Phan Đình Phùng.",
        "Làn nước trong xanh đặc trưng cùng vẻ đẹp thơ mộng của bến Tam Soa đã đi vào nhiều ca khúc bất hủ như 'Người con gái sông La' (Doãn Nho - Phương Thúy) và 'Đi mô rồi cũng nhớ về Hà Tĩnh'.",
      ].join("\n\n"),
      en: [
        "Measuring only about 12.5km in length, the La River holds an outsized place in Ha Tinh's geography and soul. Born at the Tam Soa confluence where the mountain waters of the Ngan Pho and Ngan Sau merge beneath Tung Linh hill, it glides gracefully across Duc Tho before uniting with the Lam River.",
        "Its fertile alluvial banks anchor a dense constellation of scholarly villages and monuments, including Tran Phu's hilltop memorial at Quan Hoi, Nguyen Bieu Temple in Yen Ho, and Phan Dinh Phung's native Dong Thai Village.",
        "Celebrated for extraordinarily clear emerald waters in dry seasons, the river inspired classic songs such as 'Girl of the La River' and Ha Tinh's beloved folk melodies.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Trong Đại Nam nhất thống chí thời Nguyễn, sông La được miêu tả là huyết mạch thủy văn trọng yếu nối liền miền núi Hương Sơn, Hương Khê, Vũ Quang với đồng bằng Đức Thọ và cửa biển Cửa Hội, từng tấp nập thuyền buôn ngược xuôi suốt nhiều thế kỷ.",
        "Trong cuộc kháng chiến chống Mỹ cứu nước, vùng bến Linh Cảm và ngã ba Tam Soa bên bờ sông La là điểm vượt sông anh hùng của biết bao đoàn quân, đoàn xe chi viện miền Nam, viết nên huyền thoại bất tử về ý chí kiên cường của người con gái sông La năm xưa.",
      ].join("\n\n"),
      en: [
        "Imperial chronicles such as 'Dai Nam Nhat Thong Chi' documented the La River as the central commercial artery linking upland Huong Son and Huong Khe valleys to lowland Duc Tho and the sea.",
        "During the Vietnam War, key ferry crossings at Linh Cam and Tam Soa endured heavy aerial attacks while keeping vital supply columns moving southward.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Hợp lưu của sông Ngàn Phố và sông Ngàn Sâu tại bến Tam Soa thơ mộng (Đức Thọ)",
        "Chảy qua hàng loạt vùng đất địa linh nhân kiệt: Tùng Ảnh, Yên Hồ, Đông Thái",
        "Hình ảnh nổi bật trong 'Non Hồng - Sông La' và ca khúc 'Người con gái sông La'",
        "Tuyến giao thông thủy truyền thống nối miền Tây Hà Tĩnh với hạ lưu sông Lam",
      ],
      en: [
        "Formed by the confluence of the Ngan Pho and Ngan Sau rivers at Tam Soa",
        "Flows past legendary scholarly communes Tung Anh, Yen Ho, and Dong Thai",
        "Central emblem in 'Hong Mountain – La River' heritage and classic wartime songs",
        "Historic waterway linking western uplands with the lower Lam River",
      ],
    },
  },
  "song-lam": {
    summary: {
      vi: "Một trong hai dòng sông lớn nhất Bắc Trung Bộ (còn gọi là Sông Cả hay Lam Giang), đoạn hạ lưu làm ranh giới tự nhiên hùng vĩ giữa hai tỉnh Hà Tĩnh và Nghệ An.",
      en: "One of the two grandest rivers of North-Central Vietnam (historically Lam Giang / Ca River), whose lower reaches trace the storied natural border between Ha Tinh and Nghe An.",
    },
    description: {
      vi: [
        "Sông Lam (còn gọi là sông Cả, Ngàn Cả, Nậm Khan hay Thanh Long Giang) dài hơn 500 km bắt nguồn từ cao nguyên Xiêng Khoảng (Lào), chảy qua Nghệ An rồi hợp lưu với sông La tại ngã ba Linh Cảm — đoạn hạ lưu rộng lớn ôm lấy bờ Bắc Hà Tĩnh thuộc các huyện Đức Thọ, Nghi Xuân trước khi đổ ra Biển Đông qua Cửa Hội.",
        "Dòng sông Lam chảy dưới chân dãy núi Hồng Lĩnh 99 ngọn tạo nên cặp biểu tượng văn hóa vĩnh cửu 'Non Hồng - Sông Lam' của Xứ Nghệ. Ven bờ Nam sông Lam trên đất Hà Tĩnh là nơi tọa lạc của Khu lưu niệm Đại thi hào Nguyễn Du (Tiên Điền), Đền Chợ Củi linh thiêng (Xuân Hồng) và làng cổ Uy Viễn.",
        "Không gian sông nước mênh mang với nhịp chèo đò khoan thai chính là cái nôi nuôi dưỡng biết bao làn điệu Dân ca Ví, Giặm Nghệ Tĩnh — Di sản văn hóa phi vật thể đại diện của nhân loại.",
      ].join("\n\n"),
      en: [
        "Stretching over 500km from the Xiangkhoang plateau in Laos down through Nghe An, the Lam River (also called Ca River or Lam Giang) joins Ha Tinh's La River at Linh Cam before flowing majestically past Duc Tho and Nghi Xuan toward Cua Hoi Estuary.",
        "Passing directly beneath the 99 peaks of Hong Linh Mountain, the waterway pairs with the range in the eternal regional motif 'Hong Mountain and Lam River', framing Nguyen Du's Tien Dien memorial and Cho Cui Temple on Ha Tinh's bank.",
        "Its broad waters and riverside boat landings served for centuries as the living cradle of UNESCO-listed Nghe-Tinh Vi Giam folk songs.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Tên cổ 'Lam Giang' (dòng sông xanh biếc) xuất hiện sớm trong các sử liệu cổ và văn thơ bác học Việt Nam. Nhờ phù sa màu mỡ bồi đắp qua hàng nghìn năm, hạ lưu sông Lam đã kiến tạo nên đồng bằng châu thổ trù phú và hội tụ những dòng họ khoa bảng bậc nhất miền Trung.",
        "Từ những câu hò ví đò đưa trên bến sông xưa đến bến thủy thời hiện đại, dòng sông Lam chứng kiến bao biến thiên lịch sử chống ngoại xâm cũng như nhịp phát triển du lịch sinh thái - tâm linh dọc tuyến sông Lam hôm nay.",
      ].join("\n\n"),
      en: [
        "Recorded early in classical chronicles as 'Lam Giang' (Blue River), thousands of years of fertile sediment shaped prosperous deltas and fostered generations of scholars and poets along both banks.",
        "From historic wooden ferries resonating with antiphonal river chants to contemporary cultural river cruises, the Lam River remains the enduring lifeline of Nghe-Tinh identity.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Một trong hai con sông lớn nhất Bắc Trung Bộ với chiều dài hơn 500 km",
        "Đoạn hạ lưu ôm chân núi Hồng Lĩnh tạo biểu tượng 'Non Hồng - Sông Lam' bất hủ",
        "Kết nối hàng loạt di tích Hà Tĩnh bên bờ Nam: Tiên Điền (Nguyễn Du), Đền Chợ Củi",
        "Cái nôi nuôi dưỡng Dân ca Ví, Giặm Nghệ Tĩnh được UNESCO vinh danh",
      ],
      en: [
        "One of North-Central Vietnam's two largest rivers spanning over 500km",
        "Flows beside the Hong Linh peaks as the 'Lam River – Hong Mountain' emblem",
        "Borders major Ha Tinh relics including Tien Dien (Nguyen Du) and Cho Cui Temple",
        "Cradle of UNESCO-inscribed Nghe-Tinh Vi Giam folk singing",
      ],
    },
  },
  "day-nui-hoanh-son": {
    summary: {
      vi: "Dãy núi dài khoảng 50 km đâm ngang từ Trường Sơn ra Biển Đông ở cực Nam Hà Tĩnh, giữ vai trò phên dậu thiên nhiên hùng vĩ và ranh giới lịch sử qua Đèo Ngang.",
      en: "A dramatic 50km mountain spur branching eastward from the Truong Son range to the sea along southern Ha Tinh, historically guarding the southern frontier at Ngang Pass.",
    },
    description: {
      vi: [
        "Dãy núi Hoành Sơn tách ra từ nhánh chính dãy Trường Sơn ở phía Tây và chạy theo hướng Tây - Đông dài khoảng 50 km đâm thẳng ra mũi Ròn ngoài Biển Đông, tạo thành bức tường thành thiên nhiên hùng vĩ giữa phía Nam thị xã Kỳ Anh (Hà Tĩnh) và tỉnh Quảng Bình/Quảng Trị.",
        "Địa hình dãy Hoành Sơn hiểm trở với nhiều đỉnh cao từ 400m đến hơn 1.000m (như đỉnh Hoành Sơn, đỉnh Rầm Rì), sườn dốc dựng đứng xen kẽ những thung lũng xanh mát hướng thẳng ra vịnh Vũng Áng và biển Đèo Ngang. Điểm giao cắt nổi tiếng nhất trên dãy núi chính là Đèo Ngang với cổng ải Hoành Sơn Quan cổ kính.",
        "Nơi biển núi giao hòa ấy đem lại cảnh sắc kỳ vĩ bậc nhất miền Trung, đồng thời lưu giữ hệ thực vật rừng nhiệt đới ven biển phong phú và tiềm năng du lịch sinh thái, khám phá.",
      ].join("\n\n"),
      en: [
        "Branching eastward from the main Truong Son cordillera for roughly 50 kilometers until its headlands plunge into the East Sea near Vung Ang, the Hoanh Son massif forms a majestic natural barrier along southern Ha Tinh.",
        "Summits rising between 400 and over 1,000 meters drop sharply toward coastal bays and white-sand coves, punctuated at the central saddle by historic Ngang Pass and its stone Hoanh Son Quan gateway.",
        "Where misty forested ridges meet turquoise coastal waters, Hoanh Son creates one of Central Vietnam's most dramatic geographic panoramas.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Từ thời Lý - Trần qua các thế kỷ mở mang bờ cõi về phương Nam, dãy Hoành Sơn đóng vai trò là phên dậu chiến lược trọng yếu bậc nhất của đất nước. Câu sấm nổi tiếng của Trạng Trình Nguyễn Bỉnh Khiêm khuyên chúa Nguyễn Hoàng vào thế kỷ XVI 'Hoành Sơn nhất đái, vạn đại dung thân' (Một dải Hoành Sơn có thể dung thân muôn đời) đã làm rạng danh tên tuổi ngọn núi này trong lịch sử.",
        "Suốt các triều đại phong kiến, triều đình đều chú trọng phòng thủ dọc theo sườn núi và đỉnh Đèo Ngang — điển hình là việc vua Minh Mạng xây dựng Hoành Sơn Quan năm 1833 để trấn giữ cửa ải thiên hiểm nối liền hai miền Bắc - Nam.",
      ].join("\n\n"),
      en: [
        "For centuries Hoanh Son marked a pivotal strategic frontier in Vietnamese history—celebrated in 16th-century sage Nguyen Binh Khiem's famous counsel to Lord Nguyen Hoang: 'Across the belt of Hoanh Son, refuge endures for ten thousand generations.'",
        "Dynastic courts repeatedly fortified its crest and slopes, culminating in Emperor Minh Mang's 1833 construction of the Hoanh Son Quan stone checkpoint guarding passage across the ridge.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Dãy núi dài 50 km vươn từ Trường Sơn ra Biển Đông ở phía Nam Kỳ Anh, Hà Tĩnh",
        "Sở hữu thắng cảnh Đèo Ngang và cửa ải đá Hoành Sơn Quan năm 1833",
        "Gắn với câu sấm lịch sử 'Hoành Sơn nhất đái, vạn đại dung thân' thế kỷ XVI",
        "Cảnh quan biển núi giao hòa độc đáo nhìn ra đảo Hòn La và vịnh Vũng Áng",
      ],
      en: [
        "50km transverse mountain barrier reaching from the Truong Son to the sea",
        "Home to scenic Ngang Pass and the 1833 Hoanh Son Quan stone gatehouse",
        "Famous in 16th-century prophecy 'Across the belt of Hoanh Son...'",
        "Dramatic meeting of coastal cliffs, La Islet, and Vung Ang Bay",
      ],
    },
  },
  "nui-cai": {
    district: "Can Lộc",
    era: "Danh thắng gắn với di sản Trường Lưu",
    address: {
      vi: "Xã Gia Hanh và xã Kim Song Trường (Trường Lưu), huyện Can Lộc, tỉnh Hà Tĩnh",
      en: "Gia Hanh and Kim Song Truong (Truong Luu) Communes, Can Loc District, Ha Tinh Province",
    },
    summary: {
      vi: "Ngọn núi mang thế phong thủy 'Phượng Hoàng ấp trứng' nổi bật giữa đồng bằng Lam Giang tại địa bàn Gia Hanh và Trường Lưu (Can Lộc), gắn liền với không gian văn hóa làng di sản Trường Lưu.",
      en: "A prominent peak shaped in local geomancy like a 'Phoenix brooding its eggs' on the Lam Giang plain between Gia Hanh and Truong Luu (Can Loc), framing the UNESCO-honored cultural village of Truong Luu.",
    },
    description: {
      vi: [
        "Núi Cài vươn lên nổi bật giữa vùng đồng bằng trù phú hạ lưu Lam Giang, thuộc địa phận hai xã Gia Hanh và Kim Song Trường (vùng đất cổ Trường Lưu), huyện Can Lộc, tỉnh Hà Tĩnh. Có mạch núi khởi nguồn từ núi Bụt thuộc dới Trà Sơn trong hệ thống Trường Sơn vươn ra đồng bằng, ngọn núi tạo nên điểm nhấn địa hình xanh mát giữa những cánh đồng lúa bát ngát.",
        "Theo quan niệm phong thủy dân gian vùng Can Lộc, núi Cài mang thế 'Phượng Hoàng ấp trứng' đầy linh khí nằm phía Tây Nam làng cổ Trường Lưu, được truyền tụng qua câu cổ 'Sạc Sơn tứ diện giai công hầu'.",
        "Cảnh sắc vùng đồi núi quanh Trường Lưu từng được Thám hoa Nguyễn Huy Oánh tôn vinh trong hệ thống 'Trường Lưu bát cảnh' nổi tiếng (như cảnh 'Phượng sơn tịnh chiếu' — nắng chiều soi rọi đỉnh núi Phượng), góp phần làm nên hồn cốt văn hóa của vùng đất sinh ra hai Di sản tư liệu UNESCO.",
      ].join("\n\n"),
      en: [
        "Mount Cai rises conspicuously out of fertile Lam Giang plains between Gia Hanh and Kim Song Truong (historic Truong Luu Village) in Can Loc District. Extending from the Tra Son spur of the Truong Son foothills, its wooded silhouette crowns miles of surrounding emerald paddy fields.",
        "In local geomantic lore, Mount Cai embodies the auspicious 'Phoenix brooding its eggs' posture southwest of Truong Luu Village, inspiring centuries-old proverbs celebrating the area's scholarly destiny.",
        "Eighteenth-century scholar Nguyen Huy Oanh immortalized the mountain light in his famed 'Eight Scenic Views of Truong Luu', framing a landscape linked to two UNESCO documentary heritage treasures.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Suốt nhiều thế kỷ, núi Cài gắn bó mật thiết với lịch sử hình thành và phát triển của làng văn hóa Trường Lưu — quê hương dòng họ Nguyễn Huy danh tiếng với những công trình kiệt xuất như Mộc bản Trường học Phúc Giang, Hoàng hoa sứ trình đồ và Văn bản Hán Nôm làng Trường Lưu (đều được UNESCO ghi danh Di sản tư liệu khu vực Châu Á - Thái Bình Dương).",
        "Không chỉ mang dấu ấn phong thủy và thi ca bác học, khu vực quanh núi Cài còn gắn liền với sinh hoạt văn hóa dân gian Ví phường vải Trường Lưu — nơi từng chứng kiến những đêm trăng đối đáp tài hoa của sĩ tử và thợ dệt địa phương.",
      ].join("\n\n"),
      en: [
        "For centuries Mount Cai framed the cultural world of ancient Truong Luu Village—ancestral home of the illustrious Nguyen Huy scholars whose Phuc Giang School woodblocks, envoy maps, and village manuscripts earned UNESCO Memory of the World honors.",
        "Beyond classical poetry and scholarship, the surrounding countryside nurtured Truong Luu's celebrated cotton-spinning Vi folk song tradition.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Ngọn núi mang thế phong thủy 'Phượng Hoàng ấp trứng' giữa vùng đồng bằng Can Lộc",
        "Nằm cạnh làng văn hóa Trường Lưu — nơi sở hữu các Di sản tư liệu thế giới UNESCO",
        "Xuất hiện trong thi ca 'Trường Lưu bát cảnh' của Thám hoa Nguyễn Huy Oánh",
        "Gắn bó lâu đời với không gian sinh hoạt Ví phường vải Trường Lưu truyền thống",
      ],
      en: [
        "Auspicious 'Brooding Phoenix' landmark peak overlooking Can Loc farmlands",
        "Borders historic Truong Luu Village, home to UNESCO documentary heritage collections",
        "Celebrated in scholar Nguyen Huy Oanh's classical 'Eight Scenic Views of Truong Luu'",
        "Closely tied to traditional Truong Luu cotton-spinning Vi folk singing culture",
      ],
    },
  },
  "song-ngan-pho": {
    era: "Danh thắng thiên nhiên Hương Sơn",
    address: {
      vi: "Huyện Hương Sơn, tỉnh Hà Tĩnh",
      en: "Huong Son District, Ha Tinh Province",
    },
    summary: {
      vi: "Dòng sông lớn dài hơn 70–80 km chảy trọn trong huyện Hương Sơn từ dãy Giăng Màn biên giới Việt - Lào xuống ngã ba Tam Soa hợp lưu với sông Ngàn Sâu tạo thành sông La.",
      en: "A major 70–80km river flowing entirely through Huong Son District from the Giang Man border mountains to the Tam Soa confluence where it meets the Ngan Sau to form the La River.",
    },
    description: {
      vi: [
        "Sông Ngàn Phố bắt nguồn từ các đỉnh núi cao thuộc dãy Giăng Màn (núi Khai Trướng) vùng biên giới Việt - Lào thuộc địa bàn các xã Sơn Hồng, Sơn Kim ở độ cao khoảng 700m, rồi chảy xuyên suốt theo hướng Tây - Đông qua toàn bộ thung lũng huyện Hương Sơn với chiều dài khoảng 71–80 km.",
        "Hành trình xuôi dòng của sông Ngàn Phố đi qua những vùng sinh thái xanh mát nổi tiếng như khu du lịch sinh thái nước khoáng nóng Sơn Kim, thị trấn Phố Châu, quần thể Khu di tích Hải Thượng Lãn Ông Lê Hữu Trác, Chùa Tượng Sơn và Đền Trúc dưới chân dãy Thiên Nhẫn trước khi hợp lưu cùng sông Ngàn Sâu tại bến Tam Soa thành dòng sông La.",
        "Với nguồn nước ngọt dồi dào và lớp phù sa màu mỡ bồi đắp hai bên bờ, sông Ngàn Phố chính là mạch sống nông nghiệp, giao thương và cảnh quan thơ mộng của miền sơn cước Hương Sơn.",
      ].join("\n\n"),
      en: [
        "Rising at roughly 700 meters in the Giang Man mountains along the Laos–Vietnam border in Son Kim and Son Hong, the Ngan Pho River flows eastward for 71–80km across the scenic length of Huong Son District.",
        "Its winding valley connects iconic landmarks including Son Kim hot springs, Pho Chau town, the Hai Thuong Lan Ong memorial complex, Tuong Son Pagoda, and Truc Temple beneath Mt. Thien Nhan before joining the Ngan Sau River at Tam Soa to create the La River.",
        "Supplying vital irrigation and fertile alluvial soil along both banks, the Ngan Pho forms the natural and cultural backbone of upland Huong Son.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Lưu vực sông Ngàn Phố gắn liền với truyền thống lịch sử hào hùng và văn hiến lâu đời của vùng đất Hương Sơn. Từ đầu thế kỷ XV, vùng hạ lưu bên bờ sông dưới chân núi Thiên Nhẫn từng chứng kiến nghĩa quân Lam Sơn của Lê Lợi dựng Thành Lục Niên và sau này nhân dân lập Đền Trúc tri ân các tướng lĩnh khởi nghĩa.",
        "Thế kỷ XVIII, Đại danh y Hải Thượng Lãn Ông Lê Hữu Trác sống và làm thuốc bên đôi bờ Ngàn Phố, để lại nhiều vần thơ trữ tình ngợi ca vẻ đẹp con sông hiền hòa này trong tác phẩm của mình.",
      ].join("\n\n"),
      en: [
        "For centuries the Ngan Pho valley sheltered pivotal historical episodes—from 15th-century Lam Son insurgents fortifying Luc Nien Citadel above the lower river to villagers raising Truc Temple in honor of their commanders.",
        "In the 18th century, Great Physician Le Huu Trac lived, healed patients, and wrote affectionately about the river's tranquil landscapes along its banks.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Dài khoảng 71–80 km chảy trọn qua huyện Hương Sơn từ dãy Giăng Màn biên giới Việt - Lào",
        "Hợp lưu với sông Ngàn Sâu tại ngã ba Tam Soa tạo nên dòng sông La huyền thoại",
        "Kết nối hàng loạt di tích quý: Khu mộ Hải Thượng Lãn Ông, Chùa Tượng Sơn, Đền Trúc",
        "Tuyến sinh thái đặc trưng vùng miền núi Hương Sơn gần suối nước khoáng Sơn Kim",
      ],
      en: [
        "Flows 71–80km through Huong Son from the Giang Man border mountains",
        "Unites with the Ngan Sau at Tam Soa Confluence to form the legendary La River",
        "Links key heritage sites: Hai Thuong Lan Ong Memorial, Tuong Son Pagoda, Truc Temple",
        "Scenic upland valley adjacent to Son Kim natural hot springs",
      ],
    },
  },
  "song-nghen": {
    summary: {
      vi: "Phân lưu dài khoảng 70 km của sông Lam chảy qua Đức Thọ, Hồng Lĩnh, Can Lộc và Thạch Hà trước khi đổ ra cửa Sót — dòng sông gắn liền với lịch sử khơi đào Kênh Nhà Lê từ thời Tiền Lê.",
      en: "A historic 70km distributary of the Lam River meandering across Duc Tho, Hong Linh, Can Loc, and Thach Ha to Cua Sot Estuary — deeply intertwined with the ancient Le Dynasty Canal.",
    },
    description: {
      vi: [
        "Sông Nghèn tách nhánh từ hạ lưu sông Lam tại địa phận phường Trung Lương (thị xã Hồng Lĩnh), uốn lượn theo hướng Đông Nam qua huyện Đức Thọ, huyện Can Lộc (lân cận vùng Ngã ba Đồng Lộc), huyện Thạch Hà rồi hợp nhất với sông Hạ Vàng đổ ra biển Đông tại cửa biển Cửa Sót với tổng chiều dài khoảng 70 km.",
        "Dòng sông chảy qua những vùng đồng bằng canh tác lúa trù phú bậc nhất Hà Tĩnh, tưới tiêu cho hàng vạn hecta đồng ruộng đồng thời tạo cảnh quan sông quê êm ả với những bến đò, hàng dừa nước và làng mạc lâu đời dọc hai bờ.",
        "Trên trục dòng chảy này hiện có nhiều công trình thủy lợi, cầu cống lịch sử như cầu Nghèn, cầu Đồng Vinh gắn với đời sống sinh hoạt và văn hóa vùng Can Lộc - Lộc Hà - Thạch Hà.",
      ].join("\n\n"),
      en: [
        "Branching from the lower Lam River at Trung Luong in Hong Linh Town, the Nghen River winds southeast for roughly 70km through Duc Tho, Can Loc, and Thach Ha before merging with the Ha Vang River into Cua Sot Estuary.",
        "Passing through some of Ha Tinh's richest rice-growing lowlands, its calm waters nourish tens of thousands of hectares of farmland while framing quiet riverside villages and historic crossings.",
        "Important local bridges such as Nghen Bridge and Dong Vinh Bridge tie rural trade and heritage communities together along its peaceful banks.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Dấu ấn lịch sử nổi bật nhất của sông Nghèn gắn với tuyến Kênh Nhà Lê nghìn năm tuổi. Từ năm 983 dưới triều vua Lê Đại Hành (Lê Hoàn), một số đoạn trên hệ thống sông Nghèn đã được triều đình huy động quân dân khơi thông, đào nối nhằm mở tuyến giao thông thủy kín đáo từ kinh đô Hoa Lư vào Đèo Ngang.",
        "Qua nhiều triều đại phong kiến đến thời kỳ kháng chiến bảo vệ Tổ quốc, sông Nghèn vừa là huyết mạch vận tải quân lương trên tuyến 'Đường mòn Hồ Chí Minh trên sông' vừa đi vào thi ca và ký ức sâu đậm của bao thế hệ người dân vùng Can Lộc, Thạch Hà.",
      ].join("\n\n"),
      en: [
        "The Nghen River's foremost historical fame comes from its integration into the millennium-old Le Dynasty Canal system begun in 983 under King Le Dai Hanh to guarantee sheltered military navigation south toward Ngang Pass.",
        "Across feudal dynasties and modern wars alike, its channels moved critical agricultural harvests and wartime supplies through Can Loc and Thach Ha.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Chiều dài khoảng 70 km chảy qua Hồng Lĩnh, Đức Thọ, Can Lộc, Thạch Hà ra cửa Sót",
        "Đoạn sông quan trọng thuộc hệ thống Kênh Nhà Lê được khơi thông từ thế kỷ X",
        "Đóng vai trò trọng yếu về tưới tiêu nông nghiệp và giao thông thủy nội tỉnh",
        "Đi qua nhiều không gian văn hóa - di tích lịch sử vùng Can Lộc và Thành Sen",
      ],
      en: [
        "70km waterway traversing Hong Linh, Duc Tho, Can Loc, and Thach Ha to Cua Sot",
        "Key segment of the 10th-century Le Dynasty Canal inland transport network",
        "Vital lifeline for lowland paddy irrigation and provincial river transport",
        "Connects historic landscapes near Can Loc and Thanh Sen",
      ],
    },
  },
  "nui-rao-co": {
    era: "Danh thắng núi cao Trường Sơn",
    address: {
      vi: "Vùng núi biên giới Việt - Lào, huyện Hương Khê & Vũ Quang, tỉnh Hà Tĩnh",
      en: "Vietnam–Laos border range, Huong Khe & Vu Quang Districts, Ha Tinh Province",
    },
    summary: {
      vi: "Khối núi cao hùng vĩ trên biên giới Việt - Lào phía Tây huyện Hương Khê - Vũ Quang (Hà Tĩnh) với đỉnh cao tới 2.235m, được kiến tạo từ đá granit cổ hàng trăm triệu năm và ôm ấp thung lũng rừng nguyên sinh Trường Sơn.",
      en: "A towering border massif along western Huong Khe and Vu Quang (Ha Tinh) reaching 2,235 meters above sea level, sculpted from ancient Paleozoic granite beside pristine Truong Son primary forests.",
    },
    description: {
      vi: [
        "Núi Rào Cỏ là khối núi cao hùng vĩ sừng sững trên đường biên giới Việt - Lào thuộc khu vực phía Tây tỉnh Hà Tĩnh (huyện Hương Khê và Vũ Quang) tiếp giáp tỉnh Bolikhamxai (Lào). Đỉnh núi cao khoảng 2.235m so với mực nước biển, đứng trong nhóm những đỉnh cao nổi bật nhất vùng Bắc Trường Sơn — phía Đông mở xuống thung lũng Hương Khê, còn phía Tây hướng sang lưu vực sông Nậm Ca Đinh.",
        "Về mặt địa chất tự nhiên, khối núi Rào Cỏ được cấu tạo chủ yếu bằng đá granit kỷ Devon và đá biến chất kỷ Caledonia hình thành trong chu kỳ tạo núi Hercynia cổ đại, tạo nên các vách đá dựng đứng, khe suối thác ghềnh và hệ sinh thái rừng kín nhiệt đới - á nhiệt đới trên núi cao.",
        "Đây là phần cảnh quan biên giới đặc sắc gắn liền trực tiếp với hành lang sinh thái Vườn quốc gia Vũ Quang — nơi bảo tồn nguồn gen quý hiếm bậc nhất của dãy Trường Sơn Bắc.",
      ].join("\n\n"),
      en: [
        "Rao Co Mountain rises majestically along the Vietnam–Laos border in western Ha Tinh (Huong Khe and Vu Quang districts) bordering Laos's Bolikhamxai Province. Reaching 2,235 meters above sea level, its crest commands views eastward into the Huong Khe valley and westward toward the Nam Ca Dinh basin.",
        "Geologically composed of Devonian granites and older Caledonian metamorphic rocks uplifted during the Hercynian orogeny, the massif features dramatic cliff faces, cascading mountain streams, and cool montane cloud-forest belts.",
        "Closely linked with the ecological corridor of Vu Quang National Park, Rao Co safeguards rare high-altitude habitats across the northern Truong Son range.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Nhờ địa thế hiểm trở và vị trí án ngữ trên trục biên viễn Tây Nghệ Tĩnh, vùng núi Rào Cỏ từ lâu đã là bức tường thành tự nhiên vững chãi che chở cho thung lũng Hương Khê - Vũ Quang. Đồng bào các dân tộc vùng biên giới sinh sống dưới chân núi luôn gắn bó giữ rừng và đường mòn giao thương truyền thống qua dãy Trường Sơn.",
        "Từ cuối thế kỷ XX đến nay, các đoàn khảo sát địa chất và sinh học trong nước lẫn quốc tế nhiều lần nghiên cứu khối núi Rào Cỏ như một mẫu chuẩn quan trọng về địa mạo dãy Trường Sơn Bắc và đa dạng sinh học vùng chuyển tiếp cao độ.",
      ].join("\n\n"),
      en: [
        "Acting as a formidable natural rampart along western Nghe-Tinh, the Rao Co massif long sheltered upland communities and ancient trans-Truong Son mountain trails connecting Vietnam and Laos.",
        "In recent decades, Vietnamese and international geologists and conservation biologists have studied Rao Co as a key reference site for Northern Truong Son mountain formation and elevation biodiversity.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Đỉnh núi biên giới Việt - Lào hùng vĩ đạt độ cao khoảng 2.235m so với mực nước biển",
        "Cấu tạo địa chất cổ từ đá granit kỷ Devon và đá biến chất chu kỳ tạo núi Hercynia",
        "Liền kề hệ sinh thái rừng nguyên sinh đặc hữu Vườn quốc gia Vũ Quang",
        "Thắng cảnh núi cao kỳ vĩ bao quát thung lũng Hương Khê ở phía Đông",
      ],
      en: [
        "Dramatic 2,235m border summit straddling Ha Tinh and Laos's Bolikhamxai",
        "Ancient Devonian granite and Hercynian geology with steep mountain gorges",
        "Ecological neighbor to Vu Quang National Park's primary rainforests",
        "Overlooks the verdant Huong Khe valley along the eastern flank",
      ],
    },
  },
  "thien-nhan-day-nui": {
    era: "Thế kỷ XV (Khởi nghĩa Lam Sơn)",
    address: {
      vi: "Vùng giáp ranh huyện Hương Sơn, Đức Thọ (Hà Tĩnh) & Nam Đàn, Thanh Chương (Nghệ An)",
      en: "Bordering Huong Son & Duc Tho (Ha Tinh) and Nam Dan & Thanh Chuong (Nghe An)",
    },
    summary: {
      vi: "Dãy núi hùng vĩ giáp ranh giữa Hà Tĩnh (Hương Sơn, Đức Thọ) và Nghệ An với huyền thoại 999 đỉnh — nơi Lê Lợi xây dựng Thành Lục Niên (năm 1424) và là quê hương tư tưởng ẩn cư của La Sơn Phu Tử Nguyễn Thiếp.",
      en: "A dramatic mountain range straddling Ha Tinh (Huong Son, Duc Tho) and Nghe An famed for its legendary '999 peaks', where Le Loi built Luc Nien Citadel in 1424 and scholar Nguyen Thiep kept his mountain retreat.",
    },
    description: {
      vi: [
        "Dãy núi Thiên Nhẫn trải dài trên vùng giáp ranh hai tỉnh Hà Tĩnh (huyện Hương Sơn, Đức Thọ) và Nghệ An (huyện Nam Đàn, Thanh Chương), nổi bật với dáng núi trùng điệp vút lên hàng trăm ngọn lớn nhỏ (dân gian ví có tới 999 đỉnh) trông xa như bầy ngựa phi hoặc những mũi chông dựng đứng giữa trời.",
        "Trên đỉnh núi Động Chủ thuộc dãy Thiên Nhẫn (ở độ cao gần 180m) còn lưu giữ dấu tích Thành Lục Niên — chiến lũy xếp bằng đá hình chữ nhật chạy dài hàng trăm mét cùng thác nước chân thành tuyệt đẹp; còn phía sườn núi giáp bờ sông Ngàn Phố thuộc Hương Sơn (xã Sơn Tân cũ / Tân Mỹ Hà) có danh thắng khe Bò Đái và Đền Trúc cổ kính hơn 500 tuổi (Di tích Quốc gia năm 2004).",
        "Không chỉ giàu giá trị lịch sử quân sự, Thiên Nhẫn còn là vùng núi gắn bó sâu sắc với cuộc đời ẩn dật dạy học của La Sơn Phu Tử Nguyễn Thiếp trên đỉnh Bùi Phong cuối thế kỷ XVIII.",
      ].join("\n\n"),
      en: [
        "The Thien Nhan massif straddles the Ha Tinh–Nghe An border across Huong Son, Duc Tho, Nam Dan, and Thanh Chuong, renowned for its serrated ridge of countless peaks—fabled in folklore as '999 summits' resembling galloping steeds.",
        "On the Dong Chu crest remain weathered stone walls of historic Luc Nien Citadel alongside mountain waterfalls, while the Huong Son slope descending toward the Ngan Pho River hosts Bo Dai Stream and the 500-year-old Truc Temple (a 2004 National Relic).",
        "Thien Nhan's quiet pine ridges also sheltered La Son Phu Tu Nguyen Thiep during his decades of hermitage and teaching at Bui Phong Peak.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Cuối năm 1424 (năm Giáp Thìn), nghe theo kế sách chiến lược của tướng quân Nguyễn Chích 'chuyển quân vào Nghệ An làm đất đứng chân', Bình Định Vương Lê Lợi tiến quân vào dãy Thiên Nhẫn và cho xây dựng căn cứ đá kiên cố gọi là Thành Lục Niên để quan sát, uy hiếp thành Nghệ An của giặc Minh.",
        "Từ bàn đạp vững chắc này, nghĩa quân Lam Sơn đã làm chủ vùng Hoan Châu, tiến tới đánh tan viện binh giặc Minh và giải phóng hoàn toàn đất nước vào năm 1427. Sau chiến thắng, nhân dân vùng Sơn Tân bên bờ sông Ngàn Phố lập Đền Trúc thờ các vị tướng lĩnh có công với khởi nghĩa Lam Sơn.",
      ].join("\n\n"),
      en: [
        "In late 1424, adopting general Nguyen Chich's strategic proposal to build a strong base in Nghe An, Lam Son leader Le Loi occupied the Thien Nhan ridge and constructed the stone fortress of Luc Nien to command the Lam and La river valleys.",
        "From this mountain bastion, patriotic forces steadily liberated Hoan Chau en route to national victory in 1427. Grateful locals along the Ngan Pho River subsequently erected Truc Temple to honor Lam Son commanders.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Dãy núi hùng vĩ giáp ranh Hương Sơn - Đức Thọ (Hà Tĩnh) và Nghệ An với địa thế hiểm trở",
        "Dấu tích Thành Lục Niên do Lê Lợi xây dựng năm 1424 trong khởi nghĩa Lam Sơn",
        "Kề cận Đền Trúc (Di tích Quốc gia 2004) và khe Bò Đái bên bờ sông Ngàn Phố",
        "Nơi La Sơn Phu Tử Nguyễn Thiếp từng ẩn cư trước khi ra phò tá Hoàng đế Quang Trung",
      ],
      en: [
        "Rugged mountain massif spanning Huong Son–Duc Tho (Ha Tinh) and Nghe An",
        "Site of Le Loi's 1424 stone fortress Luc Nien during the Lam Son uprising",
        "Adjoins historic Truc Temple (National Relic, 2004) and streams by the Ngan Pho River",
        "Mountain retreat of La Son Phu Tu Nguyen Thiep before advising Emperor Quang Trung",
      ],
    },
  },
  "vu-tuan": {
    era: "1825 – Thế kỷ XIX (Thời Tự Đức)",
    address: {
      vi: "Xã Hữu Can Lộc (nay thuộc xã Thiên Lộc), huyện Can Lộc, tỉnh Hà Tĩnh",
      en: "Thien Loc Commune, Can Loc District, Ha Tinh Province",
    },
    summary: {
      vi: "Danh sĩ Vũ Tuấn (sinh năm 1825, còn ghi Vũ Tuân) quê xã Thiên Lộc, huyện Can Lộc — từ học vị Tú tài được tuyển vào Quốc Tử Giám Huế rồi đỗ Đồng tiến sĩ xuất thân khoa thi Kỷ Mão 1879 dưới triều Tự Đức.",
      en: "Scholar-mandarin Vu Tuan (born 1825) of Thien Loc Commune, Can Loc — elevated from local Baccalaureate to the Imperial Academy in Hue before earning a Doctoral degree in the 1879 court examinations under Emperor Tu Duc.",
    },
    description: {
      vi: [
        "Danh nhân Vũ Tuấn sinh năm 1825 tại làng Hữu Can Lộc, tổng Nội Ngoại, huyện Can Lộc, phủ Đức Thọ, tỉnh Hà Tĩnh (nay thuộc vùng đất văn hiến xã Thiên Lộc, huyện Can Lộc — ngay dưới chân dãy núi Hồng Lĩnh xanh thẫm gần khu vực Chùa Hương Tích). Vùng quê Can Lộc giàu truyền thống hiếu học này từng sản sinh ra nhiều thế hệ sĩ tử vượt khó thành danh trên con đường khoa cử.",
        "Con đường học vấn của ông là tấm gương nghị lực đặc biệt hiếm có trong lịch sử khoa bảng triều Nguyễn: dù ban đầu mới đỗ Tú tài (thay vì Cử nhân theo lệ thường), nhờ tư chất thông minh và học lực uyên thâm, ông được đặc cách tuyển vào học tại trường Quốc Tử Giám ở Kinh đô Huế.",
        "Tại vùng quê Thiên Lộc ngày nay, tên tuổi Tiến sĩ Vũ Tuấn luôn được nhắc nhớ như niềm tự hào của truyền thống 'đất học Can Lộc - Hồng Lam', khích lệ thế hệ trẻ địa phương noi gương rèn luyện tài đức.",
      ].join("\n\n"),
      en: [
        "Born in 1825 in Huu Can Loc (today's Thien Loc Commune, Can Loc District)—nestled beneath the scenic slopes of the Hong Linh mountains near Huong Tich Pagoda—Vu Tuan grew up amid a countryside celebrated for scholarly perseverance.",
        "His academic ascent stands out as an inspiring example during the Nguyen Dynasty: though initially holding only a regional Baccalaureate (Tu Tai), his exceptional erudition earned rare admission directly into Hue's Imperial Academy (Quoc Tu Giam).",
        "Today in Thien Loc and Can Loc, his achievement remains a proud emblem of local dedication to learning and public integrity.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Sau thời gian miệt mài đèn sách tại trường Quốc Tử Giám kinh thành Huế, đến khoa thi Hội - thi Đình năm Kỷ Mão (1879, niên hiệu Tự Đức thứ 32), Vũ Tuấn xuất sắc đỗ Đệ tam giáp đồng Tiến sĩ xuất thân ở tuổi 54, ghi danh vào bảng vàng khoa bảng Việt Nam thời phong kiến.",
        "Sau khi đỗ đạt đại khoa, ông ra làm quan phục vụ triều đình nhà Nguyễn và từng đảm nhiệm chức Tri phủ Thuận Thành (vùng Bắc Ninh xưa), giữ tròn bổn phận người sĩ phu thanh liêm trước biến động của đất nước cuối thế kỷ XIX.",
      ].join("\n\n"),
      en: [
        "Following rigorous classical studies at Hue's Imperial Academy, Vu Tuan earned the Doctoral rank of Dong Tien Si Xuat Than at the 1879 imperial court examinations (the 32nd year of Emperor Tu Duc) at age 54.",
        "Entering royal service as a senior magistrate, he went on to serve as Prefect of Thuan Thanh, upholding scholarly integrity through a turbulent late-19th-century era.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Quê ở xã Thiên Lộc, huyện Can Lộc — vùng đất hiếu học dưới chân núi Hồng Lĩnh",
        "Gương sáng hiếu học hiếm có: từ Tú tài được tuyển thẳng vào Quốc Tử Giám Huế",
        "Đỗ Đồng tiến sĩ xuất thân khoa thi Kỷ Mão (1879) dưới triều vua Tự Đức",
        "Từng giữ chức Tri phủ Thuận Thành, làm rạng danh truyền thống khoa bảng Can Lộc",
      ],
      en: [
        "Native of scholarly Thien Loc Commune below Hong Linh Mountain in Can Loc",
        "Rare academic rise from local Baccalaureate directly into Hue's Imperial Academy",
        "Awarded an Imperial Doctoral degree (Dong Tien Si) in 1879 under Emperor Tu Duc",
        "Served honorably as Prefect of Thuan Thanh, adding pride to Can Loc's scholar roll",
      ],
    },
  },
  "nha-tho-dao-huu-ich": {
    era: "1839 – 1899 (Thời nhà Nguyễn)",
    address: {
      vi: "Thôn Trung Bằng, xã Sơn Bằng, huyện Hương Sơn, tỉnh Hà Tĩnh",
      en: "Trung Bang Village, Son Bang Commune, Huong Son District, Ha Tinh Province",
    },
    summary: {
      vi: "Di tích Lịch sử - Văn hóa cấp Quốc gia tại xã Sơn Bằng (Hương Sơn) gắn với Thượng thư Đào Hữu Ích (1839–1899) — vị đại thần nhà Nguyễn thanh liêm, từng khéo léo bảo vệ nhân dân và nghĩa sĩ Cần Vương vùng Hương Sơn.",
      en: "A National Historic-Cultural Relic in Son Bang Commune (Huong Son) dedicated to Minister Dao Huu Ich (1839–1899) — an upright Nguyen mandarin who courageously shielded civilians and Can Vuong patriots in Huong Son.",
    },
    description: {
      vi: [
        "Khu di tích Nhà thờ và phần mộ Danh nhân Đào Hữu Ích tọa lạc tại thôn Trung Bằng, xã Sơn Bằng, huyện Hương Sơn, tỉnh Hà Tĩnh, trên khuôn viên rộng khoảng 5.000 m² có thế đất phong thủy đẹp: lưng tựa núi Thất Hoa Sơn vững chãi, phía trước hướng nhìn ra bàu Bạc trong xanh và đồng quê Hương Sơn thanh bình.",
        "Ngôi nhà thờ do chính Cụ Thượng Đào khởi dựng vào năm Canh Dần (1890) dưới triều vua Thành Thái mang lối kiến trúc gỗ cổ truyền trang nghiêm, chạm khắc tinh tế cùng khuôn viên cây xanh rợp bóng mát, lưu giữ nhiều sắc phong, hoành phi, câu đối và hiện vật quý về cuộc đời phụng sự đất nước của ông.",
        "Ngày nay, nơi đây vừa là không gian tưởng niệm thành kính của con cháu dòng họ Đào vừa là điểm đến giáo dục lịch sử địa phương, tôn vinh nhân cách 'thanh liêm vì dân' của một bậc đại thần xứ Nghệ.",
      ].join("\n\n"),
      en: [
        "The Ancestral Shrine and Tomb of Minister Dao Huu Ich rest on a 5,000-square-meter estate in Trung Bang Village, Son Bang Commune, Huong Son District. Backed by Mount That Hoa Son and facing serene Bau Bac lagoon, the compound reflects classic rural feng shui harmony.",
        "Originally built by Dao Huu Ich himself in 1890 under Emperor Thanh Thai, its traditional wooden shrine halls preserve royal edicts, calligraphic banners, and personal artifacts beneath shaded garden trees.",
        "Designated a National Historic-Cultural Relic, the site commemorates an upright mandarin revered across Huong Son for compassion and moral courage.",
      ].join("\n\n"),
    },
    history: {
      vi: [
        "Đào Hữu Ích (1839–1899) xuất thân trong gia đình danh nho tại làng Hữu Bằng, tổng Hữu Bằng (nay thuộc xã Sơn Bằng, huyện Hương Sơn). Đỗ Cử nhân và bước vào chốn quan trường nhà Nguyễn, ông từng đảm nhiệm công tác giáo dục rồi lần lượt thăng tới chức Thượng thư — được nhân dân quanh vùng kính trọng gọi là 'Cụ Thượng Đào'.",
        "Dấu ấn cao đẹp nhất trong cuộc đời ông là vào giai đoạn cuối phong trào Cần Vương (khoảng năm 1896), khi thực dân Pháp truy lùng gắt gao những người ủng hộ nghĩa quân Phan Đình Phùng ở Hương Sơn, Cụ Thượng Đào đã dùng uy tín và lý lẽ sắc bén biện bạch bảo vệ cho hàng trăm dân lành và nghĩa sĩ thoát khỏi cảnh đàn áp. Năm 1890 ông dựng nhà thờ tại Trung Bằng; khu di tích sau này được công nhận là Di tích Lịch sử - Văn hóa cấp Quốc gia.",
      ].join("\n\n"),
      en: [
        "Born in 1839 into a scholarly family in Huu Bang (modern Son Bang Commune, Huong Son), Dao Huu Ich earned the Cu Nhan degree, served in provincial education, and eventually rose to the rank of Minister (Thuong Thu)—widely loved locally as 'Grand Mandarin Dao'.",
        "In the twilight of the Can Vuong uprising around 1896, when colonial forces hunted suspected supporters of Phan Dinh Phung across Huong Son, Dao Huu Ich skillfully intervened using his high standing to protect numerous villagers and patriots. Erected in 1890, his ancestral shrine holds National Historic-Cultural Relic status.",
      ].join("\n\n"),
    },
    highlights: {
      vi: [
        "Khuôn viên rộng khoảng 5.000 m² thế đất tựa núi Thất Hoa Sơn hướng bàu Bạc tại Sơn Bằng",
        "Do chính Thượng thư Đào Hữu Ích xây dựng năm 1890 dưới triều vua Thành Thái",
        "Ghi dấu tấm lòng dũng cảm bảo vệ dân lành và nghĩa sĩ Cần Vương Hương Sơn năm 1896",
        "Được xếp hạng Di tích Lịch sử - Văn hóa cấp Quốc gia lưu giữ sắc phong triều Nguyễn",
      ],
      en: [
        "5,000-square-meter heritage estate backed by That Hoa Son facing Bau Bac in Son Bang",
        "Built in 1890 by Minister Dao Huu Ich during Emperor Thanh Thai's reign",
        "Honored for bravely shielding Can Vuong supporters and Huong Son villagers in 1896",
        "National Historic-Cultural Relic preserving Nguyen-era royal edicts and artifacts",
      ],
    },
  },
};

