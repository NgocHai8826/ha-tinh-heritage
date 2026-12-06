"use client";

import React from "react";

function renderInlineSegments(text: string): React.ReactNode[] {
  // Tách các đoạn in đậm (**...**), in nghiêng (*...*) và URL https:// hợp lệ
  const tokenRegex =
    /(\*\*[^*]+\*\*|\*[^*\n]+\*|https?:\/\/[^\s)<>]+)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    if (/^https?:\/\//i.test(part)) {
      const cleaned = part.replace(/[.,;!?]+$/, "");
      const trailing = part.slice(cleaned.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5C767] underline decoration-[#F5C767]/70 underline-offset-2 hover:text-[#FBE094]"
          >
            {cleaned}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function RichChatText({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);

  return (
    <div className="space-y-1.5 break-words">
      {lines.map((rawLine, lineIdx) => {
        const line = rawLine.trimEnd();
        if (!line.trim()) {
          return <div key={lineIdx} className="h-1" />;
        }

        if (/^###\s+/.test(line)) {
          return (
            <h4 key={lineIdx} className="pt-1 font-serif text-sm font-bold text-[#F5C767]">
              {renderInlineSegments(line.replace(/^###\s+/, ""))}
            </h4>
          );
        }

        if (/^[-*•]\s+/.test(line.trimStart())) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59B27]" />
              <span>
                {renderInlineSegments(line.trimStart().replace(/^[-*•]\s+/, ""))}
              </span>
            </div>
          );
        }

        return <p key={lineIdx}>{renderInlineSegments(line)}</p>;
      })}
    </div>
  );
}
