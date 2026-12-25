# Bản đồ Liên kết & Phụ thuộc Toàn Hệ thống — Hành Trình Di Sản Hà Tĩnh

> [!NOTE]
> Tài liệu được tổng hợp trực tiếp từ kết quả quét toàn bộ **94 tệp** trong thư mục `src/` của dự án (`Next.js 16.5 App Router` + `React 19` + `MongoDB/Mongoose` + `Google Gemini` + `Leaflet/OSRM`).

---

## 1. Sơ đồ Tổng quan Kiến trúc & Luồng Gọi

```mermaid
flowchart TD
    RootLayout["layout.tsx (Global Shell & Background)"]
    LangCtx["LanguageProvider.tsx (useLanguage, ht-heritage-lang)"]
    AuthCtx["AuthProvider.tsx (/api/auth/me, logout)"]
    AutoSync["AutoSyncManager.tsx (Mỗi 5 phút POST /api/heritage/auto-sync)"]
    NavFoot["Navbar.tsx / Footer.tsx / FloatingGuideWidget.tsx"]

    RootLayout --> LangCtx
    LangCtx --> AuthCtx
    AuthCtx --> AutoSync
    AuthCtx --> NavFoot

    subgraph Pages["Các Trang (App Router)"]
        PHome["page.tsx (/)"]
        PMap["ban-do/page.tsx (/ban-do)"]
        PViGiam["vi-giam/page.tsx (/vi-giam)"]
        PQuiz["quiz/page.tsx (/quiz)"]
        PAI["tro-ly-ai/page.tsx (/tro-ly-ai)"]
        PEvid["dan-chung-anh/page.tsx (/dan-chung-anh)"]
        PCopy["nguon-tu-lieu-ban-quyen/page.tsx"]
        PAuth["dang-nhap / dang-ky / quen-mat-khau"]
        PAdmin["admin/page.tsx & quan-tri-hinh-anh/page.tsx"]
    end

    subgraph LibCore["Tầng Nghiệp vụ (src/lib/*)"]
        Seed["seed.ts (ensureDatabaseSeeded)"]
        Wiki["wikiScraper.ts (Quét di sản + dọn ảnh)"]
        ImgSrc["imageSources.ts (Wikimedia/Openverse/Flickr/Stock)"]
        ImgLic["imageLicense.ts (Kiểm duyệt bản quyền ảnh)"]
        Auditor["heritageAuditor.ts (Gộp trùng & chuẩn hóa)"]
        Scanner["viGiamScanner.ts (Quét Ví Giặm 5 phút & check link)"]
        Gemini["gemini.ts (RAG Chat & Sinh Quiz/Enrich)"]
        AuthLib["auth.ts + adminAuth.ts + mailer.ts + quizSession.ts"]
        Guard["autoSyncGuard.ts (Khóa chu kỳ 300s)"]
    end

    subgraph DB["MongoDB Models (src/models/*)"]
        MHeritage["HeritageItem"]
        MSong["ViGiamSong"]
        MQuiz["QuizQuestion"]
        MHist["QuizHistory"]
        MUser["User"]
        MMedia["MediaAsset"]
        MSync["SyncState"]
    end

    PHome --> Seed
    PViGiam --> Seed
    PEvid --> Seed
    PCopy --> Seed

    AutoSync -->|"POST mỗi 5p"| Guard
    Guard --> Wiki
    Guard --> Scanner
    Seed --> Wiki
    Seed --> Auditor
    Seed --> Scanner
    Wiki --> ImgSrc
    Wiki --> ImgLic
    Wiki --> Gemini
    ImgSrc --> ImgLic
    Scanner --> Gemini

    Seed --> DB
    Wiki --> MHeritage
    Wiki --> MQuiz
    Scanner --> MSong
    AuthLib --> MUser
```

---

## 2. Bảng Tra Cứu Nhanh: "Muốn Sửa Gì → Mở Đúng File Nào?"

