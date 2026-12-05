#!/usr/bin/env node
/**
 * Tool CLI độc lập: Quét, kiểm duyệt, khử trùng lặp và đồng bộ hình ảnh miễn phí bản quyền
 * cho từng bài viết trên Hà Tĩnh Heritage.
 *
 * Nguyên tắc an toàn:
 * - Tách biệt hoàn toàn khỏi giao diện & logic vận hành web (chỉ đọc/cập nhật trường ảnh).
 * - Không bao giờ xóa bài viết hay sửa đổi tiêu đề, nội dung, danh mục, tọa độ.
 * - Mặc định chạy ở chế độ --dry-run (không ghi DB). Chỉ ghi khi truyền --apply.
 * - Tự động sao lưu trước khi --apply để hỗ trợ --rollback=<file>.
 */

import fs from "node:fs";
import path from "node:path";
import Module, { createRequire } from "node:module";

const projectRoot = path.resolve(import.meta.dirname, "..");
const require = createRequire(path.join(projectRoot, "package.json"));
const ts = require("typescript");

// 1. Nạp .env.local nếu có (không yêu cầu gói dotenv ngoài)
const envPath = path.join(projectRoot, ".env.local");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

// 2. Bộ nạp module TypeScript & alias "@/*" để dùng trực tiếp model/helper sẵn có
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  let resolvedReq = request;
  if (request.startsWith("@/")) {
    const targetBase = path.join(projectRoot, "src", request.slice(2));
    for (const ext of [".ts", ".tsx", ".js", ".mjs", "/index.ts", "/index.js"]) {
      if (fs.existsSync(targetBase + ext)) {
        resolvedReq = targetBase + ext;
        break;
      }
    }
  } else if (
    parent?.filename &&
    (request.startsWith("./") || request.startsWith("../"))
  ) {
    const base = path.resolve(path.dirname(parent.filename), request);
    if (!fs.existsSync(base)) {
      for (const ext of [".ts", ".tsx", ".js", "/index.ts"]) {
        if (fs.existsSync(base + ext)) {
          resolvedReq = base + ext;
          break;
        }
      }
    }
  }
  return originalResolveFilename.call(this, resolvedReq, parent, isMain, options);
};

require.extensions[".ts"] = function (mod, filename) {
  const source = fs.readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(source, {
    fileName: filename,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      resolveJsonModule: true,
    },
  });
  return mod._compile(outputText, filename);
};

const {
  isCleanPhotoCandidate,
  resolveContextualHeritageGallery,
  MIN_TARGET_GALLERY_IMAGES,
  MAX_GALLERY_IMAGES,
} = require(path.join(projectRoot, "src", "lib", "imageSources.ts"));
const {
  extractCanonicalHeritageKey,
  extractWikiTitleFromUrl,
  fetchWikipediaExtract,
} = require(path.join(projectRoot, "src", "lib", "wikiScraper.ts"));

const DEFAULT_LIVE_API_URL =
  "https://ha-tinh-heritage-gmv5.vercel.app/api/heritage";
const BACKUP_DIR = path.join(projectRoot, "tools", "backups");

function printHelp() {
  console.log(`
HÀ TĨNH HERITAGE - TOOL ĐỒNG BỘ & KIỂM DUYỆT HÌNH ẢNH ĐỘC LẬP
Cách dùng:
  node tools/image-sync.mjs [tùy chọn]

Tùy chọn:
  --dry-run                Chế độ chạy thử an toàn (mặc định), KHÔNG ghi vào DB
  --apply                  Ghi thay đổi trường ảnh vào MongoDB (tự động sao lưu trước)
  --article=<slug|tên>     Chỉ quét/cập nhật bài khớp slug hoặc tiêu đề (vd: --article=bien-thien-cam)
  --source=db|live-api     Nguồn đọc bài (mặc định: db; có thể dùng live-api với --dry-run)
  --url=<endpoint>         URL /api/heritage tùy chỉnh khi dùng --source=live-api
  --force-all              Quét lại ảnh kể cả các bài đã đạt >= 3 ảnh hợp lệ
  --report=<path.json>     Xuất thêm file JSON báo cáo chi tiết sau khi chạy
  --rollback=<backup.json> Khôi phục lại ảnh cũ từ file backup đã lưu khi --apply
  --help                   Hiển thị hướng dẫn này
`);
}

