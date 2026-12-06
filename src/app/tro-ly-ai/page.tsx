import React from "react";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { RagChatStudio } from "@/components/RagChatStudio";

export const dynamic = "force-dynamic";

export default function TroLyAiPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <HeritageBadgeSeal label="Trợ lý AI Di sản • Đối chiếu kho tư liệu chính thống" />
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#6E2215] sm:text-4xl">
          Trợ lý Ảo AI — Hướng dẫn viên Di sản Hà Tĩnh
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5A4A42]">
          Trò chuyện trực tiếp cùng hướng dẫn viên văn hóa thông minh, tra cứu
          trực tiếp từ kho dữ liệu Di sản và Dân ca Ví, Giặm để đảm bảo độ
          chính xác lịch sử và trích dẫn rõ ràng.
        </p>
      </div>

      <RagChatStudio />
    </div>
  );
}
