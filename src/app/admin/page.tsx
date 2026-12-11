import React, { Suspense } from "react";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { AdminPortal } from "@/components/admin/AdminPortal";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <HeritageBadgeSeal label="Trung tâm Quản trị Hệ thống • Hà Tĩnh Heritage" />
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#F5C767] drop-shadow-sm sm:text-4xl">
          Bảng điều khiển Quản trị Di sản
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
          Quản lý tập trung toàn bộ di tích – danh nhân, kiểm duyệt hình ảnh và
          bản quyền, cập nhật làn điệu Ví Giặm, ngân hàng câu hỏi Quiz AI và
          phân quyền tài khoản hệ thống.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="giay-do-surface rounded-2xl p-10 text-center text-sm text-[#E5D7C6]">
            Đang khởi tạo Trung tâm Quản trị...
          </div>
        }
      >
        <AdminPortal />
      </Suspense>
    </div>
  );
}