| Nhu cầu sửa / nâng cấp | File chính cần mở & sửa | File phụ thuộc liên quan (cần đồng bộ nếu đổi logic) |
|---|---|---|
| **Chữ trên Hero Trang chủ, 4 thẻ tính năng hoặc nút chuyển ngôn ngữ duy nhất** | [HomeHeroClient.tsx](./src/components/HomeHeroClient.tsx) | [page.tsx](./src/app/page.tsx), [LanguageProvider.tsx](./src/components/LanguageProvider.tsx) |
| **Chuyển đổi Song ngữ VI ↔ EN / `localStorage` / `<title>` tab** | [LanguageProvider.tsx](./src/components/LanguageProvider.tsx) | [BilingualPageHeader.tsx](./src/components/BilingualPageHeader.tsx), tất cả Client Components dùng `useLanguage()` |
| **Thanh điều hướng (Navbar), Footer, nền toàn cục** | [Navbar.tsx](./src/components/Navbar.tsx), [Footer.tsx](./src/components/Footer.tsx), [layout.tsx](./src/app/layout.tsx) | [globals.css](./src/app/globals.css), [CulturalMotifs.tsx](./src/components/CulturalMotifs.tsx) |
| **Danh sách thẻ Di sản & Modal chi tiết trên Trang chủ** | [HeritageExplorer.tsx](./src/components/HeritageExplorer.tsx) | [officialSources.ts](./src/data/officialSources.ts), [heritage/route.ts](./src/app/api/heritage/route.ts) |
| **Nội dung gốc các Di sản, Câu hỏi Quiz & 13 bài Ví Giặm gốc** | [seedData.ts](./src/data/seedData.ts) | [seed.ts](./src/lib/seed.ts), [heritageEnrichments.ts](./src/data/heritageEnrichments.ts) |
| **Link bài viết chính thống của các địa danh (`Báo Hà Tĩnh`, `hatinh.gov.vn`...)** | [officialSources.ts](./src/data/officialSources.ts) | [HeritageExplorer.tsx](./src/components/HeritageExplorer.tsx), [dan-chung-anh/page.tsx](./src/app/dan-chung-anh/page.tsx), [chat/route.ts](./src/app/api/chat/route.ts) |
| **Trang Không gian Dân ca, Ví, Giặm (UI & bộ lọc)** | [ViGiamShowcase.tsx](./src/components/ViGiamShowcase.tsx) | [vi-giam/page.tsx](./src/app/vi-giam/page.tsx), [vi-giam/route.ts](./src/app/api/vi-giam/route.ts) |
| **Quét bài Ví Giặm 5 phút, kiểm tra link thật & 5 bài mở rộng** | [viGiamScanner.ts](./src/lib/viGiamScanner.ts) | [seed.ts](./src/lib/seed.ts), [auto-sync/route.ts](./src/app/api/heritage/auto-sync/route.ts), [cron/sync/route.ts](./src/app/api/cron/sync/route.ts) |
| **Tìm kiếm, lọc ảnh, chặn ảnh sai địa danh & 10 địa điểm ưu tiên** | [imageSources.ts](./src/lib/imageSources.ts), [priorityLocations.ts](./src/data/priorityLocations.ts) | [wikiScraper.ts](./src/lib/wikiScraper.ts), [images/search/route.ts](./src/app/api/admin/images/search/route.ts) |
| **Kiểm duyệt bản quyền ảnh, tác giả & hiển thị công khai ảnh** | [imageLicense.ts](./src/lib/imageLicense.ts), [verifiedPhotoAuthors.ts](./src/data/verifiedPhotoAuthors.ts) | [nguon-tu-lieu-ban-quyen/page.tsx](./src/app/nguon-tu-lieu-ban-quyen/page.tsx), [dan-chung-anh/page.tsx](./src/app/dan-chung-anh/page.tsx) |
| **Bản đồ GPS, chọn điểm trên bản đồ, lớp bản đồ & vẽ đường OSRM** | [HeritageMapWrapper.tsx](./src/components/map/HeritageMapWrapper.tsx), [HeritageMapClient.tsx](./src/components/map/HeritageMapClient.tsx) | [ban-do/page.tsx](./src/app/ban-do/page.tsx), [heritage/nearby/route.ts](./src/app/api/heritage/nearby/route.ts) |
| **Quiz AI (thi, chấm điểm, token xáo trộn, Bảng xếp hạng Tuần/Tháng)** | [QuizArena.tsx](./src/components/QuizArena.tsx) | [quizSession.ts](./src/lib/quizSession.ts), [start/route.ts](./src/app/api/quiz/start/route.ts), [check/route.ts](./src/app/api/quiz/check/route.ts), [submit/route.ts](./src/app/api/quiz/submit/route.ts), [leaderboard/route.ts](./src/app/api/quiz/leaderboard/route.ts) |
| **Chatbot Trợ lý AI (cả widget nổi và trang toàn màn hình)** | [RagChatStudio.tsx](./src/components/RagChatStudio.tsx), [FloatingGuideWidget.tsx](./src/components/FloatingGuideWidget.tsx) | [chat/route.ts](./src/app/api/chat/route.ts), [gemini.ts](./src/lib/gemini.ts), [RichChatText.tsx](./src/components/RichChatText.tsx) |
| **Đăng nhập, Đăng ký, OTP Gmail, Quên mật khẩu & Bảo mật Admin** | [auth.ts](./src/lib/auth.ts), [adminAuth.ts](./src/lib/adminAuth.ts), [mailer.ts](./src/lib/mailer.ts) | [dang-nhap/page.tsx](./src/app/dang-nhap/page.tsx), [dang-ky/page.tsx](./src/app/dang-ky/page.tsx), [quen-mat-khau/page.tsx](./src/app/quen-mat-khau/page.tsx), [OtpVerifyPanel.tsx](./src/components/auth/OtpVerifyPanel.tsx) |
| **Cổng Quản trị Admin (`/admin` & `/quan-tri-hinh-anh`)** | [AdminPortal.tsx](./src/components/admin/AdminPortal.tsx) | [AdminOverviewTab.tsx](./src/components/admin/AdminOverviewTab.tsx), [AdminHeritageTab.tsx](./src/components/admin/AdminHeritageTab.tsx), [AdminViGiamTab.tsx](./src/components/admin/AdminViGiamTab.tsx), [AdminQuizTab.tsx](./src/components/admin/AdminQuizTab.tsx), [AdminUsersTab.tsx](./src/components/admin/AdminUsersTab.tsx), [ImageGovernanceConsole.tsx](./src/components/admin/ImageGovernanceConsole.tsx) |

