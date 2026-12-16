"use client";

import React from "react";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import { useLanguage } from "@/components/LanguageProvider";

export function BilingualPageHeader({
  badge,
  title,
  subtitle,
  goldGradientHeading = false,
}: {
  badge: { vi: string; en: string };
  title: { vi: string; en: string };
  subtitle: { vi: string; en: string };
  goldGradientHeading?: boolean;
}) {
  const { lang } = useLanguage();

  return (
    <div className="mb-8 max-w-3xl">
      <HeritageBadgeSeal label={badge[lang]} />
      <h1
        className={`mt-3 font-serif text-3xl font-bold sm:text-4xl ${
          goldGradientHeading
            ? "heritage-heading-gold"
            : "text-[#F5C767] drop-shadow-sm"
        }`}
      >
        {title[lang]}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
        {subtitle[lang]}
      </p>
    </div>
  );
}
