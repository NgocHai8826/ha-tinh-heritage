import { lookupVerifiedPhotoMeta } from "@/data/verifiedPhotoAuthors";

export const IMAGE_LICENSE_TYPES = [
  "CC0",
  "Public Domain",
  "CC BY",
  "CC BY-SA",
  "CC BY-NC",
  "CC BY-ND",
  "CC BY-NC-SA",
  "CC BY-NC-ND",
  "Owner Permitted",
  "Unverified",
] as const;

export type ImageLicenseType = (typeof IMAGE_LICENSE_TYPES)[number];

export type ImagePermissionStatus =
  | "approved"
  | "non-commercial-only"
  | "no-derivatives"
  | "pending-verification"
  | "restricted";

export interface LicenseClassification {
  license: ImageLicenseType;
  licenseUrl: string;
  permission: ImagePermissionStatus;
  verifiedByRule: boolean;
  note: string;
}

export const LICENSE_META: Record<
  ImageLicenseType,
  {
    label: string;
    defaultUrl: string;
    permission: ImagePermissionStatus;
    canPublishPublicly: boolean;
    note: string;
  }
> = {
  CC0: {
    label: "CC0 1.0 (Miễn trừ bản quyền)",
    defaultUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    permission: "approved",
    canPublishPublicly: true,
    note: "Ưu tiên cao nhất — tự do sử dụng, không yêu cầu ghi công bắt buộc.",
  },
  "Public Domain": {
    label: "Public Domain (Phạm vi công cộng)",
    defaultUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    permission: "approved",
    canPublishPublicly: true,
    note: "Ưu tiên cao nhất — tài sản công cộng, tự do sử dụng cho nghiên cứu.",
  },
  "CC BY": {
    label: "CC BY (Ghi công tác giả)",
    defaultUrl: "https://creativecommons.org/licenses/by/4.0/",
    permission: "approved",
    canPublishPublicly: true,
    note: "Cho phép sử dụng khi ghi đầy đủ tên tác giả, nguồn và liên kết giấy phép.",
  },
  "CC BY-SA": {
    label: "CC BY-SA (Ghi công - Chia sẻ tương tự)",
    defaultUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    permission: "approved",
    canPublishPublicly: true,
    note: "Cho phép sử dụng khi ghi công tác giả và giữ nguyên điều khoản chia sẻ tương tự.",
  },
  "CC BY-NC": {
    label: "CC BY-NC (Phi thương mại)",
    defaultUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
    permission: "non-commercial-only",
    canPublishPublicly: true,
    note: "Phù hợp đồ án tốt nghiệp phi thương mại, không quảng cáo/kinh doanh.",
  },
  "CC BY-ND": {
    label: "CC BY-ND (Không phái sinh)",
    defaultUrl: "https://creativecommons.org/licenses/by-nd/4.0/",
    permission: "no-derivatives",
    canPublishPublicly: true,
    note: "Không tự ý cắt ghép/chỉnh sửa nội dung gốc của tác phẩm.",
  },
  "CC BY-NC-SA": {
    label: "CC BY-NC-SA (Phi thương mại - Chia sẻ tương tự)",
    defaultUrl: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
    permission: "non-commercial-only",
    canPublishPublicly: true,
    note: "Phù hợp mục đích học thuật phi thương mại và giữ nguyên điều khoản chia sẻ.",
  },
  "CC BY-NC-ND": {
    label: "CC BY-NC-ND (Phi thương mại - Không phái sinh)",
    defaultUrl: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    permission: "no-derivatives",
    canPublishPublicly: true,
    note: "Sử dụng nguyên bản cho mục đích học tập phi thương mại, không chỉnh sửa.",
  },
  "Owner Permitted": {
    label: "Được chủ sở hữu cho phép sử dụng",
    defaultUrl: "",
    permission: "approved",
    canPublishPublicly: true,
    note: "Đã có văn bản/xác nhận đồng ý của tác giả hoặc Ban quản lý di tích.",
  },
  Unverified: {
    label: "Chưa xác minh được giấy phép",
    defaultUrl: "",
    permission: "pending-verification",
    canPublishPublicly: false,
    note: "Đánh dấu chờ xác minh — không tự động công khai ra thư viện chính thức.",
  },
};

const RESTRICTED_MEDIA_HOSTS = [
  "baohatinh.vn",
  "hatinh.gov.vn",
  "shutterstock.com",
  "gettyimages.com",
  "alamy.com",
  "istockphoto.com",
  "dreamstime.com",
  "123rf.com",
  "depositphotos.com",
];