function parseCliArgs(argv) {
  const opts = {
    apply: false,
    dryRun: true,
    article: "",
    source: "db",
    url: DEFAULT_LIVE_API_URL,
    forceAll: false,
    reportPath: "",
    rollbackPath: "",
    help: false,
  };

  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--apply") {
      opts.apply = true;
      opts.dryRun = false;
    } else if (arg === "--dry-run") {
      opts.apply = false;
      opts.dryRun = true;
    } else if (arg === "--force-all") {
      opts.forceAll = true;
    } else if (arg.startsWith("--article=")) {
      opts.article = arg.slice("--article=".length).trim();
    } else if (arg.startsWith("--source=")) {
      opts.source = arg.slice("--source=".length).trim();
    } else if (arg.startsWith("--url=")) {
      opts.url = arg.slice("--url=".length).trim();
    } else if (arg.startsWith("--report=")) {
      opts.reportPath = arg.slice("--report=".length).trim();
    } else if (arg.startsWith("--rollback=")) {
      opts.rollbackPath = arg.slice("--rollback=".length).trim();
    }
  }
  return opts;
}

/**
 * Chuẩn hóa khóa định danh duy nhất của một URL ảnh (bỏ kích thước thumb Wikimedia)
 * để phát hiện 2 URL trỏ cùng 1 ảnh gốc Wikimedia hoặc trùng lặp giữa nhiều bài.
 */
function canonicalImageIdentity(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const clean = rawUrl.split("?")[0].trim();
  if (!clean) return "";
  try {
    const u = new URL(clean);
    if (
      u.hostname.includes("wikimedia.org") ||
      u.hostname.includes("wikipedia.org")
    ) {
      const thumbMatch = u.pathname.match(/\/thumb\/[^/]+\/[^/]+\/([^/]+)\//);
      if (thumbMatch && thumbMatch[1]) {
        return `wikimedia:${decodeURIComponent(thumbMatch[1]).toLowerCase()}`;
      }
      const lastSeg = u.pathname.split("/").pop() || clean;
      return `wikimedia:${decodeURIComponent(lastSeg).toLowerCase()}`;
    }
    return `${u.hostname.toLowerCase()}${u.pathname}`;
  } catch {
    return clean.toLowerCase();
  }
}

async function checkUrlAlive(url) {
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "HEAD",
      headers: {
        "User-Agent":
          "HaTinhHeritageImageTool/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
      },
      signal: AbortSignal.timeout(3500),
      cache: "no-store",
    });
    if (res.ok) {
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      return !ct || ct.startsWith("image/");
    }
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: "GET",
        headers: {
          Range: "bytes=0-0",
          "User-Agent":
            "HaTinhHeritageImageTool/1.0 (https://github.com/NgocHai8826/ha-tinh-heritage)",
        },
        signal: AbortSignal.timeout(3500),
        cache: "no-store",
      });
      return getRes.ok;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Nhóm các tiêu đề thực chất là cùng 1 thực thể vật lý (vd: "Hồ Kẻ Gỗ & Khu Bảo tồn Thiên nhiên Kẻ Gỗ"
 * và "Khu bảo tồn thiên nhiên Kẻ Gỗ"; "Núi Hồng Lĩnh" và "Dãy núi Hồng Lĩnh") để tránh tự loại nhầm nhau.
 */
function resolveSubjectFamilyKey(article) {
  let key = extractCanonicalHeritageKey(article.title?.vi || article.slug);
  key = key
    .replace(/^ho\s+/, "")
    .replace(/^day nui\s+/, "")
    .trim();
  return key || article.slug;
}

/**
 * Kiểm tra ảnh có bị lạc chủ đề so với ngữ cảnh bài (vd: ảnh Hạ Long hay ảnh thành phố gắn cho biển Thiên Cầm).
 */
