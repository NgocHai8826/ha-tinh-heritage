import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import { ensureDatabaseSeeded } from "@/lib/seed";
import {
  getVerifiedAdminSession,
  unauthorizedAdminResponse,
} from "@/lib/adminAuth";
import { getCurrentUser } from "@/lib/auth";
import {
  classifyLicense,
  deriveOriginalSourceUrl,
  isImagePubliclyPublishable,
  LICENSE_META,
  normalizeImageMetadata,
  type ImageLicenseType,
  type ImagePermissionStatus,
} from "@/lib/imageLicense";
import { PRIORITY_LOCATION_PROFILES } from "@/data/priorityLocations";
import HeritageItem, { type IHeritageItem } from "@/models/HeritageItem";
import MediaAsset from "@/models/MediaAsset";

export const dynamic = "force-dynamic";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5MB

function isValidImageUrlInput(url: string): boolean {
  if (!url) return false;
  if (url.startsWith("/api/media/") || url.startsWith("/images/")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function syncCoverFromGallery(item: IHeritageItem) {
  const verifiedList = (item.gallery ?? []).filter((g) =>
    isImagePubliclyPublishable(g)
  );
  const primary = verifiedList.find((g) => g.isPrimary) ?? verifiedList[0];
  item.imageUrl = primary?.url ?? "";
  item.imageAttribution = primary
    ? primary.attribution || `${primary.author || "Tác giả"} (${primary.license})`
    : "Chưa có ảnh xác minh bản quyền";
}

function normalizeTextParam(val: FormDataEntryValue | null): string {
  return typeof val === "string" ? val.trim() : "";
}

async function storeUploadedFile(
  file: File,
  uploadedBy: string
): Promise<string> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error("Chỉ hỗ trợ tải lên ảnh JPG, PNG hoặc WebP.");
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Kích thước ảnh tải lên phải từ 1 byte đến tối đa 5MB.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const asset = await MediaAsset.create({
    filename: file.name || "heritage-upload.jpg",
    contentType: file.type,
    sizeBytes: buffer.byteLength,
    data: buffer,
    uploadedBy,
  });

  return `/api/media/${String(asset._id)}`;
}

async function cleanupOrphanedMediaAsset(url: string | undefined) {
  if (!url || !url.startsWith("/api/media/")) return;
  const id = url.replace("/api/media/", "").split("?")[0].trim();
  if (mongoose.Types.ObjectId.isValid(id)) {
    await MediaAsset.deleteOne({ _id: id }).catch(() => undefined);
  }
}

export async function GET(req: NextRequest) {
  try {
    const admin = await getVerifiedAdminSession();
    if (!admin) {
      const hasSession = Boolean(await getCurrentUser());
      return unauthorizedAdminResponse(hasSession);
    }

    await ensureDatabaseSeeded();

    const statusFilter = req.nextUrl.searchParams.get("status") || "all";
    const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();

    const rawItems = await HeritageItem.find({})
      .sort({ isSeeded: -1, createdAt: 1 })
      .lean();

    const prioritySet = new Set(PRIORITY_LOCATION_PROFILES.map((p) => p.slug));

    let verifiedImagesCount = 0;
    let pendingImagesCount = 0;
    let missingImageArticles = 0;

    const articles = rawItems.map((item) => {
      const locName = item.title?.vi || item.slug;
      const gallery = (item.gallery ?? []).map((img, idx) =>
        normalizeImageMetadata(img, locName, idx)
      );
      const verifiedImgs = gallery.filter((g) => g.verified);
      const pendingImgs = gallery.filter((g) => !g.verified);

      verifiedImagesCount += verifiedImgs.length;
      pendingImagesCount += pendingImgs.length;
      if (verifiedImgs.length === 0) missingImageArticles++;

      return {
        _id: String(item._id),
        slug: item.slug,
        title: item.title,
        category: item.category,
        district: item.district,
        isPriority: prioritySet.has(item.slug),
        hasManualImageOverride: Boolean(item.hasManualImageOverride),
        verifiedCount: verifiedImgs.length,
        pendingCount: pendingImgs.length,
        imageUrl: verifiedImgs[0]?.url || "",
        gallery,
      };
    });

    const filteredArticles = articles.filter((a) => {
      if (q) {
        const hay = `${a.title.vi} ${a.title.en} ${a.slug} ${a.district}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (statusFilter === "verified") return a.verifiedCount > 0;
      if (statusFilter === "pending") return a.pendingCount > 0;
      if (statusFilter === "missing") return a.verifiedCount === 0;
      if (statusFilter === "priority") return a.isPriority;
      return true;
    });

    return NextResponse.json({
      ok: true,
      stats: {
        totalArticles: articles.length,
        missingImageArticles,
        verifiedImagesCount,
        pendingImagesCount,
      },
      articles: filteredArticles,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải danh sách quản trị ảnh.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await getVerifiedAdminSession();
    if (!admin) {
      const hasSession = Boolean(await getCurrentUser());
      return unauthorizedAdminResponse(hasSession);
    }

    await connectDB();

    const contentType = req.headers.get("content-type") || "";
    let slug = "";
    let locationName = "";
    let imageUrl = "";
    let author = "";
    let source = "";
    let originalUrl = "";
    let licenseInput = "Unverified";
    let licenseUrlInput = "";
    let description = "";
    let verified = false;
    let isPrimary = false;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      slug = normalizeTextParam(form.get("slug"));
      locationName = normalizeTextParam(form.get("locationName"));
      author = normalizeTextParam(form.get("author"));
      source = normalizeTextParam(form.get("source")) || "Tải lên quản trị";
      originalUrl = normalizeTextParam(form.get("originalUrl"));
      licenseInput = normalizeTextParam(form.get("license")) || "Unverified";
      licenseUrlInput = normalizeTextParam(form.get("licenseUrl"));
      description = normalizeTextParam(form.get("description"));
      verified = normalizeTextParam(form.get("verified")) === "true";
      isPrimary = normalizeTextParam(form.get("isPrimary")) === "true";

      const file = form.get("file");
      const urlField = normalizeTextParam(form.get("imageUrl"));
      if (file instanceof File && file.size > 0) {
        imageUrl = await storeUploadedFile(file, admin.email);
      } else {
        imageUrl = urlField;
      }
    } else {
      const body = (await req.json()) as {
        slug?: string;
        locationName?: string;
        imageUrl?: string;
        author?: string;
        source?: string;
        originalUrl?: string;
        license?: string;
        licenseUrl?: string;
        description?: string;
        verified?: boolean;
        isPrimary?: boolean;
      };
      slug = body.slug?.trim() || "";
      locationName = body.locationName?.trim() || "";
      imageUrl = body.imageUrl?.trim() || "";
      author = body.author?.trim() || "";
      source = body.source?.trim() || "Nguồn ngoài do quản trị cung cấp";
      originalUrl = body.originalUrl?.trim() || "";
      licenseInput = body.license?.trim() || "Unverified";
      licenseUrlInput = body.licenseUrl?.trim() || "";
      description = body.description?.trim() || "";
      verified = Boolean(body.verified);
      isPrimary = Boolean(body.isPrimary);
    }

    if (!slug || !isValidImageUrlInput(imageUrl)) {
      return NextResponse.json(
        { ok: false, error: "Thiếu slug bài viết hoặc đường dẫn ảnh hợp lệ." },
        { status: 400 }
      );
    }

    const item = await HeritageItem.findOne({ slug });
    if (!item) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài di sản tương ứng." },
        { status: 404 }
      );
    }

    const classified = classifyLicense(licenseInput, imageUrl);
    const canPublish = classified.license !== "Unverified" && verified;
    const resolvedLicenseUrl =
      licenseUrlInput ||
      classified.licenseUrl ||
      LICENSE_META[classified.license]?.defaultUrl ||
      "";
    const resolvedPermission: ImagePermissionStatus = canPublish
      ? classified.permission
      : "pending-verification";
    const resolvedAuthor = author || "Chưa xác minh";
    const resolvedLocation = locationName || item.title.vi;

    if (isPrimary && canPublish) {
      for (const g of item.gallery) {
        g.isPrimary = false;
      }
    }

    item.gallery.push({
      locationName: resolvedLocation,
      url: imageUrl,
      caption: description || resolvedLocation,
      description: description || resolvedLocation,
      alt: description || resolvedLocation,
      author: resolvedAuthor,
      attribution: `${resolvedAuthor} (${classified.license}) — ${source}`,
      source,
      originalUrl: deriveOriginalSourceUrl(imageUrl, originalUrl),
      license: classified.license as ImageLicenseType,
      licenseUrl: resolvedLicenseUrl,
      permission: resolvedPermission,
      verified: canPublish,
      verifiedAt: canPublish ? new Date() : null,
      isPrimary: Boolean(isPrimary && canPublish),
      uploadedManually: true,
    });

    item.hasManualImageOverride = true;
    syncCoverFromGallery(item);
    await item.save();

    return NextResponse.json({
      ok: true,
      message: canPublish
        ? "Đã thêm và duyệt công khai hình ảnh mới."
        : "Đã lưu ảnh vào hàng chờ xác minh bản quyền (chưa công khai).",
      imageUrl: item.imageUrl,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi thêm hình ảnh.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await getVerifiedAdminSession();
    if (!admin) {
      const hasSession = Boolean(await getCurrentUser());
      return unauthorizedAdminResponse(hasSession);
    }

    await connectDB();

    const contentType = req.headers.get("content-type") || "";
    let slug = "";
    let imageId = "";
    let matchUrl = "";
    let newUrl = "";
    let locationName: string | undefined;
    let author: string | undefined;
    let source: string | undefined;
    let originalUrl: string | undefined;
    let licenseInput: string | undefined;
    let licenseUrlInput: string | undefined;
    let permissionInput: ImagePermissionStatus | undefined;
    let description: string | undefined;
    let verifiedInput: boolean | undefined;
    let setPrimary: boolean | undefined;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      slug = normalizeTextParam(form.get("slug"));
      imageId = normalizeTextParam(form.get("imageId"));
      matchUrl = normalizeTextParam(form.get("matchUrl"));
      const file = form.get("file");
      if (file instanceof File && file.size > 0) {
        newUrl = await storeUploadedFile(file, admin.email);
      } else {
        newUrl = normalizeTextParam(form.get("newUrl"));
      }
      if (form.has("author")) author = normalizeTextParam(form.get("author"));
      if (form.has("source")) source = normalizeTextParam(form.get("source"));
      if (form.has("originalUrl"))
        originalUrl = normalizeTextParam(form.get("originalUrl"));
      if (form.has("license"))
        licenseInput = normalizeTextParam(form.get("license"));
      if (form.has("licenseUrl"))
        licenseUrlInput = normalizeTextParam(form.get("licenseUrl"));
      if (form.has("description"))
        description = normalizeTextParam(form.get("description"));
      if (form.has("locationName"))
        locationName = normalizeTextParam(form.get("locationName"));
      if (form.has("verified"))
        verifiedInput = normalizeTextParam(form.get("verified")) === "true";
      if (form.has("isPrimary"))
        setPrimary = normalizeTextParam(form.get("isPrimary")) === "true";
    } else {
      const body = (await req.json()) as {
        slug?: string;
        imageId?: string;
        matchUrl?: string;
        newUrl?: string;
        locationName?: string;
        author?: string;
        source?: string;
        originalUrl?: string;
        license?: string;
        licenseUrl?: string;
        permission?: ImagePermissionStatus;
        description?: string;
        verified?: boolean;
        isPrimary?: boolean;
      };
      slug = body.slug?.trim() || "";
      imageId = body.imageId?.trim() || "";
      matchUrl = body.matchUrl?.trim() || "";
      newUrl = body.newUrl?.trim() || "";
      locationName = body.locationName;
      author = body.author;
      source = body.source;
      originalUrl = body.originalUrl;
      licenseInput = body.license;
      licenseUrlInput = body.licenseUrl;
      permissionInput = body.permission;
      description = body.description;
      verifiedInput = body.verified;
      setPrimary = body.isPrimary;
    }

    if (!slug) {
      return NextResponse.json(
        { ok: false, error: "Thiếu slug bài di sản." },
        { status: 400 }
      );
    }

    const item = await HeritageItem.findOne({ slug });
    if (!item) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài di sản." },
        { status: 404 }
      );
    }

    const targetIdx = item.gallery.findIndex(
      (g) =>
        (imageId && String(g._id) === imageId) ||
        (matchUrl && g.url === matchUrl)
    );

    if (targetIdx === -1) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bản ghi ảnh cần cập nhật." },
        { status: 404 }
      );
    }

    const target = item.gallery[targetIdx];

    if (newUrl) {
      if (!isValidImageUrlInput(newUrl)) {
        return NextResponse.json(
          { ok: false, error: "URL ảnh thay thế không hợp lệ." },
          { status: 400 }
        );
      }
      const oldUrl = target.url;
      target.url = newUrl;
      target.uploadedManually = true;
      if (oldUrl !== newUrl) {
        await cleanupOrphanedMediaAsset(oldUrl);
      }
    }

    if (locationName !== undefined) {
      target.locationName = locationName.trim() || item.title.vi;
    }
    if (author !== undefined) {
      target.author = author.trim() || "Chưa xác minh";
    }
    if (source !== undefined) {
      target.source = source.trim() || "Nguồn ngoài";
    }
    if (originalUrl !== undefined) {
      target.originalUrl = deriveOriginalSourceUrl(target.url, originalUrl.trim());
    }
    if (description !== undefined) {
      const cleanDesc = description.trim();
      target.description = cleanDesc;
      target.caption = cleanDesc || target.caption;
      target.alt = cleanDesc || target.alt;
    }

    const nextLicenseRaw = licenseInput ?? target.license ?? "Unverified";
    const classified = classifyLicense(nextLicenseRaw, target.url);
    target.license = classified.license;

    if (licenseUrlInput !== undefined) {
      target.licenseUrl = licenseUrlInput.trim() || classified.licenseUrl;
    } else if (!target.licenseUrl) {
      target.licenseUrl = classified.licenseUrl;
    }

    if (verifiedInput !== undefined) {
      if (verifiedInput && classified.license === "Unverified") {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Không thể duyệt công khai ảnh có giấy phép 'Unverified'. Vui lòng chọn loại giấy phép hợp lệ trước.",
          },
          { status: 400 }
        );
      }
      target.verified = verifiedInput;
      target.verifiedAt = verifiedInput ? new Date() : null;
    }

    if (target.verified && target.license !== "Unverified") {
      target.permission = permissionInput || classified.permission;
    } else {
      target.verified = false;
      target.verifiedAt = null;
      target.permission = "pending-verification";
    }

    target.attribution = `${target.author || "Tác giả"} (${target.license}) — ${
      target.source || "Tư liệu mở"
    }`;

    if (setPrimary) {
      if (!target.verified) {
        return NextResponse.json(
          { ok: false, error: "Chỉ có thể đặt làm ảnh đại diện đối với ảnh đã duyệt." },
          { status: 400 }
        );
      }
      for (let i = 0; i < item.gallery.length; i++) {
        item.gallery[i].isPrimary = i === targetIdx;
      }
    }

    item.hasManualImageOverride = true;
    syncCoverFromGallery(item);
    await item.save();

    return NextResponse.json({
      ok: true,
      message: "Đã cập nhật thông tin & trạng thái xác minh ảnh.",
      imageUrl: item.imageUrl,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi cập nhật thông tin ảnh.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const admin = await getVerifiedAdminSession();
    if (!admin) {
      const hasSession = Boolean(await getCurrentUser());
      return unauthorizedAdminResponse(hasSession);
    }

    await connectDB();

    const slug = (req.nextUrl.searchParams.get("slug") || "").trim();
    const imageId = (req.nextUrl.searchParams.get("imageId") || "").trim();
    const matchUrl = (req.nextUrl.searchParams.get("url") || "").trim();

    if (!slug || (!imageId && !matchUrl)) {
      return NextResponse.json(
        { ok: false, error: "Thiếu slug hoặc định danh ảnh cần xóa." },
        { status: 400 }
      );
    }

    const item = await HeritageItem.findOne({ slug });
    if (!item) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bài di sản." },
        { status: 404 }
      );
    }

    const removedUrls: string[] = [];
    item.gallery = item.gallery.filter((g) => {
      const match =
        (imageId && String(g._id) === imageId) ||
        (matchUrl && g.url === matchUrl);
      if (match) {
        removedUrls.push(g.url);
        return false;
      }
      return true;
    });

    for (const u of removedUrls) {
      await cleanupOrphanedMediaAsset(u);
    }

    item.hasManualImageOverride = true;
    syncCoverFromGallery(item);
    await item.save();

    return NextResponse.json({
      ok: true,
      message: `Đã xóa ${removedUrls.length} ảnh khỏi bài viết.`,
      imageUrl: item.imageUrl,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi xóa hình ảnh.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
