# Báo cáo chuyển đổi MGTA frontend

Ngày: 16/12/2026. Mã mới đã chuyển sang Next.js 16.5.2, React 19.3.1, TypeScript strict, Tailwind CSS và shadcn/ui. Chưa triển khai lên production hoặc thay đổi môi trường Vercel remote.

## Phạm vi đã chuyển

- 27 route nghiệp vụ, 404 và liên kết cũ `/aboutus`; ID có dấu `:` đầu chuỗi vẫn được xử lý.
- Đủ 93 operation từ 16 service. Kiểm tra 95 trường hợp request vì sửa/xóa bình luận có hai nhánh admin/client. File fixture được chụp bằng cách thực thi service cũ với HTTP mock trước khi thay source.
- Các màn tài khoản, vai trò/quyền, lớp, học sinh, ca/lịch, giao bài, đề/ảnh/câu hỏi/đáp án, điểm, blog, cài đặt và thùng rác.
- Các luồng login/register/logout, email/OTP/reset, profile/password, curriculum/class/Zoom, bình luận/phản hồi, ranking, start/submit/result và thông báo.
- Nội dung/ảnh trang chủ, giới thiệu và feedback được chuyển sang TSX. Blog danh sách/chi tiết lấy dữ liệu phía server; TinyMCE giữ các plugin/toolbar cũ và được tải động khi cần.
- UI nền tảng dùng component shadcn thực trong `components/ui`, không có lớp giả lập Ant Design. Form dùng React Hook Form và Zod, bảng dùng component có kiểu; state/query theo nghiệp vụ.
- DTO, request types và schema nằm trong feature tương ứng, có barrel type dùng chung. HTTP/session/error/query/socket đặt trong `lib`, theo cách phân tầng của `ngoclinh_fe`.
- Cookie, session revision, refresh đồng thời, JWT claims MGTA, socket lifecycle, ngày/giờ và các sửa R01–R12 đã được mang sang bản mới.
- Bản nháp bài làm được giữ trong sessionStorage theo tài khoản/đề/lượt; reload không đặt lại startTime. Timer và submit dùng dữ liệu server, chống gửi lặp.
- Không còn JS/JSX trong `src`, không có `@ts-ignore`/`@ts-nocheck`. Các file config `.mjs` là cấu hình công cụ, không phải mã nghiệp vụ JS còn sót.
- Không còn dependency/import Antd, Ant Design icons, React Router hoặc SweetAlert2. Vite chỉ còn là công cụ nội bộ của test runner, không chạy ứng dụng.

## Bằng chứng kiểm tra

| Kiểm tra | Kết quả |
|---|---|
| TypeScript `tsc --noEmit` | Pass, strict và allowJs=false |
| ESLint | Pass |
| Vitest | 115 test pass |
| Playwright Chromium trên `next start` | 39 test pass |
| Route cụ thể | 27/27 đã mở trong browser với persona phù hợp |
| Socket.IO | Nhận đủ 7 event từ server mock thật qua WebSocket |
| Làm bài | Submit đúng payload, gửi một lần; timeout dùng đáp án mới nhất; reload giữ draft |
| Phân quyền frontend | Khách chuyển login kèm returnTo; học sinh bị chặn ở admin |
| CRUD | Tạo kỹ năng gửi đúng body; server reject vẫn giữ dialog/input |
| Mobile | Menu mở được; trang chủ không vượt chiều rộng viewport 390px |
| Build | Next.js production build pass |
| Source scan | 0 JS/JSX trong src; 0 legacy imports/TS suppression |

Unit/contract không thay thế kiểm thử backend thực. Playwright dùng dữ liệu/API/Socket.IO giả lập trên localhost; không tạo, sửa, xóa dữ liệu production. Bộ browser test kiểm tra route và các luồng đại diện, không khẳng định đã chạy mọi tổ hợp field/role trên DB thật.

Các file liên quan:

