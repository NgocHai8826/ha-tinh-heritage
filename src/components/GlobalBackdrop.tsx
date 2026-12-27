"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { NonHongSongLaWatermark } from "@/components/CulturalMotifs";

interface BackdropMood {
  topOrb: string;
  bottomOrb: string;
  tintOverlay: string;
}

function getBackdropMood(pathname: string): BackdropMood {
  if (pathname.startsWith("/vi-giam")) {
    return {
      topOrb: "rgba(243, 198, 95, 0.28)",
      bottomOrb: "rgba(88, 42, 112, 0.34)",
      tintOverlay:
        "linear-gradient(110deg, rgba(32, 12, 22, 0.80) 0%, rgba(44, 16, 26, 0.60) 45%, rgba(62, 26, 24, 0.34) 100%)",
    };
  }
  if (pathname.startsWith("/ban-do")) {
    return {
      topOrb: "rgba(245, 199, 103, 0.26)",
      bottomOrb: "rgba(43, 91, 94, 0.34)",
      tintOverlay:
        "linear-gradient(105deg, rgba(28, 16, 14, 0.80) 0%, rgba(38, 22, 16, 0.58) 48%, rgba(43, 62, 54, 0.30) 100%)",
    };
  }
  if (pathname.startsWith("/quiz")) {
    return {
      topOrb: "rgba(252, 208, 108, 0.34)",
      bottomOrb: "rgba(168, 48, 28, 0.30)",
      tintOverlay:
        "linear-gradient(105deg, rgba(44, 15, 8, 0.78) 0%, rgba(56, 20, 10, 0.56) 46%, rgba(82, 34, 14, 0.28) 100%)",
    };
  }
  if (pathname.startsWith("/tro-ly-ai")) {
    return {
      topOrb: "rgba(248, 204, 104, 0.32)",
      bottomOrb: "rgba(146, 44, 24, 0.30)",
      tintOverlay:
        "linear-gradient(105deg, rgba(38, 14, 9, 0.80) 0%, rgba(52, 20, 11, 0.58) 46%, rgba(74, 34, 16, 0.30) 100%)",
    };
  }
  // Trang chủ & các trang còn lại: Hoàng hôn Non Hồng - Sông La
  return {
    topOrb: "rgba(248, 198, 96, 0.32)",
    bottomOrb: "rgba(158, 42, 28, 0.30)",
    tintOverlay:
      "linear-gradient(100deg, rgba(40, 13, 8, 0.80) 0%, rgba(52, 18, 10, 0.60) 42%, rgba(70, 28, 14, 0.30) 76%, rgba(65, 28, 14, 0.22) 100%)",
  };
}

export function GlobalBackdrop() {
  const pathname = usePathname() || "/";
  const mood = getBackdropMood(pathname);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#240B06]"
    >
      {/* Ảnh phong cảnh hoàng hôn mở sáng vừa đủ để thấy rõ núi sông */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-85 brightness-[0.94] contrast-105 saturate-120 sepia-[0.16]"
        style={{
          backgroundImage: "url('/images/hero-non-hong-song-la.jpg')",
        }}
      />

      {/* Lớp chuyển sắc theo tông từng trang + giữ tối nhẹ phía dưới cho chân trang */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: `${mood.tintOverlay}, linear-gradient(to top, rgba(30, 9, 5, 0.86) 0%, rgba(34, 11, 6, 0.28) 38%, rgba(34, 11, 6, 0.08) 78%)`,
        }}
      />

      {/* Hai quầng ánh sáng hoàng hôn trôi chậm */}
      <div
        className="heritage-orb-slow absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${mood.topOrb} 0%, transparent 70%)`,
        }}
      />
      <div
        className="heritage-orb-reverse absolute -bottom-28 left-[4%] h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle, ${mood.bottomOrb} 0%, transparent 70%)`,
        }}
      />

      {/* Lớp vân lụa mờ tạo chiều sâu */}
      <div className="heritage-silk-grain absolute inset-0" />

      {/* Họa tiết Non Hồng - Sông La */}
      <NonHongSongLaWatermark className="absolute -top-24 -right-24 h-[460px] w-[460px] text-[#F3C65F]/20" />
      <NonHongSongLaWatermark className="absolute -bottom-28 -left-24 h-[380px] w-[380px] text-[#F3C65F]/14" />
    </div>
  );
}
