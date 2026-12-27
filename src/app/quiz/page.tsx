import React from "react";
import { BilingualPageHeader } from "@/components/BilingualPageHeader";
import { QuizArena } from "@/components/QuizArena";

export const dynamic = "force-dynamic";

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <BilingualPageHeader
        badge={{
          vi: "Ngân hàng câu hỏi song ngữ • Xếp hạng Tuần & Tháng",
          en: "Bilingual Question Bank • Weekly & Monthly Rankings",
        }}
        title={{
          vi: "Trắc nghiệm Thông minh & Vinh danh Sứ giả Di sản",
          en: "Smart Heritage Quiz & Ambassador Hall of Fame",
        }}
        subtitle={{
          vi: "Kiểm tra hiểu biết của bạn về danh thắng, danh nhân Hà Tĩnh và Dân ca Ví, Giặm. Mỗi lượt chơi xáo trộn ngẫu nhiên cả thứ tự câu hỏi lẫn 4 đáp án A, B, C, D theo từng người dùng.",
          en: "Test your knowledge of Ha Tinh landmarks, historical figures, and Vi & Giam folk singing. Every run shuffles both questions and A, B, C, D choices per participant.",
        }}
        accent="quiz"
        highlights={[
          { vi: "Xáo trộn đề theo từng lượt", en: "Per-Run Shuffled Questions" },
          { vi: "Giải thích kiến thức tức thì", en: "Instant Explanations" },
          { vi: "Bảng xếp hạng Tuần & Tháng", en: "Weekly & Monthly Leaderboard" },
        ]}
      />

      <QuizArena />
    </div>
  );
}
