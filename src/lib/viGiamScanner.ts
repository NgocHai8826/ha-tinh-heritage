import connectDB from "@/lib/mongodb";
import ViGiamSong, { type ViGiamGenre } from "@/models/ViGiamSong";
import { SEED_VIGIAM_SONGS, type SeedViGiamSong } from "@/data/seedData";
import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL } from "@/lib/gemini";

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const OFFICIAL_BROADCAST_RSS_FEEDS = [
  {
    channelName: "Truyền Hình Hà Tĩnh",
    rssUrl:
      "https://www.youtube.com/feeds/videos.xml?channel_id=UCgnjDB4mIbwKqK3asySq8sQ",
    defaultReferenceUrl:
      "https://baohatinh.vn/vi-giam-va-nhung-tho-san-cua-van-hoa-xu-nghe-post274079.html",
    defaultReferenceName:
      "Báo Hà Tĩnh — Ví, giặm và những thổ sản văn hóa xứ Nghệ",
  },
  {
    channelName: "Nghệ An TV",
    rssUrl:
      "https://www.youtube.com/feeds/videos.xml?channel_id=UCgeQezjQQi43YaBFWD5vUyQ",
    defaultReferenceUrl: "https://dsvh.gov.vn/dan-ca-vi-giam-nghe-tinh-3029",
    defaultReferenceName: "Cục Di sản Văn hóa (Bộ VHTTDL) — Dân ca Ví, Giặm",
  },
];

