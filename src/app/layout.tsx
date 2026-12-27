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
import { GlobalBackdrop } from "@/components/GlobalBackdrop";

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
      <body className="relative flex min-h-screen flex-col font-sans antialiased text-[#FAF4EC]">
        <GlobalBackdrop />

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
