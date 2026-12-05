import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingGuideWidget } from "@/components/FloatingGuideWidget";
import { AutoSyncManager } from "@/components/AutoSyncManager";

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
  title: "Hành Trình Di Sản Hà Tĩnh | Văn hóa, Bản đồ GPS & AI RAG",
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
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <AuthProvider>
          <AutoSyncManager />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingGuideWidget />
        </AuthProvider>
      </body>
    </html>
  );
}