function isOffTopicForArticle(photo, article) {
  const titleLower = (article.title?.vi || "").toLowerCase();
  const metaLower = `${photo.caption || ""} ${photo.alt || ""} ${photo.url || ""}`.toLowerCase();

  if (!isCleanPhotoCandidate(photo.caption || article.title?.vi || "", photo.url)) {
    return "Ảnh thuộc danh sách chặn (SVG/logo/bản đồ/UBND/tỉnh khác/watermark)";
  }
  if (/ha_long|ha long/i.test(metaLower) && !titleLower.includes("hạ long")) {
    return "Ảnh Vịnh Hạ Long lạc sang bài Hà Tĩnh";
  }
  if (/thiên cầm/i.test(titleLower)) {
    const isBeachOrThienCam =
      /(thiencam|thien_cam|gocbaibien|camson|biển|bãi biển|cửa nhượng|bình minh|duyên hải)/i.test(
        decodeURIComponent(metaLower)
      );
    if (!isBeachOrThienCam) {
      return "Ảnh không phải cảnh biển Thiên Cầm (cảnh đô thị/sông núi nơi khác)";
    }
  }
  if (/bảo tồn thiên nhiên|vườn quốc gia|kẻ gỗ/i.test(titleLower)) {
    if (/(thành phố|vòng xoay|toàn cảnh thị xã)/i.test(decodeURIComponent(metaLower))) {
      return "Ảnh đô thị không phù hợp khu bảo tồn/hồ rừng";
    }
  }
  // Không để Hồ Kẻ Gỗ chiếm ảnh Saola / loài đặc hữu riêng của VQG Vũ Quang
  if (/kẻ gỗ/i.test(titleLower) && !/vũ quang/i.test(titleLower)) {
    if (/(pseudoryx|saola|leptobrachium|xenophrys|quasipaa|amolops|ngàn sâu)/i.test(metaLower)) {
      return "Ảnh đặc hữu thuộc riêng Vườn quốc gia Vũ Quang";
    }
  }
  return null;
}

/**
 * Kho dự phòng mở các ảnh cảnh quan / di tích / sông núi Hà Tĩnh đã xác thực trên Wikimedia Commons
 * (lọc sạch cơ quan hành chính/trường/bệnh viện) để đảm bảo các bài hiếm tư liệu vẫn đạt tối thiểu 3 ảnh
 * mà KHÔNG bao giờ trùng ảnh chéo giữa các bài khác chủ thể.
 */
async function fetchExtendedDistinctHaTinhCommonsPool(article) {
  const queries = [
    { type: "cat", value: "Category:Ha Tinh" },
    { type: "cat", value: "Category:Can Loc District" },
    { type: "cat", value: "Category:Duc Tho District" },
    { type: "cat", value: "Category:Nghi Xuan District" },
    { type: "search", value: "Hà Tĩnh" },
  ];
  const pool = [];
  for (const q of queries) {
    if (pool.length >= 25) break;
    const params = new URLSearchParams(
      q.type === "cat"
        ? {
            action: "query",
            format: "json",
            generator: "categorymembers",
            gcmtitle: q.value,
            gcmtype: "file",
            gcmlimit: "40",
            prop: "imageinfo",
            iiprop: "url|size|mime|extmetadata",
            iiurlwidth: "960",
          }
        : {
            action: "query",
            format: "json",
            generator: "search",
            gsrnamespace: "6",
            gsrsearch: q.value,
            gsrlimit: "30",
            prop: "imageinfo",
            iiprop: "url|size|mime|extmetadata",
            iiurlwidth: "960",
          }
    );
    try {
      const res = await fetch(
        `https://commons.wikimedia.org/w/api.php?${params.toString()}`,
        {
          headers: { "User-Agent": "HaTinhHeritageImageTool/1.0" },
          signal: AbortSignal.timeout(3500),
        }
      );
      if (!res.ok) continue;
      const data = await res.json();
      for (const page of Object.values(data.query?.pages || {})) {
        const info = page.imageinfo?.[0];
        const url = (info?.thumburl || info?.url || "").split("?")[0];
        const title = page.title || "";
        const desc = (info?.extmetadata?.ImageDescription?.value || "")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        if (!isCleanPhotoCandidate(`${title} ${desc}`, url, info?.width)) continue;
        // Chặn ảnh hàng hóa/xe/tàu/cảng/nhà dân không liên quan di sản
        if (/(xe_|tau_|se8|keocudo|keo_cu_do|nha_anh_chuong|my_house|bưu_điện|buu_dien|cave_phong_na|cau_treo|cautreo|rail|road_1a|water_dripping)/i.test(title)) {
          continue;
        }
        pool.push({
          url,
          caption: `${desc || title.replace(/^File:/, "").replace(/\.[a-z0-9]+$/i, "")} (tư liệu ${article.district || "Hà Tĩnh"})`.slice(0, 130),
          alt: `${article.title?.vi || ""} — tư liệu Hà Tĩnh`,
          attribution: `${info?.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, "") || "Wikimedia Contributor"} (${info?.extmetadata?.LicenseShortName?.value || "CC BY-SA"}) — Wikimedia Commons`,
          license: info?.extmetadata?.LicenseShortName?.value || "CC BY-SA",
          source: "Wikimedia Commons",
        });
      }
    } catch {
      // ignore timeout
    }
  }
  return pool;
}

