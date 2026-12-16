"use client";

import React, { useState } from "react";
import { ExternalLink, Landmark } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

function toWikimediaThumbFallback(src: string): string {
  const m = src.match(
    /^https:\/\/upload\.wikimedia\.org\/wikipedia\/(commons|vi|en)\/([^/]+\/[^/]+)\/([^/?#]+)$/i
  );
  if (!m) return "";
  const [, proj, hashPath, file] = m;
  return `https://thumb.wikimedia.org/wikipedia/${proj}/thumb/${hashPath}/${file}/960px-${file}`;
}

export function EvidenceImageClient({
  src,
  alt,
  district,
}: {
  src: string;
  alt: string;
  district: string;
}) {
  const { lang } = useLanguage();
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  if (!currentSrc || failed) {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/80 p-8 text-center text-[#F5C767]">
        <Landmark className="h-12 w-12 opacity-80" />
        <p className="mt-3 font-serif text-base font-semibold">{district}</p>
        <p className="mt-1 text-xs text-[#E5D7C6]">
          {lang === "vi"
            ? "Không thể tải bản xem trước trực tiếp từ máy chủ ảnh ngoài. Bạn có thể mở trực tiếp tệp ảnh hoặc xem trang bài viết dẫn chứng bên dưới."
            : "Cannot load live preview from external host. You can open the image file directly or read the reference article below."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative flex max-h-[520px] min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/90 p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => {
            const thumb = toWikimediaThumbFallback(currentSrc);
            if (thumb && thumb !== currentSrc) {
              setCurrentSrc(thumb);
            } else {
              setFailed(true);
            }
          }}
          className="max-h-[490px] w-auto max-w-full rounded-lg object-contain"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E5D7C6]">
        <span className="truncate font-mono text-[11px] text-[#E5D7C6]/80">
          {lang === "vi" ? "URL tệp ảnh:" : "Image URL:"} {currentSrc}
        </span>
        <a
          href={currentSrc}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#F5C767]/45 bg-[#240E09] px-3 py-1.5 font-semibold text-[#F5C767] hover:bg-[#3B170E]"
        >
          {lang === "vi" ? "Mở tệp ảnh trực tiếp" : "Open Image File"}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
