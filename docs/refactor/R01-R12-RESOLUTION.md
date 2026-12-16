# Kết luận và sửa lỗi R01–R12

Ngày: 16/12/2026. Đã thay đổi source FE/BE ở local, chưa deploy. Đây là các sửa lỗi chuẩn bị cho migration; ứng dụng vẫn dùng React + Vite + Ant Design.

## Từng mục đã xử lý

| Mã | Kết luận và thay đổi | Bằng chứng local |
|---|---|---|
| R01 | Cài đặt là singleton: `PATCH /api/v1/admin/setting`, body giữ nguyên field nghiệp vụ, không ghép `/:id`. Đã cập nhật service/hook/caller và bỏ `_id` thừa từ form. | FE request contract test |
| R02 | Không có `/base/student/:id`. Thêm `PATCH /api/v1/admin/student/profile/:studentId`, qua authentication + authorization + strict validation. Chỉ cho sửa name/school/address/parentName/parentPhone; không sửa accountId/classId/deleted. Kết nối modal chỉnh sửa với bảng học sinh; bổ sung school/address vào response danh sách để form không xóa dữ liệu đang bị bỏ khỏi DTO. | BE route/validation tests, FE request contract |
| R03 | Thiếu router/controller cho xóa vĩnh viễn account. Thêm `DELETE /api/v1/admin/account/delete/:id`, yêu cầu quyền và chỉ xóa account đã soft-delete. Transaction xóa hồ sơ học sinh đã soft-delete, token refresh và lượt làm bài; chặn hồ sơ học sinh còn active. Không dùng lại API xóa mềm. | BE route wiring và service tests cho missing/active student/transaction |
| R04 | Restore account/blog là `PATCH .../restore` với `{ ids: string[] }`. Đã bỏ các nhánh URL `/:id`. Phát hiện thêm route account `/:accountId` chặn `/restore`: đã đưa route tĩnh lên trước route động. | FE contracts + BE restore route integration |
| R05 | Đổi mật khẩu chính mình là `PATCH /auth/change-password`; admin đổi mật khẩu người khác vẫn qua `/admin/account/change-password/:id`. Loại nhánh không có backend ở service/hook self-service. | FE request contract |
| R06 | Profile dùng `PATCH /student` không có ID. Ảnh là một URL string theo schema Mongo và validator; form trước đây gửi mảng, nay lấy một URL và cho giữ ảnh hiện hữu khi không upload mới. | FE request contract; cần thử form với upload thật ở staging |
| R07 | Chốt DTO MGTA: login có accessToken + username; refresh chỉ có accessToken; me chỉ có username. Thêm adapter JWT lấy accountId hoặc sub và roleId, bảo toàn username đúng tài khoản. Refresh một lần cho nhiều 401, retry tối đa một lần, bỏ qua auth endpoints, chống refresh cũ khôi phục phiên sau logout/login khác. Đổi hai chỗ tạo jti sang Node crypto.randomUUID do baseline backend typecheck lỗi uuid declaration. | FE session/refresh tests, BE typecheck |
| R08 | Socket không đọc storage khi import, autoConnect=false; kết nối/disconnect trong lifecycle theo token, khởi động lại khi token đổi. Viewport có giá trị SSR ổn định và đọc window trong effect. Cleanup socket listener theo đúng handler để không xóa listener của component khác. | FE Node SSR/viewport/socket lifecycle tests |
| R09 | Backend admin ID đã có trong AppConfig. Tập role UI hợp nhất theo hành vi login cũ: backend admin ID hoặc VITE_ROLE_ID hiện hữu; dùng cùng helper cho login, guard, menu, curriculum và comment. Guard admin yêu cầu cả token. Quyền thực tế vẫn do backend kiểm soát, không tự cấp thêm quyền cho role cấu hình. | FE role helper test; cần thử role thật ở staging |
| R10 | HTTP CORS đọc CORS_ORIGINS với danh sách exact origins; mặc định giữ Vite 5173 và thêm Next 3000. Cookie production vẫn Secure + SameSite=None; HTTP dev dùng Lax, HTTPS dev chọn COOKIE_SECURE=true. Set/clear cookie thống nhất; logout thiếu cookie trả JSON thành công thay redirect, reset thành công xóa reset cookie. | BE browser-policy và server route tests; chưa thử browser cross-domain thật |
| R11 | Start trả startTime và duration phút. Practice lấy/reuse attempt từ query cache; direct link/reload gọi start, backend trả lại attempt hiện hữu. Deadline = startTime + duration phút, không dùng expireAt vì có 30 phút grace. Sửa TTL trước đây nhầm phút thành giây. Submit dùng lý do timeout rõ, đọc answers mới nhất, khóa lúc confirm/pending, giữ đáp án khi lỗi. Backend consume attempt + tạo result trong transaction; retry sau thành công trả result cũ. Cho phép studentAnswer rỗng để lưu câu bỏ qua. | FE deadline/submission/Practice tests + BE attempt/TTL/result/transaction tests |
| R12 | Khai báo dayjs trực tiếp. Thêm adapter cài customParseFormat và chuyển những nơi nhập ngày/giờ sang adapter; bổ sung import còn thiếu trong UserLayout. | FE date parsing test + production build |

