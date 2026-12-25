"use client";

import React from "react";
import Link from "next/link";
import { SongLaWaveDivider } from "@/components/CulturalMotifs";
import { useLanguage } from "@/components/LanguageProvider";
import { PwaInstallButton } from "@/components/PwaInstallButton";

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="relative z-10 mt-16 border-t border-[#F5C767]/30 bg-[#1E0905]/85 text-[#E5D7C6] backdrop-blur-md">
      <SongLaWaveDivider className="text-[#F5C767]" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#F5C767]">
            {lang === "vi"
              ? "Hành Trình Di Sản Hà Tĩnh"
              : "Ha Tinh Heritage Journey"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
            {lang === "vi"
              ? "Nền tảng số bảo tồn, quảng bá danh lam thắng cảnh, danh nhân văn hóa và Dân ca Ví, Giặm Nghệ Tĩnh trên mảnh đất Núi Hồng - Sông La."
              : "A digital cultural platform preserving and showcasing scenic landmarks, historical figures, and Nghe-Tinh Vi & Giam folk songs across the land of Mount Hong Linh and the La River."}
          </p>
          <div className="mt-4">
            <PwaInstallButton />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
            {lang === "vi" ? "Khám phá" : "Explore"}
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="transition hover:text-[#F5C767]">
                {lang === "vi"
                  ? "Kho tàng Di sản & Danh nhân"
                  : "Heritage Sites & Notable Figures"}
              </Link>
            </li>
            <li>
              <Link href="/ban-do" className="transition hover:text-[#F5C767]">
                {lang === "vi"
                  ? "Bản đồ Di sản GPS & Chỉ đường"
                  : "GPS Heritage Map & Navigation"}
              </Link>
            </li>
            <li>
              <Link href="/vi-giam" className="transition hover:text-[#F5C767]">
                {lang === "vi"
                  ? "Không gian Dân ca, Ví, Giặm"
                  : "Vi & Giam Folk Song Space"}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
            {lang === "vi" ? "Tương tác AI" : "AI Interactive"}
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/quiz" className="transition hover:text-[#F5C767]">
                {lang === "vi"
                  ? "Thử thách Trắc nghiệm Di sản"
                  : "Heritage Quiz Challenge"}
              </Link>
            </li>
            <li>
              <Link href="/tro-ly-ai" className="transition hover:text-[#F5C767]">
                {lang === "vi"
                  ? "Hướng dẫn viên Di sản AI"
                  : "AI Heritage Tour Guide"}
              </Link>
            </li>
            <li>
              <Link href="/dang-ky" className="transition hover:text-[#F5C767]">
                {lang === "vi"
                  ? "Đăng ký Sứ giả Di sản"
                  : "Register as Heritage Ambassador"}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
            {lang === "vi" ? "Nguồn tư liệu văn hóa" : "Cultural Sources"}
          </h4>
          <p className="mt-3 text-xs leading-relaxed text-[#E5D7C6]">
            {lang === "vi"
              ? "Tư liệu Di sản Hà Tĩnh và Dân ca Ví, Giặm Nghệ Tĩnh được đối chiếu từ các nguồn chính thống (Sở Văn hóa, Thể thao và Du lịch Hà Tĩnh, Hồ sơ Di sản UNESCO, tư liệu mở) phục vụ giáo dục phi thương mại."
              : "All Ha Tinh heritage entries and Nghe-Tinh Vi-Giam records are cross-referenced with official authorities (Ha Tinh Dept. of Culture, Sports & Tourism, UNESCO Archives, open collections) for non-commercial education."}
          </p>
        </div>
      </div>
      <div className="border-t border-[#F5C767]/20 py-4 text-center text-xs text-[#CBB8A6]">
        © {new Date().getFullYear()}{" "}
        {lang === "vi"
          ? "Hành Trình Di Sản Hà Tĩnh — Theo Chân Điệu Ví Giặm Qua Vùng Đất Địa Linh Nhân Kiệt."
          : "Ha Tinh Heritage Journey — Following Vi & Giam Melodies Across a Sacred Land."}
      </div>
    </footer>
  );
}
