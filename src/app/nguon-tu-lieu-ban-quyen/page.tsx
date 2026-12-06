import React from "react";
import { ensureDatabaseSeeded } from "@/lib/seed";
import HeritageItem from "@/models/HeritageItem";
import { serializePublicHeritageImages } from "@/lib/imageLicense";
import { HeritageBadgeSeal } from "@/components/CulturalMotifs";
import {
  CopyrightRegistryClient,
  type MissingImageArticleEntry,
  type PublicCopyrightImageEntry,
} from "@/components/CopyrightRegistryClient";

export const dynamic = "force-dynamic";

export default async function ImageCopyrightPage() {
  let entries: PublicCopyrightImageEntry[] = [];
  let missingArticles: MissingImageArticleEntry[] = [];

  try {
    await ensureDatabaseSeeded();
    const items = await HeritageItem.find({})
      .sort({ isSeeded: -1, createdAt: 1 })
      .lean();

    for (const item of items) {
      const publicImgs = serializePublicHeritageImages(item);
      if (publicImgs.gallery.length === 0) {
        missingArticles.push({
          slug: item.slug,
          locationName: item.title.vi,
          district: item.district,
        });
        continue;
      }

      for (const img of publicImgs.gallery) {
        entries.push({
          id: img.id,
          slug: item.slug,
          locationName: img.locationName || item.title.vi,
          district: item.district,
          url: img.url,
          description: img.description,
          author: img.author,
          source: img.source,
          originalUrl: img.originalUrl,
          license: img.license,
          licenseUrl: img.licenseUrl,
          permission: img.permission,
          verifiedAt: img.verifiedAt,
        });
      }
    }
  } catch {
    entries = [];
    missingArticles = [];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <HeritageBadgeSeal label="Minh bạch học thuật • Bảo hộ quyền tác giả" />
        <h1 className="mt-3 font-serif text-3xl font-bold text-[#F5C767] drop-shadow-sm sm:text-4xl">
          Nguồn tư liệu và bản quyền hình ảnh
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#E5D7C6]">
          Danh mục công khai toàn bộ hình ảnh đã được kiểm chứng nguồn gốc, tác
          giả và điều khoản cấp phép (CC0, Public Domain, CC BY, CC BY-SA, giấy
          phép phi thương mại hoặc đồng ý của chủ sở hữu) đang hiển thị trên
          nền tảng Hà Tĩnh Heritage.
        </p>
      </div>

      <CopyrightRegistryClient
        entries={entries}
        missingArticles={missingArticles}
      />
    </div>
  );
}