export const EXTRA_FREE_VIGIAM_POOL: SeedViGiamSong[] = [
  {
    slug: "vi-phuong-vai-moi-trau-co",
    title: {
      vi: "Mời trầu (Dân ca Nghệ Tĩnh) — NSND Trịnh Hồng Lựu & Tốp ca nữ",
      en: "Betel Offering (Nghe-Tinh Folk Song) — Trinh Hong Luu & Female Ensemble",
    },
    genre: "Ví phường vải",
    origin: {
      vi: "Làn điệu hát mời trầu cổ truyền mở đầu cho những canh hát phường vải thâu đêm ở Hà Tĩnh và Nghệ An. Bản thu do NSND Trịnh Hồng Lựu cùng Tốp ca nữ thể hiện trên kho tư liệu Bài Ca Đi Cùng Năm Tháng.",
      en: "Traditional oral betel-offering opening song performed during overnight spinning-guild gatherings in Ha Tinh and Nghe An, sung here by People's Artist Trinh Hong Luu and female ensemble.",
    },
    artisticMeaning: {
      vi: "Mượn miếng trầu têm thơm quyện vôi thuốc làm nhịp cầu giao cảm, ca ngợi cảnh sắc sơn thủy hữu tình vùng đất địa linh nhân kiệt Xứ Nghệ và tình cảm thủy chung xóm làng.",
      en: "Uses the traditional betel offering as a graceful social bridge celebrating Nghe Tinh's scenic beauty and warm community bonds.",
    },
    lyrics: {
      vi: `Quanh quanh đường vô xứ Nghệ,
Ôi sơn thuỷ hữu tình,
Xứ nhân kiệt địa linh,
Khách xa gần ở lại, cô bác xa gần ở lại.

Miếng cau dầm trù trại,
Vôi thuốc quyện thêm nồng,
Tình xứ Nghệ thủy chung,
Miếng trầu thơm đượm tình nghĩa xóm làng,
Mộc mạc quê nhà nhưng đậm đà đằm thắm.

Đượm tình câu ví dặm,
Lòng Phường Vải kết vui,
Hồng đôi má lứa đôi,
Trầu thêm tình thêm nghĩa,
Mà thêm nặng tình nặng nghĩa.

Trầu em trao tay tri kỉ,
Trầu em bỏ quỹ tri âm,
Miếng trầu nụ hoa tiên,
Chờ văn nhân em đợi người anh hùng,
Miếng trầu nụ hoa hồng em đợi người quân tử.

Khi trầu trao thuốc mở,
Khi môi thắm miệng cười,
Trầu kết nghĩa làm đôi,
Cho sắc tầm tình hạo,
Mà thoả sắc tầm tình hạo.

Gió hương đưa khách tới,
Trăng chỉ lối đưa đường,
Xin nhận miếng trầu thơm,
Bén duyên nhau ta xích lại thêm gần,
Câu ví dặm ân tình đẹp miền quê xứ Nghệ,
Đẹp tình người xứ Nghệ.`,
      en: `Winding roads lead into scenic Nghe Tinh,
Where mountains and waters meet in harmony—
A sacred land of remarkable heroes;
Travelers near and far, please linger awhile, neighbors near and far, stay awhile.

A slice of betel soaked warm and fragrant,
Blended rich with lime and spice,
Mirrors Nghe Tinh's steadfast loyalty:
This aromatic betel carries neighborly warmth,
Humble as village soil yet deeply endearing.

Steeped in gentle Vi and Giam affection,
Our Weaving Guild rejoices together,
Rosy cheeks brightening young pairs;
With betel comes deeper care and devotion,
Growing heavier with lasting gratitude.

Betel placed into the hand of a kindred soul,
Betel entrusted to a cherished confidant—
Folded like a delicate fairy blossom,
Awaiting scholars and noble-hearted heroes,
Folded like a rosebud awaiting true gentlemen.

When betel passes and tobacco opens,
And bright lips blossom into warm smiles,
The betel binds two hearts as one,
Bringing pure harmony to loving spirits,
Fulfilling deep sincerity and grace.

Fragrant breezes guide our guests along,
Moonlight points the quiet lane;
Pray accept this sweet betel offering,
Let destined warmth draw us gently closer—
How lovely is Vi Giam in the land of Nghe Tinh,
How radiant the kindness of Nghe Tinh folk.`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh dân ca Nghệ Tĩnh (Trình bày: NSND Trịnh Hồng Lựu — Tốp ca nữ) lưu trữ chính thức trên Bài Ca Đi Cùng Năm Tháng.",
      en: "Official archival recording of Mời trầu sung by People's Artist Trinh Hong Luu and female chorus on Bai Ca Di Cung Nam Thang.",
    },
    region: "Can Lộc - Nghi Xuân (Nghệ Tĩnh)",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/moi-trau-1276.html",
    originalSourceUrl:
      "https://baohatinh.vn/truong-luu-cai-noi-cua-hat-vi-phuong-vai-post91908.html",
    listenSourceName: "Bài Ca Đi Cùng Năm Tháng — Mời trầu (Trịnh Hồng Lựu & Tốp nữ)",
    referenceDocName: "Báo Hà Tĩnh — Trường Lưu, cái nôi của hát Ví phường vải",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu Trường Lưu & BCĐCNT",
  },
  {
    slug: "vi-do-dua-chuyen-phuong-vai-co",
    title: {
      vi: "Ví đò đưa chuyển phường Vải — Truyền dạy bởi NSND Hồng Lựu",
      en: "Crossing Vi Do Dua into Phuong Vai — Taught by Artist Hong Luu",
    },
    genre: "Ví đò đưa",
    origin: {
      vi: "Lối chuyển làn điệu đặc sắc từ Ví đò đưa sông La – sông Lam sang nhịp hát Ví phường vải chậm rãi, sâu lắng, được NSND Hồng Lựu và CLB Chồi xanh trực tiếp thị phạm truyền dạy trên chương trình Dạy hát dân ca (Nghệ An TV).",
      en: "An authentic modal transition weaving the swaying La-Lam ferry song into contemplative spinning-guild singing, demonstrated by People's Artist Hong Luu and the Choi Xanh Club on Nghe An TV.",
    },
    artisticMeaning: {
      vi: "Thể hiện nét ứng đối hóm hỉnh, duyên dáng ngay từ câu hát mở màn ('Gái đi trồng chanh...' / 'Trai đi trồng mía...') cùng kỹ thuật chuyển hơi mượt mà giữa hai làn điệu ví cổ.",
      en: "Showcases witty folk banter alongside subtle vocal modulation connecting two cornerstone Nghe-Tinh Vi melodies.",
    },
    lyrics: {
      vi: `[Trích phần hát đối đáp mở đầu trong buổi truyền dạy của NSND Hồng Lựu — Nghệ An TV]

Nam:
Người ơi...!
Gái đi trồng chanh thì chanh chua chảnh chọe,
Trai đi trồng mía thì đường ngọt mía lùi.
Chanh chua thì eo óc ỉ ôi,
(Chứ) đường ngon tui dành để cho đôi bạn tình.

Nữ:
Có chi thì hỏi han nhau tí đã,
Mới gặp đã gây sự, tình nghĩa kiểu chi đây?

Nam:
Tại các o chớ.
Chưa chi đã bêu nhau về sớm với về muộn...

(Xem trọn vẹn phần thị phạm luyến láy và hướng dẫn chuyển điệu của NSND Hồng Lựu tại liên kết Nghệ An TV bên dưới.)`,
      en: `[Opening call-and-response excerpt taught by People's Artist Hong Luu — Nghe An TV]

Man:
Oh dear friend...!
Maidens plant sour limes that grow sharp and tart,
Young men plant sweet sugarcane with mellow roasted sweetness.
Sour limes sigh and grumble endlessly,
While sweet sugar I save tenderly for our loving pair.

Woman:
Wait a moment—wouldn't it be nicer to greet each other kindly first,
Why tease and pick a quarrel the instant we meet?

Man:
Blame the young ladies first, then!
Already teasing who goes home early and who stays late...

(Watch the complete vocal instruction and transition demonstration by Artist Hong Luu on the official Nghe An TV link below.)`,
    },
    performanceContext: {
      vi: "Chương trình Dạy hát dân ca trên Nghệ An TV: NSND Hồng Lựu hướng dẫn luyến láy từ Ví đò đưa chuyển sang Ví phường vải cho CLB Chồi xanh.",
      en: "Traditional vocal workshop broadcast by Nghe An TV featuring People's Artist Hong Luu teaching modal transition to Choi Xanh Youth Club.",
    },
    region: "Hà Tĩnh - Nghệ Tĩnh (UNESCO 2014)",
    isCopyrighted: false,
    youtubeVideoId: "Jwi8mJcaClM",
    listenUrl: "https://www.youtube.com/watch?v=Jwi8mJcaClM",
    originalSourceUrl:
      "https://nhandan.vn/muot-ma-dieu-vi-giam-xu-nghe-post853821.html",
    listenSourceName:
      "Nghệ An TV (YouTube — Dạy hát dân ca: Ví đò đưa chuyển phường Vải)",
    referenceDocName: "Báo Nhân Dân — Mượt mà điệu ví, giặm xứ Nghệ",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Truyền dạy Di sản UNESCO",
  },
  {
    slug: "vi-phuong-vai-tap-the-co-truyen",
    title: {
      vi: "Ví phường vải — Hợp ca nam nữ Đoàn Dân ca Nghệ Tĩnh",
      en: "Cotton-Spinning Guild Vi — Nghe-Tinh Folk Ensemble Chorus",
    },
    genre: "Ví phường vải",
    origin: {
      vi: "Bản thu hợp ca nam nữ kinh điển của Đoàn Dân ca Nghệ Tĩnh lưu trữ trên Bài Ca Đi Cùng Năm Tháng, tái hiện đầy đủ các chặng hát dạo, hỏi Kiều, đố chữ ('Hoàng Tiên - Phụ Mẫu - Đá vàng - Duyên tình') và hát tiễn lúc canh tàn.",
      en: "A classic mixed-ensemble recording by the Nghe-Tinh Folk Song Troupe archived on Bai Ca Di Cung Nam Thang, preserving full opening, Tale of Kieu inquiry, four-character riddle, and dawn farewell stages.",
    },
    artisticMeaning: {
      vi: "Giữ nguyên toàn bộ lớp lang cổ điển và phương ngữ Xứ Nghệ mộc mạc ('nỏ ưng', 'bởi Lạo Bán tơ', 'ba vạn sáu ngàn ngày nỏ xa') tạo nên chuẩn mực nghệ thuật cho hát Ví phường vải.",
      en: "Preserves complete classical dialogic architecture and authentic Nghe-Tinh dialect, serving as a benchmark archival rendition of Phuong Vai singing.",
    },
    lyrics: {
      vi: `Nữ:
Người ơi... tắn tằn róc rách
Vì chưng kéo (ờ...ơ...ơ) vải...
Nên sinh ra (ờ...ơ) phường.
Nguyệt dạ canh (à) trường
Dăm ba o ngồi (ờ...ơ) lại
Trước là nghề (ơ) bông (ờ...ơ) vải
Sau đàn hát (à) vui (ờ..ơ) chơi (ơ)
Trăng gió mát (à) gởi (à ơ) lời
Xa quay nên (ơ) cung (ơ) vải
Khung dệt thành (ơ) tấm (ơ) vải.
Dừng xa (ơ...ơ) khoan kéo ... (ờ...ơ) phường
Hình như có khách, viễn phương tới nhà... đó.

Nam:
Người ơi... chứ đồn đây có gái (ì) hát (ơ...ơ) tài
Để ta đối (ờ..ơ) địch một vài (ơ) trống canh
Chứ dẫu thua dẫu được cũng đành
Bỏ công nghiên (ờ..ơ) bút sách đèn bấy lâu.

Nữ:
Hỡi là người ơi ơ....ơ...
Nghe Chàng thông thạo Thúy Kiều
Gặp đây xin (ờ...ơ..) hỏi mấy điều (mà) phân (ơ) minh.
Vì sao Viên ngoại lai Kinh,
Vì sao Kiều (ờ...ờ...ơ) phải bán mình chuộc (ờ...ơ...ơ) Cha (ơ...)?

Nam:
Này em ơi.., chứ Anh đây Quốc ngữ trự hay
Thúy Kiều cũng thạo xin giãi bày cùng Đào thơ
Chứ vu oan bởi Lạo Bán tơ
Cho nên Viên (ờ...ơ) ngoại bất ngờ lai Kinh
Vì chưng hiếu nặng hơn tình
Cho nên Kiều (ờ...ơ) phải bán mình chuộc Cha.

Nữ:
Hỏi chự chi anh chôn xuống đất
Hỏi chự chi anh cất lên đầu
Hỏi chự chi anh mang không nổi
Hỏi chự gì gió thổi không bay
Trai nam nhi đối đặng
Em trao tay lạng (ơ) vàng.

Nam:
Này em ơi,
Chự Hoàng Tiên anh chôn xuống đất
Chự Phụ Mậu anh cất lên đầu
Chự Đá vàng anh mang không nổi
Chự Duyên tình gió thổi không bay
Em trao chi cho anh thỏa dạ
Chứ trao lạng vàng... anh nỏ ưng.

Nữ:
Người ơi, xuống dưới Sông Lam bắt con cá (ờ...ơ) lội
Lên Núi Hồng Lĩnh hái một trái sim.

Nam:
Có thương nhau anh mới đi tìm
Bây giờ kháp mặt như Kim kháp (ơ) Kiều.

Nữ:
Hỡi là người ơi ơ...
Duyên đôi ta hội ngộ tình cờ
Ngọn đèn em (ờ...ờ...ơ) vạt câu thơ anh (ờ...ơ ...ơ) đề.

Nam:
Chứ ra về nhớ lắm em ơi
Nhớ xa em (ờ...ơ) kéo nhớ lời em than.

Nữ:
Ờ ... ơ... chưa đi anh đạ vội về
Đạ đi đừng vội, vội về đừng (ơ) đi.

Nam:
Người ơi, muối ba năm muối đương còn (ơ) mặn.

Nữ:
Gừng chín tháng gừng hãy còn cay.

Nam+Nữ:
Đôi ta tình nặng nghĩa dày
Dù có xa nhau đi chăng (ơ) nữa
Thì ba vạn sáu ngàn ngày nỏ (ơ) xa.`,
      en: `Women:
Oh dear friend... spinning wheels hum softly,
Because of spinning cotton thread,
Our village weaving guild was born.
Beneath the long moonlit night,
Several young women gather together,
First to ply our cotton craft,
Then to share joyful songs and strings.
Cool moonlight and gentle breeze carry our words,
Spinning wheels tune the rhythm of thread,
And wooden looms weave cloth into fine fabric.
Pause your wheels a moment, guild sisters—
It seems a traveler from afar has arrived at our gate...

Men:
Oh dear sisters... rumor spreads of gifted singers here,
Allow us to trade verses for a watch or two of the night.
Whether we win or yield, we are wholly content,
So our years of ink and lamp-lit study find worthy match.

Women:
Oh dear stranger...
Hearing how deeply you know The Tale of Kieu,
Permit us to ask a few plain questions to make things clear:
Why was Old Scholar Vien rushed to the capital,
And why did Lady Kieu have to sell herself to ransom her father?

Men:
Listen kindly, dear maid—I read both National Script and classical letters,
And know The Tale of Kieu well enough to explain clearly to you:
Slandered falsely by the silk merchant Ban To,
Old Scholar Vien was abruptly summoned to the capital;
Because filial duty outweighed romantic love,
Kieu chose to sell herself to ransom her father's life.

Women:
Tell me which words you bury deep beneath the earth,
Which words you lift respectfully above your head,
Which words prove too heavy to carry away,
And which words no wind can ever blow apart?
If you, a worthy man, match this riddle cleanly,
I will place a bar of gold in your hands.

Men:
Listen well, dear maid:
Ancestors' name is laid reverently in earth,
Father and Mother are honored above our heads,
Steadfast Granite vows are too precious to carry away,
And Destined Love no wind can ever scatter.
Give me instead what truly gladdens my heart—
For mere gold bars... I have no wish at all.

Women:
Oh dear friend, descend to the Lam River to catch a swimming fish,
Climb Mount Hong Linh to pick a wild myrtle berry.

Men:
Only true affection guided my long journey to seek you,
Now our meeting shines like Kim Trong reuniting with Kieu.

Women:
Oh dear friend...
Destiny brings us together by gentle chance,
While I trim the lampwick beside the poem you brush.

Men:
Once I depart, how deeply I will miss you, dear—
Missing the spinning wheel you turned and every tender verse.

Women:
Ah... before you even stayed awhile, you rush to leave;
Once you came, linger kindly—if you must part, stay a little longer!

Men:
Oh dear friend, salt aged three years still keeps its keen savor.

Women:
And ginger aged nine months still keeps its warm sting.

Both Ensemble Voices:
Our bond is deep and heavy with devotion;
Even should distance part our steps awhile,
Not even thirty-six thousand days could tear our hearts apart.`,
    },
    performanceContext: {
      vi: "Hợp ca nam nữ Đoàn Dân ca Nghệ Tĩnh lưu trữ trên kho tư liệu Bài Ca Đi Cùng Năm Tháng.",
      en: "Archival chorus recording by the Nghe-Tinh Folk Song Ensemble on Bai Ca Di Cung Nam Thang.",
    },
    region: "Hà Tĩnh - Nghệ Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/vi-phuong-vai-472.html",
    originalSourceUrl:
      "https://nhandan.vn/con-ai-hat-vi-phuong-vai-o-truong-luu-post293948.html",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng — Ví phường vải (Đoàn Dân ca Nghệ Tĩnh)",
    referenceDocName: "Báo Nhân Dân — Còn ai hát ví phường vải ở Trường Lưu",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Bảo tồn Di sản Xứ Nghệ",
  },
  {
    slug: "vi-doi-dap-nguu-khuyen-ky-tai",
    title: {
      vi: "Phong thư sông Lam (Điệu Ví Giận Thương — NSND Thanh Huyền)",
      en: "Letter from the Lam River (Vi Gian Thuong — People's Artist Thanh Huyen)",
    },
    genre: "Ví giặm đối đáp",
    origin: {
      vi: "Tác phẩm Dân ca Nghệ Tĩnh nổi tiếng theo điệu Ví Giận Thương (Sáng tác lời: Nguyễn Trung Phong | Cải biên: Dân Huyền | Thể hiện: NSND Thanh Huyền), khắc họa lời nhắn gửi sắt son giữa hậu phương Núi Hồng – Sông Lam và tiền tuyến.",
      en: "Celebrated Nghe-Tinh folk song set to the Vi Gian Thuong cadence (Lyrics: Nguyen Trung Phong; Arrangement: Dan Huyen; Sung by People's Artist Thanh Huyen), conveying devoted correspondence across Mount Hong Linh and the Lam River.",
    },
    artisticMeaning: {
      vi: "Kết tinh chiều sâu trữ tình và lòng thủy chung son sắt qua hình ảnh Núi Hồng Lĩnh xanh xanh, dòng Lam hiền hòa và những câu hát giao cảm giữa hai miền thương nhớ.",
      en: "Embodies deep lyrical tenderness and unwavering devotion framed by Mount Hong Linh and the emerald Lam River.",
    },
    lyrics: {
      vi: `Phong thư em gửi tin lành
Em xin kể lại để anh thêm tỏ tường
Nơi xóm nhỏ hậu phương thân thương
Luôn kiên cường và rất dũng cảm
Mấy năm qua bao nhọc nhằn chẳng quản
Đồng quê ta lên năm tấn được mùa
Bận thì bận mà vui càng vui
Bận thì bận mà vui càng vui
Vui tưng bừng quê hương mở hội
Anh yêu ơi muôn lời em nhắn gửi
Súng chắc tay gìn giữ đất trời.

Phong thư em gửi tin lành
Em xin kể lại để anh thêm tỏ tường
Núi Hồng Lĩnh dòng Lam xanh xanh
Nơi quê mình lừng danh gái đảm
Mấy năm qua vẫn vững vàng chung thủy
Việc công tư em lo liệu vẹn tròn
Một lời dặn mà thương càng thương
Mỗi lần dặn mà thương càng thương
Thương anh nhiều nên em chờ đợi
Anh yêu ơi em mong tin thắng lợi
Lời thề xưa trọn nghĩa vẹn tình.`,
      en: `This letter brings joyful news from home,
Let me recount everything clearly so you feel close;
Here in our beloved home village,
Spirits stay resilient and brave through every hardship,
Fields yield rich five-ton harvests in festive pride—
However busy our days, our hearts grow brighter still,
Sending ten thousand heartfelt wishes to keep the sky and earth secure.

This letter brings joyful news from home,
Beneath Mount Hong Linh and the emerald Lam River;
Steadfast and faithful through every season,
Every word of longing deepens my affection—
Awaiting news of victory while guarding our timeless vow.`,
    },
    performanceContext: {
      vi: "Bản thu âm thanh Dân ca Nghệ Tĩnh (Điệu Ví Giận Thương — Trình bày: NSND Thanh Huyền) lưu trữ trên kho tư liệu Bài Ca Đi Cùng Năm Tháng.",
      en: "Archival Vi Gian Thuong folk recording performed by People's Artist Thanh Huyen on Bai Ca Di Cung Nam Thang.",
    },
    region: "Hồng Lĩnh – Sông Lam (Nghệ Tĩnh)",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/phong-thu-song-lam-39.html",
    originalSourceUrl:
      "https://baohatinh.vn/vi-giam-va-nhung-tho-san-cua-van-hoa-xu-nghe-post274079.html",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng — Phong thư sông Lam (NSND Thanh Huyền)",
    referenceDocName:
      "Báo Hà Tĩnh — Ví, giặm và những thổ sản văn hóa xứ Nghệ",
    copyrightSource:
      "Dân ca Nghệ Tĩnh (Nguyễn Trung Phong — Cải biên: Dân Huyền) — Lưu trữ tư liệu trên BCĐCNT",
  },
  {
    slug: "vi-phuong-non-doi-dap-truong-luu",
    title: {
      vi: "Trai phường Nón Tiên Điền — Gái phường Vải Trường Lưu (Lời cổ)",
      en: "Tien Dien Hat-Makers & Truong Luu Weavers — Classic Dialogue",
    },
    genre: "Ví phường nón",
    origin: {
      vi: "Tái hiện truyền thống giao duyên lừng danh giữa trai phường nón Tiên Điền (Nghi Xuân) và gái phường vải Trường Lưu (Can Lộc) — gắn liền với kiệt tác 'Thác lời trai phường nón' của Đại thi hào Nguyễn Du và câu ví đối đáp Trường Lưu.",
      en: "Reenacts the storied courtship exchange between Tien Dien hat-makers (Nghi Xuan) and Truong Luu cotton-spinners (Can Loc), closely linked to Nguyen Du's famed poem 'On Behalf of the Hat-Guild Youth'.",
    },
    artisticMeaning: {
      vi: "Khắc họa chiều sâu bác học lẫn hồn hậu của câu ví Hà Tĩnh bên núi Hồng, bến đò Cài và khung cửi Trường Lưu — minh chứng mối duyên văn hóa gắn bó giữa thi ca cổ điển và dân ca Xứ Nghệ.",
      en: "Unites classical literary polish with earthy guild craft, honoring the historic link between Nguyen Du's poetry and Nghe-Tinh folk singing.",
    },
    lyrics: {
      vi: `[Trích lời cổ "Thác lời trai phường nón" (Nguyễn Du) & câu ví đối đáp Trường Lưu — Tiên Điền]

Tiếc thay duyên Tấn phận Tần,
Chưa quen đã lạ chưa gần đã xa.
...
Hồng Sơn cao ngất mấy trùng,
Đò Cài mấy trượng thì tình bấy nhiêu.
Làm chi cắc cớ lắm điều,
Mới đêm hôm trước lại chiều hôm nay.

Quê nhà nắng sớm mưa mai,
Đã buồn giở đến lịp tơi càng buồn.
Thờ ơ bó vọt đống sườn,
Đã nhàm bẹ móc lại hờn nắm dang...

Đáp tình phường vải:
Muối ba năm muối đương còn mặn,
Gừng chín tháng gừng hãy còn cay.
Đôi ta tình nặng nghĩa dày,
Dù có xa nhau đi chăng nữa,
Thì ba vạn sáu ngàn ngày nỏ xa.`,
      en: `[Classic Excerpt from Nguyen Du's "Thac Loi Trai Phuong Non" & Truong Luu–Tien Dien Dialogue]

What pity for a match like Tan and Tan of old—
Estranged before acquaintance, parted before drawing near...
As high as Mount Hong Linh towers ridge upon ridge,
As deep as Do Cai Ferry measures fathom for fathom, so deep is my affection!
Why linger teasingly with such coyness,
Just last night together, yet cold again by evening?

Back home through morning sun and evening rain,
Lonely hearts grow sadder lifting unfinished palm-leaf frames;
Hands droop beside bamboo ribs stacked in the corner,
Weary of leaf sheaves and sighing over rattan bindings...

Weavers' faithful answer:
Salt aged three years still keeps its savor,
Ginger aged nine months still keeps its fiery warmth.
Between us, affection is deep and heavy with devotion;
Even should miles divide us awhile,
Thirty-six thousand days could never drift us apart.`,
    },
    performanceContext: {
      vi: "Diễn xướng lời cổ phục dựng không gian giao lưu giữa phường nón Tiên Điền và phường vải Trường Lưu do tập thể các nghệ nhân Hà Tĩnh thể hiện trên Truyền Hình Hà Tĩnh.",
      en: "Classic dialogue performed by Ha Tinh folk artisans recreating the exchange between Tien Dien hat-makers and Truong Luu weavers.",
    },
    region: "Tiên Điền (Nghi Xuân) – Trường Lưu (Can Lộc)",
    isCopyrighted: false,
    youtubeVideoId: "aTaeKyrXdAw",
    listenUrl: "https://www.youtube.com/watch?v=aTaeKyrXdAw",
    originalSourceUrl:
      "https://baohatinh.vn/di-san-truong-luu-ngoc-cang-mai-cang-sang-post250393.html",
    listenSourceName:
      "Truyền Hình Hà Tĩnh (YouTube — Trai phường Nón Tiên Điền & Gái phường Vải Trường Lưu)",
    referenceDocName: "Báo Hà Tĩnh — Di sản Trường Lưu, ngọc càng mài càng sáng",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Truyền Hình Hà Tĩnh",
  },
];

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

