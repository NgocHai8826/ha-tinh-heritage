# Hành Trình Di Sản Hà Tĩnh

Ứng dụng web khám phá di sản văn hóa, danh lam thắng cảnh, danh nhân lịch sử, Dân ca Ví, Giặm Nghệ Tĩnh, Bản đồ số GPS (Leaflet + OpenStreetMap + OSRM), Trắc nghiệm AI (Fisher-Yates + Gemini 2.5 Flash) và Trợ lý ảo RAG Chatbot.

## 1. Cấu hình môi trường trên VS Code (`D:\Project\ha-tinh-heritage`)

1. Mở thư mục `D:\Project\ha-tinh-heritage` trong Visual Studio Code.
2. Sao chép file `.env.local.example` thành `.env.local`:
   ```powershell
   Copy-Item .env.local.example .env.local
   ```
3. Kiểm tra `MONGODB_URI` mặc định trong `.env.local` và điền các khóa bảo mật còn lại:
   - `MONGODB_URI=mongodb+srv://NgocHai:NgocHai@hatinhheritagedb.e1upj8o.mongodb.net/ha_tinh_heritage?retryWrites=true&w=majority`
   - `JWT_SECRET`: Chuỗi bí mật >= 32 ký tự để ký phiên đăng nhập `HttpOnly` Cookie.
   - `CRON_SECRET`: Khóa bí mật bảo vệ API `/api/cron/sync`.
   - `GMAIL_USER` & `GMAIL_APP_PASSWORD`: Email Gmail và App Password 16 ký tự (tạo trong Google Account > Security > 2-Step Verification > App passwords).
   - `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` & `RECAPTCHA_SECRET_KEY`: Khóa Google reCAPTCHA v2 (Checkbox).
   - `GEMINI_API_KEY`: API Key từ Google AI Studio (`@google/genai` với `gemini-2.5-flash`).
   - `NEXT_PUBLIC_APP_URL`: `http://localhost:3000` khi chạy local, hoặc URL Vercel khi deploy.

> **Lưu ý bảo mật:** File `.env.local` đã được đưa vào `.gitignore`. Tuyệt đối không commit `.env.local` lên GitHub.

## 2. Chạy và kiểm tra trên máy cá nhân (Integrated Terminal)

```powershell
npm install
npm run dev
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000) (hoặc kiểm tra `GET /api/health`).
Trong lần truy cập đầu tiên sau khi chạy local hoặc deploy mới lên Vercel, hàm `ensureDatabaseSeeded()` tự động:
- Đồng bộ toàn bộ index (`2dsphere`, `unique slug`) an toàn.
- Upsert idempotent dữ liệu khởi tạo (8 di sản Hà Tĩnh, 6 mục Dân ca Ví, Giặm gồm cả dân gian truyền miệng & trích đoạn có bản quyền, cùng 18 câu hỏi trắc nghiệm song ngữ) và backfill an toàn các trường schema mới cho bản ghi cũ trên MongoDB Atlas.

Kiểm tra lỗi TypeScript, ESLint và Build trước khi đẩy Git:

```powershell
npx tsc --noEmit
npm run lint
npm run build
```

## 3. Triển khai lên Vercel & Cron-Job.org

1. Đẩy mã nguồn lên GitHub (`git add .`, `git commit`, `git push`).
2. Import repository vào Vercel và khai báo toàn bộ biến môi trường từ `.env.local` trong **Settings > Environment Variables**.
3. Sau khi Vercel deploy xong, kiểm tra `https://ten-mien-cua-ban.vercel.app/api/health` để xác nhận MongoDB Atlas đã đồng bộ sẵn sàng.
4. Tạo tác vụ định kỳ trên **cron-job.org** (mỗi 5 phút/lần):
   - URL: `https://ten-mien-cua-ban.vercel.app/api/cron/sync`
   - Method: `GET` hoặc `POST`
   - Header: `Authorization: Bearer <CRON_SECRET>`
   - Mỗi lần chạy chỉ đồng bộ theo lô 1–2 địa danh từ Wikipedia / Wikimedia Commons + Gemini 2.5 Flash để hoàn thành dưới 8 giây, tránh timeout trên Vercel Free Tier.
