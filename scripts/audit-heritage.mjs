import fs from "node:fs";
import path from "node:path";
import Module, { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const projectRoot = process.cwd();

// Nạp biến môi trường từ .env.local (không cần gói dotenv)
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

// Bộ nạp TypeScript & alias "@/..." nhẹ sử dụng trực tiếp TypeScript có sẵn trong devDependencies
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

const { runFullHeritageAudit } = require(path.join(
  projectRoot,
  "src",
  "lib",
  "heritageAuditor.ts"
));

const args = new Set(process.argv.slice(2));
const isApply = args.has("--apply");
const dryRun = !isApply;
const refreshAllImages = args.has("--refresh-images");
const useAi = args.has("--with-ai");

console.log(
  `\n=== KIỂM DUYỆT DỮ LIỆU DI SẢN HÀ TĨNH (${
    dryRun ? "CHẾ ĐỘ CHẠY THỬ --dry-run" : "CHẾ ĐỘ ÁP DỤNG --apply"
  }) ===\n`
);

runFullHeritageAudit({
  dryRun,
  refreshAllImages,
  verifyHttp: true,
  useAiVerification: useAi,
})
  .then((report) => {
    console.log(`Tổng bài đã quét trong DB   : ${report.totalScanned}`);
    console.log(`Số bài giữ lại (hợp lệ)    : ${report.keptCount}`);
    console.log(`Số bài bị xóa (sai chủ đề) : ${report.removedCount}`);
    console.log(`Số bài bị xóa do trùng lặp : ${report.mergedDuplicateCount}`);
    console.log(`Bài đã có ảnh đạt chuẩn    : ${report.alreadyValidImagesCount}`);
    console.log(`Bài thiếu ảnh đã bổ sung   : ${report.missingImagesFixedCount}`);
    console.log(`Tổng bài cập nhật ảnh mới  : ${report.updatedImageCount}`);
    console.log(
      `Quiz mồ côi ${dryRun ? "sẽ dọn" : "đã dọn"}       : ${report.orphanedQuizzesCount}`
    );

    if (report.removedItems.length > 0) {
      console.log("\n--- DANH SÁCH BÀI BỊ XÓA (SAI CHỦ ĐỀ / RÁC) ---");
      for (const r of report.removedItems) {
        console.log(`  [XÓA] ${r.slug} | ${r.title} -> ${r.reason}`);
      }
    }

    if (report.duplicateMerges.length > 0) {
      console.log("\n--- DANH SÁCH BÀI TRÙNG LẶP ĐÃ GỘP & XÓA ---");
      for (const m of report.duplicateMerges) {
        console.log(
          `  [GỘP-XÓA] "${m.removedTitle}" (${m.removedSlug}) -> giữ "${m.keptTitle}" (${m.keptSlug}) | ${m.reason}`
        );
      }
    }

    console.log("\n--- TRẠNG THÁI TỪNG BÀI (DANH MỤC & ẢNH TRƯỚC / SAU) ---");
    for (const row of report.articleReports) {
      console.log(
        `  [${row.action.toUpperCase()}] ${row.slug} (${row.category}) | Ảnh: ${row.imagesBefore} -> ${row.imagesAfter} | ${row.imageStatus}${
          row.reason ? ` (${row.reason})` : ""
        }`
      );
    }

    console.log("\nHoàn tất báo cáo.\n");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Lỗi khi chạy kiểm duyệt:", err?.message || err);
    process.exit(1);
  });
