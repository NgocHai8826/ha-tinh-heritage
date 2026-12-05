import React from "react";
import Link from "next/link";
import { SongLaWaveDivider } from "@/components/CulturalMotifs";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#E2D3B8] bg-[#F4ECE0]/80 text-[#4A3B32]">
      <SongLaWaveDivider className="text-[#8B2E1E]" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#6E2215]">
            Hành Trình Di Sản Hà Tĩnh
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5A4A42]">
            Nền tảng số bảo tồn, quảng bá danh lam thắng cảnh, danh nhân văn hóa
            và Dân ca Ví, Giặm Nghệ Tĩnh trên mảnh đất Núi Hồng - Sông La.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#6E2215] uppercase">
            Khám phá
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-[#8B2E1E]">
                Kho tàng Di sản &amp; Danh nhân
              </Link>
            </li>
            <li>
              <Link href="/ban-do" className="hover:text-[#8B2E1E]">
                Bản đồ Di sản GPS &amp; Chỉ đường
              </Link>
            </li>
            <li>
              <Link href="/vi-giam" className="hover:text-[#8B2E1E]">
                Không gian Dân ca Ví, Giặm
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#6E2215] uppercase">
            Tương tác AI
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/quiz" className="hover:text-[#8B2E1E]">
                Trắc nghiệm Di sản AI Quiz
              </Link>
            </li>
            <li>
              <Link href="/tro-ly-ai" className="hover:text-[#8B2E1E]">
                Hướng dẫn viên AI (RAG)
              </Link>
            </li>
            <li>
              <Link href="/dang-ky" className="hover:text-[#8B2E1E]">
                Đăng ký Sứ giả Di sản
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#6E2215] uppercase">
            Nguồn tư liệu mở
          </h4>
          <p className="mt-3 text-xs leading-relaxed text-[#5A4A42]">
            Dữ liệu bách khoa được tổng hợp từ Wikipedia (CC BY-SA), hình ảnh mở
            Wikimedia Commons, bản đồ OpenStreetMap &amp; OSRM, cùng hệ sinh
            thái Google Gemini AI phục vụ mục đích văn hóa phi thương mại.
          </p>
        </div>
      </div>
      <div className="border-t border-[#E2D3B8] py-4 text-center text-xs text-[#6B584C]">
        © {new Date().getFullYear()} Hành Trình Di Sản Hà Tĩnh — Bảo tồn giá trị
        văn hóa miền Trung Việt Nam.
      </div>
    </footer>
  );
}
