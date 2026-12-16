"use client";

import React, { useRef, useState } from "react";
import {
  Sparkles,
  Send,
  BookMarked,
  Loader2,
  User,
  Bot,
} from "lucide-react";
import { RichChatText } from "@/components/RichChatText";
import { useLanguage } from "@/components/LanguageProvider";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}

const STARTER_PROMPTS = {
  vi: [
    "Kể về sự tích và vẻ đẹp của Chùa Hương Tích trên núi Hồng Lĩnh",
    "Sự kiện ngày 24/7/1968 tại Ngã ba Đồng Lộc diễn ra như thế nào?",
    "Đại thi hào Nguyễn Du và Hải Thượng Lãn Ông có đóng góp gì?",
    "Điểm khác biệt giữa hát Ví và hát Giặm trong Dân ca Nghệ Tĩnh là gì?",
  ],
  en: [
    "Tell me about the legend and beauty of Huong Tich Pagoda on Mount Hong Linh",
    "What happened on July 24, 1968 at Dong Loc Junction?",
    "What were the cultural contributions of Great Poet Nguyen Du and Lan Ong?",
    "What distinguishes Vi singing from Giam singing in Nghe-Tinh folk music?",
  ],
};

const INITIAL_GREETING = {
  vi: "Xin chào! Tôi là **Hướng dẫn viên Di sản Hà Tĩnh**. Tôi tra cứu trực tiếp dữ liệu từ cơ sở dữ liệu Di sản và Dân ca Ví, Giặm của hệ thống để giải đáp chính xác câu chuyện lịch sử, tọa độ tham quan và ý nghĩa văn hóa cho bạn.",
  en: "Welcome! I am the **Ha Tinh Heritage AI Guide**. I draw directly from our verified database of Ha Tinh landmarks, historical figures, and Vi & Giam folk songs to share accurate stories, travel tips, and cultural context.",
};

