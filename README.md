# Music Player

Ứng dụng nghe nhạc với frontend Next.js (App Router) + TypeScript và backend Express + PostgreSQL. Mã nguồn frontend trong `src/` dùng `.ts` và `.tsx`; backend Express trong `02-be/` tiếp tục dùng JavaScript.

## Yêu cầu

- Node.js 20.9 trở lên
- npm và pnpm
- PostgreSQL (hoặc cơ sở dữ liệu PostgreSQL online)

## Cài đặt

```bash
npm install
```

Frontend đọc `NEXT_PUBLIC_API_URL` từ `.env` ở thư mục gốc. Trong quá trình chuyển đổi, cấu hình cũng chấp nhận `VITE_API_URL` cũ:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Backend đọc `02-be/.env`:

```env
PORT=3000
DATABASE_URL=your_postgresql_connection_string
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## Chạy local

```bash
pnpm dev
```

Frontend: `http://localhost:3001`
Backend API: `http://localhost:3000`

Có thể chạy riêng frontend bằng `npm run dev:frontend` và backend bằng `npm start`.

## Kiểm tra và chạy bản production

```bash
npm run build
npm run preview
```

`npm run build` tạo bản Next.js production và kiểm tra TypeScript. `npm run typecheck` chỉ chạy kiểm tra TypeScript. `npm run preview` chạy frontend production tại cổng 3001. `npm run lint` chạy ESLint.

## Cấu trúc

- `app/`: các route App Router, bao gồm trang chính, trang động và layout Cá nhân
- `src/App.tsx`: giao diện dùng chung, player, sidebar và trạng thái giao diện
- `src/router.tsx`: các hàm điều hướng Next.js cho component hiện có; không tự khớp route
- `src/api.ts`: URL backend API
- `src/components/`: các màn hình và component React
- `src/context/`: trạng thái xác thực và trình phát nhạc
- `src/data/`: các module dữ liệu TypeScript của frontend
- `public/`: ảnh và tài nguyên tĩnh
- `02-be/`: backend Express, không thay đổi khi chuyển frontend

Các route đã có như `/personal`, `/tim-kiem`, `/artist`, `/playlist` và `/admin` vẫn dùng được. API và cơ sở dữ liệu tiếp tục chạy trong backend Express riêng.