---

## 3. Lớp Khung Toàn Cục, Context & Hệ Thống Sự Kiện (Event Bus)

### Khung Bọc ([layout.tsx](./src/app/layout.tsx))
Thứ tự bọc chuẩn trong `RootLayout`:
1. `LanguageProvider` — Cài `lang` (`"vi"` / `"en"`) qua `useSyncExternalStore`, lưu `ht-heritage-lang` trong `localStorage`, phát sự kiện DOM `ht-heritage-lang-change` và `storage`, đồng bộ `<html lang>` + `document.title`.
2. `AuthProvider` — Tự gọi `GET /api/auth/me` khi mount, cung cấp `{ user, loading, refreshUser, logout }`.
3. `AutoSyncManager` — Sau 1,5 giây và lặp lại mỗi **5 phút (`300.000ms`)** gọi `POST /api/heritage/auto-sync`. Nếu máy chủ trả về `synced: true`, component này phát đồng thời **2 CustomEvents** trên `window`:
   - `heritage:updated` → Lắng nghe bởi [HeritageExplorer.tsx](./src/components/HeritageExplorer.tsx) (gọi `GET /api/heritage`) và [QuizArena.tsx](./src/components/QuizArena.tsx) (gọi `GET /api/quiz/leaderboard`).
   - `vigiam:updated` → Lắng nghe bởi [ViGiamShowcase.tsx](./src/components/ViGiamShowcase.tsx) (gọi `GET /api/vi-giam`).
4. `Navbar`, `{children}`, `Footer`, `FloatingGuideWidget`.

---

## 4. Bản đồ Chi tiết Theo Từng Trang (Pages → Components → APIs)

### A. Nhóm Trang Công Khai (Public Routes)

