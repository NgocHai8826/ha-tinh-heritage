import React from "react";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { QuizArena } from "@/components/QuizArena";

export const dynamic = "force-dynamic";

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <HeritageBadgeSeal label="Ngân hàng câu hỏi song ngữ • Xếp hạng Tuần & Tháng" />
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#F5C767] drop-shadow-sm sm:text-4xl">
          Trắc nghiệm Thông minh &amp; Vinh danh Sứ giả Di sản
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
          Kiểm tra hiểu biết của bạn về danh thắng, danh nhân Hà Tĩnh và Dân ca
          Ví, Giặm. Mỗi lượt chơi xáo trộn ngẫu nhiên cả thứ tự câu hỏi lẫn 4
          đáp án A, B, C, D theo từng người dùng.
        </p>
      </div>

      <QuizArena />
    </div>
  );
}