- `migration-route-status.csv`: route cũ, page mới, kiểm chứng browser và trạng thái staging.
- `migration-api-status.csv`: operation cũ, service TS mới và kết quả request contract.
- `migrated-services.json`: 93 operation và nơi triển khai.
- `bundle-comparison.json`: phép đo dung lượng script trang chủ.
- `screenshots/home-desktop.png`, `screenshots/home-mobile.png`: ảnh chụp local.
- `test/fixtures/api-contracts.json`, `test/unit/`, `test/e2e/`: fixture và test có thể chạy lại.

## Dung lượng và cấu hình

Baseline Vite có entry JS khoảng 588 KB gzip. Phép đo local đầu tiên của các script trong HTML trang chủ Next khoảng 310 KB gzip, giảm khoảng 47%. Đây là ước lượng gzip theo cùng phương pháp cho file JS, không tính inline RSC payload, ảnh, prefetch hoặc tốc độ mạng; không phải cam kết tốc độ tải/LCP trên production. Xem số liệu và danh sách chunk trong JSON đi kèm.

Các biến môi trường đã đổi từ VITE_* sang NEXT_PUBLIC_* và chỉ được giữ trong `.env.local` local. Xem `.env.example` và README. Không thêm token/secret backend vào bundle.

`vercel.json` dùng `framework: nextjs`, bỏ rewrite SPA. Cần bỏ override output `dist` nếu còn trong dashboard Vercel. Chưa thao tác project/domain/env của Vercel trong phiên này.

## Trước khi chuyển production

1. Deploy backend với các sửa R01–R12, nhất là hai endpoint admin mới, trước frontend. Không tự cấp permission cho custom role; cần cấu hình theo ma trận quyền thực.
2. Điền các biến NEXT_PUBLIC_* trên Vercel và CORS_ORIGINS trên backend theo domain thật. SITE_URL cần là domain frontend thực tế.
3. Thử trên staging: HTTPS cookie refresh/reset, OTP/email, upload Cloudinary, tài khoản/role thật và transaction MongoDB. DB phải hỗ trợ transaction.
4. Kiểm tra nội dung bài viết hiện hữu, đặc biệt media/TinyMCE premium plugin phụ thuộc gói dịch vụ đang dùng.
5. Smoke các luồng chính với dữ liệu kiểm thử; giữ deployment và cấu hình cũ làm rollback trước khi chuyển traffic.

Không đánh dấu nghiệm thu staging/production chỉ từ kết quả mock. Mã frontend được đồng bộ lên `main` theo yêu cầu; chưa xác minh deployment Vercel hoặc nghiệm thu với backend thật.

## Dọn mã sau chuyển đổi

- Xóa 6 component UI không còn được import: badge, dropdown-menu, field, select, separator và skeleton.
- Xóa bản HTML cũ `mgta-client.html`, file `.env` chỉ chứa biến Vite đã được chuyển sang `.env.local`, thư mục staging `.migration/mgta_fe` và báo cáo kiểm thử tạm.
- Gỡ dependency trực tiếp không dùng: clsx, tailwind-merge, date-fns, Testing Library và jsdom. `lib/utils.ts` xuất lại hàm `cn` đang dùng trong shadcn để giữ alias công cụ; không duy trì hai cách ghép class.
- Gộp các quy tắc `.gitignore` trùng lặp; giữ source, assets, services, kiểm thử và tài liệu kiểm kê lịch sử. Cache build và TypeScript có thể được tạo lại bằng các lệnh trong README.
- Bản sao lưu trước migration được giữ ngoài repository, bao gồm các thay đổi chưa commit ban đầu.

## Khôi phục local

Mã ban đầu và các file chưa commit đã được chụp trước migration tại `F:/Project/MGTA/.codex-backups/next-ts-20261216-105228/mgta_fe`. Khi thay vào project còn có snapshot trước cutover. Không dùng `git reset --hard` để quay về HEAD vì HEAD không chứa hết các thay đổi cũ.
