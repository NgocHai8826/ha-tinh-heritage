"use client";

import React from "react";
import {
  Compass,
  MapPin,
  Music,
  Trophy,
  Sparkles,
} from "lucide-react";
import {
  HeritageBadgeSeal,
  NonHongSongLaWatermark,
} from "@/components/CulturalMotifs";
import { useLanguage } from "@/components/LanguageProvider";

type PageAccent = "map" | "music" | "quiz" | "ai" | "heritage";

const ACCENT_CONFIG: Record<
  PageAccent,
  {
    icon: React.ComponentType<{ className?: string }>;
    glow: string;
    ring: string;
  }
> = {
  map: {
    icon: MapPin,
    glow: "from-[#F5C767]/22 via-[#9E2A1C]/20 to-transparent",
    ring: "border-[#F5C767]/45 bg-[#3A140C]/85",
  },
  music: {
    icon: Music,
    glow: "from-[#E89B42]/24 via-[#8B2418]/22 to-transparent",
    ring: "border-[#F5C767]/45 bg-[#3E130D]/85",
  },
  quiz: {
    icon: Trophy,
    glow: "from-[#F5C767]/26 via-[#7C2214]/20 to-transparent",
    ring: "border-[#F5C767]/50 bg-[#3C140A]/85",
  },
  ai: {
    icon: Sparkles,
    glow: "from-[#F3C65F]/24 via-[#9E2A1C]/22 to-transparent",
    ring: "border-[#F5C767]/45 bg-[#3A120B]/85",
  },
  heritage: {
    icon: Compass,
    glow: "from-[#F5C767]/20 via-[#9E2A1C]/18 to-transparent",
    ring: "border-[#F5C767]/40 bg-[#36110A]/85",
  },
};

export function BilingualPageHeader({
  badge,
  title,
  subtitle,
  accent = "heritage",
  highlights,
}: {
  badge: { vi: string; en: string };
  title: { vi: string; en: string };
  subtitle: { vi: string; en: string };
  goldGradientHeading?: boolean;
  accent?: PageAccent;
  highlights?: Array<{ vi: string; en: string }>;
}) {
  const { lang } = useLanguage();
  const cfg = ACCENT_CONFIG[accent];
  const AccentIcon = cfg.icon;

  return (
    <section className="relative mb-8 overflow-hidden rounded-3xl border border-[#F5C767]/35 bg-gradient-to-br from-[#3D120A]/90 via-[#280C07]/88 to-[#1A0704]/92 p-6 shadow-2xl backdrop-blur-md sm:p-8">
      {/* Viền ánh vàng mảnh phía trên */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F5C767]/80 to-transparent"
      />
      {/* Ánh sáng hoàng hôn dịu góc phải */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-radial ${cfg.glow} blur-2xl`}
      />
      <NonHongSongLaWatermark className="absolute -top-10 -right-10 h-56 w-56 text-[#F5C767]/12" />

      <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-3xl">
          <HeritageBadgeSeal label={badge[lang]} />
          <h1 className="mt-3.5 bg-gradient-to-r from-[#FCE4A6] via-[#F5C767] to-[#DBA843] bg-clip-text font-serif text-3xl font-bold leading-tight text-transparent drop-shadow-sm sm:text-4xl">
            {title[lang]}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#EFE3D5] sm:text-[15px]">
            {subtitle[lang]}
          </p>

          {highlights && highlights.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {highlights.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C767]/30 bg-[#1B0805]/75 px-3 py-1 text-xs font-medium text-[#F3DC99]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5C767]" />
                  {item[lang]}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Huy hiệu chủ đề bên phải */}
        <div className="hidden shrink-0 md:flex">
          <div
            className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border shadow-lg ${cfg.ring}`}
          >
            <div className="absolute inset-1.5 rounded-xl border border-[#F5C767]/20" />
            <AccentIcon className="h-9 w-9 text-[#F5C767]" />
          </div>
        </div>
      </div>
    </section>
  );
}
