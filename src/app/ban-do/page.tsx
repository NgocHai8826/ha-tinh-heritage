import React, { Suspense } from "react";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { HeritageMapWrapper } from "@/components/map/HeritageMapWrapper";

export const dynamic = "force-dynamic";

export default function BanDoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <HeritageBadgeSeal label="Di sản Văn hóa Miền Trung • Non Hồng Sông La" />
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#F5C767] drop-shadow-sm sm:text-4xl">
          Bản đồ Di sản Số &amp; Điều hướng Thông minh
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
          Xác định vị trí GPS của bạn (hoặc chọn vị trí mẫu tại TP. Hà Tĩnh),
          khám phá các di tích lịch sử - danh thắng gần nhất và vẽ tuyến đường
          di chuyển trực tiếp qua bản đồ tương tác thông minh.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="giay-do-surface rounded-2xl p-12 text-center text-sm text-[#F5C767]">
            Đang khởi tạo bản đồ...
          </div>
        }
      >
        <HeritageMapWrapper />
      </Suspense>
    </div>
  );
}