/**
 * Tìm thêm ảnh miễn phí từ Pixabay API (nếu có PIXABAY_API_KEY) làm nguồn phụ trợ hợp lệ.
 */
async function fetchPixabayFallbackImages(article, subjectKey) {
  const apiKey = process.env.PIXABAY_API_KEY;
  if (!apiKey || article.category === "celebrity") return [];
  const q =
    article.category === "tourism" || /biển/i.test(article.title?.vi || "")
      ? "vietnam beach coast nature"
      : /chùa|đền/i.test(article.title?.vi || "")
      ? "vietnam ancient pagoda temple"
      : "vietnam forest lake mountain";
  try {
    const url = `https://pixabay.com/api/?key=${encodeURIComponent(
      apiKey
    )}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&safesearch=true&per_page=6`;
    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.hits || [])
      .filter((h) => h.webformatURL && (h.imageWidth || 0) >= 600)
      .map((h) => ({
        url: h.largeImageURL || h.webformatURL,
        caption: `Ảnh minh họa ${article.title?.vi || subjectKey} (${h.tags || "Vietnam"})`,
        alt: `${article.title?.vi || subjectKey}`,
        attribution: `${h.user || "Pixabay Contributor"} (Pixabay License)`,
        license: "Pixabay Content License",
        source: "Pixabay",
      }));
  } catch {
    return [];
  }
}

async function runRollback(rollbackFile) {
  const absPath = path.isAbsolute(rollbackFile)
    ? rollbackFile
    : path.join(projectRoot, rollbackFile);
  if (!fs.existsSync(absPath)) {
    throw new Error(`Không tìm thấy file backup: ${absPath}`);
  }
  const backup = JSON.parse(fs.readFileSync(absPath, "utf8"));
  const entries = Array.isArray(backup.articles) ? backup.articles : [];
  if (entries.length === 0) {
    console.log("File backup không có bản ghi nào để khôi phục.");
    return;
  }

  const connectDB = require(path.join(projectRoot, "src", "lib", "mongodb.ts")).default;
  const HeritageItem = require(path.join(projectRoot, "src", "models", "HeritageItem.ts")).default;
  await connectDB();

  let restored = 0;
  for (const item of entries) {
    await HeritageItem.updateOne(
      { slug: item.slug },
      {
        $set: {
          imageUrl: item.imageUrl || "",
          imageAttribution: item.imageAttribution || "",
          gallery: Array.isArray(item.gallery) ? item.gallery : [],
        },
      }
    );
    restored++;
    console.log(
      `[ROLLBACK] ${item.slug} -> khôi phục ${(item.gallery || []).length} ảnh`
    );
  }
  console.log(`\nHoàn tất rollback ${restored} bài viết từ ${absPath}.\n`);
}

