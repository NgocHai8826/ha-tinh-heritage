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

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}

const STARTER_PROMPTS = [
  "Kể về sự tích và vẻ đẹp của Chùa Hương Tích trên núi Hồng Lĩnh",
  "Sự kiện ngày 24/7/1968 tại Ngã ba Đồng Lộc diễn ra như thế nào?",
  "Đại thi hào Nguyễn Du và Hải Thượng Lãn Ông có đóng góp gì?",
  "Điểm khác biệt giữa hát Ví và hát Giặm trong Dân ca Nghệ Tĩnh là gì?",
];

export function RagChatStudio() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Xin chào! Tôi là **Hướng dẫn viên Di sản Hà Tĩnh**. Tôi tra cứu trực tiếp dữ liệu từ cơ sở dữ liệu Di sản và Dân ca Ví, Giặm của hệ thống để giải đáp chính xác câu chuyện lịch sử, tọa độ tham quan và ý nghĩa văn hóa cho bạn.",
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  async function sendQuestion(rawQuestion: string) {
    const question = rawQuestion.trim();
    if (!question || streaming) return;

    const historySnapshot = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [
      ...prev,
      { role: "user", content: question },
      { role: "assistant", content: "" },
    ]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: historySnapshot }),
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
              "Xin lỗi, chưa thể kết nối với Hướng dẫn viên AI lúc này.",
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
          content: "Mất kết nối mạng khi trao đổi với Hướng dẫn viên AI.",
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
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#6E2215]">
            <Sparkles className="h-5 w-5 text-[#C59B27]" />
            Câu hỏi gợi ý
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#5A4A42]">
            Trợ lý AI tự động đối chiếu kho tư liệu{" "}
            <strong className="text-[#6E2215]">Di sản Hà Tĩnh &amp; Dân ca Ví, Giặm</strong>{" "}
            đã kiểm chứng để trả lời chính xác, rõ nguồn tham khảo và không bịa đặt.
          </p>

          <div className="mt-4 space-y-2.5">
            {STARTER_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={streaming}
                onClick={() => void sendQuestion(prompt)}
                className="w-full rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] p-3 text-left text-xs font-medium leading-relaxed text-[#4A3B32] transition hover:border-[#8B2E1E] hover:bg-[#F4ECE0] disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Streaming Chat Box */}
      <div className="giay-do-surface flex h-[620px] flex-col overflow-hidden rounded-2xl lg:col-span-8">
        <div className="flex items-center justify-between border-b border-[#E2D3B8] bg-gradient-to-r from-[#6E2215] to-[#8B2E1E] px-5 py-4 text-[#FAF6EE]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3DC99]/20 text-[#F3DC99]">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif text-base font-bold">
                Hướng dẫn viên Di sản Hà Tĩnh
              </h2>
              <p className="text-xs text-[#F3DC99]">
                {streaming
                  ? "Đang tra cứu kho tư liệu & soạn câu trả lời..."
                  : "Sẵn sàng đồng hành cùng bạn"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  msg.role === "user"
                    ? "bg-[#8B2E1E] text-[#FAF6EE]"
                    : "bg-[#F4ECE0] text-[#6E2215] border border-[#D4AF37]"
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
                    ? "bg-[#8B2E1E] text-[#FAF6EE]"
                    : "border border-[#E2D3B8] bg-[#FAF6EE] text-[#231A16]"
                }`}
              >
                <div className="text-sm leading-relaxed">
                  {msg.content ? (
                    <RichChatText content={msg.content} />
                  ) : (
                    <span className="inline-flex items-center gap-2 text-xs text-[#8C6A12]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Đang tổng hợp tư liệu di sản...
                    </span>
                  )}
                </div>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-[#E2D3B8] pt-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8C6A12]">
                      <BookMarked className="h-3 w-3" />
                      Nguồn tư liệu đối chiếu:
                    </span>
                    {msg.sources.map((src, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-md bg-[#F4ECE0] px-2 py-0.5 text-[11px] font-medium text-[#6E2215]"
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
          className="flex items-center gap-3 border-t border-[#E2D3B8] bg-[#F4ECE0]/70 p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nhập câu hỏi của bạn về di sản, danh nhân, Ví Giặm Hà Tĩnh..."
            className="flex-1 rounded-xl border border-[#E2D3B8] bg-white px-4 py-3 text-sm text-[#231A16] focus:border-[#8B2E1E] focus:outline-none"
          />
          <button
            type="submit"
            disabled={streaming || !input.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#8B2E1E] px-5 py-3 text-sm font-semibold text-[#FAF6EE] shadow-sm transition hover:bg-[#6E2215] disabled:opacity-50"
          >
            {streaming ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            Gửi
          </button>
        </form>
      </div>
    </div>
  );
}
