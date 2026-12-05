import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import HeritageItem, { type IHeritageItem } from "@/models/HeritageItem";
import ViGiamSong, { type IViGiamSong } from "@/models/ViGiamSong";
import { streamHeritageGuideChat } from "@/lib/gemini";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

interface ChatRequestBody {
  question?: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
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

    // 1. Truy vấn RAG nhẹ trực tiếp từ MongoDB theo từ khóa
    const keywords = extractKeywords(question);

    let matchedHeritages: Pick<
      IHeritageItem,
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
    >[] = [];
    let matchedSongs: Pick<
      IViGiamSong,
      | "title"
      | "genre"
      | "region"
      | "origin"
      | "artisticMeaning"
      | "lyrics"
      | "copyrightSource"
    >[] = [];

    if (keywords.length > 0) {
      const pattern = keywords
        .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|");
      const regex = new RegExp(pattern, "i");

      [matchedHeritages, matchedSongs] = await Promise.all([
        HeritageItem.find({
          $or: [
            { "title.vi": regex },
            { "title.en": regex },
            { "summary.vi": regex },
            { "description.vi": regex },
            { "history.vi": regex },
            { district: regex },
          ],
        })
          .limit(5)
          .lean(),
        ViGiamSong.find({
          $or: [
            { "title.vi": regex },
            { "title.en": regex },
            { genre: regex },
            { "origin.vi": regex },
            { "lyrics.vi": regex },
            { region: regex },
          ],
        })
          .limit(4)
          .lean(),
      ]);
    }

    // Nếu câu hỏi tổng quát (chưa khớp từ khóa cụ thể), nạp các mục tiêu biểu từ DB
    if (matchedHeritages.length === 0 && matchedSongs.length === 0) {
      [matchedHeritages, matchedSongs] = await Promise.all([
        HeritageItem.find({}).sort({ isSeeded: -1 }).limit(6).lean(),
        ViGiamSong.find({}).limit(3).lean(),
      ]);
    }

    const heritageContext = matchedHeritages
      .map(
        (h) =>
          `[DI SẢN: ${h.title.vi} (${h.title.en})]
- Loại: ${h.category} | Huyện/TX: ${h.district} | Thời kỳ: ${h.era}
- Địa chỉ: ${h.address.vi} | Tọa độ [lng, lat]: ${h.location.coordinates.join(", ")}
- Tóm tắt (VI): ${h.summary.vi}
- Mô tả (VI): ${h.description.vi}
- Lịch sử (VI): ${h.history.vi}
- Điểm nổi bật: ${h.highlights.vi.join("; ")}
- English Summary: ${h.summary.en}`
      )
      .join("\n\n");

    const songContext = matchedSongs
      .map(
        (s) =>
          `[DÂN CA VÍ GIẶM: ${s.title.vi} (${s.title.en})]
- Thể loại: ${s.genre} | Vùng: ${s.region}
- Xuất xứ: ${s.origin.vi}
- Ý nghĩa nghệ thuật: ${s.artisticMeaning.vi}
- Trích lời: ${s.lyrics.vi}
- Nguồn tư liệu: ${s.copyrightSource}`
      )
      .join("\n\n");

    const systemContext = `${heritageContext}\n\n${songContext}`.trim();
    const sources = [
      ...matchedHeritages.map((h) => h.title.vi),
      ...matchedSongs.map((s) => s.title.vi),
    ];

    const geminiStream = await streamHeritageGuideChat({
      question,
      history: body.history ?? [],
      systemContext,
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