| Route | File Trang (Server / Client) | Component & Module Gọi Trực Tiếp | API / Dữ liệu Đầu Vào |
|---|---|---|---|
| `/` | [page.tsx](./src/app/page.tsx) *(Server)* | [HomeHeroClient.tsx](./src/components/HomeHeroClient.tsx) *(chứa nút song ngữ duy nhất)*, [HeritageExplorer.tsx](./src/components/HeritageExplorer.tsx) | SSR: `ensureDatabaseSeeded()` → `HeritageItem`, `ViGiamSong`, `QuizQuestion`, `serializePublicHeritageImages()`, `resolveOfficialSourceUrl()`. CSR refresh: `GET /api/heritage` |
| `/ban-do` | [ban-do/page.tsx](./src/app/ban-do/page.tsx) *(Server)* | [BilingualPageHeader.tsx](./src/components/BilingualPageHeader.tsx), [HeritageMapWrapper.tsx](./src/components/map/HeritageMapWrapper.tsx) → dynamic import `ssr: false` [HeritageMapClient.tsx](./src/components/map/HeritageMapClient.tsx) | `GET /api/heritage/nearby?lat=...&lng=...&maxKm=300`; vẽ đường trực tiếp tới `router.project-osrm.org` + `Google Maps` external URL |
| `/vi-giam` | [vi-giam/page.tsx](./src/app/vi-giam/page.tsx) *(Server)* | [BilingualPageHeader.tsx](./src/components/BilingualPageHeader.tsx), [ViGiamShowcase.tsx](./src/components/ViGiamShowcase.tsx) | SSR: `ensureDatabaseSeeded()` → `ViGiamSong`. CSR refresh: `GET /api/vi-giam` (khi nhận `vigiam:updated`) |
| `/quiz` | [quiz/page.tsx](./src/app/quiz/page.tsx) *(Server)* | [BilingualPageHeader.tsx](./src/components/BilingualPageHeader.tsx), [QuizArena.tsx](./src/components/QuizArena.tsx) | `GET /api/quiz/leaderboard`, `GET /api/quiz/start`, `POST /api/quiz/check`, `POST /api/quiz/submit`; dùng `useAuth()` |
| `/tro-ly-ai` | [tro-ly-ai/page.tsx](./src/app/tro-ly-ai/page.tsx) *(Server)* | [BilingualPageHeader.tsx](./src/components/BilingualPageHeader.tsx), [RagChatStudio.tsx](./src/components/RagChatStudio.tsx) → [RichChatText.tsx](./src/components/RichChatText.tsx) | `POST /api/chat` (gửi `{ question, history, lang }`, nhận text stream + header `X-Heritage-Sources`) |
| `/dan-chung-anh` | [dan-chung-anh/page.tsx](./src/app/dan-chung-anh/page.tsx) *(Server)* | [EvidenceDetailView.tsx](./src/components/EvidenceDetailView.tsx) → [EvidenceImageClient.tsx](./src/components/EvidenceImageClient.tsx) | SSR: `ensureDatabaseSeeded()` → `HeritageItem` (theo `slug`), `serializePublicHeritageImages()`, `resolveOfficialSourceInfo()` |
| `/nguon-tu-lieu-ban-quyen` | [nguon-tu-lieu-ban-quyen/page.tsx](./src/app/nguon-tu-lieu-ban-quyen/page.tsx) *(Server)* | [BilingualPageHeader.tsx](./src/components/BilingualPageHeader.tsx), [CopyrightRegistryClient.tsx](./src/components/CopyrightRegistryClient.tsx) | SSR: `ensureDatabaseSeeded()` → `HeritageItem`, `serializePublicHeritageImages()` |

### B. Nhóm Xác thực Tài khoản (Auth Routes)

| Route | File Trang *(Client)* | Component Con | API Gọi |
|---|---|---|---|
| `/dang-nhap` | [dang-nhap/page.tsx](./src/app/dang-nhap/page.tsx) | [OtpVerifyPanel.tsx](./src/components/auth/OtpVerifyPanel.tsx), [CulturalMotifs.tsx](./src/components/CulturalMotifs.tsx) | `POST /api/auth/login` → nếu `403 needsVerification` chuyển sang OTP (`verify-otp`, `resend-otp`) → `refreshUser()` → chuyển `/quiz` |
| `/dang-ky` | [dang-ky/page.tsx](./src/app/dang-ky/page.tsx) | [OtpVerifyPanel.tsx](./src/components/auth/OtpVerifyPanel.tsx) | `POST /api/auth/register` → OTP → `/quiz` |
| `/quen-mat-khau` | [quen-mat-khau/page.tsx](./src/app/quen-mat-khau/page.tsx) | [OtpVerifyPanel.tsx](./src/components/auth/OtpVerifyPanel.tsx) | `POST /api/auth/forgot-password` → `OtpVerifyPanel` (`reset`) → `/dang-nhap` |

