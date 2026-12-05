"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  MapPin,
  Music,
  Trophy,
  MessageCircleHeart,
  LogIn,
  LogOut,
  UserCheck,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

const NAV_ITEMS = [
  { href: "/", label: "Di sản", icon: Compass },
  { href: "/ban-do", label: "Bản đồ GPS", icon: MapPin },
  { href: "/vi-giam", label: "Dân ca Ví, Giặm", icon: Music },
  { href: "/quiz", label: "Quiz AI", icon: Trophy },
  { href: "/tro-ly-ai", label: "Trợ lý Di sản", icon: MessageCircleHeart },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2D3B8] bg-[#FAF6EE]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#8B2E1E] to-[#6E2215] text-[#F3DC99] shadow-sm transition-transform group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
              <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx="16" cy="16" r="7" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="16" cy="16" r="2.2" fill="currentColor" />
            </svg>
          </div>
          <div>
            <span className="block font-serif text-base font-bold leading-tight text-[#6E2215] sm:text-lg">
              Di Sản Hà Tĩnh
            </span>
            <span className="block text-[11px] font-medium tracking-wider text-[#8C6A12] uppercase">
              Non Hồng • Sông La
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#8B2E1E] text-[#FAF6EE] shadow-sm"
                    : "text-[#4A3B32] hover:bg-[#F4ECE0] hover:text-[#8B2E1E]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          {loading ? (
            <div className="h-9 w-28 animate-pulse rounded-lg bg-[#E2D3B8]/50" />
          ) : user ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/60 bg-[#F4ECE0] px-3 py-1.5 text-xs font-semibold text-[#6E2215]">
                <UserCheck className="h-4 w-4 text-[#8B2E1E]" />
                <span className="max-w-[120px] truncate">{user.name}</span>
                <span className="rounded bg-[#8B2E1E] px-1.5 py-0.5 text-[10px] text-[#F3DC99]">
                  {user.totalPoints} đ
                </span>
              </div>
              <button
                type="button"
                onClick={() => void logout()}
                className="flex items-center gap-1 rounded-lg border border-[#E2D3B8] px-3 py-1.5 text-xs font-medium text-[#5A4A42] transition hover:border-[#8B2E1E] hover:text-[#8B2E1E]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Thoát
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/dang-nhap"
                className="flex items-center gap-1.5 rounded-lg border border-[#8B2E1E]/30 px-3.5 py-2 text-sm font-medium text-[#6E2215] transition hover:bg-[#F4ECE0]"
              >
                <LogIn className="h-4 w-4" />
                Đăng nhập
              </Link>
              <Link
                href="/dang-ky"
                className="rounded-lg bg-gradient-to-r from-[#8B2E1E] to-[#A83B24] px-4 py-2 text-sm font-semibold text-[#FAF6EE] shadow-sm transition hover:brightness-110"
              >
                Đăng ký
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg border border-[#E2D3B8] p-2 text-[#6E2215] lg:hidden"
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2D3B8] bg-[#FFFDF8] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#8B2E1E] text-[#FAF6EE]"
                      : "text-[#4A3B32] hover:bg-[#F4ECE0]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 border-t border-[#E2D3B8] pt-3">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-[#6E2215]">
                  {user.name} ({user.totalPoints} điểm)
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg border border-[#8B2E1E]/30 px-3 py-1.5 text-xs font-medium text-[#8B2E1E]"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/dang-nhap"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[#8B2E1E]/30 py-2 text-center text-sm font-medium text-[#6E2215]"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/dang-ky"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#8B2E1E] py-2 text-center text-sm font-semibold text-[#FAF6EE]"
                >
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