export function isRestrictedPressOrCommercialHost(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const host = new URL(rawUrl).hostname.toLowerCase();
    return RESTRICTED_MEDIA_HOSTS.some(
      (domain) => host === domain || host.endsWith(`.${domain}`)
    );
  } catch {
    return false;
  }
}

export function classifyLicense(
  rawLicense: string | undefined,
  sourceUrl?: string
): LicenseClassification {
  if (sourceUrl && isRestrictedPressOrCommercialHost(sourceUrl)) {
    return {
      license: "Unverified",
      licenseUrl: "",
      permission: "pending-verification",
      verifiedByRule: false,
      note: "Ảnh từ báo chí / cổng thông tin hoặc kho thương mại chưa xác minh quyền sử dụng lại.",
    };
  }

  const raw = (rawLicense || "").trim();
  const lower = raw.toLowerCase();

  if (
    !raw ||
    /(all rights reserved|copyrighted|unknown|unverified|chưa xác minh|fair use|non-free)/i.test(
      lower
    )
  ) {
    return {
      license: "Unverified",
      licenseUrl: "",
      permission: "pending-verification",
      verifiedByRule: false,
      note: LICENSE_META.Unverified.note,
    };
  }

  const versionMatch = lower.match(/\b(1\.0|2\.0|2\.5|3\.0|4\.0)\b/);
  const ver = versionMatch?.[1] || "4.0";

  if (/cc0|zero/i.test(lower)) {
    return {
      license: "CC0",
      licenseUrl: LICENSE_META.CC0.defaultUrl,
      permission: "approved",
      verifiedByRule: true,
      note: LICENSE_META.CC0.note,
    };
  }

  if (/(public domain|\bpd\b|\bpdm\b)/i.test(lower)) {
    return {
      license: "Public Domain",
      licenseUrl: LICENSE_META["Public Domain"].defaultUrl,
      permission: "approved",
      verifiedByRule: true,
      note: LICENSE_META["Public Domain"].note,
    };
  }

  if (/owner permitted|được chủ sở hữu cho phép/i.test(lower)) {
    return {
      license: "Owner Permitted",
      licenseUrl: "",
      permission: "approved",
      verifiedByRule: true,
      note: LICENSE_META["Owner Permitted"].note,
    };
  }

  if (/by-nc-nd/i.test(lower)) {
    return {
      license: "CC BY-NC-ND",
      licenseUrl: `https://creativecommons.org/licenses/by-nc-nd/${ver}/`,
      permission: "no-derivatives",
      verifiedByRule: true,
      note: LICENSE_META["CC BY-NC-ND"].note,
    };
  }

  if (/by-nc-sa/i.test(lower)) {
    return {
      license: "CC BY-NC-SA",
      licenseUrl: `https://creativecommons.org/licenses/by-nc-sa/${ver}/`,
      permission: "non-commercial-only",
      verifiedByRule: true,
      note: LICENSE_META["CC BY-NC-SA"].note,
    };
  }

  if (/by-nd/i.test(lower)) {
    return {
      license: "CC BY-ND",
      licenseUrl: `https://creativecommons.org/licenses/by-nd/${ver}/`,
      permission: "no-derivatives",
      verifiedByRule: true,
      note: LICENSE_META["CC BY-ND"].note,
    };
  }

  if (/by-nc/i.test(lower)) {
    return {
      license: "CC BY-NC",
      licenseUrl: `https://creativecommons.org/licenses/by-nc/${ver}/`,
      permission: "non-commercial-only",
      verifiedByRule: true,
      note: LICENSE_META["CC BY-NC"].note,
    };
  }

  if (/by-sa|gfdl/i.test(lower)) {
    return {
      license: "CC BY-SA",
      licenseUrl: `https://creativecommons.org/licenses/by-sa/${ver}/`,
      permission: "approved",
      verifiedByRule: true,
      note: LICENSE_META["CC BY-SA"].note,
    };
  }

  if (/\bcc[\s-]*by\b/i.test(lower)) {
    return {
      license: "CC BY",
      licenseUrl: `https://creativecommons.org/licenses/by/${ver}/`,
      permission: "approved",
      verifiedByRule: true,
      note: LICENSE_META["CC BY"].note,
    };
  }

  if (/unsplash/i.test(lower)) {
    return {
      license: "Owner Permitted",
      licenseUrl: "https://unsplash.com/license",
      permission: "approved",
      verifiedByRule: true,
      note: "Unsplash Free License — miễn phí sử dụng theo điều khoản Unsplash.",
    };
  }

  if (/pexels/i.test(lower)) {
    return {
      license: "Owner Permitted",
      licenseUrl: "https://www.pexels.com/license/",
      permission: "approved",
      verifiedByRule: true,
      note: "Pexels License — miễn phí sử dụng theo điều khoản Pexels.",
    };
  }

  if (/pixabay/i.test(lower)) {
    return {
      license: "Owner Permitted",
      licenseUrl: "https://pixabay.com/service/license-summary/",
      permission: "approved",
      verifiedByRule: true,
      note: "Pixabay Content License — miễn phí sử dụng theo điều khoản Pixabay.",
    };
  }

  return {
    license: "Unverified",
    licenseUrl: "",
    permission: "pending-verification",
    verifiedByRule: false,
    note: LICENSE_META.Unverified.note,
  };
}