### C. Nhóm Quản trị (Admin Routes)

| Route | File Trang | Cây Component | API Admin Gọi |
|---|---|---|---|
| `/admin` | [admin/page.tsx](./src/app/admin/page.tsx) | [AdminPortal.tsx](./src/components/admin/AdminPortal.tsx) điều hướng 6 tab:<br/>• [AdminOverviewTab.tsx](./src/components/admin/AdminOverviewTab.tsx)<br/>• [AdminHeritageTab.tsx](./src/components/admin/AdminHeritageTab.tsx)<br/>• [ImageGovernanceConsole.tsx](./src/components/admin/ImageGovernanceConsole.tsx)<br/>• [AdminViGiamTab.tsx](./src/components/admin/AdminViGiamTab.tsx)<br/>• [AdminQuizTab.tsx](./src/components/admin/AdminQuizTab.tsx)<br/>• [AdminUsersTab.tsx](./src/components/admin/AdminUsersTab.tsx) | • `GET/POST /api/admin/overview`<br/>• `GET/POST/PATCH/DELETE /api/admin/heritage`<br/>• `GET/POST/PATCH/DELETE /api/admin/images` + `POST /api/admin/images/search`<br/>• `GET/POST/PATCH/DELETE /api/admin/vigiam`<br/>• `GET/POST/PATCH/DELETE /api/admin/quiz`<br/>• `GET/PATCH /api/admin/users` |
| `/quan-tri-hinh-anh` | [quan-tri-hinh-anh/page.tsx](./src/app/quan-tri-hinh-anh/page.tsx) | [ImageGovernanceConsole.tsx](./src/components/admin/ImageGovernanceConsole.tsx) | `/api/admin/images`, `/api/admin/images/search` (đọc ảnh upload từ `/api/media/[id]`) |

---

## 5. Bản đồ Toàn bộ API Endpoints (`src/app/api/*`)

### API Công khai, Đồng bộ 5 phút & AI
| Endpoint | Methods | Module Tầng `lib` / `data` Sử Dụng | Models MongoDB Tác Động |
|---|---|---|---|
| `/api/health` | `GET` | `ensureDatabaseSeeded()` ([seed.ts](./src/lib/seed.ts)) | `HeritageItem`, `ViGiamSong`, `QuizQuestion` |
| `/api/heritage` | `GET` | `seed.ts`, `imageLicense.ts` (`serializePublicHeritageImages`), `officialSources.ts` | `HeritageItem` *(read)* |
| `/api/heritage/nearby` | `GET` | `seed.ts`, `imageLicense.ts` | `HeritageItem` *(`$near` 2dsphere hoặc Haversine)* |
| `/api/heritage/auto-sync` | `POST` | `seed.ts`, `autoSyncGuard.ts` (`tryClaimFiveMinuteSyncSlot`, `markSyncCompleted`), `wikiScraper.ts` (`runSyncBatch(2)`), `viGiamScanner.ts` (`runViGiamFiveMinuteSync(1)`) | `SyncState`, `HeritageItem`, `ViGiamSong`, `QuizQuestion` |
| `/api/cron/sync` | `GET`, `POST` | Xác thực `CRON_SECRET`; gọi `seed.ts`, `wikiScraper.ts`, `viGiamScanner.ts`, `autoSyncGuard.ts` | `SyncState`, `HeritageItem`, `ViGiamSong`, `QuizQuestion` |
| `/api/vi-giam` | `GET` | `seed.ts` | `ViGiamSong` *(read)* |
| `/api/chat` | `POST` | `seed.ts`, `gemini.ts` (`streamHeritageGuideChat`), `officialSources.ts` | `HeritageItem`, `ViGiamSong` *(RAG context read)* |
| `/api/media/[id]` | `GET` | `mongodb.ts` | `MediaAsset` *(trả binary image cache)* |

