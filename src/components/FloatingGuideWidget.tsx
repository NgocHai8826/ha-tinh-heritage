"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircleHeart, Send, X, Sparkles, ArrowUpRight } from "lucide-react";
import { RichChatText } from "@/components/RichChatText";
import { useLanguage } from "@/components/LanguageProvider";

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_GREETING = {
  vi: "Chào bạn! Tôi là **Hướng dẫn viên Di sản Hà Tĩnh**. Bạn muốn tìm hiểu về Chùa Hương Tích, Ngã ba Đồng Lộc, Đại thi hào Nguyễn Du hay làn điệu Ví Giặm nào?",
  en: "Hello! I am your **Ha Tinh Heritage AI Guide**. Would you like to explore Huong Tich Pagoda, Dong Loc Junction, Great Poet Nguyen Du, or Nghe-Tinh Vi & Giam folk songs?",
};

export function FloatingGuideWidget() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([]);

  // Ẩn widget nổi khi đang ở trang /tro-ly-ai chuyên biệt
  if (pathname === "/tro-ly-ai") {
    return null;
  }

  const displayedMessages: ChatMsg[] =
    messages.length > 0
      ? messages
      : [{ role: "assistant", content: INITIAL_GREETING[lang] }];

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const question = input.trim();
    if (!question || streaming) return;

    const historySnapshot = [...displayedMessages];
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

      if (!res.ok || !res.body) {
        const errData = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = {
            role: "assistant",
            content:
              errData.error ??
              (lang === "vi"
                ? "Xin lỗi, hiện chưa thể kết nối trợ lý AI. Vui lòng thử lại sau."
                : "Sorry, unable to reach the AI guide right now. Please try again later."),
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
          };
          return copy;
        });
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: "assistant",
          content:
            lang === "vi"
              ? "Mất kết nối mạng khi gọi Hướng dẫn viên AI."
              : "Network connection lost while contacting the AI guide.",
        };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-30">
      {open ? (
        <div className="flex h-[470px] w-[340px] flex-col overflow-hidden rounded-2xl border border-[#F5C767]/45 bg-[#240E09]/95 shadow-2xl backdrop-blur-md sm:w-[380px]">
          <div className="flex items-center justify-between border-b border-[#F5C767]/25 bg-gradient-to-r from-[#5E1910] to-[#9E2A1C] px-4 py-3 text-[#F8F1E7]">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#F5C767]" />
              <div>
                <p className="text-sm font-bold leading-tight text-[#F5C767]">
                  {lang === "vi"
                    ? "Hướng dẫn viên Di sản AI"
                    : "Ha Tinh Heritage AI Guide"}
                </p>
                <p className="text-[11px] text-[#E5D7C6]">
                  {lang === "vi"
                    ? "Tra cứu tư liệu Di sản & Ví, Giặm"
                    : "Verified Heritage & Vi-Giam Assistant"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Link
                href="/tro-ly-ai"
                onClick={() => setOpen(false)}
                title={lang === "vi" ? "Mở toàn màn hình" : "Open full screen"}
                className="rounded-md p-1 text-[#F3DC99] hover:bg-white/10"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-[#FAF6EE] hover:bg-white/10"
                aria-label={lang === "vi" ? "Đóng hộp chat" : "Close chat"}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {displayedMessages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "border border-[#F5C767]/40 bg-[#9E2A1C] text-[#F8F1E7]"
                      : "border border-[#F5C767]/30 bg-[#1B0905]/85 text-[#F8F1E7]"
                  }`}
                >
                  {m.content ? (
                    <RichChatText content={m.content} />
                  ) : streaming ? (
                    lang === "vi"
                      ? "Đang tra cứu tư liệu..."
                      : "Searching heritage archives..."
                  ) : (
                    ""
                  )}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-[#F5C767]/25 bg-[#1B0905]/80 p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "vi"
                  ? "Hỏi về di tích, danh nhân, Ví Giặm..."
                  : "Ask about landmarks, figures, Vi-Giam..."
              }
              className="flex-1 rounded-xl border border-[#F5C767]/35 bg-[#240E09] px-3 py-2 text-sm text-[#F8F1E7] placeholder:text-[#CBB8A6] focus:border-[#F5C767] focus:outline-none"
            />
            <button
              type="submit"
              disabled={streaming || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5C767]/45 bg-[#9E2A1C] text-[#F8F1E7] transition hover:bg-[#B33323] disabled:opacity-50"
              aria-label={lang === "vi" ? "Gửi câu hỏi" : "Send question"}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[#F5C767]/60 bg-[#9E2A1C] px-3.5 py-3 text-sm font-semibold text-[#F8F1E7] shadow-xl transition hover:scale-105 hover:bg-[#B33323] lg:px-4"
          aria-label={lang === "vi" ? "Hỏi Hướng dẫn viên AI" : "Ask AI Guide"}
        >
          <MessageCircleHeart className="h-5 w-5 text-[#F5C767]" />
          <span className="hidden lg:inline">
            {lang === "vi" ? "Hỏi Hướng dẫn viên AI" : "Ask AI Heritage Guide"}
          </span>
        </button>
      )}
    </div>
  );
}
