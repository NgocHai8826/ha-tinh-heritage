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

  const celebrityRequirement =
    input.category === "celebrity"
      ? `\nYÊU CẦU RIÊNG CHO BÀI DANH NHÂN:
- Phần "description" (3-4 câu) BẮT BUỘC phải nêu rõ: (1) Vị trí tọa lạc cụ thể của khu lưu niệm, nhà thờ họ hoặc khu mộ tưởng niệm danh nhân tại Hà Tĩnh (${input.district}), và (2) Khung cảnh thiên nhiên, không gian kiến trúc xung quanh khu di tích (ví dụ cây cối, sông núi, khuôn viên sân vườn, nhà trưng bày) giúp người đọc dễ hình dung.
- Phần "highlights" cần có ít nhất 1 mục mô tả vị trí và cảnh quan quanh khu di tích danh nhân.`
      : `\nYÊU CẦU NỘI DUNG DI SẢN / DANH THẮNG:
- Tập trung khắc họa giá trị danh lam thắng cảnh, điểm du lịch nổi tiếng hoặc di tích lịch sử - văn hóa; KHÔNG viết theo lối thống kê hành chính xã/huyện.`;

  const prompt = `Bạn là chuyên gia biên tập Di sản Văn hóa Hà Tĩnh và dịch giả Việt - Anh.
Dựa trên dữ liệu Wikipedia thô sau đây về "${input.nameVi}" (${input.district}, Hà Tĩnh, loại: ${input.category}):

--- NGUỒN TIẾNG VIỆT ---
${input.rawTextVi.slice(0, 3200)}

--- NGUỒN TIẾNG ANH ---
${input.rawTextEn.slice(0, 2000)}
${celebrityRequirement}

Hãy chuẩn hóa văn phong trang trọng, giàu hình ảnh thực tế, chính xác lịch sử, KHÔNG bịa đặt thông tin ngoài nguồn cung cấp, và trả về đúng JSON hợp lệ (không bọc markdown) theo cấu trúc sau:
{
  "title": { "vi": "Tên chuẩn tiếng Việt", "en": "Standard English Title" },
  "summary": { "vi": "Tóm tắt súc tích 1-2 câu tiếng Việt", "en": "Concise 1-2 sentence English summary" },
  "description": { "vi": "Mô tả chi tiết giá trị văn hóa/kiến trúc/thiên nhiên (2-3 câu)", "en": "Detailed description in English (2-3 sentences)" },
  "history": { "vi": "Tóm tắt lịch sử hình thành/sự nghiệp (2-3 câu)", "en": "Historical background in English (2-3 sentences)" },
  "highlights": {
    "vi": ["Điểm nổi bật 1", "Điểm nổi bật 2", "Điểm nổi bật 3"],
    "en": ["Highlight 1", "Highlight 2", "Highlight 3"]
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
Lưu ý: Tạo đúng 3 câu hỏi quizQuestions chất lượng cao, mỗi câu có đúng 4 đáp án, correctIndex từ 0 đến 3.`;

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
}) {
  const ai = getGeminiClient();

  const systemInstruction = `Bạn là "Hướng dẫn viên Di sản Hà Tĩnh" — một trợ lý văn hóa am hiểu sâu sắc lịch sử, danh lam thắng cảnh, danh nhân và Dân ca Ví, Giặm Nghệ Tĩnh.
Phong cách giao tiếp: Ấm áp, chân thành mang hồn cốt miền Trung, trang nhã, rõ ràng và tự hào về quê hương Núi Hồng - Sông La.

QUY TẮC BẮT BUỘC (RAG GROUNDING):
1. Chỉ trả lời dựa trên NGỮ CẢNH DỮ LIỆU ĐƯỢC CUNG CẤP dưới đây từ MongoDB của hệ thống.
2. Khi nhắc đến địa danh, danh nhân hoặc làn điệu Ví Giặm có trong ngữ cảnh, hãy trích dẫn chính xác tên gọi (ví dụ: *Chùa Hương Tích*, *Ngã ba Đồng Lộc*, *Ví phường vải Trường Lưu*).
3. Tuyệt đối KHÔNG bịa đặt số liệu, năm tháng, tọa độ hay sự kiện không có trong ngữ cảnh. Nếu người dùng hỏi thông tin chưa có trong hệ thống, hãy thành thật nói rõ là kho dữ liệu hiện tại chưa cập nhật mục đó và gợi ý các di sản/làn điệu liên quan đang có sẵn.
4. Trình bày gọn gàng bằng Markdown (tiêu đề nhỏ, gạch đầu dòng khi cần). Nếu người dùng hỏi bằng tiếng Anh, hãy trả lời bằng tiếng Anh dựa trên ngữ cảnh song ngữ.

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
