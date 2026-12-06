import React from "react";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { ImageGovernanceConsole } from "@/components/admin/ImageGovernanceConsole";

export const dynamic = "force-dynamic";

export default function AdminImageGovernancePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <HeritageBadgeSeal label="Quản trị Tư liệu • Kiểm duyệt Bản quyền" />
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#F5C767] drop-shadow-sm sm:text-4xl">
          Quản trị &amp; Kiểm duyệt Bản quyền Hình ảnh
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
          Tải ảnh lên thủ công, thay thế hoặc xóa ảnh sai địa danh, cập nhật tác
          giả/nguồn/giấy phép và duyệt ảnh trước khi công khai lên thư viện
          chính thức của Hà Tĩnh Heritage.
        </p>
      </div>

      <ImageGovernanceConsole />
    </div>
  );
}