### API Quiz & Xếp hạng
| Endpoint | Methods | Module Tầng `lib` Sử Dụng | Models MongoDB Tác Động |
|---|---|---|---|
| `/api/quiz/start` | `GET` | `seed.ts`, `auth.ts` (`getCurrentUser`), `quizSession.ts` (`fisherYatesShuffle`, `signQuizSession`) | `QuizQuestion` *(read)* |
| `/api/quiz/check` | `POST` | `mongodb.ts`, `auth.ts`, `quizSession.ts` (`verifyQuizSession`) | `QuizQuestion` *(read)* |
| `/api/quiz/submit` | `POST` | `mongodb.ts`, `auth.ts`, `quizSession.ts` | `QuizQuestion`, `QuizHistory` *(write)*, `User` *(cộng `totalPoints`)* |
| `/api/quiz/leaderboard` | `GET` | `seed.ts`, `auth.ts` | `QuizHistory`, `QuizQuestion` |
| `/api/quiz/generate` | `POST` | `seed.ts`, `auth.ts`, `gemini.ts` (`generateQuizFromContent`) | `HeritageItem`, `ViGiamSong`, `QuizQuestion` |

### API Auth (HttpOnly JWT Cookie & Gmail OTP)
| Endpoint | Methods | Module Tầng `lib` Sử Dụng | Models MongoDB Tác Động |
|---|---|---|---|
| `/api/auth/register` | `POST` | `mongodb.ts`, `auth.ts` (`hashPassword`, `generateNumericOtp`, `hashOtp`, `isConfiguredAdminEmail`), `mailer.ts` (`sendOtpEmail`) | `User` *(create/update unverified)* |
| `/api/auth/verify-otp` | `POST` | `mongodb.ts`, `auth.ts` (`verifyOtpHash`, `signAuthToken`, `setAuthCookie`) | `User` |
| `/api/auth/resend-otp` | `POST` | `mongodb.ts`, `auth.ts`, `mailer.ts` | `User` |
| `/api/auth/login` | `POST` | `mongodb.ts`, `auth.ts` (`verifyPassword`, `signAuthToken`, `setAuthCookie`) | `User` |
| `/api/auth/logout` | `POST` | `auth.ts` (`clearAuthCookie`) | — |
| `/api/auth/me` | `GET` | `mongodb.ts`, `auth.ts` (`getCurrentUser`) | `User` |
| `/api/auth/forgot-password` | `POST` | `mongodb.ts`, `auth.ts`, `mailer.ts` | `User` |
| `/api/auth/reset-password` | `POST` | `mongodb.ts`, `auth.ts` | `User` |

### API Quản trị Admin *(bắt buộc `requireAdmin()` trong [adminAuth.ts](./src/lib/adminAuth.ts))*
| Endpoint | Methods | Chức năng & Tầng `lib`/`data` Liên Kết | Models |
|---|---|---|---|
| `/api/admin/overview` | `GET`, `POST` | Thống kê hệ thống & chạy đồng bộ thủ công (`wikiScraper.ts`, `autoSyncGuard.ts`, `imageLicense.ts`) | `HeritageItem`, `ViGiamSong`, `QuizQuestion`, `User`, `SyncState` |
| `/api/admin/heritage` | `GET/POST/PATCH/DELETE` | CRUD bài Di sản; dùng `officialSources.ts`, `imageLicense.ts`, `wikiScraper.ts` | `HeritageItem` |
| `/api/admin/images` | `GET/POST/PATCH/DELETE` | Duyệt/gỡ/upload ảnh thủ công (lưu binary vào `MediaAsset`, URL `/api/media/[id]`); dùng `imageLicense.ts`, `priorityLocations.ts` | `HeritageItem`, `MediaAsset` |
| `/api/admin/images/search` | `POST` | Quét ứng viên ảnh mới từ kho mở cho từng địa điểm (`imageSources.ts`, `priorityLocations.ts`) | `HeritageItem` |
| `/api/admin/vigiam` | `GET/POST/PATCH/DELETE` | CRUD bài Dân ca Ví Giặm & chạy kiểm tra link (`viGiamScanner.ts`) | `ViGiamSong`, `QuizQuestion` |
| `/api/admin/quiz` | `GET/POST/PATCH/DELETE` | CRUD ngân hàng câu hỏi trắc nghiệm | `QuizQuestion` |
| `/api/admin/users` | `GET`, `PATCH` | Xem danh sách người dùng / quản lý quyền & trạng thái (`adminAuth.ts`, `auth.ts`) | `User` |

