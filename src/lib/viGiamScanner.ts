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

const EXTRA_FREE_VIGIAM_POOL: SeedViGiamSong[] = [
  {
    slug: "vi-phuong-vai-moi-trau-co",
    title: {
      vi: "Ví phường vải cổ truyền: Mời trầu kết duyên",
      en: "Ancient Spinning-Guild Vi: Betel-Offering Courtship",
    },
    genre: "Ví phường vải",
    origin: {
      vi: "Làn điệu hát mời trầu cổ truyền mở đầu cho những canh hát phường vải thâu đêm ở Hà Tĩnh và Nghệ An. Lời ca lưu truyền dân gian hoàn toàn không có tác giả cá nhân.",
      en: "Traditional oral betel-offering opening song performed during overnight spinning-guild gatherings in Ha Tinh and Nghe An.",
    },
    artisticMeaning: {
      vi: "Mượn miếng trầu têm cánh phượng làm nhịp cầu giao cảm, thể hiện nét văn hóa ứng xử lịch thiệp, chân thành và trọng nghĩa tình của người dân Xứ Nghệ.",
      en: "Uses the traditional betel offering as a graceful social bridge reflecting sincerity, warmth, and folk courtesy.",
    },
    lyrics: {
      vi: `Miếng trầu têm cánh phượng hoàng,
Em xin dâng bạn đôi đàng làm duyên.
Tình trong nghĩa nặng đừng quên,
Dẫu cau năm bảy miếng, bền lâu suốt đời.`,
      en: `Betel leaf folded like phoenix wings,
Humbly offered to seal our friendly bond.
Never forget heartfelt loyalty within,
Through simple greetings our bond endures for life.`,
    },
    performanceContext: {
      vi: "Hát trong chặng đầu canh hát phường vải, đón bạn phương xa vừa đặt chân tới sân đình hoặc hiên nhà dệt vải.",
      en: "Sung in the opening stage when welcoming visiting singers to the weaving courtyard.",
    },
    region: "Can Lộc - Nghi Xuân, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/moi-trau-1276.html",
    originalSourceUrl:
      "https://baohatinh.vn/truong-luu-cai-noi-cua-hat-vi-phuong-vai-post91908.html",
    listenSourceName: "Bài Ca Đi Cùng Năm Tháng (Dân ca Nghệ Tĩnh — Mời trầu)",
    referenceDocName: "Báo Hà Tĩnh — Trường Lưu, cái nôi của hát Ví phường vải",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Tư liệu Trường Lưu & BCĐCNT",
  },
  {
    slug: "vi-do-dua-chuyen-phuong-vai-co",
    title: {
      vi: "Ví đò đưa chuyển phường vải cổ truyền",
      en: "Traditional Crossing: River Ferry Vi to Spinning-Guild Vi",
    },
    genre: "Ví đò đưa",
    origin: {
      vi: "Lối chuyển làn điệu độc đáo giữa Ví đò đưa sông La – sông Lam sang nhịp hát Ví phường vải chậm rãi, sâu lắng, được các nghệ nhân dân gian Hà Tĩnh – Nghệ An truyền dạy qua nhiều thế hệ.",
      en: "An authentic modal transition weaving the swaying La River boat song into contemplative spinning-guild cadences, passed down across generations of Nghe-Tinh folk artisans.",
    },
    artisticMeaning: {
      vi: "Minh họa sự linh hoạt, uyển chuyển của giọng hát Ví cổ truyền: cùng một hơi thở ngân nga có thể chuyển hóa từ không gian sông nước mênh mang về nhịp guồng tơ ấm áp.",
      en: "Demonstrates the fluid artistry of oral Vi singing, shifting seamlessly from expansive river imagery to intimate village courtyard cadences.",
    },
    lyrics: {
      vi: `Thuyền ai xuôi bến sông La,
Nghe câu ví đợi đậm đà tình quê.
Gió đưa nhành trúc la đà,
Dừng chèo ghé lại mái nhà phường em.`,
      en: `Whose wooden boat glides down the La River,
Hearing waiting Vi songs rich with homeland affection.
Breezes gently sway the riverside bamboo,
Rest your oars and visit our village spinning courtyard.`,
    },
    performanceContext: {
      vi: "Biểu diễn diễn xướng và truyền dạy dân ca cổ truyền không nhạc đệm hoặc đệm nhị, sáo trúc nhẹ nhàng.",
      en: "Performed in heritage preservation workshops either a cappella or with subtle traditional strings.",
    },
    region: "Đức Thọ - Hồng Lĩnh, Hà Tĩnh",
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
      vi: "Ví phường vải tập thể: Hợp ca lao động Xứ Nghệ",
      en: "Ensemble Spinning-Guild Vi: Traditional Nghe-Tinh Folk Chorus",
    },
    genre: "Ví phường vải",
    origin: {
      vi: "Lối hát ví đối đáp tập thể giữa các nhóm thanh niên nam nữ làng quê Hà Tĩnh xưa trong các đêm trăng quay sợi, giữ nguyên âm sắc mộc mạc và lời cổ truyền khẩu.",
      en: "Traditional communal call-and-response chorus performed by rural youths during moonlit cotton-spinning nights, preserving authentic dialect phrasing.",
    },
    artisticMeaning: {
      vi: "Tạo không khí đoàn kết cộng đồng ấm áp, xua tan mệt nhọc sau ngày dài đồng áng và nuôi dưỡng tình cảm gắn bó với quê hương.",
      en: "Fosters community solidarity after long farm work while passing down poetic oral heritage.",
    },
    lyrics: {
      vi: `Đêm trăng sáng tỏ khắp làng,
Tiếng guồng quay đều nhịp nhàng bên hiên.
Trai tài gái đảm kết duyên,
Câu hò điệu ví lưu truyền ngàn năm.`,
      en: `Bright moonlight fills the quiet village,
Spinning wheels hum smoothly beneath the eaves.
Worthy youths exchange heartfelt verses,
Passing timeless Vi songs across a thousand years.`,
    },
    performanceContext: {
      vi: "Hát xướng tập thể không nhạc đệm trong sinh hoạt câu lạc bộ và không gian di sản.",
      en: "A cappella communal singing in heritage clubs and village spaces.",
    },
    region: "Hà Tĩnh - Nghệ Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "",
    listenUrl: "https://bcdcnt.net/dan-ca/vi-phuong-vai-472.html",
    originalSourceUrl:
      "https://nhandan.vn/con-ai-hat-vi-phuong-vai-o-truong-luu-post293948.html",
    listenSourceName:
      "Bài Ca Đi Cùng Năm Tháng (Hợp ca nam nữ — Ví phường vải)",
    referenceDocName: "Báo Nhân Dân — Còn ai hát ví phường vải ở Trường Lưu",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — Bảo tồn Di sản Xứ Nghệ",
  },
  {
    slug: "vi-doi-dap-nguu-khuyen-ky-tai",
    title: {
      vi: "Ví giặm đối đáp dân gian: Ngưu khuyển kỳ tài",
      en: "Traditional Comic Debate Vi Giam: Buffalo & Dog Parable",
    },
    genre: "Ví giặm đối đáp",
    origin: {
      vi: "Tiết mục đối đáp trào lộng dân gian cổ truyền được lưu truyền tại vùng Kỳ Giang, Kỳ Anh (Hà Tĩnh), sử dụng hình tượng trâu cày và chó giữ nhà để ca ngợi lao động và nghĩa tình nông thôn.",
      en: "A witty traditional antiphonal folk debate preserved in Ky Giang, Ky Anh District (Ha Tinh), praising rural farm life through spirited dialogue.",
    },
    artisticMeaning: {
      vi: "Thể hiện khiếu hài hước thông minh, hóm hỉnh và khả năng ứng tác ngôn từ sắc sảo của người nông dân Hà Tĩnh trong sinh hoạt văn nghệ làng.",
      en: "Reflects sharp rural wit, good-natured humor, and inventive storytelling across village gatherings.",
    },
    lyrics: {
      vi: `Bên hỏi (Khách):
Ai bảo rằng trâu chậm chạp cày bừa,
Mà nuôi cả xóm sớm trưa ấm lòng?

Bên đáp (Chủ):
Trâu cày ruộng sâu tạo hạt ngọc vàng,
Chó giữ cổng ngõ cho làng bình yên.
Cả hai đều có công riêng,
Người quê trọng nghĩa giữ bền thủy chung!`,
      en: `Challenger asks:
Who calls the plow buffalo slow and plain,
When its labor feeds the entire village warm?

Responder answers:
Buffalo turns deep fields to golden grain,
While faithful watchdogs guard every gate in peace.
Each carries humble merit of its own,
And village folk honor loyal work forever!`,
    },
    performanceContext: {
      vi: "Diễn xướng đối đáp sân đình, hội diễn quần chúng của các câu lạc bộ dân ca xã huyện ở Hà Tĩnh.",
      en: "Performed as lively communal dialogue at Ha Tinh district and village folk festivals.",
    },
    region: "Kỳ Anh, Hà Tĩnh",
    isCopyrighted: false,
    youtubeVideoId: "OLX_DiRICIo",
    listenUrl: "https://www.youtube.com/watch?v=OLX_DiRICIo",
    originalSourceUrl:
      "https://baohatinh.vn/vi-giam-va-nhung-tho-san-cua-van-hoa-xu-nghe-post274079.html",
    listenSourceName:
      "Truyền Hình Hà Tĩnh (YouTube — Đối đáp Ngưu khuyển kỳ tài)",
    referenceDocName:
      "Báo Hà Tĩnh — Ví, giặm và những thổ sản văn hóa xứ Nghệ",
    copyrightSource:
      "Di sản Dân ca cổ truyền lưu truyền dân gian (Không bản quyền thương mại) — CLB Dân ca Ví, Giặm Kỳ Anh",
  },
  {
    slug: "vi-phuong-non-doi-dap-truong-luu",
    title: {
      vi: "Ví giặm đối đáp: Trai phường Nón Tiên Điền — Gái phường Vải Trường Lưu",
      en: "Historic Guild Duet: Tien Dien Hat-Makers & Truong Luu Weavers",
    },
    genre: "Ví phường nón",
    origin: {
      vi: "Tái hiện màn hát đối đáp truyền thống kinh điển giữa hai làng nghề văn hiến bậc nhất Hà Tĩnh xưa: trai phường nón Tiên Điền (Nghi Xuân) sang thăm và giao duyên cùng gái phường vải Trường Lưu (Can Lộc).",
      en: "Reenacts the storied courtship dialogue between two historic Ha Tinh craft villages: hat-makers from Tien Dien (Nghi Xuan) visiting cotton-spinners in Truong Luu (Can Loc).",
    },
    artisticMeaning: {
      vi: "Khắc họa bức tranh giao lưu văn hóa liên vùng sống động bên dãy Hồng Lĩnh — kết tinh nét tài hoa chữ nghĩa lẫn đức tính cần cù lao động truyền thống.",
      en: "Illustrates vibrant inter-village cultural exchange beneath the Hong Linh ridges, uniting craftsmanship with lyrical wit.",
    },
    lyrics: {
      vi: `Trai Tiên Điền:
Từ Tiên Điền qua bến đò xuôi,
Đem câu ví nón sang mời Trường Lưu.

Gái Trường Lưu:
Nghe danh trai nón tài hoa,
Gái phường vải đợi trăng tà đón đưa.
Dẫu cho nắng sớm chiều mưa,
Câu ca giao hữu chẳng thưa bao giờ.`,
      en: `Youth from Tien Dien:
Crossing downstream from Tien Dien landing,
We bring hat-makers' songs to greet Truong Luu.

Weavers of Truong Luu:
Hearing fame of your skilled hat artisans,
Our spinning guild waits softly beneath the late moon.
Through morning sun and evening rain alike,
Our friendly verses shall never fade.`,
    },
    performanceContext: {
      vi: "Diễn xướng phục dựng không gian giao lưu giữa các phường nghề truyền thống trên sân khấu dân ca Hà Tĩnh.",
      en: "Traditional folk-guild dialogue staged in Ha Tinh heritage showcases.",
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
2. Không bịa đặt lời bài hát nếu không chắc nguyên văn; hãy trình bày khúc dạo/mở đầu dân gian phổ thông hoặc phần giới thiệu nội dung làn điệu cổ truyền bằng song ngữ Việt - Anh.
3. Trả về đúng JSON hợp lệ:
{
  "isFreeTraditional": true,
  "title": { "vi": "Tên chuẩn tiếng Việt", "en": "English title" },
  "origin": { "vi": "Xuất xứ và hoàn cảnh diễn xướng (2-3 câu)", "en": "Origin and folk background in English" },
  "artisticMeaning": { "vi": "Giá trị nghệ thuật (2 câu)", "en": "Artistic significance in English" },
  "lyrics": { "vi": "Lời dân ca cổ / đoạn mở đầu tiêu biểu", "en": "English poetic translation" },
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