## Điều kiện triển khai và phần chưa xác minh

1. Deploy backend tương thích trước frontend, vì FE mới gọi endpoint admin student vừa thêm. FE cũ vẫn dùng được các endpoint cũ; không xóa route đang hoạt động trong đợt này.
2. Tạo permission với method/path chính xác cho hai endpoint mới nếu custom role cần dùng. Backend admin theo AppConfig được bypass như trước; custom role chưa có permission sẽ bị từ chối. Không thay dữ liệu role/permission production trong phiên này.
3. Cấu hình `CORS_ORIGINS` theo frontend production và preview cụ thể, phân tách bằng dấu phẩy; không dùng wildcard `*.vercel.app`. Origin không gồm path hoặc dấu slash cuối. Chưa đổi biến môi trường remote.
4. Cookie production cần HTTPS và kiểm tra trong browser thực tế. CORS không thể vượt chính sách third-party cookie của trình duyệt. Khi cần, dùng domain frontend/backend cùng site hoặc thiết kế proxy riêng sau khi kiểm tra.
5. MongoDB phải hỗ trợ transaction (replica set hoặc sharded cluster). Dự án đã dùng transaction ở nghiệp vụ tài khoản; mới mở rộng tới submit. Chưa chạy kiểm thử transaction trên DB thật trong phiên này.
6. Dữ liệu attempt cũ đã có expireAt tính sai không tự được sửa bởi middleware mới. Chưa thay đổi DB production hoặc hứa giữ được lượt đã bị TTL xóa. Với attempt còn tồn tại, deadline UI vẫn lấy startTime/duration thật.
7. Xóa vĩnh viễn không xóa dây chuyền các kết quả/bình luận lịch sử. Chỉ dọn identity/session như trên; nếu cần chính sách lưu trữ hoặc ẩn danh lịch sử thì thiết kế riêng trước khi vận hành chức năng này với dữ liệu thật.
8. Kiểm thử local dùng service/model doubles cho các tác động DB. Tests route dùng middleware doubles để kiểm tra wiring, không chứng minh permission collection hiện hữu đã đúng. Chưa kiểm thử upload Cloudinary, OTP/email, tất cả 93 API, realtime hai tài khoản hoặc giao diện trên production.
9. Cả frontend vẫn còn nhiều localStorage read trong các page cũ, chưa sẵn sàng SSR toàn ứng dụng. R08 sửa hai điểm cụ thể và lifecycle socket; kiểm kê/browser-boundary tiếp tục khi port Next.

## Kiểm tra đã chạy

- Frontend: 25 test Vitest pass cho request contract, session/refresh, SSR viewport, socket lifecycle, date parsing, submission guard và Practice.
- Frontend: production build Vite pass; ESLint phần nền/service/query/test mới không có error, còn một console warning có sẵn. Đối chiếu toàn bộ source sửa với snapshot trước sửa: 7 lỗi ESLint cũ còn tồn tại, không thêm lỗi mới. `git diff --check` toàn FE vẫn phát hiện whitespace ở ba file thay đổi trước phiên sửa này; không chỉnh các file đó để che kết quả.
- Backend: bộ 17 test Jest pass; thêm một regression case cho `_id` của attempt và chạy lại cả file attempt (5 case). TypeScript `tsc --noEmit` pass.
- Backend: đồng bộ node_modules bằng `npm install --ignore-scripts` vì thiếu eslint-plugin-import đã khai báo. Không thay package manifest/lockfile backend; lint các source thay đổi đã pass sau đồng bộ.

Trong R11 còn phát hiện startPayload cũ spread cả `_id` của exercise sang attempt: có thể khiến hai học sinh tạo lượt cho cùng đề bị trùng khóa. Đã đổi sang lấy riêng duration/totalQuestion để mỗi attempt có identity riêng và thêm regression test. Đây không phải thay đổi cách chấm điểm.

Các file inventory cũ được giữ làm baseline. Không đánh dấu toàn bộ migration hoặc parity 93 API là hoàn tất từ bộ sửa này. Các thay đổi chưa được tự động commit/push hoặc deploy.
