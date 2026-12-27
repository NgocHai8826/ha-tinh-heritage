import React, { Suspense } from "react";
import { BilingualPageHeader } from "@/components/BilingualPageHeader";
import { HeritageMapWrapper } from "@/components/map/HeritageMapWrapper";

export const dynamic = "force-dynamic";

export default function BanDoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <BilingualPageHeader
        badge={{
          vi: "Di sản Văn hóa Miền Trung • Non Hồng Sông La",
          en: "Central Vietnam Cultural Heritage • Hong Mountain & La River",
        }}
        title={{
          vi: "Bản đồ Di sản Số & Điều hướng Thông minh",
          en: "Digital Heritage Map & Smart Navigation",
        }}
        subtitle={{
          vi: "Xác định vị trí GPS của bạn (hoặc chọn vị trí mẫu tại TP. Hà Tĩnh), khám phá các di tích lịch sử - danh thắng gần nhất và vẽ tuyến đường di chuyển trực tiếp qua bản đồ tương tác thông minh.",
          en: "Detect your GPS coordinates (or pick a sample location in Ha Tinh City), discover nearby landmarks and historic sites, and trace live driving routes on our interactive map.",
        }}
        accent="map"
        highlights={[
          { vi: "Định vị GPS thực tế", en: "Live GPS Detection" },
          { vi: "4 lớp bản đồ trực quan", en: "4 Interactive Map Layers" },
          { vi: "Chỉ đường OSRM & Google Maps", en: "OSRM & Google Maps Routing" },
        ]}
      />

      <Suspense
        fallback={
          <div className="giay-do-surface rounded-2xl p-12 text-center text-sm text-[#F5C767]">
            Loading map...
          </div>
        }
      >
        <HeritageMapWrapper />
      </Suspense>
    </div>
  );
}