export function RagChatStudio() {
  const { lang } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const displayedMessages: ChatMessage[] =
    messages.length > 0
      ? messages
      : [{ role: "assistant", content: INITIAL_GREETING[lang] }];

  async function sendQuestion(rawQuestion: string) {
    const question = rawQuestion.trim();
    if (!question || streaming) return;

    const historySnapshot = displayedMessages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages([
      ...displayedMessages,
      { role: "user", content: question },
      { role: "assistant", content: "" },
    ]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: historySnapshot, lang }),
      });

      const headerSources = res.headers.get("X-Heritage-Sources");
      let parsedSources: string[] = [];
      if (headerSources) {
        try {
          parsedSources = JSON.parse(
            decodeURIComponent(headerSources)
          ) as string[];
        } catch {
          parsedSources = [];
        }
      }

      if (!res.ok || !res.body) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = {
            role: "assistant",
            content:
              err.error ??
              (lang === "vi"
                ? "Xin lỗi, chưa thể kết nối với Hướng dẫn viên AI lúc này."
                : "Sorry, unable to connect with the AI guide right now."),
          };
          return copy;
        });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunkText = decoder.decode(value, { stream: true });
        if (!chunkText) continue;
        setMessages((prev) => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          copy[copy.length - 1] = {
            role: "assistant",
            content: last.content + chunkText,
            sources: parsedSources,
          };
          return copy;
        });
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content:
            lang === "vi"
              ? "Mất kết nối mạng khi trao đổi với Hướng dẫn viên AI."
              : "Network connection lost while chatting with the AI guide.",
        };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Suggested prompts sidebar */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="giay-do-surface rounded-2xl p-5">
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#F5C767]">
            <Sparkles className="h-5 w-5 text-[#F5C767]" />
            {lang === "vi" ? "Câu hỏi gợi ý" : "Suggested Prompts"}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#E5D7C6]">
            {lang === "vi" ? (
              <>
                Trợ lý AI tự động đối chiếu kho tư liệu{" "}
                <strong className="text-[#F5C767]">
                  Di sản Hà Tĩnh &amp; Dân ca Ví, Giặm
                </strong>{" "}
                đã kiểm chứng để trả lời chính xác, rõ nguồn tham khảo và không bịa
                đặt.
              </>
            ) : (
              <>
                The AI guide automatically retrieves verified records from our{" "}
                <strong className="text-[#F5C767]">
                  Ha Tinh Heritage &amp; Vi-Giam Archive
                </strong>{" "}
                to answer accurately with transparent citations.
              </>
            )}
          </p>

          <div className="mt-4 space-y-2.5">
            {STARTER_PROMPTS[lang].map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={streaming}
                onClick={() => void sendQuestion(prompt)}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1E0B07]/75 p-3 text-left text-xs font-medium leading-relaxed text-[#F8F1E7] transition hover:border-[#F5C767] hover:bg-[#3B170F]/80 disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Streaming Chat Box */}
      <div className="giay-do-surface flex h-[620px] flex-col overflow-hidden rounded-2xl lg:col-span-8">
        <div className="flex items-center justify-between border-b border-[#F5C767]/25 bg-gradient-to-r from-[#5E1910] to-[#9E2A1C] px-5 py-4 text-[#F8F1E7]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5C767]/40 bg-[#240E09]/60 text-[#F5C767]">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif text-base font-bold text-[#F5C767]">
                {lang === "vi"
                  ? "Hướng dẫn viên Di sản Hà Tĩnh"
                  : "Ha Tinh Heritage Tour Guide"}
              </h2>
              <p className="text-xs text-[#E5D7C6]">
                {streaming
                  ? lang === "vi"
                    ? "Đang tra cứu kho tư liệu & soạn câu trả lời..."
                    : "Searching verified archives & composing answer..."
                  : lang === "vi"
                  ? "Sẵn sàng đồng hành cùng bạn"
                  : "Ready to guide you"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {displayedMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  msg.role === "user"
                    ? "border border-[#F5C767]/40 bg-[#9E2A1C] text-[#F8F1E7]"
                    : "border border-[#F5C767]/45 bg-[#240E09] text-[#F5C767]"
                }`}
              >
                {msg.role === "user" ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
              </div>

              <div
                className={`max-w-[82%] space-y-2 rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "border border-[#F5C767]/40 bg-[#9E2A1C] text-[#F8F1E7]"
                    : "border border-[#F5C767]/30 bg-[#1B0905]/85 text-[#F8F1E7]"
                }`}
              >
                <div className="text-sm leading-relaxed">
                  {msg.content ? (
                    <RichChatText content={msg.content} />
                  ) : (
                    <span className="inline-flex items-center gap-2 text-xs text-[#F5C767]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      {lang === "vi"
                        ? "Đang tổng hợp tư liệu di sản..."
                        : "Synthesizing heritage records..."}
                    </span>
                  )}
                </div>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-[#F5C767]/20 pt-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F5C767]">
                      <BookMarked className="h-3 w-3" />
                      {lang === "vi"
                        ? "Nguồn tư liệu đối chiếu:"
                        : "Cited Sources:"}
                    </span>
                    {msg.sources.map((src, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-md border border-[#F5C767]/30 bg-[#240E09] px-2 py-0.5 text-[11px] font-medium text-[#E5D7C6]"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuestion(input);
          }}
          className="flex items-center gap-3 border-t border-[#F5C767]/25 bg-[#1B0905]/70 p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === "vi"
                ? "Nhập câu hỏi của bạn về di sản, danh nhân, Ví Giặm Hà Tĩnh..."
                : "Type your question about Ha Tinh landmarks, figures, or Vi & Giam..."
            }
            className="flex-1 rounded-xl border border-[#F5C767]/35 bg-[#240E09]/90 px-4 py-3 text-sm text-[#F8F1E7] placeholder:text-[#CBB8A6] focus:border-[#F5C767] focus:outline-none"
          />
          <button
            type="submit"
            disabled={streaming || !input.trim()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/45 bg-[#9E2A1C] px-5 py-3 text-sm font-semibold text-[#F8F1E7] shadow-sm transition hover:bg-[#B33323] disabled:opacity-50"
          >
            {streaming ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {lang === "vi" ? "Gửi" : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}
