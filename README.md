# MGTA frontend

Next.js App Router, React, TypeScript `strict`, Tailwind CSS và shadcn/ui. Mã ứng dụng trong `src` chỉ dùng `.ts` và `.tsx`.

## Chạy local

Yêu cầu Node.js 22.14 trở lên.

```bash
npm ci
# Sao chép .env.example thành .env.local và điền cấu hình.
npm run dev
```

Ứng dụng chạy ở `http://localhost:3000`.

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

## Cấu hình

| Biến                          | Mục đích                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL`         | Base URL backend, gồm `/api/v1/`                                                          |
| `NEXT_PUBLIC_SOCKET_URL`      | Origin của server Socket.IO hiện hữu                                                      |
| `NEXT_PUBLIC_ROLE_ID`         | Role được hiển thị khu vực quản trị như cấu hình cũ; quyền thật vẫn do backend quyết định |
| `NEXT_PUBLIC_SITE_URL`        | URL frontend dùng cho metadata và sitemap                                                 |
| `NEXT_PUBLIC_TINYMCE_API_KEY` | Public key TinyMCE đang dùng; giữ các plugin hiện hữu                                     |

Các biến `NEXT_PUBLIC_*` được đưa vào bundle trình duyệt. Không đặt secret backend trong các biến này. Vercel cần khai báo lại tên biến mới; `.env.local` không được commit.

## Cấu trúc

```text
src/app/                 Route và layout; giữ URL MGTA cũ
src/features/            Nghiệp vụ, services, queries, schemas, components
src/components/ui/       Component shadcn sở hữu trong repo
src/components/common/   Form, bảng, xác nhận, upload và trạng thái dùng chung
src/components/layout/   Shell công khai và quản trị
src/types/               DTO và request types MGTA
src/lib/                 HTTP, session, query cache, ngày giờ, socket
test/                    Contract, unit và Playwright
```

Services chỉ thực hiện HTTP; query/mutation quản lý cache, invalidation và thông báo. Form dùng React Hook Form + Zod. Các màn CRUD dùng khung resource có kiểu; nghiệp vụ riêng như phân lớp, phân quyền, đề thi và bài làm có component riêng.

## Kiểm thử trình duyệt

```bash
npx playwright install chromium
npm run test:e2e
npm run test:e2e:prod
```

Hai lệnh E2E dùng API/Socket.IO giả lập ở `127.0.0.1:4401` và frontend ở cổng `3100`; không ghi dữ liệu production. Lệnh `test:e2e:prod` build với môi trường giả lập, chạy trên `next start`, sau đó khôi phục build theo môi trường bình thường.

Fixture contract được chụp từ 93 operation trước migration, gồm 95 trường hợp request do bình luận có hai nhánh quyền. Mock tests kiểm tra tính tương thích của frontend; chúng không xác minh dữ liệu/role/cookie trên backend đang deploy.

## Vercel

Repository đã đặt `framework: nextjs` và bỏ rewrite SPA. Trong Vercel, chọn Next.js, bỏ override output `dist` cũ, dùng `npm run build` và Node.js 22+. Giữ project/domain hiện tại nếu phù hợp.

Deploy backend chứa các sửa R01–R12 trước frontend. Cấu hình backend `CORS_ORIGINS` bằng exact origin frontend; cấp permission cho hai endpoint mới nếu custom role cần dùng. Kiểm tra cookie HTTPS, upload, email/OTP và MongoDB transaction trên staging trước khi chuyển production.

Xem [kế hoạch](docs/refactor/REFACTOR-PLAN.md), [sửa R01–R12](docs/refactor/R01-R12-RESOLUTION.md) và báo cáo migration trong `docs/refactor`.