async function loadArticles(opts) {
  if (opts.source === "live-api") {
    const res = await fetch(opts.url, {
      headers: { "User-Agent": "HaTinhHeritageImageTool/1.0" },
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`Không đọc được API ${opts.url} (HTTP ${res.status})`);
    }
    const data = await res.json();
    const items = Array.isArray(data.items) ? data.items : [];
    return { items, dbModels: null };
  }

  const connectDB = require(path.join(projectRoot, "src", "lib", "mongodb.ts")).default;
  const HeritageItem = require(path.join(projectRoot, "src", "models", "HeritageItem.ts")).default;
  await connectDB();
  const items = await HeritageItem.find({}).sort({ isSeeded: -1, createdAt: 1 }).lean();
  return { items, dbModels: { HeritageItem } };
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  if (opts.rollbackPath) {
    await runRollback(opts.rollbackPath);
    process.exit(0);
  }

  if (opts.apply && opts.source === "live-api") {
    throw new Error(
      "Không hỗ trợ --apply khi --source=live-api. Hãy dùng --source=db --apply để ghi trực tiếp MongoDB."
    );
  }

  console.log(
    `\n=== TOOL QUÉT & ĐỒNG BỘ HÌNH ẢNH HÀ TĨNH HERITAGE (${
      opts.dryRun ? "CHẾ ĐỘ CHẠY THỬ --dry-run" : "CHẾ ĐỘ ÁP DỤNG --apply"
    } | nguồn: ${opts.source}) ===\n`
  );

  const { items: allItems, dbModels } = await loadArticles(opts);
  let targetItems = allItems;
  if (opts.article) {
    const needle = opts.article.toLowerCase();
    targetItems = allItems.filter(
      (a) =>
        a.slug.toLowerCase().includes(needle) ||
        (a.title?.vi || "").toLowerCase().includes(needle) ||
        (a.title?.en || "").toLowerCase().includes(needle)
    );
  }

  console.log(
    `Tìm thấy ${allItems.length} bài viết (đang xử lý ${targetItems.length} bài${
      opts.article ? ` khớp "--article=${opts.article}"` : ""
    })...\n`
  );

  // Bản đồ theo dõi mọi ảnh đã dùng để chống trùng lặp sai ngữ cảnh giữa các bài khác chủ thể
  // Key: canonicalImageIdentity -> { slug, subjectKey, title }
  const globalUsedImages = new Map();
  const reports = [];
  const backupSnapshot = [];
  let updatedCount = 0;
  let healthyCount = 0;

  // VÒNG 0 (Reserve Pass): Đăng ký trước các ảnh riêng/chính chủ của từng bài
  // (ví dụ ảnh Vườn quốc gia Vũ Quang hoặc các bài seed chuẩn) để không bị bài khác lấy mất lượt trước.
  for (const article of targetItems) {
    const titleVi = article.title?.vi || article.slug;
    const subjectKey = resolveSubjectFamilyKey(article);
    const list =
      Array.isArray(article.gallery) && article.gallery.length > 0
        ? article.gallery
        : article.imageUrl
        ? [{ url: article.imageUrl, caption: titleVi }]
        : [];

    for (const img of list) {
      if (!img.url || isOffTopicForArticle(img, article)) continue;
      const imgId = canonicalImageIdentity(img.url);
      if (!imgId || globalUsedImages.has(imgId)) continue;
      // Ưu tiên giữ trước ảnh mang tên trực tiếp của chủ thể hoặc bài isSeeded
      const textNorm = decodeURIComponent(`${img.url} ${img.caption || ""}`).toLowerCase();
      const ownsDirectly =
        article.isSeeded ||
        textNorm.includes(subjectKey.replace(/\s+/g, "")) ||
        textNorm.includes(subjectKey) ||
        (/vũ quang/i.test(titleVi) && /(pseudoryx|saola|ngàn sâu|bdj)/i.test(textNorm));
      if (ownsDirectly) {
        globalUsedImages.set(imgId, { slug: article.slug, subjectKey, title: titleVi });
      }
    }
  }

  for (const article of targetItems) {
    const titleVi = article.title?.vi || article.slug;
    const subjectKey = resolveSubjectFamilyKey(article);
    const existingList =
      Array.isArray(article.gallery) && article.gallery.length > 0
        ? article.gallery
        : article.imageUrl
        ? [
            {
              url: article.imageUrl,
              caption: titleVi,
              attribution: article.imageAttribution || "Wikimedia Commons",
            },
          ]
        : [];

    const existingCount = existingList.length;
    const issuesFound = [];
    const validExisting = [];
    const seenInArticle = new Set();

    // 1. Kiểm tra từng ảnh cũ hiện có của bài
    const livenessResults = await Promise.all(
      existingList.map((img) => checkUrlAlive(img.url))
    );

    for (let i = 0; i < existingList.length; i++) {
      const photo = existingList[i];
      const isAlive = livenessResults[i];
      const imgId = canonicalImageIdentity(photo.url);

      if (!photo.url || !isAlive) {
        issuesFound.push(`Ảnh #${i + 1} bị hỏng / không tải được (${photo.url})`);
        continue;
      }

      const offTopicReason = isOffTopicForArticle(photo, article);
      if (offTopicReason) {
        issuesFound.push(`Ảnh #${i + 1}: ${offTopicReason}`);
        continue;
      }

      if (seenInArticle.has(imgId)) {
        issuesFound.push(`Ảnh #${i + 1} trùng lặp ngay trong cùng bài`);
        continue;
      }

      const prevOwner = globalUsedImages.get(imgId);
      if (prevOwner && prevOwner.subjectKey !== subjectKey) {
        issuesFound.push(
          `Ảnh #${i + 1} bị trùng chéo với bài khác ("${prevOwner.title}")`
        );
        continue;
      }

      seenInArticle.add(imgId);
      validExisting.push(photo);
    }

    const needsFullReplace = validExisting.length === 0;
    const needsSupplement =
      validExisting.length < MIN_TARGET_GALLERY_IMAGES ||
      issuesFound.length > 0 ||
      opts.forceAll;

    let finalGallery = validExisting;
    let action = "kept-healthy";
    let statusNote = "Ảnh đạt chuẩn & duy nhất";

    if (needsFullReplace || needsSupplement) {
      const wikiSearchVi = extractWikiTitleFromUrl(
        article.wikiSourceUrl,
        titleVi
      );
      const viWiki = await fetchWikipediaExtract("vi", wikiSearchVi);
      const enTitle = viWiki?.enTitle || article.title?.en;
      const enWiki = enTitle ? await fetchWikipediaExtract("en", enTitle) : null;

      const resolved = await resolveContextualHeritageGallery({
        slug: article.slug,
        titleVi,
        titleEn: enWiki?.title || enTitle,
        wikiTitleVi: viWiki?.title || wikiSearchVi,
        category: article.category || "landmark",
        district: article.district || "Hà Tĩnh",
        summaryVi: article.summary?.vi || "",
        descriptionVi: article.description?.vi || "",
        historyVi: article.history?.vi || "",
        highlightsVi: article.highlights?.vi || [],
        viThumb: viWiki?.thumbnail,
        enThumb: enWiki?.thumbnail,
        wikibaseItem: viWiki?.wikibaseItem,
        existingGallery: validExisting,
        verifyHttp: true,
      });

      const pixabayImgs =
        resolved.length < MIN_TARGET_GALLERY_IMAGES
          ? await fetchPixabayFallbackImages(article, subjectKey)
          : [];
      const extendedPool = await fetchExtendedDistinctHaTinhCommonsPool(article);

      const merged = [];
      const localIds = new Set();

      // Ưu tiên ảnh hợp lệ cũ (nếu có), sau đó thêm ảnh mới chưa trùng với bài khác chủ thể
      for (const candidate of [
        ...validExisting,
        ...resolved,
        ...pixabayImgs,
        ...extendedPool,
      ]) {
        if (merged.length >= MAX_GALLERY_IMAGES) break;
        const imgId = canonicalImageIdentity(candidate.url);
        if (!imgId || localIds.has(imgId)) continue;
        if (isOffTopicForArticle(candidate, article)) continue;

        const prevOwner = globalUsedImages.get(imgId);
        if (prevOwner && prevOwner.subjectKey !== subjectKey) {
          continue; // Chống trùng lặp chéo giữa các bài khác địa danh/danh nhân
        }
        if (!(await checkUrlAlive(candidate.url))) {
          continue;
        }

        localIds.add(imgId);
        merged.push(candidate);
      }

      // Trường hợp hiếm hoi chỉ còn < 3 ảnh sau khi lọc trùng chéo, chỉ giữ ảnh cùng ngữ cảnh không gán bừa
      finalGallery = merged.slice(0, MAX_GALLERY_IMAGES);
      action = needsFullReplace
        ? existingCount === 0
          ? "filled-missing"
          : "replaced-all"
        : finalGallery.length !== existingCount || issuesFound.length > 0
        ? "updated-gallery"
        : "kept-healthy";

      if (action === "filled-missing") {
        statusNote = `Thiếu ảnh (0) -> đã tìm & gán ${finalGallery.length} ảnh mới`;
      } else if (action === "replaced-all") {
        statusNote = `Thay toàn bộ ${existingCount} ảnh lỗi/lạc đề -> ${finalGallery.length} ảnh mới`;
      } else if (action === "updated-gallery") {
        statusNote = `Cập nhật từ ${existingCount} -> ${finalGallery.length} ảnh`;
      }
    }

    // Đăng ký ảnh đã chọn vào bản đồ chống trùng lặp toàn cục
    for (const img of finalGallery) {
      const imgId = canonicalImageIdentity(img.url);
      if (imgId && !globalUsedImages.has(imgId)) {
        globalUsedImages.set(imgId, {
          slug: article.slug,
          subjectKey,
          title: titleVi,
        });
      }
    }

    if (action === "kept-healthy") healthyCount++;
    else updatedCount++;

    const articleReport = {
      slug: article.slug,
      title: titleVi,
      category: article.category,
      subjectKey,
      action,
      statusNote,
      imagesBefore: existingCount,
      imagesAfter: finalGallery.length,
      issuesFound,
      proposedGallery: finalGallery,
      proposedUrls: finalGallery.map((g) => g.url),
    };
    reports.push(articleReport);

    if (action !== "kept-healthy") {
      backupSnapshot.push({
        slug: article.slug,
        title: titleVi,
        imageUrl: article.imageUrl || "",
        imageAttribution: article.imageAttribution || "",
        gallery: existingList,
      });
    }

    const icon =
      action === "kept-healthy"
        ? "[OK]"
        : finalGallery.length >= MIN_TARGET_GALLERY_IMAGES
        ? "[UPDATE]"
        : "[WARN <3]";
    console.log(
      `${icon} ${article.slug} (${article.category}) | Ảnh: ${existingCount} -> ${finalGallery.length} | ${statusNote}`
    );
    for (const iss of issuesFound) {
      console.log(`       - Vấn đề phát hiện: ${iss}`);
    }
  }

  // Áp dụng cập nhật thật vào MongoDB nếu truyền --apply
  if (opts.apply && dbModels && backupSnapshot.length > 0) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const backupFile = path.join(BACKUP_DIR, `heritage-images-${stamp}.json`);
    fs.writeFileSync(
      backupFile,
      JSON.stringify(
        {
          createdAt: new Date().toISOString(),
          count: backupSnapshot.length,
          articles: backupSnapshot,
        },
        null,
        2
      ),
      "utf8"
    );
    console.log(`\nĐã tạo bản sao lưu trước khi ghi DB: ${backupFile}`);

    for (const rep of reports) {
      if (rep.action === "kept-healthy") continue;
      const galleryDocs = rep.proposedGallery;
      await dbModels.HeritageItem.updateOne(
        { slug: rep.slug },
        {
          $set: {
            imageUrl: galleryDocs[0]?.url || "",
            imageAttribution:
              galleryDocs[0]?.attribution || "Wikimedia Commons (Open License)",
            gallery: galleryDocs,
            lastSyncedAt: new Date(),
          },
        }
      );
    }
    console.log(`Đã cập nhật thành công ảnh cho ${updatedCount} bài viết trong MongoDB.`);
  } else if (opts.dryRun) {
    console.log("\n(Chế độ --dry-run: Không có dữ liệu nào bị ghi/thay đổi.)");
  }

  console.log("\n--- TỔNG KẾT QUÉT HÌNH ẢNH ---");
  console.log(`  Tổng bài đã kiểm tra : ${reports.length}`);
  console.log(`  Bài giữ nguyên đạt   : ${healthyCount}`);
  console.log(`  Bài cần/đã cập nhật  : ${updatedCount}`);
  console.log(
    `  Tổng ảnh duy nhất    : ${globalUsedImages.size} URL chuẩn hóa (đã chặn trùng chéo giữa các chủ thể khác nhau)`
  );

  if (opts.reportPath) {
    const outAbs = path.isAbsolute(opts.reportPath)
      ? opts.reportPath
      : path.join(projectRoot, opts.reportPath);
    fs.mkdirSync(path.dirname(outAbs), { recursive: true });
    fs.writeFileSync(
      outAbs,
      JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          mode: opts.dryRun ? "dry-run" : "apply",
          source: opts.source,
          summary: {
            total: reports.length,
            healthyCount,
            updatedCount,
            uniqueImagesUsed: globalUsedImages.size,
          },
          reports,
        },
        null,
        2
      ),
      "utf8"
    );
    console.log(`Đã xuất báo cáo JSON tại: ${outAbs}`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("\n[LỖI TOOL ĐỒNG BỘ ẢNH]:", err?.message || err);
    process.exit(1);
  });
