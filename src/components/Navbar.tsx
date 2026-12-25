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
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { PwaInstallButton } from "@/components/PwaInstallButton";

const NAV_ITEMS = [
  { href: "/", label: { vi: "Di sản", en: "Heritage" }, icon: Compass },
  { href: "/ban-do", label: { vi: "Bản đồ GPS", en: "GPS Map" }, icon: MapPin },
  { href: "/vi-giam", label: { vi: "Dân ca, Ví, Giặm", en: "Vi & Giam" }, icon: Music },
  { href: "/quiz", label: { vi: "Quiz AI", en: "AI Quiz" }, icon: Trophy },
  { href: "/tro-ly-ai", label: { vi: "Trợ lý Di sản", en: "AI Guide" }, icon: MessageCircleHeart },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const { lang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#F5C767]/30 bg-[#230B06]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5C767]/50 bg-gradient-to-br from-[#9E2A1C] to-[#5E1910] text-[#F5C767] shadow-sm transition-transform group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
              <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx="16" cy="16" r="7" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="16" cy="16" r="2.2" fill="currentColor" />
            </svg>
          </div>
          <div className="shrink-0">
            <span className="block whitespace-nowrap font-serif text-base font-bold leading-tight text-[#F5C767] sm:text-lg">
              {lang === "vi" ? "Di Sản Hà Tĩnh" : "Ha Tinh Heritage"}
            </span>
            <span className="block whitespace-nowrap text-[11px] font-medium tracking-wider text-[#E5D7C6] uppercase">
              {lang === "vi" ? "Non Hồng • Sông La" : "Hong Mountain • La River"}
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
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition-colors xl:px-3 xl:text-sm ${
                  active
                    ? "border border-[#F5C767]/45 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                    : "text-[#E5D7C6] hover:bg-[#3B170F]/80 hover:text-[#F5C767]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label[lang]}
              </Link>
            );
          })}
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors xl:text-sm ${
                pathname.startsWith("/admin") ||
                pathname.startsWith("/quan-tri-hinh-anh")
                  ? "border border-[#F5C767]/45 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                  : "border border-[#F5C767]/30 text-[#F5C767] hover:bg-[#3B170F]/80"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              {lang === "vi" ? "Quản trị" : "Admin"}
            </Link>
          )}
        </nav>

        {/* Auth & App Install Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <PwaInstallButton />
          {loading ? (
            <div className="h-9 w-28 animate-pulse rounded-lg bg-[#F5C767]/15" />
          ) : user ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 rounded-lg border border-[#F5C767]/40 bg-[#2E120B]/80 px-3 py-1.5 text-xs font-semibold text-[#F8F1E7]">
                <UserCheck className="h-4 w-4 text-[#F5C767]" />
                <span className="max-w-[120px] truncate">{user.name}</span>
                <span className="rounded bg-[#9E2A1C] px-1.5 py-0.5 text-[10px] text-[#F5C767]">
                  {user.totalPoints} {lang === "vi" ? "đ" : "pts"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void logout()}
                className="flex items-center gap-1 rounded-lg border border-[#F5C767]/35 bg-[#240E09]/75 px-3 py-1.5 text-xs font-medium text-[#E5D7C6] transition hover:border-[#F5C767] hover:text-[#F5C767]"
              >
                <LogOut className="h-3.5 w-3.5" />
                {lang === "vi" ? "Thoát" : "Sign Out"}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/dang-nhap"
                className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#F5C767]/45 bg-[#240E09]/70 px-3 py-2 text-xs font-medium text-[#F8F1E7] transition hover:bg-[#3B170F] hover:text-[#F5C767] xl:px-3.5 xl:text-sm"
              >
                <LogIn className="h-4 w-4 text-[#F5C767]" />
                {lang === "vi" ? "Đăng nhập" : "Sign In"}
              </Link>
              <Link
                href="/dang-ky"
                className="shrink-0 whitespace-nowrap rounded-lg border border-[#F5C767]/45 bg-[#9E2A1C] px-3.5 py-2 text-xs font-semibold text-[#F8F1E7] shadow-sm transition hover:bg-[#B33323] xl:px-4 xl:text-sm"
              >
                {lang === "vi" ? "Đăng ký" : "Sign Up"}
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Install + Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <PwaInstallButton compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg border border-[#F5C767]/40 bg-[#240E09]/75 p-2 text-[#F5C767]"
            aria-label={lang === "vi" ? "Mở menu điều hướng" : "Toggle navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F5C767]/25 bg-[#240E09]/95 px-4 py-4 backdrop-blur-md lg:hidden">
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
                      ? "border border-[#F5C767]/45 bg-[#9E2A1C] text-[#F8F1E7]"
                      : "text-[#E5D7C6] hover:bg-[#3B170F]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label[lang]}
                </Link>
              );
            })}
            {user?.role === "admin" && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                  pathname.startsWith("/admin") ||
                  pathname.startsWith("/quan-tri-hinh-anh")
                    ? "border border-[#F5C767]/45 bg-[#9E2A1C] text-[#F8F1E7]"
                    : "text-[#F5C767] hover:bg-[#3B170F]"
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                {lang === "vi" ? "Quản trị Admin" : "Admin Portal"}
              </Link>
            )}
          </div>
          <div className="mt-4 border-t border-[#F5C767]/25 pt-3">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-[#F5C767]">
                  {user.name} ({user.totalPoints} {lang === "vi" ? "điểm" : "pts"})
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void logout();
                    setMobileOpen(false);
                  }}
                  className="rounded-lg border border-[#F5C767]/40 px-3 py-1.5 text-xs font-medium text-[#F8F1E7]"
                >
                  {lang === "vi" ? "Đăng xuất" : "Sign Out"}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/dang-nhap"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[#F5C767]/45 bg-[#240E09] py-2 text-center text-sm font-medium text-[#F8F1E7]"
                >
                  {lang === "vi" ? "Đăng nhập" : "Sign In"}
                </Link>
                <Link
                  href="/dang-ky"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[#F5C767]/45 bg-[#9E2A1C] py-2 text-center text-sm font-semibold text-[#F8F1E7]"
                >
                  {lang === "vi" ? "Đăng ký" : "Sign Up"}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
