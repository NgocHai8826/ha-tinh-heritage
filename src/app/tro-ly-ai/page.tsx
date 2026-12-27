import React from "react";
import { BilingualPageHeader } from "@/components/BilingualPageHeader";
import { RagChatStudio } from "@/components/RagChatStudio";

export const dynamic = "force-dynamic";

export default function TroLyAiPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <BilingualPageHeader
        badge={{
          vi: "Di sản Văn hóa Miền Trung • Non Hồng Sông La",
          en: "Central Vietnam Cultural Heritage • Hong Mountain & La River",
        }}
        title={{
          vi: "Trợ lý Ảo AI — Hướng dẫn viên Di sản Hà Tĩnh",
          en: "AI Virtual Assistant — Ha Tinh Heritage Guide",
        }}
        subtitle={{
          vi: "Trò chuyện trực tiếp cùng hướng dẫn viên văn hóa thông minh, tra cứu trực tiếp từ kho dữ liệu Di sản và Dân ca Ví, Giặm để đảm bảo độ chính xác lịch sử và trích dẫn rõ ràng.",
          en: "Converse with an intelligent cultural guide grounded directly in our verified Ha Tinh heritage and Vi-Giam folk song archives.",
        }}
        accent="ai"
        highlights={[
          { vi: "Tra cứu kho dữ liệu Di sản thật", en: "Grounded in Verified Archives" },
          { vi: "Trích dẫn nguồn minh bạch", en: "Transparent Source Citations" },
          { vi: "Hỏi đáp song ngữ 24/7", en: "24/7 Bilingual Q&A" },
        ]}
      />

      <RagChatStudio />
    </div>
  );
}
