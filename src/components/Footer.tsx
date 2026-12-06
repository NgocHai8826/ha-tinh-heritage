import React from "react";
import Link from "next/link";
import { SongLaWaveDivider } from "@/components/CulturalMotifs";

export function Footer() {
  return (
    <footer className="relative z-10 mt-16 border-t border-[#F5C767]/30 bg-[#1E0905]/85 text-[#E5D7C6] backdrop-blur-md">
      <SongLaWaveDivider className="text-[#F5C767]" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#F5C767]">
            Hành Trình Di Sản Hà Tĩnh
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
            Nền tảng số bảo tồn, quảng bá danh lam thắng cảnh, danh nhân văn hóa
            và Dân ca Ví, Giặm Nghệ Tĩnh trên mảnh đất Núi Hồng - Sông La.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
            Khám phá
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="transition hover:text-[#F5C767]">
                Kho tàng Di sản &amp; Danh nhân
              </Link>
            </li>
            <li>
              <Link href="/ban-do" className="transition hover:text-[#F5C767]">
                Bản đồ Di sản GPS &amp; Chỉ đường
              </Link>
            </li>
            <li>
              <Link href="/vi-giam" className="transition hover:text-[#F5C767]">
                Không gian Dân ca Ví, Giặm
              </Link>
            </li>
            <li>
              <Link
                href="/nguon-tu-lieu-ban-quyen"
                className="transition hover:text-[#F5C767]"
              >
                Nguồn tư liệu &amp; Bản quyền ảnh
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
            Tương tác AI
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/quiz" className="transition hover:text-[#F5C767]">
                Thử thách Trắc nghiệm Di sản
              </Link>
            </li>
            <li>
              <Link href="/tro-ly-ai" className="transition hover:text-[#F5C767]">
                Hướng dẫn viên Di sản AI
              </Link>
            </li>
            <li>
              <Link href="/dang-ky" className="transition hover:text-[#F5C767]">
                Đăng ký Sứ giả Di sản
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold tracking-wide text-[#F5C767] uppercase">
            Nguồn tư liệu văn hóa
          </h4>
          <p className="mt-3 text-xs leading-relaxed text-[#E5D7C6]">
            Tư liệu Di sản Hà Tĩnh và Dân ca Ví, Giặm Nghệ Tĩnh được đối chiếu
            từ các nguồn chính thống (Sở Văn hóa, Thể thao và Du lịch Hà Tĩnh,
            Hồ sơ Di sản UNESCO, tư liệu mở) phục vụ giáo dục phi thương mại.
          </p>
        </div>
      </div>
      <div className="border-t border-[#F5C767]/20 py-4 text-center text-xs text-[#CBB8A6]">
        © {new Date().getFullYear()} Hành Trình Di Sản Hà Tĩnh — Theo Chân Điệu
        Ví Giặm Qua Vùng Đất Địa Linh Nhân Kiệt.
      </div>
    </footer>
  );
}