export function extractYouTubeVideoId(url: string): string {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (host.includes("youtu.be")) {
      return parsed.pathname.replace(/^\/+/, "").split("/")[0] || "";
    }
    if (host.includes("youtube.com")) {
      return parsed.searchParams.get("v") || "";
    }
  } catch {
    // ignore malformed URL
  }
  return "";
}

/**
 * Kiểm duyệt cực kỳ chặt chẽ: chỉ chọn lọc bài dân ca cổ truyền Hà Tĩnh / Nghệ Tĩnh
 * thực sự miễn phí bản quyền (di sản dân gian truyền khẩu), loại trừ ca khúc hiện đại/thương mại.
 */
export function evaluateFreeViGiamFolklore(input: {
  title: string;
  description?: string;
  authorOrChannel?: string;
}): { eligible: boolean; reason: string; inferredGenre: ViGiamGenre } {
  const titleLower = (input.title || "").toLowerCase();
  const combined = `${input.title || ""} ${input.description || ""} ${input.authorOrChannel || ""}`.toLowerCase();

  // Loại bỏ các ca khúc sáng tác hiện đại có bản quyền tác giả cá nhân hoặc video thương mại/karaoke
  const commercialOrModernBlocked =
    /(\bnhạc sĩ\b|\bsáng tác\s*:|\btác giả nhạc\b|\bthơ\s*:|\bremix\b|\blofi\b|\bkaraoke\b|\bofficial\s*mv\b|\bmusic video\b|\bmv official\b|\bcover bản quyền\b|©|all rights reserved|\bumg\b|\bsme\b|\bwarner\b|giận mà thương|một khúc tâm tình|người đi xây hồ kẻ gỗ|đi mô rồi cũng nhớ|hà tĩnh mình thương|neo đậu bến quê|tìm em câu ví sông lam|ai vào xứ nghệ|đêm nghe hát đò đưa nhớ bác|hát về cây lúa hôm nay)/i;

  if (commercialOrModernBlocked.test(combined)) {
    return {
      eligible: false,
      reason: "Chứa dấu hiệu ca khúc hiện đại hoặc bản ghi thương mại có bản quyền",
      inferredGenre: "Khác",
    };
  }

  // Bắt buộc có tín hiệu Dân ca Ví, Giặm / dân ca Nghệ Tĩnh cổ truyền
  const folkloreSignals =
    /(ví phường vải|ví đò đưa|ví phường cấy|ví phường nón|giặm ru|giặm vè|giặm kể|giặm đức|hát ví|hát giặm|ví giặm|ví, giặm|dân ca ví|phụ tử tình thâm|mời trầu|đối đáp giao duyên|trường lưu|tiên điền|sông la|hồng lam|hà tĩnh|xứ nghệ)/i;

  if (!folkloreSignals.test(titleLower) && !folkloreSignals.test(combined)) {
    return {
      eligible: false,
      reason: "Không thuộc chủ đề Dân ca Ví, Giặm cổ truyền Hà Tĩnh",
      inferredGenre: "Khác",
    };
  }

  let inferredGenre: ViGiamGenre = "Ví giặm đối đáp";
  if (/phường vải|mời trầu/.test(combined)) inferredGenre = "Ví phường vải";
  else if (/đò đưa/.test(combined)) inferredGenre = "Ví đò đưa";
  else if (/phường cấy/.test(combined)) inferredGenre = "Ví phường cấy";
  else if (/phường nón/.test(combined)) inferredGenre = "Ví phường nón";
  else if (/giặm ru|phụ tử tình thâm/.test(combined)) inferredGenre = "Giặm ru";
  else if (/giặm vè/.test(combined)) inferredGenre = "Giặm vè";
  else if (/giặm kể/.test(combined)) inferredGenre = "Giặm kể";

  return {
    eligible: true,
    reason: "Hợp lệ chuẩn Di sản Dân ca cổ truyền miễn phí bản quyền",
    inferredGenre,
  };
}

