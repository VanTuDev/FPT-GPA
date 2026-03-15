# GPA Calculator – FPT University

Ứng dụng tính GPA đại học với PWA support, chạy được trên điện thoại như app native.

## Tính năng

- ✅ Nhập điểm theo kỳ (hệ 4 chữ hoặc hệ 10)
- ✅ Tính GPA từng kỳ và tích lũy
- ✅ Biểu đồ GPA trực quan
- ✅ Đặt mục tiêu GPA & tính điểm cần đạt
- ✅ Dự báo: Best case / Worst case / Projected GPA
- ✅ Lưu dữ liệu LocalStorage (không mất khi tắt trình duyệt)
- ✅ PWA – cài về điện thoại như app thật
- ✅ Responsive hoàn toàn (mobile + desktop)
- ✅ Shadcn UI + Tailwind CSS

## Cài đặt

```bash
# 1. Cài dependencies
npm install

# 2. Thêm package thiếu
npm install tailwindcss-animate

# 3. Chạy dev
npm run dev

# 4. Build production
npm run build
npm start
```

## Cài về điện thoại (PWA)

1. Mở Chrome trên Android / Safari trên iOS
2. Truy cập URL của app
3. Nhấn "Add to Home Screen" / "Thêm vào màn hình chính"
4. App sẽ chạy full-screen không có thanh URL

## Cấu trúc project

```
gpa-app/
├── app/
│   ├── page.tsx              # Trang đăng nhập
│   ├── layout.tsx            # Root layout + PWA meta
│   ├── globals.css
│   └── dashboard/
│       ├── layout.tsx        # Layout sidebar
│       ├── page.tsx          # Tổng quan
│       ├── gpa/page.tsx      # Nhập điểm
│       └── target/page.tsx   # Mục tiêu GPA
├── components/
│   └── ui/                   # Shadcn components
├── lib/
│   ├── gpa.ts                # Logic tính GPA
│   ├── storage.ts            # LocalStorage utils
│   └── utils.ts
├── types/
│   └── index.ts              # TypeScript types + data
└── public/
    └── manifest.json         # PWA manifest
```

## Mở rộng

- Thêm kỳ 3–5 và 7–8 vào `DANH_SACH_MON` trong `types/index.ts`
- Thêm tên môn học vào interface `MonHoc`
- Tích hợp export PDF / Excel kết quả
- Thêm dark mode

## Lưu ý

- Cần tạo file icon PNG: `public/icon-192.png` và `public/icon-512.png`
- PWA chỉ hoạt động trên HTTPS (production) hoặc localhost
