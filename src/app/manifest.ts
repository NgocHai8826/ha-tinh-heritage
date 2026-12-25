import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Hà Tĩnh Heritage",
    short_name: "HT Heritage",
    description:
      "Hành Trình Di Sản Hà Tĩnh — Khám phá danh lam thắng cảnh, di tích lịch sử, danh nhân, Dân ca Ví Giặm Nghệ Tĩnh, bản đồ GPS và Trợ lý AI.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#2A0E08",
    theme_color: "#2A0E08",
    lang: "vi",
    categories: ["education", "travel", "culture"],
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
