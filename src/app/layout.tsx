import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingGuideWidget } from "@/components/FloatingGuideWidget";
import { AutoSyncManager } from "@/components/AutoSyncManager";
import { TrongDongWatermark } from "@/components/CulturalMotifs";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Hành Trình Di Sản Hà Tĩnh | Non Hồng Sông La & Điệu Ví Giặm",
  description:
    "Khám phá di sản văn hóa, danh lam thắng cảnh, danh nhân Hà Tĩnh, Dân ca Ví Giặm Nghệ Tĩnh, bản đồ số GPS và trợ lý AI hướng dẫn viên.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${playfair.variable}`}>
      <body className="relative flex min-h-screen flex-col font-sans antialiased text-[#F8F1E7]">
        {/* Global Fixed Background: Di sản Hoàng hôn Non Hồng - Sông La */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#2A0E08]"
        >
          <div
            className="absolute inset-0 scale-105 bg-cover bg-center opacity-55 brightness-75 saturate-125 sepia-[0.22]"
            style={{
              backgroundImage:
                "url('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/S%C3%B4ng_Lam%2C_%C4%91o%E1%BA%A1n_qua_Nghi_Xu%C3%A2n%2C_H%C3%A0_T%C4%A9nh.JPG/960px-S%C3%B4ng_Lam%2C_%C4%91o%E1%BA%A1n_qua_Nghi_Xu%C3%A2n%2C_H%C3%A0_T%C4%A9nh.JPG')",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, rgba(42, 14, 8, 0.90) 0%, rgba(59, 20, 12, 0.80) 46%, rgba(65, 28, 14, 0.72) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 82% 20%, rgba(243, 198, 95, 0.22) 0%, transparent 52%), radial-gradient(circle at 12% 88%, rgba(158, 42, 28, 0.24) 0%, transparent 48%)",
            }}
          />
          <TrongDongWatermark className="absolute -top-24 -right-24 h-[480px] w-[480px] text-[#D4AF37]/14" />
          <TrongDongWatermark className="absolute -bottom-28 -left-24 h-[400px] w-[400px] text-[#F3C65F]/10" />
        </div>

        <AuthProvider>
          <AutoSyncManager />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <FloatingGuideWidget />
        </AuthProvider>
      </body>
    </html>
  );
}
