import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingGuideWidget } from "@/components/FloatingGuideWidget";
import { AutoSyncManager } from "@/components/AutoSyncManager";
import { PwaRegistrar } from "@/components/PwaRegistrar";
import { NonHongSongLaWatermark } from "@/components/CulturalMotifs";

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

export const viewport: Viewport = {
  themeColor: "#2A0E08",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Hành Trình Di Sản Hà Tĩnh | Non Hồng Sông La & Điệu Ví Giặm",
  description:
    "Khám phá di sản văn hóa, danh lam thắng cảnh, danh nhân Hà Tĩnh, Dân ca Ví Giặm Nghệ Tĩnh, bản đồ số GPS và trợ lý AI hướng dẫn viên.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "HT Heritage",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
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
            className="absolute inset-0 bg-cover bg-center opacity-70 brightness-[0.82] contrast-105 saturate-115 sepia-[0.28]"
            style={{
              backgroundImage: "url('/images/hero-non-hong-song-la.jpg')",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(42, 14, 8, 0.95) 0%, rgba(52, 18, 10, 0.84) 40%, rgba(65, 28, 14, 0.56) 72%, rgba(65, 28, 14, 0.42) 100%), linear-gradient(to top, rgba(42, 14, 8, 0.92) 0%, rgba(42, 14, 8, 0.42) 40%, rgba(42, 14, 8, 0.16) 80%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 82% 24%, rgba(243, 198, 95, 0.24) 0%, transparent 50%), radial-gradient(circle at 12% 88%, rgba(158, 42, 28, 0.22) 0%, transparent 48%)",
            }}
          />
          <NonHongSongLaWatermark className="absolute -top-24 -right-24 h-[460px] w-[460px] text-[#F3C65F]/20" />
          <NonHongSongLaWatermark className="absolute -bottom-28 -left-24 h-[380px] w-[380px] text-[#F3C65F]/14" />
        </div>

        <LanguageProvider>
          <AuthProvider>
            <PwaRegistrar />
            <AutoSyncManager />
            <Navbar />
            <main className="relative z-10 flex-1">{children}</main>
            <Footer />
            <FloatingGuideWidget />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