/**
 * Xác thực đường dẫn tư liệu tham khảo chính thống phải trả về HTTP 200 thực sự
 * và không phải trang tìm kiếm hay trang lỗi.
 */
export async function verifyRealReferenceUrl(rawUrl: string): Promise<boolean> {
  const url = (rawUrl || "").trim();
  if (!url) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    const lower = url.toLowerCase();
    if (
      /wikipedia\.org|wikimedia\.org|dancaxunghe\.vn|tim-kiem|\/search\b|\/results\b/.test(
        lower
      )
    ) {
      return false;
    }
    const res = await fetch(url, {
      headers: { "User-Agent": BROWSER_UA, Accept: "text/html,*/*;q=0.8" },
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    if (res.status !== 200) return false;
    const html = await res.text();
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    if (/404|not found|không tìm thấy/i.test(title)) {
      return false;
    }
    return html.length > 500;
  } catch {
    return false;
  }
}

/**
 * Xác thực đường dẫn trang phát nhạc / diễn xướng tham khảo phải là link thật:
 * - Với YouTube: kiểm tra trực tiếp qua youtube.com/oembed trả HTTP 200 & title hợp lệ.
 * - Với trang web nghe nhạc (vd bcdcnt.net): kiểm tra HTTP 200 & có player/stream âm thanh thật.
 */
export async function verifyRealMusicListenUrl(rawUrl: string): Promise<{
  ok: boolean;
  verifiedTitle?: string;
  verifiedAuthor?: string;
  youtubeId?: string;
}> {
  const url = (rawUrl || "").trim();
  if (!url) return { ok: false };

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { ok: false };
    }
    const lower = url.toLowerCase();
    if (/tim-kiem|\/search\b|\/results\?search_query=/.test(lower)) {
      return { ok: false };
    }

    const ytId = extractYouTubeVideoId(url);
    if (ytId) {
      const watchUrl = `https://www.youtube.com/watch?v=${ytId}`;
      const oe = await fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`,
        {
          headers: { "User-Agent": BROWSER_UA },
          signal: AbortSignal.timeout(5500),
          cache: "no-store",
        }
      );
      if (oe.status !== 200) return { ok: false };
      const data = (await oe.json()) as {
        title?: string;
        author_name?: string;
      };
      if (!data?.title) return { ok: false };
      return {
        ok: true,
        verifiedTitle: data.title,
        verifiedAuthor: data.author_name,
        youtubeId: ytId,
      };
    }

    const res = await fetch(url, {
      headers: { "User-Agent": BROWSER_UA, Accept: "text/html,*/*;q=0.8" },
      signal: AbortSignal.timeout(6000),
      cache: "no-store",
    });
    if (res.status !== 200) return { ok: false };
    const html = await res.text();
    const visibleHtml = html.replace(/<script[\s\S]*?<\/script>/gi, "");
    if (/đang bị mất dữ liệu|chưa có bản thu/i.test(visibleHtml)) {
      return { ok: false };
    }
    const hasAudioMedia =
      /<audio\b/i.test(html) || /\.(mp3|ogg|m4a|wav)\b/i.test(html);
    if (!hasAudioMedia) return { ok: false };
    const pageTitle = html
      .match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
      ?.replace(/\s+/g, " ")
      .trim();
    return { ok: true, verifiedTitle: pageTitle };
  } catch {
    return { ok: false };
  }
}

async function generateBilingualSongFromRssMetadata(input: {
  titleVi: string;
  channelName: string;
  genre: ViGiamGenre;
}): Promise<{
  title: { vi: string; en: string };
  origin: { vi: string; en: string };
  artisticMeaning: { vi: string; en: string };
  lyrics: { vi: string; en: string };
  performanceContext: { vi: string; en: string };
} | null> {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = `Bạn là chuyên gia Di sản Dân ca Ví, Giặm Nghệ Tĩnh (UNESCO 2014).
Dựa trên video công khai chính thống từ kênh "${input.channelName}" có tiêu đề: "${input.titleVi}" (thể loại gợi ý: ${input.genre}):

YÊU CẦU:
1. Chỉ chuẩn hóa nếu đây là làn điệu hoặc tiết mục diễn xướng Dân ca Ví, Giặm cổ truyền lưu truyền dân gian (không bản quyền thương mại). Nếu tiêu đề có dấu hiệu ca khúc nhạc nhẹ hiện đại có bản quyền thì trả {"isFreeTraditional": false}.
2. TUYỆT ĐỐI KHÔNG tự sáng tác hay bịa đặt lời bài hát không khớp với tiết mục trong video. Nếu không chắc nguyên văn lời cổ được trình diễn trong video, hãy ghi rõ ghi chú tư liệu ghi hình trực tiếp từ kênh nguồn (tên tiết mục, nghệ nhân/CLB nếu có trong tiêu đề) và mời người dùng mở liên kết YouTube để nghe trực tiếp.
3. Trả về đúng JSON hợp lệ:
{
  "isFreeTraditional": true,
  "title": { "vi": "Tên chuẩn tiếng Việt", "en": "English title" },
  "origin": { "vi": "Xuất xứ và hoàn cảnh diễn xướng (2-3 câu)", "en": "Origin and folk background in English" },
  "artisticMeaning": { "vi": "Giá trị nghệ thuật (2 câu)", "en": "Artistic significance in English" },
  "lyrics": { "vi": "Nguyên văn lời cổ nếu biết chắc chắn, hoặc ghi chú tư liệu nghe/xem trực tiếp tại liên kết nguồn", "en": "Verbatim English translation or direct source watch note" },
  "performanceContext": { "vi": "Không gian diễn xướng truyền thống", "en": "Performance context in English" }
}`;

    const resp = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: { responseMimeType: "application/json", temperature: 0.25 },
    });
    const parsed = JSON.parse(resp.text || "{}") as {
      isFreeTraditional?: boolean;
      title?: { vi: string; en: string };
      origin?: { vi: string; en: string };
      artisticMeaning?: { vi: string; en: string };
      lyrics?: { vi: string; en: string };
      performanceContext?: { vi: string; en: string };
    };
    if (
      parsed.isFreeTraditional === false ||
      !parsed.title?.vi ||
      !parsed.origin?.vi ||
      !parsed.lyrics?.vi
    ) {
      return null;
    }
    return {
      title: parsed.title,
      origin: parsed.origin,
      artisticMeaning: parsed.artisticMeaning ?? parsed.origin,
      lyrics: parsed.lyrics,
      performanceContext: parsed.performanceContext ?? {
        vi: "Diễn xướng Dân ca Ví, Giặm cổ truyền Nghệ Tĩnh",
        en: "Traditional Nghe-Tinh Vi-Giam folk performance",
      },
    };
  } catch {
    return null;
  }
}

export interface ViGiamSyncReport {
  auditedExisting: number;
  healedLinks: number;
  clearedBrokenLinks: number;
  addedSongs: string[];
  elapsedMs: number;
}

/**
 * Chu kỳ quét tự động mỗi 5 phút dành riêng cho Kho Dân ca, Ví, Giặm Hà Tĩnh:
 * 1. Rà soát & xác minh trực tiếp link tư liệu + trang phát nhạc thật của bài hiện có.
 * 2. Chọn lọc bổ sung tối đa `limit` bài dân ca cổ truyền miễn phí bản quyền mỗi 5 phút.
 */
export async function runViGiamFiveMinuteSync(
  limit = 1
): Promise<ViGiamSyncReport> {
  const startedAt = Date.now();
  await connectDB();

  const seedLookup = new Map<string, SeedViGiamSong>(
    [...SEED_VIGIAM_SONGS, ...EXTRA_FREE_VIGIAM_POOL].map((s) => [s.slug, s])
  );

  // 1. Rà soát sức khỏe link thật cho tối đa 3 bài cũ nhất mỗi chu kỳ 5 phút
  const oldestExisting = await ViGiamSong.find({})
    .sort({ lastSyncedAt: 1 })
    .limit(3);

  let auditedExisting = 0;
  let healedLinks = 0;
  let clearedBrokenLinks = 0;

  for (const song of oldestExisting) {
    if (Date.now() - startedAt > 7500) break;
    auditedExisting++;
    let modified = false;

    const seededFallback = seedLookup.get(song.slug);

    if (song.originalSourceUrl) {
      const refOk = await verifyRealReferenceUrl(song.originalSourceUrl);
      if (!refOk) {
        if (seededFallback?.originalSourceUrl) {
          song.originalSourceUrl = seededFallback.originalSourceUrl;
          song.referenceDocName = seededFallback.referenceDocName;
          healedLinks++;
        } else {
          song.originalSourceUrl = "";
          clearedBrokenLinks++;
        }
        modified = true;
      }
    } else if (seededFallback?.originalSourceUrl) {
      const refOk = await verifyRealReferenceUrl(
        seededFallback.originalSourceUrl
      );
      if (refOk) {
        song.originalSourceUrl = seededFallback.originalSourceUrl;
        song.referenceDocName = seededFallback.referenceDocName;
        healedLinks++;
        modified = true;
      }
    }

    const listenTarget = song.listenUrl || "";
    if (listenTarget) {
      const playCheck = await verifyRealMusicListenUrl(listenTarget);
      if (!playCheck.ok) {
        if (seededFallback?.listenUrl) {
          song.listenUrl = seededFallback.listenUrl;
          song.youtubeVideoId = seededFallback.youtubeVideoId;
          song.listenSourceName = seededFallback.listenSourceName;
          healedLinks++;
        } else {
          song.listenUrl = "";
          song.youtubeVideoId = "";
          clearedBrokenLinks++;
        }
        modified = true;
      }
    } else if (seededFallback?.listenUrl) {
      const playCheck = await verifyRealMusicListenUrl(seededFallback.listenUrl);
      if (playCheck.ok) {
        song.listenUrl = seededFallback.listenUrl;
        song.youtubeVideoId = playCheck.youtubeId || seededFallback.youtubeVideoId;
        song.listenSourceName = seededFallback.listenSourceName;
        healedLinks++;
        modified = true;
      }
    }

    // Kiểm tra lại quy tắc miễn phí bản quyền cho bài gắn nhãn không bản quyền
    if (!song.isCopyrighted) {
      const check = evaluateFreeViGiamFolklore({
        title: song.title?.vi || "",
        description: song.origin?.vi || "",
        authorOrChannel: song.copyrightSource || "",
      });
      if (!check.eligible && !seedLookup.has(song.slug)) {
        await ViGiamSong.deleteOne({ _id: song._id }).catch(() => undefined);
        continue;
      }
    }

    song.lastSyncedAt = new Date();
    if (modified || !song.licenseStatus) {
      song.licenseStatus = song.isCopyrighted
        ? "Protected Copyright (Trích đoạn nghiên cứu)"
        : "Public Domain Folklore (Miễn phí bản quyền)";
    }
    await song.save().catch(() => undefined);
  }

  // 2. Bổ sung tối đa `limit` bài Dân ca, Ví, Giặm cổ truyền miễn phí bản quyền mới
  const addedSongs: string[] = [];
  const allDocs = await ViGiamSong.find(
    {},
    { slug: 1, listenUrl: 1, youtubeVideoId: 1, "title.vi": 1 }
  ).lean();
  const existingSlugs = new Set(allDocs.map((d) => d.slug));
  const existingVideoIds = new Set(
    allDocs.map((d) => d.youtubeVideoId).filter(Boolean)
  );
  const existingListenUrls = new Set(
    allDocs.map((d) => d.listenUrl).filter(Boolean)
  );

  // Tầng A: Ưu tiên quét từ kho ứng viên cổ truyền chuẩn hóa chưa có trong DB
  for (const candidate of EXTRA_FREE_VIGIAM_POOL) {
    if (addedSongs.length >= limit || Date.now() - startedAt > 12000) break;
    if (existingSlugs.has(candidate.slug)) continue;
    if (
      candidate.listenUrl &&
      existingListenUrls.has(candidate.listenUrl)
    ) {
      continue;
    }

    const freeCheck = evaluateFreeViGiamFolklore({
      title: candidate.title.vi,
      description: candidate.origin.vi,
      authorOrChannel: candidate.copyrightSource,
    });
    if (!freeCheck.eligible) continue;

    const [refOk, musicCheck] = await Promise.all([
      verifyRealReferenceUrl(candidate.originalSourceUrl),
      verifyRealMusicListenUrl(candidate.listenUrl),
    ]);
    if (!refOk || !musicCheck.ok) continue;

    await ViGiamSong.updateOne(
      { slug: candidate.slug },
      {
        $setOnInsert: {
          ...candidate,
          youtubeVideoId: musicCheck.youtubeId || candidate.youtubeVideoId,
          licenseStatus: "Public Domain Folklore (Miễn phí bản quyền)",
          lastSyncedAt: new Date(),
        },
      },
      { upsert: true }
    );

    existingSlugs.add(candidate.slug);
    if (musicCheck.youtubeId) existingVideoIds.add(musicCheck.youtubeId);
    addedSongs.push(candidate.title.vi);
  }

  // Tầng B: Nếu kho chuẩn hóa đã đầy đủ, quét trực tiếp từ kênh YouTube chính thống Truyền Hình Hà Tĩnh / Nghệ An TV
  if (addedSongs.length < limit && Date.now() - startedAt < 10500) {
    const feedIndex = Math.floor(Date.now() / (1000 * 60)) % OFFICIAL_BROADCAST_RSS_FEEDS.length;
    const feedSource = OFFICIAL_BROADCAST_RSS_FEEDS[feedIndex];
    try {
      const xml = await fetch(feedSource.rssUrl, {
        headers: { "User-Agent": BROWSER_UA },
        signal: AbortSignal.timeout(4500),
        cache: "no-store",
      }).then((r) => (r.ok ? r.text() : ""));

      const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/gi)];
      for (const match of entries) {
        if (addedSongs.length >= limit || Date.now() - startedAt > 13000) break;
        const entry = match[1];
        const videoId = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim() || "";
        const rawTitle =
          entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() || "";
        if (!videoId || !rawTitle || existingVideoIds.has(videoId)) continue;

        const cleanTitle = rawTitle.replace(/\s+/g, " ").trim();
        const slug = toSlug(cleanTitle);
        if (!slug || existingSlugs.has(slug)) continue;

        const gate = evaluateFreeViGiamFolklore({
          title: cleanTitle,
          authorOrChannel: feedSource.channelName,
        });
        if (!gate.eligible) continue;

        const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
        const [musicCheck, refOk] = await Promise.all([
          verifyRealMusicListenUrl(watchUrl),
          verifyRealReferenceUrl(feedSource.defaultReferenceUrl),
        ]);
        if (!musicCheck.ok || !refOk) continue;

        const geminiData = await generateBilingualSongFromRssMetadata({
          titleVi: cleanTitle,
          channelName: feedSource.channelName,
          genre: gate.inferredGenre,
        });
        if (process.env.GEMINI_API_KEY && !geminiData) continue;

        await ViGiamSong.updateOne(
          { slug },
          {
            $setOnInsert: {
              slug,
              title: geminiData?.title ?? {
                vi: cleanTitle,
                en: `${cleanTitle} (Nghe-Tinh Folk Heritage)`,
              },
              genre: gate.inferredGenre,
              origin: geminiData?.origin ?? {
                vi: `Tiết mục Dân ca Ví, Giặm cổ truyền vùng Hà Tĩnh - Nghệ Tĩnh do ${feedSource.channelName} phát sóng nhằm bảo tồn di sản phi vật thể UNESCO.`,
                en: `Traditional Nghe-Tinh Vi-Giam folk heritage broadcast by ${feedSource.channelName} for non-commercial UNESCO preservation.`,
              },
              artisticMeaning: geminiData?.artisticMeaning ?? {
                vi: "Lưu giữ âm hưởng luyến láy mộc mạc và bản sắc văn hóa sông Lam, núi Hồng của cộng đồng cư dân Hà Tĩnh.",
                en: "Preserves authentic vocal ornamentations and regional cultural identity of Ha Tinh.",
              },
              lyrics: geminiData?.lyrics ?? {
                vi: `Làn điệu ${gate.inferredGenre} truyền thống Xứ Nghệ.\nQuý khán giả vui lòng mở liên kết trang phát chính thống từ ${feedSource.channelName} bên dưới để thưởng thức trọn vẹn tiết mục diễn xướng.`,
                en: `Traditional ${gate.inferredGenre} heritage piece.\nPlease open the official ${feedSource.channelName} broadcast page below to enjoy the full performance.`,
              },
              performanceContext: geminiData?.performanceContext ?? {
                vi: `Diễn xướng phục dựng trên sóng ${feedSource.channelName}.`,
                en: `Broadcast cultural performance on ${feedSource.channelName}.`,
              },
              region: "Hà Tĩnh - Nghệ Tĩnh",
              isCopyrighted: false,
              youtubeVideoId: videoId,
              listenUrl: watchUrl,
              originalSourceUrl: feedSource.defaultReferenceUrl,
              listenSourceName: `${feedSource.channelName} (YouTube chính thống)`,
              referenceDocName: feedSource.defaultReferenceName,
              licenseStatus: "Public Domain Folklore (Miễn phí bản quyền)",
              copyrightSource: `Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — ${feedSource.channelName}`,
              lastSyncedAt: new Date(),
            },
          },
          { upsert: true }
        );

        existingSlugs.add(slug);
        existingVideoIds.add(videoId);
        addedSongs.push(cleanTitle);
      }
    } catch {
      // Bỏ qua nếu RSS tạm thời gián đoạn, bảo toàn bài hiện có
    }
  }

  return {
    auditedExisting,
    healedLinks,
    clearedBrokenLinks,
    addedSongs,
    elapsedMs: Date.now() - startedAt,
  };
}