/**
 * Suy ra liên kết trang ảnh gốc chính thức (Wikimedia Commons / Wikipedia / nguồn ngoài)
 * từ URL ảnh trực tiếp.
 */
export function deriveOriginalSourceUrl(
  imageUrl: string,
  explicitOriginalUrl?: string
): string {
  if (explicitOriginalUrl && /^https?:\/\//i.test(explicitOriginalUrl)) {
    return explicitOriginalUrl.trim();
  }
  if (!imageUrl) return "";

  const clean = imageUrl.split("?")[0].trim();
  if (
    clean.includes("wikimedia.org/wikipedia/") ||
    clean.includes("wikipedia.org/")
  ) {
    const rawFilePart = clean.split("/").pop() || "";
    try {
      const normalizedFile = decodeURIComponent(rawFilePart).replace(
        /^\d+px-/i,
        ""
      );
      if (normalizedFile) {
        if (clean.includes("/wikipedia/vi/")) {
          return `https://vi.wikipedia.org/wiki/T%E1%BA%ADp_tin:${encodeURIComponent(
            normalizedFile
          )}`;
        }
        return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(
          normalizedFile
        )}`;
      }
    } catch {
      return clean;
    }
  }

  if (clean.startsWith("/api/media/") || clean.startsWith("/")) {
    return clean;
  }

  return clean;
}

export function extractLicenseFromAttribution(
  attribution: string | undefined,
  existingLicense: string | undefined,
  sourceUrl?: string
): LicenseClassification {
  const candidate =
    existingLicense && existingLicense.trim()
      ? existingLicense
      : attribution || "";
  if (candidate) {
    const parsed = classifyLicense(candidate, sourceUrl);
    if (parsed.license !== "Unverified") return parsed;
  }
  if (
    sourceUrl &&
    (sourceUrl.includes("commons.wikimedia.org") ||
      sourceUrl.includes("upload.wikimedia.org") ||
      sourceUrl.includes("thumb.wikimedia.org"))
  ) {
    return classifyLicense("CC BY-SA", sourceUrl);
  }
  return classifyLicense("Unverified", sourceUrl);
}

export function isImagePubliclyPublishable(img: {
  url?: string;
  verified?: boolean;
  license?: string;
  permission?: string;
}): boolean {
  if (!img?.url) return false;
  if (img.verified === false) return false;
  if (img.license === "Unverified") return false;
  if (
    img.permission === "pending-verification" ||
    img.permission === "restricted"
  ) {
    return false;
  }
  // Tương thích ngược với ảnh Wikimedia/Wikimedia Commons đã kiểm chứng trong DB trước nâng cấp
  if (img.verified === undefined) {
    return (
      img.url.includes("wikimedia.org") ||
      img.url.startsWith("/api/media/") ||
      img.url.startsWith("/images/")
    );
  }
  return img.verified === true;
}

export function filterPublicGallery<
  T extends {
    url?: string;
    verified?: boolean;
    license?: string;
    permission?: string;
  },
>(gallery: T[] | undefined): T[] {
  if (!Array.isArray(gallery)) return [];
  return gallery.filter((img) => isImagePubliclyPublishable(img));
}

export interface NormalizedImageMetadata {
  id: string;
  locationName: string;
  url: string;
  imageUrl: string;
  caption: string;
  description: string;
  alt: string;
  author: string;
  attribution: string;
  source: string;
  originalUrl: string;
  license: ImageLicenseType;
  licenseUrl: string;
  permission: ImagePermissionStatus;
  verified: boolean;
  verifiedAt: string | null;
  isPrimary: boolean;
  uploadedManually: boolean;
}

export function normalizeImageMetadata(
  img: {
    _id?: unknown;
    id?: string;
    locationName?: string;
    url?: string;
    caption?: string;
    description?: string;
    alt?: string;
    author?: string;
    attribution?: string;
    source?: string;
    originalUrl?: string;
    license?: string;
    licenseUrl?: string;
    permission?: string;
    verified?: boolean;
    verifiedAt?: Date | string | null;
    isPrimary?: boolean;
    uploadedManually?: boolean;
  },
  defaultLocationName: string,
  index = 0
): NormalizedImageMetadata {
  const cleanUrl = (img.url || "").split("?")[0].trim();
  const verifiedMeta = !img.uploadedManually
    ? lookupVerifiedPhotoMeta(cleanUrl)
    : null;
  const classified = extractLicenseFromAttribution(
    img.attribution,
    img.license || verifiedMeta?.licenseShort,
    cleanUrl
  );
  const rawAuthor =
    (img.author || "").trim() ||
    (img.attribution || "")
      .replace(/\([^)]*\)/g, "")
      .replace(/—.*$/, "")
      .trim();
  const isGenericRepoAuthor =
    !rawAuthor ||
    /^(Wikimedia Commons|Wikipedia Ti[eế]ng Vi[eệ]t|Wikipedia|Wikimedia Commons \/ Wikipedia|Openverse|Ch[uư]a x[aá]c minh)$/i.test(
      rawAuthor
    );
  const author = !isGenericRepoAuthor
    ? rawAuthor
    : verifiedMeta?.author || "Tác giả cộng đồng Wikimedia Commons";
  const resolvedLicenseClass =
    !img.uploadedManually &&
    verifiedMeta?.licenseShort &&
    classifyLicense(verifiedMeta.licenseShort, cleanUrl).license !== "Unverified"
      ? classifyLicense(verifiedMeta.licenseShort, cleanUrl)
      : classified;
  const verified = isImagePubliclyPublishable({
    url: cleanUrl,
    verified: img.verified,
    license: resolvedLicenseClass.license,
    permission: img.permission || resolvedLicenseClass.permission,
  });

  const resolvedPermission: ImagePermissionStatus = verified
    ? ((img.permission as ImagePermissionStatus | undefined) ??
        resolvedLicenseClass.permission)
    : "pending-verification";

  const verifiedAtStr =
    verified && img.verifiedAt
      ? new Date(img.verifiedAt).toISOString()
      : null;

  const resolvedSource =
    (img.source || "").trim() ||
    (cleanUrl.includes("/wikipedia/vi/")
      ? "Wikipedia Tiếng Việt"
      : "Wikimedia Commons");

  return {
    id: img.id || (img._id ? String(img._id) : `${index}-${cleanUrl.slice(-24)}`),
    locationName: (img.locationName || "").trim() || defaultLocationName,
    url: cleanUrl,
    imageUrl: cleanUrl,
    caption: (img.caption || "").trim() || defaultLocationName,
    description:
      (img.description || img.caption || "").trim() || defaultLocationName,
    alt: (img.alt || img.caption || "").trim() || defaultLocationName,
    author,
    attribution: `${author} (${resolvedLicenseClass.license})`,
    source: resolvedSource,
    originalUrl: deriveOriginalSourceUrl(cleanUrl, img.originalUrl),
    license: resolvedLicenseClass.license,
    licenseUrl:
      (img.licenseUrl || "").trim() ||
      verifiedMeta?.licenseUrl ||
      resolvedLicenseClass.licenseUrl,
    permission: resolvedPermission,
    verified,
    verifiedAt: verifiedAtStr,
    isPrimary: Boolean(img.isPrimary),
    uploadedManually: Boolean(img.uploadedManually),
  };
}

export function serializePublicHeritageImages(
  item: {
    title?: { vi?: string };
    imageUrl?: string;
    imageAttribution?: string;
    gallery?: Array<{
      _id?: unknown;
      id?: string;
      locationName?: string;
      url?: string;
      caption?: string;
      description?: string;
      alt?: string;
      author?: string;
      attribution?: string;
      source?: string;
      originalUrl?: string;
      license?: string;
      licenseUrl?: string;
      permission?: string;
      verified?: boolean;
      verifiedAt?: Date | string | null;
      isPrimary?: boolean;
      uploadedManually?: boolean;
    }>;
  }
): {
  imageUrl: string;
  imageAttribution: string;
  gallery: NormalizedImageMetadata[];
} {
  const locName = item.title?.vi || "Di sản Hà Tĩnh";
  const publicGallery = filterPublicGallery(item.gallery).map((g, idx) =>
    normalizeImageMetadata(g, locName, idx)
  );
  const primary = publicGallery.find((g) => g.isPrimary) ?? publicGallery[0];
  return {
    imageUrl: primary?.url ?? "",
    imageAttribution:
      primary?.attribution ??
      (publicGallery.length === 0
        ? "Chưa có ảnh xác minh bản quyền"
        : item.imageAttribution || ""),
    gallery: publicGallery,
  };
}

