import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL = "gemini-3.5-flash-lite";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Thiếu biến môi trường GEMINI_API_KEY. Vui lòng cấu hình trong .env.local."
    );
  }
  return new GoogleGenAI({ apiKey });
}

export interface EnrichedHeritageResult {
  isRelevantHeritage: boolean;
  resolvedCategory: "landmark" | "relic" | "celebrity" | "excluded";
  resolvedDistrict: string;
  resolvedEra: string;
  resolvedAddress: { vi: string; en: string };
  title: { vi: string; en: string };
  summary: { vi: string; en: string };
  description: { vi: string; en: string };
  history: { vi: string; en: string };
  highlights: { vi: string[]; en: string[] };
  quizQuestions: Array<{
    question: { vi: string; en: string };
    options: { vi: string[]; en: string[] };
    correctIndex: number;
    explanation: { vi: string; en: string };
    difficulty: "easy" | "medium" | "hard";
  }>;
}

export async function enrichHeritageWithGemini(input: {
  nameVi: string;
  nameEn: string;
  rawTextVi: string;
  rawTextEn: string;
  district: string;
  category: string;
}): Promise<EnrichedHeritageResult | null> {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }

  const ai = getGeminiClient();

  const prompt = `Bạn là chuyên gia kiểm duyệt & biên tập Di sản Văn hóa Hà Tĩnh và dịch giả Việt - Anh.
Dựa trên dữ liệu Wikipedia thô sau đây về "${input.nameVi}" (gợi ý: ${input.district}, Hà Tĩnh):

--- NGUỒN TIẾNG VIỆT ---
${input.rawTextVi.slice(0, 6000)}

--- NGUỒN TIẾNG ANH ---
${input.rawTextEn.slice(0, 3000)}

QUY TẮC KIỂM DUYỆT BẮT BUỘC (CỰC KỲ NGHIÊM NGẶT):
1. CHỈ chấp nhận ("isRelevantHeritage": true) nếu chủ thể thực sự là MỘT TRONG BA LOẠI gắn với tỉnh Hà Tĩnh:
   - "landmark": Danh lam thắng cảnh tự nhiên (núi, sông, hồ, suối, thác, hang động, bãi biển, vườn quốc gia, cảnh quan thiên nhiên Hà Tĩnh).
   - "relic": Địa điểm lịch sử - di tích văn hóa (đền, chùa cổ, miếu, thành cổ, căn cứ cách mạng, khu tưởng niệm lịch sử tại Hà Tĩnh).
   - "celebrity": Danh nhân lịch sử, danh nhân văn hóa, thi hào, danh y, anh hùng, nhà cách mạng, học giả nổi tiếng quê hoặc gắn bó với Hà Tĩnh.
2. BẮT BUỘC LOẠI BỎ ("isRelevantHeritage": false, "resolvedCategory": "excluded") nếu bài viết nói về:
   - Đơn vị hành chính (xã, phường, thị trấn, huyện, thị xã, thành phố, tỉnh, làng/thôn thuần hành chính).
   - Trường học (THPT, THCS, tiểu học, đại học, học viện), bệnh viện, trạm y tế, UBND, cơ quan nhà nước.
   - Báo chí, tạp chí, đài phát thanh/truyền hình, nhà xuất bản, tin tức thời sự ngắn hạn, quảng cáo.
   - Giáo phận, giáo xứ, giáo hạt, nhà thờ công giáo, tổ chức tôn giáo hành chính.
   - Doanh nghiệp, nhà máy, khu công nghiệp, đường cao tốc, cầu đường, quốc lộ, cảng công nghiệp, sự cố/thảm họa môi trường, câu lạc bộ bóng đá, hoặc địa danh/nhân vật ở tỉnh khác (ví dụ Hà Nội, Nghệ An thuần túy...).
3. Nếu chủ thể là "celebrity" (Danh nhân):
   - Phần "description" BẮT BUỘC nêu rõ: (a) Vị trí tọa lạc cụ thể của khu lưu niệm/nhà thờ/khu mộ tại Hà Tĩnh, (b) Khung cảnh thiên nhiên, kiến trúc xung quanh khu di tích (sông, núi, khuôn viên cây xanh...), và (c) Giá trị tư tưởng/di sản văn hóa gắn với quê hương.
   - Phần "highlights" có ít nhất 1 ý nói về vị trí và khung cảnh quanh khu tưởng niệm danh nhân.

Hãy viết bài BẢO ĐẢM ĐỘ DÀI CHUYÊN SÂU VÀ GIÀU THÔNG TIN (tránh viết ngắn 1-2 câu):
- "summary": 2-3 câu súc tích (~220-320 ký tự) giới thiệu tổng quan giá trị nổi bật.
- "description": 2-3 đoạn văn chi tiết tách nhau bởi "\\n\\n" (~900-1.500 ký tự, khoảng 180-280 từ) mô tả sâu vị trí địa lý, kiến trúc, cảnh quan, hệ sinh thái, giá trị văn hóa - du lịch và trải nghiệm tham quan.
- "history": 2-3 đoạn văn chi tiết tách nhau bởi "\\n\\n" (~800-1.400 ký tự, khoảng 160-260 từ) trình bày lịch sử hình thành, thân thế/sự nghiệp/biến cố tiêu biểu, việc xếp hạng di tích và bảo tồn hiện nay.
- "highlights": 4-5 điểm nhấn cụ thể, giàu dữ kiện.

Hãy chuẩn hóa văn phong trang trọng, chính xác lịch sử, KHÔNG bịa đặt ngoài nguồn cung cấp, và trả về đúng JSON hợp lệ (không bọc markdown):
{
  "isRelevantHeritage": true,
  "resolvedCategory": "landmark",
  "resolvedDistrict": "Tên huyện/thị xã tại Hà Tĩnh (hoặc 'Hà Tĩnh')",
  "resolvedEra": "Thời kỳ lịch sử / năm sinh - mất / danh thắng thiên nhiên",
  "resolvedAddress": { "vi": "Địa chỉ cụ thể tại Hà Tĩnh", "en": "Specific address in Ha Tinh, Vietnam" },
  "title": { "vi": "Tên chuẩn tiếng Việt", "en": "Standard English Title" },
  "summary": { "vi": "Tóm tắt 2-3 câu súc tích tiếng Việt", "en": "Concise 2-3 sentence English summary" },
  "description": { "vi": "2-3 đoạn văn chi tiết tách bởi \\n\\n mô tả sâu giá trị văn hóa/kiến trúc/thiên nhiên (và vị trí/cảnh quan khu di tích nếu là danh nhân)", "en": "2-3 detailed paragraphs separated by \\n\\n in English" },
  "history": { "vi": "2-3 đoạn văn chi tiết tách bởi \\n\\n về lịch sử hình thành, sự nghiệp và công tác bảo tồn", "en": "2-3 detailed paragraphs separated by \\n\\n on historical background and preservation" },
  "highlights": {
    "vi": ["Điểm nổi bật 1", "Điểm nổi bật 2", "Điểm nổi bật 3", "Điểm nổi bật 4"],
    "en": ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4"]
  },
  "quizQuestions": [
    {
      "question": { "vi": "Câu hỏi trắc nghiệm tiếng Việt?", "en": "English quiz question?" },
      "options": {
        "vi": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
        "en": ["Option A", "Option B", "Option C", "Option D"]
      },
      "correctIndex": 0,
      "explanation": { "vi": "Giải thích ngắn gọn dựa trên sự kiện thực tế", "en": "Brief factual explanation" },
      "difficulty": "easy"
    }
  ]
}
Lưu ý: Nếu isRelevantHeritage là true, tạo đúng 3 câu hỏi quizQuestions chất lượng cao (mỗi câu 4 đáp án, correctIndex từ 0 đến 3). Nếu isRelevantHeritage là false, vẫn giữ đủ key JSON nhưng quizQuestions để mảng rỗng [].`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const text = response.text;
    if (!text) return null;
    const parsed = JSON.parse(text) as EnrichedHeritageResult;
    // Không còn nhóm "Địa điểm du lịch": nếu AI vẫn trả "tourism" thì gộp vào Danh thắng
    if ((parsed?.resolvedCategory as string) === "tourism") {
      parsed.resolvedCategory = "landmark";
    }
    if (
      parsed?.isRelevantHeritage === false ||
      parsed?.resolvedCategory === "excluded"
    ) {
      return {
        ...parsed,
        isRelevantHeritage: false,
        resolvedCategory: "excluded",
        quizQuestions: [],
      };
    }
    if (
      !parsed?.title?.vi ||
      !parsed?.summary?.vi ||
      !Array.isArray(parsed.quizQuestions)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export interface GeneratedQuizItem {
  question: { vi: string; en: string };
  options: { vi: string[]; en: string[] };
  correctIndex: number;
  explanation: { vi: string; en: string };
  difficulty: "easy" | "medium" | "hard";
  relatedType: "heritage" | "vigiam";
  relatedTitle: string;
}

export async function generateQuizFromContent(input: {
  heritageSummaries: Array<{ title: string; summary: string; history: string }>;
  songSummaries: Array<{ title: string; genre: string; origin: string }>;
  count?: number;
}): Promise<GeneratedQuizItem[]> {
  if (!process.env.GEMINI_API_KEY) {
    return [];
  }

  const ai = getGeminiClient();
  const targetCount = Math.min(Math.max(input.count ?? 4, 3), 5);

  const contextLines = [
    ...input.heritageSummaries.map(
      (h) => `[DI SẢN] ${h.title}: ${h.summary} | Lịch sử: ${h.history}`
    ),
    ...input.songSummaries.map(
      (s) => `[VÍ GIẶM - ${s.genre}] ${s.title}: ${s.origin}`
    ),
  ].join("\n");

  const prompt = `Bạn là chuyên gia giáo dục văn hóa Hà Tĩnh.
Dựa CHÍNH XÁC vào dữ liệu sau từ cơ sở dữ liệu MongoDB:
${contextLines.slice(0, 5000)}

Hãy tạo ${targetCount} câu hỏi trắc nghiệm song ngữ Việt - Anh mới, thú vị, có giá trị giáo dục.
Trả về JSON array thuần (không markdown) theo đúng mẫu:
[
  {
    "question": { "vi": "...", "en": "..." },
    "options": {
      "vi": ["A", "B", "C", "D"],
      "en": ["A", "B", "C", "D"]
    },
    "correctIndex": 0,
    "explanation": { "vi": "...", "en": "..." },
    "difficulty": "medium",
    "relatedType": "heritage",
    "relatedTitle": "Tên di sản hoặc bài hát"
  }
]`;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.4,
      },
    });

    const raw = response.text;
    if (!raw) return [];
    const parsed = JSON.parse(raw) as GeneratedQuizItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (q) =>
        q.question?.vi &&
        q.question?.en &&
        Array.isArray(q.options?.vi) &&
        q.options.vi.length === 4 &&
        Array.isArray(q.options?.en) &&
        q.options.en.length === 4 &&
        typeof q.correctIndex === "number" &&
        q.correctIndex >= 0 &&
        q.correctIndex <= 3
    );
  } catch {
    return [];
  }
}

