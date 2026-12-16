import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import HeritageItem, { type IHeritageItem } from "@/models/HeritageItem";
import ViGiamSong, { type IViGiamSong } from "@/models/ViGiamSong";
import { streamHeritageGuideChat } from "@/lib/gemini";
import { resolveOfficialSourceUrl } from "@/data/officialSources";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

interface ChatRequestBody {
  question?: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
  lang?: "vi" | "en";
}

function extractKeywords(text: string): string[] {
  const stopWords = new Set([
    "là",
    "gì",
    "ở",
    "đâu",
    "nào",
    "của",
    "và",
    "có",
    "cho",
    "tôi",
    "mình",
    "bạn",
    "về",
    "hãy",
    "kể",
    "giới",
    "thiệu",
    "hà",
    "tĩnh",
    "biết",
    "không",
    "những",
    "các",
    "the",
    "what",
    "where",
    "when",
    "about",
    "tell",
    "me",
    "in",
    "of",
    "ha",
    "tinh",
  ]);

  return text
    .toLowerCase()
    .replace(/[?!.,;:"'()]/g, " ")
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !stopWords.has(w))
    .slice(0, 8);
}

function normalizeForRag(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const question = body.question?.trim() ?? "";

    if (!question) {
      return NextResponse.json(
        { error: "Vui lòng nhập câu hỏi cho Hướng dẫn viên Di sản." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Chưa cấu hình GEMINI_API_KEY trong .env.local. Vui lòng thêm khóa Gemini API để trò chuyện cùng Hướng dẫn viên AI.",
        },
        { status: 503 }
      );
    }

    await ensureDatabaseSeeded();

    // 1. Truy vấn RAG có xếp hạng độ khớp (hỗ trợ cả tiếng Việt có dấu & không dấu)
    const keywords = extractKeywords(question);
    const normQuestion = normalizeForRag(question);
    const normKeywords = extractKeywords(normQuestion);

    const [allHeritages, allSongs] = await Promise.all([
      HeritageItem.find({})
        .select(
          "slug title category district era address location summary description history highlights wikiSourceUrl isSeeded"
        )
        .lean(),
      ViGiamSong.find({})
        .select(
          "title genre region origin artisticMeaning lyrics performanceContext originalSourceUrl listenSourceName copyrightSource"
        )
        .lean(),
    ]);

    type HeritageLean = Pick<
      IHeritageItem,
      | "slug"
      | "title"
      | "category"
      | "district"
      | "era"
      | "address"
      | "location"
      | "summary"
      | "description"
      | "history"
      | "highlights"
      | "wikiSourceUrl"
    >;
    type SongLean = Pick<
      IViGiamSong,
      | "title"
      | "genre"
      | "region"
      | "origin"
      | "artisticMeaning"
      | "lyrics"
      | "performanceContext"
      | "originalSourceUrl"
      | "listenSourceName"
      | "copyrightSource"
    >;

    const scoreHeritage = (h: HeritageLean): number => {
      const titleNorm = normalizeForRag(`${h.title.vi} ${h.title.en}`);
      const metaNorm = normalizeForRag(
        `${h.district} ${h.summary.vi} ${h.description.vi} ${h.history.vi}`
      );
      let score = 0;
      if (normQuestion.length >= 4 && titleNorm.includes(normQuestion)) score += 20;
      for (const kw of normKeywords) {
        if (titleNorm.includes(kw)) score += 8;
        else if (metaNorm.includes(kw)) score += 3;
      }
      for (const rawKw of keywords) {
        if (h.title.vi.toLowerCase().includes(rawKw)) score += 4;
      }
      return score;
    };

    const scoreSong = (s: SongLean): number => {
      const titleNorm = normalizeForRag(`${s.title.vi} ${s.genre} ${s.region}`);
      const bodyNorm = normalizeForRag(`${s.origin.vi} ${s.lyrics.vi}`);
      let score = 0;
      if (/(vi|giam|dan ca|hat|lan dieu)/.test(normQuestion)) score += 4;
      for (const kw of normKeywords) {
        if (titleNorm.includes(kw)) score += 8;
        else if (bodyNorm.includes(kw)) score += 3;
      }
      return score;
    };

    let matchedHeritages = (allHeritages as HeritageLean[])
      .map((h) => ({ h, score: scoreHeritage(h) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((x) => x.h);

    let matchedSongs = (allSongs as SongLean[])
      .map((s) => ({ s, score: scoreSong(s) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.s);

    // Nếu câu hỏi tổng quát (chưa khớp từ khóa cụ thể), nạp các mục tiêu biểu từ DB
    if (matchedHeritages.length === 0 && matchedSongs.length === 0) {
      matchedHeritages = (allHeritages as HeritageLean[]).slice(0, 6);
      matchedSongs = (allSongs as SongLean[]).slice(0, 3);
    }

    const heritageContext = matchedHeritages
      .map(
        (h) =>
          `[DI SẢN: ${h.title.vi} (${h.title.en})]
- Loại: ${h.category} | Huyện/TX: ${h.district} | Thời kỳ: ${h.era}
- Địa chỉ: ${h.address.vi} | Address (EN): ${h.address.en} | Tọa độ [lng, lat]: ${h.location.coordinates.join(", ")}
- Tóm tắt (VI): ${h.summary.vi}
- Mô tả (VI): ${h.description.vi}
- Lịch sử (VI): ${h.history.vi}
- Điểm nổi bật (VI): ${h.highlights.vi.join("; ")}
- Summary (EN): ${h.summary.en}
- Description (EN): ${h.description.en}
- History (EN): ${h.history.en}
- Highlights (EN): ${h.highlights.en.join("; ")}
- Nguồn tham khảo: ${resolveOfficialSourceUrl(h.slug, h.wikiSourceUrl, h.title?.vi) || "Cổng tư liệu Di sản Hà Tĩnh"}`
      )
      .join("\n\n");

    const songContext = matchedSongs
      .map(
        (s) =>
          `[DÂN CA VÍ GIẶM: ${s.title.vi} (${s.title.en})]
- Thể loại: ${s.genre} | Vùng: ${s.region}
- Xuất xứ (VI): ${s.origin.vi} | Origin (EN): ${s.origin.en}
- Ngữ cảnh (VI): ${s.performanceContext?.vi ?? ""} | Context (EN): ${s.performanceContext?.en ?? ""}
- Ý nghĩa (VI): ${s.artisticMeaning.vi} | Significance (EN): ${s.artisticMeaning.en}
- Lời (VI): ${s.lyrics.vi}
- Lyrics (EN): ${s.lyrics.en}
- Liên kết nghe nguồn chính thống (${s.listenSourceName || "Nguồn ngoài"}): ${s.originalSourceUrl || ""}
- Nguồn tư liệu: ${s.copyrightSource}`
      )
      .join("\n\n");

    const systemContext = `${heritageContext}\n\n${songContext}`.trim();
    const preferredLang = body.lang === "en" ? "en" : "vi";
    const sources = [
      ...matchedHeritages.map((h) =>
        preferredLang === "en" ? h.title.en : h.title.vi
      ),
      ...matchedSongs.map((s) =>
        preferredLang === "en" ? s.title.en : s.title.vi
      ),
    ];

    const geminiStream = await streamHeritageGuideChat({
      question,
      history: body.history ?? [],
      systemContext,
      lang: preferredLang,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of geminiStream) {
            const text = chunk.text;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (err) {
          const msg =
            err instanceof Error ? err.message : "Lỗi luồng phản hồi AI.";
          controller.enqueue(encoder.encode(`\n\n*(Lỗi: ${msg})*`));
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Heritage-Sources": encodeURIComponent(JSON.stringify(sources)),
      },
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Không thể kết nối Trợ lý Di sản AI.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
