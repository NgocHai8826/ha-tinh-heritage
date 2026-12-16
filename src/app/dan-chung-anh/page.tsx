import React from "react";
import { ensureDatabaseSeeded } from "@/lib/seed";
import HeritageItem from "@/models/HeritageItem";
import { serializePublicHeritageImages } from "@/lib/imageLicense";
import { resolveOfficialSourceInfo } from "@/data/officialSources";
import { EvidenceDetailView } from "@/components/EvidenceDetailView";

export const dynamic = "force-dynamic";

function extractFileNameFromUrl(rawUrl: string): string {
  try {
    const filePart = rawUrl.split("?")[0].split("/").pop() || rawUrl;
    return decodeURIComponent(filePart).replace(/^\d+px-/i, "");
  } catch {
    return rawUrl;
  }
}

export default async function ImageEvidencePage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string; idx?: string; url?: string }>;
}) {
  const { slug = "", idx = "0", url = "" } = await searchParams;
  const photoIndex = Math.max(0, Number.parseInt(idx, 10) || 0);

  let item: {
    slug: string;
    title: { vi: string; en: string };
    district: string;
    address: { vi: string; en: string };
    wikiSourceUrl: string;
  } | null = null;

  let photos: ReturnType<typeof serializePublicHeritageImages>["gallery"] = [];

  if (slug) {
    try {
      await ensureDatabaseSeeded();
      const doc = await HeritageItem.findOne({ slug }).lean();
      if (doc) {
        item = {
          slug: doc.slug,
          title: doc.title,
          district: doc.district,
          address: doc.address,
          wikiSourceUrl: doc.wikiSourceUrl,
        };
        photos = serializePublicHeritageImages(doc).gallery;
      }
    } catch {
      item = null;
    }
  }

  const urlMatchIndex =
    url && photos.length > 0
      ? photos.findIndex((p) => p.url === url)
      : -1;
  const activeIndex =
    urlMatchIndex >= 0
      ? urlMatchIndex
      : photos.length > 0
      ? Math.min(photoIndex, photos.length - 1)
      : 0;
  const activePhoto = photos[activeIndex];
  const fileName = activePhoto ? extractFileNameFromUrl(activePhoto.url) : "";
  const officialSource = item
    ? resolveOfficialSourceInfo(item.slug, item.wikiSourceUrl, item.title?.vi)
    : null;

  return (
    <EvidenceDetailView
      item={
        item
          ? {
              slug: item.slug,
              title: item.title,
              district: item.district,
              address: item.address,
            }
          : null
      }
      photos={photos}
      activeIndex={activeIndex}
      fileName={fileName}
      officialSource={officialSource}
    />
  );
}