export async function streamHeritageGuideChat(params: {
  question: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
  systemContext: string;
  lang?: "vi" | "en";
}) {
  const ai = getGeminiClient();

  const languageRule =
    params.lang === "en"
      ? "4. Trình bày gọn gàng bằng Markdown. GIAO DIỆN ĐANG Ở CHẾ ĐỘ TIẾNG ANH: BẮT BUỘC trả lời hoàn toàn bằng Tiếng Anh tự nhiên, trang nhã dựa trên dữ liệu song ngữ được cung cấp (chỉ giữ tên riêng/thuật ngữ văn hóa như *Vi Giam* hoặc địa danh kèm bản dịch khi phù hợp)."
      : "4. Trình bày gọn gàng bằng Markdown (tiêu đề nhỏ, gạch đầu dòng khi cần). Trả lời bằng Tiếng Việt trang nhã (trừ khi người dùng chủ động hỏi bằng Tiếng Anh).";

  const systemInstruction = `Bạn là "Hướng dẫn viên Di sản Hà Tĩnh" — một trợ lý văn hóa am hiểu sâu sắc lịch sử, danh lam thắng cảnh, danh nhân và Dân ca Ví, Giặm Nghệ Tĩnh.
Phong cách giao tiếp: Ấm áp, chân thành mang hồn cốt miền Trung, trang nhã, rõ ràng và tự hào về quê hương Núi Hồng - Sông La.

QUY TẮC BẮT BUỘC (RAG GROUNDING):
1. Chỉ trả lời dựa trên NGỮ CẢNH DỮ LIỆU ĐƯỢC CUNG CẤP dưới đây từ MongoDB của hệ thống.
2. Khi nhắc đến địa danh, danh nhân hoặc làn điệu Ví Giặm có trong ngữ cảnh, hãy trích dẫn chính xác tên gọi.
3. Tuyệt đối KHÔNG bịa đặt số liệu, năm tháng, tọa độ hay sự kiện không có trong ngữ cảnh. Nếu người dùng hỏi thông tin chưa có trong hệ thống, hãy thành thật nói rõ là kho dữ liệu hiện tại chưa cập nhật mục đó và gợi ý các di sản/làn điệu liên quan đang có sẵn.
${languageRule}

=== NGỮ CẢNH DỮ LIỆU TỪ MONGODB ===
${params.systemContext}`;

  const conversationTurns = params.history.slice(-6).map((msg) => ({
    role: msg.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: msg.content }],
  }));

  conversationTurns.push({
    role: "user" as const,
    parts: [{ text: params.question }],
  });

  return ai.models.generateContentStream({
    model: GEMINI_MODEL,
    contents: conversationTurns,
    config: {
      systemInstruction,
      temperature: 0.35,
      maxOutputTokens: 1200,
    },
  });
}