---

## 6. Sơ đồ Phụ thuộc Tầng Lõi (`lib` • `data` • `models`)

```mermaid
flowchart LR
    Seed["seed.ts"] --> SeedData["data/seedData.ts"]
    Seed --> Enrich["data/heritageEnrichments.ts"]
    Seed --> OffSrc["data/officialSources.ts"]
    Seed --> Wiki["lib/wikiScraper.ts"]
    Seed --> Audit["lib/heritageAuditor.ts"]
    Seed --> Scanner["lib/viGiamScanner.ts"]

    Wiki --> ImgSrc["lib/imageSources.ts"]
    Wiki --> ImgLic["lib/imageLicense.ts"]
    Wiki --> Gemini["lib/gemini.ts"]
    Wiki --> OffSrc
    Wiki --> Enrich

    Audit --> Wiki
    Audit --> ImgSrc
    Audit --> ImgLic
    Audit --> Gemini
    Audit --> OffSrc

    ImgSrc --> ImgLic
    ImgSrc --> Prio["data/priorityLocations.ts"]

    ImgLic --> VerAuth["data/verifiedPhotoAuthors.ts"]

    Scanner --> SeedData
    Scanner --> Gemini

    AdminAuth["lib/adminAuth.ts"] --> Auth["lib/auth.ts"]
```

### Lưu ý Quan trọng Khi Chỉnh Sửa Dữ liệu
> [!IMPORTANT]
> 1. **`HeritageItem` trong [seed.ts](./src/lib/seed.ts)**: Seed ban đầu dùng `$setOnInsert` (tránh ghi đè chỉnh sửa của Admin), nhưng riêng `HERITAGE_CONTENT_ENRICHMENTS`, `OFFICIAL_HERITAGE_SOURCE_MAP`, `sanitizeStoredHeritageGalleries()`, `deduplicateExistingHeritageItems()`, và `backfillEmptyHeritageImages(5)` vẫn chạy khi khởi tạo cold-boot (`alreadyChecked = false`).
> 2. **`ViGiamSong` trong [seed.ts](./src/lib/seed.ts)**: Đồng bộ cả `SEED_VIGIAM_SONGS` ([seedData.ts](./src/data/seedData.ts)) và `EXTRA_FREE_VIGIAM_POOL` ([viGiamScanner.ts](./src/lib/viGiamScanner.ts)) bằng `$set` mỗi lần deploy mới. Vì vậy khi sửa lời/link các bài Ví Giặm có sẵn trong code, bản triển khai mới trên Vercel sẽ tự động cập nhật lại các bản ghi MongoDB tương ứng.
> 3. **Dẫn chứng ảnh & lọc công khai**: Mọi API/SSR công khai đều đi qua `serializePublicHeritageImages()` trong [imageLicense.ts](./src/lib/imageLicense.ts). Ảnh chưa qua `verified: true` hoặc thuộc host báo chí bị hạn chế sẽ tự động bị lọc khỏi giao diện người dùng (dù vẫn nằm trong DB để Admin duyệt trong [ImageGovernanceConsole.tsx](./src/components/admin/ImageGovernanceConsole.tsx)).
> 4. **Collection MongoDB ([src/models/](./src/models))**:
>    - [HeritageItem.ts](./src/models/HeritageItem.ts) *(chứa `BilingualText`, `BilingualList`, `2dsphere` index cho GPS)*
>    - [ViGiamSong.ts](./src/models/ViGiamSong.ts)
>    - [QuizQuestion.ts](./src/models/QuizQuestion.ts) & [QuizHistory.ts](./src/models/QuizHistory.ts)
>    - [User.ts](./src/models/User.ts)
>    - [MediaAsset.ts](./src/models/MediaAsset.ts) *(lưu ảnh upload thủ công từ Admin)*
>    - [SyncState.ts](./src/models/SyncState.ts) *(khóa chu kỳ 5 phút ở [autoSyncGuard.ts](./src/lib/autoSyncGuard.ts))*
