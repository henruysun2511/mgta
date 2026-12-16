# Kế hoạch tái cấu trúc MGTA frontend

Ngày lập: 16/12/2026. Trạng thái hiện tại: đã chuyển mã sang Next.js, TypeScript strict và shadcn/ui; đã kiểm thử local. Nghiệm thu với backend thật và cấu hình Vercel còn cần kiểm tra.

Cập nhật sau kiểm kê: đã sửa các điểm chuẩn bị R01–R12. Xem [kết luận và giới hạn kiểm chứng](./R01-R12-RESOLUTION.md). Các tệp inventory và hash ban đầu được giữ làm baseline lịch sử.

Xem [báo cáo chuyển đổi](./MIGRATION-REPORT.md) để biết kết quả kiểm chứng và các bước staging còn lại.

## 1. Mục tiêu và giới hạn

Viết lại `mgta_fe` thành Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui, theo cách tổ chức mã của `NGOCLINH/ngoclinh_fe`. Giữ toàn bộ nghiệp vụ, dữ liệu, đường dẫn đang dùng, tích hợp HTTP và Socket.IO của MGTA.

“Giống ngoclinh_fe” được hiểu là cấu trúc feature, phân tầng service/query/component, kiểu dữ liệu, schema, quản lý phiên, xử lý lỗi và cách kiểm thử. Không sao chép endpoint, DTO, vai trò hay giao diện thương hiệu Ngọc Linh sang MGTA. Giữ nhận diện MGTA; các thay đổi trình bày phải bảo toàn thông tin và thao tác.

Yêu cầu hoàn thành:

- Mọi route và thao tác nghiệp vụ cũ có nơi tương ứng và được kiểm tra.
- Mọi API đã có service, API gọi trực tiếp và sự kiện socket đều được phân loại; không bỏ vì chưa thấy người gọi.
- Không còn `antd`, `@ant-design/icons`, `ConfigProvider` hoặc CSS phụ thuộc Ant Design trong mã ứng dụng và dependency trực tiếp khi nghiệm thu.
- Không thay ý nghĩa request/response, tham số lọc, payload hay quyền truy cập trong quá trình đổi UI.
- Không đổi tên URL hoặc buộc người dùng dùng lại liên kết mới.
- Không kết luận “không mất chức năng” chỉ vì build thành công: phải có đối chiếu chức năng và bằng chứng runtime.
- Không phát triển thêm tính năng ngoài phạm vi để bù cho những chỗ chưa kiểm kê.

Mã hiện tại có nhiều thay đổi chưa commit; baseline phải là working tree hiện tại, gồm cả file untracked cần thiết. Không dùng HEAD làm đại diện cho ứng dụng hiện tại, không reset/checkout đè thay đổi của người dùng. Backend cũng có thay đổi chưa commit trong `src/app.ts`.

## 2. Kết quả kiểm kê ban đầu

| Hạng mục | Kết quả từ source hiện tại |
|---|---:|
| Route frontend có màn hình cụ thể | 27 |
| Nhánh wildcard 404 | 1, nghiệm thu riêng |
| File service frontend | 16 |
| Thao tác trong các service | 93 |
| Khai báo HTTP route backend được trích xuất | 93 |
| File import trực tiếp từ `antd` | 100 |
| Tên component/API import từ `antd` | 29 |
| Sự kiện Socket.IO trong frontend | 7 |

Hai con số 93 được đếm độc lập, không có nghĩa frontend và backend khớp một đối một. Một hàm service có thể có nhiều nhánh URL, hoặc backend có route chưa được frontend dùng.

Tệp đối chiếu đi kèm:

- `route-parity.csv`: 27 URL cũ, component nguồn, file App Router dự kiến, trạng thái và bằng chứng runtime.
- `api-service-inventory.csv`: 93 thao tác; method, biểu thức HTTP gốc, các URL có thể được tạo, query hook, nơi dùng UI và route backend khớp tĩnh.
- `backend-route-inventory.csv`: method/path, middleware xác thực, phân quyền, phân trang và handler của backend.
- `antd-inventory.csv`: 100 file và các import Ant Design cần thay.
- `baseline-summary.json`: số liệu, 7 event, các điểm cần rà soát và SHA-256 của file JS/JSX frontend tại thời điểm kiểm kê.

Kiểm kê được trích xuất tĩnh. Tên người gọi được tìm theo tham chiếu symbol, chưa phải call graph hoàn chỉnh. Các file này chưa mô tả đủ schema payload, nhánh lỗi hoặc trạng thái production. Những cột evidence hiện là `PENDING`, trạng thái triển khai là `NOT_STARTED`.

## 3. Các điểm phải làm rõ trước khi port từng nghiệp vụ

| Mã | Phát hiện từ source | Cách xử lý trong migration |
|---|---|---|
| R01 | `settingService.updateSetting` gọi `PATCH admin/setting/:id`; backend khai báo `PATCH admin/setting` | Đọc validator/controller và call site, xác nhận payload; sửa adapter theo hợp đồng đã xác minh, kiểm tra lưu rồi tải lại |
| R02 | `studentService.updateStudentBase` gọi `PATCH base/student/:id`; chưa thấy mount `/base` trong backend hiện tại | Đây là luồng sửa học sinh ở admin; cần xác nhận backend đang deploy. Nếu thiếu thật, ghi blocker và bổ sung route có xác thực/ủy quyền/validation theo thay đổi backend riêng; không đổi sang API profile của học sinh |
| R03 | Service xóa vĩnh viễn account gọi `DELETE admin/account/delete/:id`; router account hiện tại không khai báo route này | Xác minh phiên bản backend production và ý nghĩa delete hiện hữu. Không tự ánh xạ sang xóa mềm hoặc bỏ nút để coi là xong |
| R04 | Restore account/blog có nhánh `/restore/:id`; backend khai báo `/restore` | Rà caller đang dùng nhánh nào và body mà controller đọc; kiểm tra khôi phục một/nhiều bản ghi nếu UI có; không coi nhánh tùy chọn là lỗi production khi chưa kiểm tra caller |
| R05 | Đổi mật khẩu có nhánh `auth/change-password/:id`; backend khai báo không có `:id` | Luồng profile hiện gọi không truyền id. Giữ luồng đúng, tách thao tác đổi mật khẩu admin qua API account; loại nhánh sai sau khi rà hết caller |
| R06 | Cập nhật profile có nhánh `student/:id`; backend khai báo `PATCH student` | Luồng profile hiện truyền data không truyền id. Type mới phải thể hiện đúng quyền cập nhật chính mình, không mở rộng nhầm quyền |
| R07 | `auth/me` chỉ trả `{ username }`, refresh trả `{ accessToken }` | Không sao chép `AuthSession`/`user.role` của Ngọc Linh. Xây DTO MGTA riêng, accountId/roleId theo token và hợp đồng backend |
| R08 | Socket đọc `localStorage` ngay khi import; viewport đọc `window` khi khởi tạo state | Khởi tạo socket trong lifecycle client sau session ready; state viewport có giá trị SSR ổn định; kiểm tra hydration |
| R09 | Login có cả role ID từ env và một role ID hardcode; guard admin hiện chỉ đối chiếu role env | Lập bảng hành vi theo từng role với middleware/backend làm nguồn quyền thật; giải quyết sự bất nhất bằng bằng chứng, tránh vô tình tăng hoặc giảm quyền |
| R10 | CORS HTTP trong working tree backend chỉ có `http://localhost:5173`; cookie refresh/reset là Secure, SameSite=None | Đối chiếu runtime đang deploy, thêm origin dev Next/preview/production phù hợp qua cấu hình. Chốt môi trường HTTPS cho kiểm thử cookie; không giả định cookie Secure luôn dùng được trên mọi setup HTTP |
| R11 | `Practice` tính deadline từ thời điểm tải trang; `onFinish` set state rồi gọi submit có nguy cơ đọc state cũ | Đọc hợp đồng start/submit và thời hạn phía server; dùng deadline chính xác, một đường submit có tham số lý do, chống submit lặp. Quyết định reload/resume theo khả năng backend thực tế |
| R12 | Một số file import `dayjs` nhưng package.json không khai báo trực tiếp | Khi bỏ Antd, không dựa vào dependency bắc cầu. Thống kê import và quyết định khai báo date utility trực tiếp hoặc thay bằng adapter có kiểm tra format |

Các mục R01–R12 là rủi ro từ source, không phải tuyên bố tất cả đang lỗi trên production. Không thực hiện request thay đổi dữ liệu production để xác minh.

## 4. Kiến trúc đích theo ngoclinh_fe

```text
src/
  app/
    layout.tsx
    providers.tsx
    globals.css
    error.tsx
    not-found.tsx
    robots.ts
    sitemap.ts
    (public)/
    (auth)/auth/
    (student)/
    (admin)/admin/
  components/
    ui/                        # Component shadcn sở hữu trong repo
    common/                    # DataTable, pagination, state, confirm, upload
    layout/                    # PublicShell, AdminShell, AuthFrame, navigation
  config/
    env.ts
    navigation.ts
    site.ts
    routes.ts
  features/
    auth/
    accounts/
    students/
    classes/
    class-sessions/
    class-schedules/
    exercises/
    exercise-assignments/
    results/
    skills/
    blogs/
    comments/
    notifications/
    roles/
    permissions/
    settings/
    uploads/
    marketing/
  hooks/
    useDebounce.ts
    useViewport.ts
  lib/
    http.ts
    api-client.ts
    api-error.ts
    form-error.ts
    query-client.ts
    utils.ts
    date.ts
    socket-client.ts
  types/
    api.types.ts
test/
  unit/
  integration/
  e2e/
  fixtures/
docs/refactor/
```

Mỗi feature tạo những thư mục thực sự cần:

```text
features/accounts/
  components/accounts-view.tsx
  components/account-form.tsx
  components/create-account-dialog.tsx
  components/edit-account-dialog.tsx
  components/accounts-table.tsx
  hooks/useAccountsFilter.ts
  queries/useAccountsQuery.ts
  services/account.service.ts
  schemas/account.schema.ts
  types/account.types.ts
```

Quy tắc mã nguồn:

1. `page.tsx` khai báo route, metadata, tham số và ghép feature view; không chứa cả một màn CRUD.
2. Component dùng query/mutation; không tự gọi Axios/fetch cho nghiệp vụ.
3. Service chịu trách nhiệm method, path, serialize và unwrap response. Không toast, redirect hoặc import React trong service.
4. Query chứa query key, điều kiện enabled, caching, invalidation và xử lý thành công/thất bại. Chốt một nơi phát thông báo để tránh toast hai lần.
5. Form dùng React Hook Form + Zod; schema theo backend MGTA và quy tắc UI hiện tại. Không mang các quy tắc username/password của Ngọc Linh sang nếu MGTA khác.
6. Type tách request/response/form values khi khác nhau. Không dùng `any` để lấp dữ liệu chưa khảo sát; trường chưa chắc dùng `unknown` và xác minh.
7. Component `ui` chỉ là nền tảng giao diện; nghiệp vụ nằm trong feature. Shared component xuất hiện khi đã có ít nhất hai nhu cầu thực tế tương đồng.
8. Dùng alias `@/`, tên file theo vai trò như mẫu Ngọc Linh; không giữ cấu trúc `childrens/section1` cho logic nghiệp vụ.
9. Trạng thái server ở TanStack Query; Zustand dành cho phiên và trạng thái ứng dụng thật sự dùng chung; trạng thái form/dialog ở component.
10. Đọc hướng dẫn của bản Next.js đã cài trước khi viết code, chốt bộ version Next/React/Node tương thích và lockfile. Không sao chép số version từ dự án mẫu một cách máy móc.

## 5. Ranh giới server và client

- Trang chủ, giới thiệu, phản hồi, nội dung công khai: ưu tiên Server Component; carousel, menu mobile, form hoặc tương tác là các client island nhỏ.
- Blog list/detail: public service riêng không đọc token/storage; lấy nội dung và metadata phía server khi hợp đồng API cho phép. Quy định cache và cập nhật sau xuất bản; không để người biên tập thấy bài mới trong admin nhưng trang công khai vẫn cũ ngoài thời hạn đã chốt.
- Curriculum chứa cả phần công khai và phần theo tài khoản: server render nội dung chung, client render lớp/lịch/bài tập cá nhân; không cache dữ liệu cá nhân vào cache công khai.
- Admin, practice, profile, score: feature view client, TanStack Query cho HTTP; không chuyển tất cả thành Server Actions khi backend API hiện hữu đã làm nhiệm vụ này.
- `providers.tsx` là client boundary cho query/toast; không biến toàn bộ layout và trang công khai thành client chỉ để đọc session.
- QueryClient riêng cho mỗi request server và một instance ổn định phía browser; không chia sẻ cache phiên người dùng giữa các request SSR.
- Server Component không dùng API client phụ thuộc Zustand/localStorage. Cookie ở domain backend không tự có trong request gửi tới domain frontend; SSR auth/BFF là thay đổi kiến trúc riêng nếu sau này cần.
- Ảnh local: chuyển vào public hoặc xử lý static import đúng kiểu Next; không đưa object StaticImageData thẳng vào `img.src`. Ảnh remote/preview phải có cấu hình host hoặc dùng img có chủ đích.

## 6. Ma trận URL và phạm vi nghiệp vụ

File `route-parity.csv` ghi cụ thể từng URL. Các route group Next.js không làm thay đổi URL.

| Nhóm | URL giữ nguyên | Nội dung phải bảo toàn |
|---|---|---|
| Công khai | `/`, `/aboutUs`, `/feedback` | Toàn bộ section, nội dung, ảnh, link, CTA, footer, responsive và navigation |
| Giáo trình | `/curriculum` | Thông tin chung; lớp của học sinh; lịch, link Zoom; bài được giao; tải dữ liệu theo phiên |
| Blog | `/blog`, `/blogDetail/:id` | Lọc/phân trang hiện hữu, bài chi tiết, HTML, ảnh, tác giả, ngày, tag, điều hướng |
| Auth | `/auth/login`, `/auth/register`, `/auth/logout` | Validation, đăng ký học sinh, login theo role, refresh, logout và redirect |
| Khôi phục tài khoản | `/auth/forgotPassword`, `/auth/otp`, `/auth/resetPassword` | Gửi email, OTP, dữ liệu giữa bước, reset cookie, mật khẩu xác nhận, lỗi và quay lại |
| Học sinh | `/profile` | Hồ sơ, ảnh, thông tin phụ huynh, cập nhật và đổi mật khẩu; danh sách liên quan hiện có |
| Bài tập | `/exerciseDetail/:id`, `/practice/:id` | Thông tin đề, kỹ năng, ảnh, bình luận, xếp hạng, start, nhập đáp án, đồng hồ, submit, thoát |
| Kết quả | `/score/:id` | Tổng điểm, thời gian, thống kê, đáp án, câu trả lời; kiểm tra quyền xem |
| Tổng quan | `/admin/overview` | Dữ liệu tổng quan và cập nhật cài đặt đúng API |
| Tài khoản | `/admin/accountMana` | Bộ lọc, paging, tạo, sửa, đổi role, trạng thái, mật khẩu, thông tin chi tiết, thêm lớp, xóa |
| Đề thi | `/admin/exerciseMana`, `/admin/exerciseDetailMana/:id` | Bộ lọc, tạo/sửa/xóa, ảnh và thứ tự ảnh, thông tin đề, câu hỏi/đáp án, xem key |
| Kỹ năng | `/admin/skillMana` | Danh sách, tìm/lọc nếu có, tạo/sửa/xóa, liên kết sang đề |
| Bài viết | `/admin/blogMana` | Tìm/lọc, tạo/sửa/xóa, rich text, ảnh, trạng thái xuất bản, xem trước/chi tiết |
| Lớp | `/admin/classMana` | Tab lớp, tạo/sửa/xóa; học sinh, sửa/chuyển lớp; gán/sửa/gỡ bài tập theo lớp |
| Lịch | `/admin/classScheduleMana` | Tab ca học và lịch; CRUD; lọc; ngày/giờ; lớp, ca, Zoom |
| Điểm | `/admin/scoreMana` | Bộ lọc, paging, xem chi tiết kết quả và xóa kết quả |
| Phân quyền | `/admin/permissionMana` | Tab role và permission; CRUD; gán quyền; hành vi UI tương ứng backend |
| Thùng rác | `/admin/recycleBin` | Account/blog đã xóa, paging, restore và xóa vĩnh viễn theo API được xác minh |
| Không tồn tại | Wildcard | 404 có điều hướng, ID không hợp lệ, bản ghi đã xóa/không có quyền |

Deep link, refresh, Back/Forward, tab và filter phải được kiểm tra. Giữ cả chữ hoa/thường và URL động hiện hữu. Source đang xử lý một số id bắt đầu bằng `:`; rà liên kết tạo ID để quyết định cần adapter tương thích URL cũ nào, không strip ký tự tùy tiện ở mọi nơi.

Logout là thao tác có side effect: giữ URL điều hướng nhưng tránh prefetch hoặc render server tự gọi logout. Dùng action người dùng hoặc client flow được kiểm soát, chống thực hiện lặp.

## 7. Thay Ant Design bằng shadcn/ui

shadcn cung cấp phần UI nền tảng; form, bảng dữ liệu, upload, lịch học và timer cần giữ logic MGTA. Không kỳ vọng thay import là tương đương hành vi.

| Ant Design hiện tại | Thay thế dự kiến | Điều kiện bảo toàn |
|---|---|---|
| Button, Input, Input.Password, TextArea | Button, Input, Textarea, password field | type submit, disabled, loading, Enter, hiện/ẩn mật khẩu |
| Form, Form.Item | React Hook Form, Zod, Field/Label | Default, reset, prefill, required, lỗi theo field và lỗi server |
| Modal | Dialog / AlertDialog | Focus, Escape, overlay, cancel, pending, reset khi mở bản ghi khác |
| Table | shadcn Table + DataTable chung | Cột, action, row key, selection nếu có, paging/sort/filter đúng phía server |
| Select | Select hoặc Combobox/MultiSelect khi cần | Tìm kiếm, nhiều lựa chọn, clear, disabled, id so với label, danh sách dài |
| Checkbox | Checkbox | Boolean/indeterminate, nhóm quyền, serialize mảng |
| InputNumber | Input số và adapter parse | Phân biệt rỗng/0, min/max, integer, tránh NaN |
| DatePicker | Calendar + Popover hoặc input ngày phù hợp | Format request chính xác, ngày rỗng, ngày sinh/ngày lịch, timezone |
| TimePicker | Field giờ phút | Giữ `HH:mm`, so sánh ca, lỗi thời gian bắt đầu/kết thúc |
| Calendar | Calendar nền + lịch học riêng | Không nhầm date picker với lịch có sự kiện; đánh dấu lịch, đổi tháng, xem chi tiết |
| Upload | File input/dropzone + upload service | Chọn file không tự upload nếu cũ không tự upload, preview, xóa, ảnh cũ/mới, thứ tự |
| Image và preview | Ảnh + Dialog/gallery | Phóng to, prev/next, kích thước, lỗi ảnh, giữ thứ tự |
| Tabs, Collapse | Tabs, Accordion | Tab mặc định, dữ liệu theo tab, state khi chuyển, điều kiện mount |
| Dropdown, Menu | DropdownMenu, navigation + Sheet | Click, active route, keyboard, role, mobile |
| Tooltip, Badge | Tooltip, Badge | Nhãn action, badge thông báo, disabled/accessibility |
| Pagination | Pagination chung | `page`, `limit`, tổng trang, reset page sau lọc/xóa |
| Row, Col, Space | Tailwind grid/flex/gap | Các breakpoint cũ, thứ tự nội dung trên mobile, bảng overflow |
| Statistic, Countdown | Thống kê và timer nghiệp vụ | Deadline, format, hết giờ, callback đúng một lần |
| Spin, Empty, Result | Skeleton, LoadingState, EmptyState, ErrorState | Phân biệt lỗi và danh sách rỗng, retry, 403/404 |
| notification, SweetAlert2 | Sonner + AlertDialog/ConfirmDialog | Thông báo và xác nhận có vai trò riêng; giữ redirect/chạy tiếp sau confirm |
| ConfigProvider | Theme tokens, providers cục bộ | Locale, empty state, style, portal stacking |
| @ant-design/icons, icon font | lucide-react | Đúng ý nghĩa, accessible name, không import cả thư viện icon |

DataTable đơn giản có thể theo mẫu `ngoclinh_fe`; thêm TanStack Table khi kiểm kê chứng minh cần selection/sort phức tạp. Không thêm thư viện chỉ vì ví dụ shadcn dùng nó.

TinyMCE không phải Ant Design. Giữ editor hiện tại trong đợt migration, tải động khi mở màn biên tập; giữ HTML tương thích bài đã lưu, plugin cần thiết và upload ảnh. Đổi editor là hạng mục riêng vì có thể làm thay đổi nội dung. Kiểm tra nội dung render an toàn và ảnh nhúng theo chính sách hiện hành.

## 8. Kế hoạch bảo toàn API

### 8.1. Sổ hợp đồng API bắt buộc

Mở rộng mỗi dòng trong `api-service-inventory.csv` với:

```text
feature, old operation, new operation, method, final path,
path parameters, query parameters + serializer,
request content type + body schema, response envelope + DTO,
auth/role/permission, old hook, new hook, UI action,
cache keys + invalidation, errors, contract evidence,
runtime evidence, status/blocker
```

Mỗi operation có trạng thái `inventoried -> contract-verified -> implemented -> tested -> accepted`. Backend-only route và service chưa dùng có mục đích riêng: ghi lý do và trạng thái; không tạo màn mới hoặc gọi API dư chỉ để làm đủ số lượng.

Đối chiếu hai chiều:

1. UI/action cũ -> hook -> service -> backend route -> UI/action mới.
2. Backend route -> service/caller hoặc phân loại backend-only/internal.
3. Request gọi trực tiếp ngoài service, đặc biệt refresh qua Axios riêng -> module phiên mới.
4. Socket event -> cập nhật màn nào/query nào -> kiểm tra nhận sự kiện.

Không tự loại `auth.getMe`, `auth.refreshToken`, `account.getAccountDetail`, `student.getStudentDetail`, `upload.uploadSingle` vì static scan chưa thấy UI gọi trực tiếp. Ví dụ refresh hiện còn được gọi từ interceptor, không qua hook service.

### 8.2. Hợp đồng transport

- Base URL giữ đúng `/api/v1` và dấu slash; env validation phân biệt biến public/server. API URL và role ID dùng ở browser là dữ liệu công khai, không chứa secret.
- Giữ Bearer token, `withCredentials`, cookie refresh/reset, serialization mảng `qs` hiện dùng `arrayFormat: repeat` nếu backend cần.
- MGTA dùng `page`/`limit`; không đổi thành `page_size`, `q` hay tên field của Ngọc Linh.
- Đọc từng envelope thực tế trước khi chuẩn hóa. Có nơi đang đọc `res.data`, `res.data.data`, hoặc `notifications.items`; không unwrap mù quáng tất cả giống nhau.
- Lỗi mạng, 400/validation, 401, 403, 404, 409 nếu backend có, 429 và 5xx có đường xử lý rõ. Không biến 403/404 thành kết quả rỗng.
- AbortSignal cho request danh sách; tránh response filter cũ ghi đè filter mới.
- Mutation không tự retry vô điều kiện. Start/submit, tạo, xóa, restore và upload có thể có side effect; chống double click và xác minh trước khi retry sau timeout.

### 8.3. Upload và dữ liệu thời gian

- Giữ endpoint `upload`, `upload/uploads` và tên field `image`, `images` đúng middleware.
- Form mới giữ `File` riêng, không gửi Antd UploadFile object. Ảnh hiện hữu là URL, ảnh mới là File; adapter hợp nhất rõ ràng.
- Không tự đặt multipart boundary; để browser/HTTP client tạo đúng Content-Type.
- Giữ thứ tự ảnh đề/blog; xóa ảnh trên UI không vô tình xóa ảnh còn dùng hoặc re-upload ảnh cũ.
- Ghi rõ mọi format `DD/MM/YYYY`, `HH:mm`, ISO, duration phút/giây theo từng endpoint. Ngày chỉ gồm ngày không tự chuyển UTC làm lệch ngày tại Asia/Bangkok.

## 9. Phiên đăng nhập và phân quyền

1. Viết types MGTA cho login, register, JWT claims, me, refresh, forgot/confirm/reset. Giữ trường camelCase theo backend.
2. Store có trạng thái ít nhất `initializing`, `authenticated`, `guest`, `error`. Guard chờ khôi phục phiên trước khi redirect.
3. Session initialization theo cookie refresh và/hoặc token cũ, có chiến lược tương thích dữ liệu `auth-storage`, `accessToken`, `roleId`, `accountId`, `username`. Không xóa dữ liệu đăng nhập cũ trước khi phiên mới được xác nhận.
4. Refresh đồng thời dùng một promise/queue chung; mỗi request chỉ retry tối đa một lần sau refresh, không loop refresh endpoint.
5. Dùng session revision hoặc cơ chế tương đương để response refresh đang bay không đăng nhập lại sau logout hoặc đổi tài khoản.
6. Logout gọi API, clear query cache, state và socket kể cả khi API logout thất bại; xác minh hành vi backend khi thiếu cookie/redirect.
7. Auth guard chỉ điều khiển UI. Backend middleware vẫn là nguồn kiểm soát truy cập; không coi role ID từ localStorage là bằng chứng quyền.
8. Rà từng role/permission MGTA, không dùng enum `admin/tutor` của Ngọc Linh. Return path nội bộ được kiểm tra trước khi redirect.
9. Không chuyển toàn bộ cơ chế cookie sang BFF/Next middleware trong cùng đợt nếu chưa có thiết kế domain và backend tương ứng.

## 10. Luồng bài tập và realtime cần nghiệm thu riêng

### 10.1. Bài tập

- Chi tiết -> bắt đầu bằng đúng API start -> vào practice -> lấy dữ liệu đề -> nhập đáp án theo `index` -> submit -> nhận result ID -> xem score.
- Đọc DTO start trước khi quyết định cách tính deadline; ưu tiên deadline authoritative nếu API có trả. Nếu thiếu, ghi rõ giới hạn và nhu cầu backend, không tự tuyên bố hỗ trợ resume.
- Giữ ảnh đề, thứ tự trang, kỹ năng, unit, tổng câu, đáp án trống, đáp án nhiều phương án và chuẩn hóa theo server.
- Source đang phân loại câu bằng độ dài answer; rà schema thực tế trước khi thay đổi, không tự hiểu lại loại câu hoặc tính điểm client.
- Hết giờ và nộp thủ công dùng cùng một state machine. Không đồng thời gửi hai submit, không để refetch reset đồng hồ, không để callback dùng answers cũ.
- Confirm thoát, reload, Back, mạng mất khi submit, token hết hạn trong bài, bài đã nộp, ID không có quyền là các case bắt buộc.
- Score lấy từ server: không hardcode số câu bỏ qua hoặc tự suy ra kết quả khi payload có dữ liệu chính xác hơn.

### 10.2. Socket và thông báo

Giữ đủ: `new_schedule`, `change_class`, `assign_exercise`, `join_class`, `add_to_class`, `change_class_schedule`, `update_class`.

- Một kết nối có lifecycle rõ, URL qua config, auth token mới khi refresh; disconnect khi logout.
- Đăng ký handler sau session ready; cleanup đúng handler, không `off(event)` xóa listener của component khác.
- Reconnect và remount không tăng listener hoặc đếm badge hai lần.
- Event cập nhật notification query và các query liên quan lớp/lịch/bài được giao, theo payload thật.
- Giữ “xem thêm”, reset paging và hành vi mở dropdown. Badge hiện là bộ đếm client; không tự thêm API read/unread nếu backend chưa có.
- Dùng hai browser context/tài khoản kiểm tra sự kiện admin -> học sinh trên môi trường kiểm thử.

## 11. Thứ tự triển khai và cổng nghiệm thu

| Chặng | Công việc và đầu ra | Điều kiện chuyển chặng |
|---|---|---|
| P0. Chốt baseline | Bảo toàn working tree; hoàn thiện inventory; đọc validator/controller; ghi hình/chụp trạng thái và request mẫu đã khử dữ liệu nhạy cảm; đo bundle hiện tại | 27 route, 93 operation, direct HTTP, 7 event được phân loại; blocker có người/đầu việc xử lý rõ |
| P1. Dựng nền | Next App Router, TS, Tailwind, shadcn, tokens MGTA, eslint/typecheck, env, test runner, providers, public/admin/auth shell | Build preview nền chạy; direct link và error boundary hoạt động; chưa thay production |
| P2. Data và auth | HTTP client, response/error adapters, DTO, session, refresh, guards, upload, shared form/dialog/table | Contract test và integration cho transport/auth/upload pass; phân quyền và cookie thử trên origin thật |
| P3. Website công khai | Home/about/feedback, blog list/detail, phần curriculum công khai, metadata | Nội dung/CTA/URL đối chiếu đầy đủ; SSR không import storage/socket; kiểm tra mobile và preview link |
| P4. Học sinh | Curriculum cá nhân, lịch/Zoom, profile/password, exercise detail, practice, score, comments/ranking, notifications | Chuỗi đăng nhập -> học -> start -> submit -> score chạy thật; 7 event được kiểm tra; refresh và role đúng |
| P5. Admin cơ bản | Theo thứ tự phụ thuộc: permission/role, skill, account/student, class, ca học/lịch, assignment | Mọi nút/form/filter/tab có API và bằng chứng; đồng bộ dữ liệu giữa các màn sau mutation |
| P6. Admin nội dung và đề | Blog + TinyMCE, đề/ảnh/câu hỏi/key, result, setting, recycle bin | Restore/delete và các route lệch được giải quyết bằng API thật; không còn blocker nghiệp vụ |
| P7. Hoàn tất UI | Thay hết Antd/icon/CSS, kiểm tra accessibility và responsive, tối ưu chunk/editor, docs/env/README | Import scan và dependency scan sạch; bundle được so với baseline; parity không còn mục chưa phân loại |
| P8. Nghiệm thu và chuyển Vercel | E2E full flow, kiểm tra staging API, cấu hình Next preset/env, smoke preview, phương án rollback | Tất cả tiêu chí mục 14 đạt; chỉ chuyển traffic sau khi bản preview cụ thể được nghiệm thu |

Trong mỗi chặng triển khai theo lát cắt dọc: type/schema -> service -> query -> UI -> contract/runtime evidence. Không tạo toàn bộ màn hình mẫu trước rồi mới nối API.

Cách tổ chức migration: làm trên nhánh/worktree cô lập sau khi bảo toàn đầy đủ working tree hiện tại. Bản cũ tiếp tục phục vụ production, bản mới chạy local/preview và cùng hợp đồng backend. Worktree mới từ HEAD không tự chứa thay đổi chưa commit: phải có snapshot/patch và sao chép file untracked đã chọn, kiểm tra hash trước khi dùng làm baseline. Không commit secret hoặc build artifacts.

Có thể giữ Antd tạm ở môi trường migration khi chuyển từng module; không đánh dấu xong toàn bộ hoặc đưa bản mới thay production trước khi đạt yêu cầu loại bỏ hoàn toàn.

## 12. Kiểm thử bảo toàn chức năng và API

### 12.1. Lớp hợp đồng

- Với mỗi operation bắt buộc: method, final URL, path/query/body, header/cookie và adapter response được xác nhận bằng fixture đại diện lấy từ backend/local runtime.
- Request arrays, false/0, empty, null, number/string ID và date phải có case phù hợp với nghiệp vụ.
- Danh sách có dữ liệu, rỗng và nhiều trang; detail thiếu bản ghi; validation field errors; mutation success và server failure.
- Chặn request không khai báo trong integration/E2E để thấy API gọi nhầm. Mock/fixture kiểm tra contract không thay thế kiểm tra với backend thật.
- So network trace cũ/mới theo thao tác nghiệp vụ; chấp nhận giảm request dư khi kết quả và invalidation đúng, không yêu cầu gọi API có số lượng y hệt ứng dụng cũ.

### 12.2. Integration trọng yếu

- 401 đồng thời chỉ refresh một lần; retry với token mới; 403 không refresh vô hạn; refresh failure; logout khi refresh chưa xong.
- Filter/search/paging/reset và response đến sai thứ tự; xóa dòng cuối trang; refresh tab/deep link.
- Form sửa prefill đúng bản ghi, đóng/mở không giữ dữ liệu cũ, lỗi giữ input, double submit, cancel không gọi mutation.
- Upload nhiều ảnh, giữ ảnh cũ, reorder/remove, upload thất bại, upload thành công nhưng lưu thất bại.
- Ngày/giờ và timezone; timer hết giờ; submit pending; listener socket reconnect/remount.

### 12.3. E2E theo persona

| Persona | Luồng bắt buộc |
|---|---|
| Khách | Các trang công khai, blog/deep link, CTA, đăng ký, auth guards, 404 |
| Học sinh | Login, refresh, lớp/lịch/Zoom, profile/ảnh/password, start/answers/timeout/submit/score, bình luận và ranking, thông báo, logout |
| Admin | Account/status/role/password/class; student edit/move; class/session/schedule; assignment; skill/exercise/questions/images/key; blog/editor/images; results; settings; role/permission; recycle |
| Tài khoản thiếu quyền | Truy cập URL trực tiếp, thao tác bị cấm, 401/403 đúng, không rò dữ liệu trong HTML/cache |

E2E mutation và kiểm thử phá hủy chỉ chạy với tài khoản/dữ liệu kiểm thử trên local hoặc staging. Không thao tác dữ liệu thật production. Nếu chưa có môi trường/tài khoản/OTP email phù hợp, đánh dấu phần runtime bị chặn cụ thể; không tự tạo trạng thái pass.

### 12.4. Kiểm tra kỹ thuật và UI

- `lint`, `typecheck`, test hợp đồng/integration và `build` phải pass; Playwright chạy trên production build để bắt lỗi SSR/hydration.
- Kiểm tra desktop, tablet, mobile theo breakpoint thực tế; bảng rộng, dialog dài, menu và trình nhập đáp án phải dùng được.
- Focus/Tab/Enter/Escape, dialog focus return, label/error association, icon button accessible name.
- Không còn lỗi console chưa giải thích, hydration mismatch, request 404 sai endpoint, unhandled promise hoặc toast lỗi bị nuốt.
- Scan import và dependency cho Antd, icon font và CSS selector `.ant-*`; scan React Router, Vite env/plugin và API call ngoài lớp được quy định.

## 13. Tiêu chí “nhẹ hơn” và Vercel

Không mặc định shadcn tự làm ứng dụng nhẹ hơn. Đo trước/sau trên cùng route, dữ liệu và chế độ production:

- JavaScript tải lần đầu của home/blog/login, admin list và practice; ghi kích thước transfer và chunk.
- Không để editor/admin/socket kéo vào chunk trang công khai nếu không cần.
- Kiểm tra LCP/CLS và thời điểm dùng được trên mobile; ghi rõ điều kiện đo và biến động mạng.
- Chỉ import component/icon đang dùng; editor và gallery nặng lazy load hợp lý; tối ưu ảnh nhưng không thay đổi nội dung.
- Chốt ngân sách theo baseline đo ở P0; route tăng dung lượng phải có giải thích và quyết định xử lý trước nghiệm thu, không hứa giảm một tỷ lệ khi chưa đo.

Vercel:

1. Giữ project/domain hiện hữu nếu phù hợp; xác minh root directory và git integration, không suy đoán cấu hình từ repo.
2. Preview dùng Framework Preset Next.js, build `next build`; bỏ override `dist` cũ nếu có, để output theo preset.
3. Khi toàn bộ route đã sang App Router, bỏ rewrite catch-all về `/` trong `vercel.json`.
4. Cập nhật env public và server cho đúng môi trường; không sao chép secret vào `NEXT_PUBLIC_*`.
5. Backend HTTP CORS và cookie phải chạy với origin preview/production thực tế; socket host vẫn là server Socket.IO hiện hữu, không chuyển thành WebSocket server trong Vercel Function.
6. Smoke preview: trang công khai/metadata, login-cookie-refresh, URL động trực tiếp, upload, timer-submit, socket, lỗi 403/404.
7. Lưu deployment/commit cũ và cấu hình build/env cũ; định nghĩa trigger rollback: login/refresh hỏng, submit sai, API thất lạc, realtime hỏng hoặc lỗi runtime diện rộng.
8. Rollback cần khôi phục cả deployment và cấu hình liên quan; tránh thay đổi API/schema không tương thích trong cùng lần chuyển. Nếu có sửa backend cho R02/R03, triển khai tương thích ngược và kiểm tra bản FE cũ trước.

## 14. Definition of Done

- [ ] 27/27 URL cụ thể và wildcard 404 có trạng thái nghiệm thu kèm bằng chứng.
- [ ] 93/93 thao tác service được phân loại và map; thao tác đang dùng được triển khai/kiểm tra, thao tác chưa dùng có quyết định rõ.
- [ ] Backend-only routes, HTTP trực tiếp và các nhánh URL tùy chọn được đối chiếu; không suy ra coverage chỉ bằng số dòng.
- [ ] 7/7 event có handler và bằng chứng luồng cần thiết; không nhân đôi listener.
- [ ] R01–R12 có kết luận; không còn blocker với chức năng thuộc phạm vi.
- [ ] Không còn UI placeholder, nút không có handler hoặc fake success cho nghiệp vụ thật.
- [ ] Không còn Antd/icons/CSS phụ thuộc; không còn react-router-dom/Vite trong app đích sau cutover hoàn tất.
- [ ] Mỗi form giữ field, required/default/format đúng; mỗi list giữ filter/sort/paging/action đúng.
- [ ] API/error handling, phiên đăng nhập, cookie, role và cache đã thử thực tế.
- [ ] Nội dung marketing/blog, ảnh cũ và rich text không mất; URL cũ vẫn dùng được.
- [ ] Lint/typecheck/build và bộ kiểm thử trọng yếu pass; E2E trên backend kiểm thử có evidence.
- [ ] Có báo cáo hiệu năng trước/sau; chunk công khai không kéo UI admin không cần thiết.
- [ ] Preview Vercel hoàn chỉnh, cấu hình môi trường và rollback được ghi lại.

Không đánh dấu “hoàn tất không mất chức năng” khi còn endpoint không rõ, thiếu dữ liệu/tài khoản kiểm thử hoặc chỉ có mock chạy thành công. Báo cáo cuối phải phân biệt đã triển khai, đã thử local, đã thử staging và phần bị chặn.

## 15. Quy mô và điểm bắt đầu

Đây là viết lại một frontend có luồng học tập và quản trị, không chỉ thay thư viện UI. Với một lập trình viên làm tập trung và staging/API sẵn sàng, khoảng dự trù ban đầu là 5–8 tuần: baseline 2–3 ngày, nền/auth 4–6 ngày, public/student 6–9 ngày, admin 8–12 ngày, nghiệm thu/cutover 4–6 ngày. Đây là dải dự trù, không phải cam kết; cần chốt lại sau P0, nhất là R02/R03 và luồng bài tập.

Điểm bắt đầu triển khai: hoàn tất P0 rồi dựng nền P1/P2, dùng một lát cắt tài khoản hoặc kỹ năng để kiểm chứng form/table/service/query theo kiến trúc mới; sau đó port theo P3–P6. Bản mẫu phải gọi backend thật trên môi trường kiểm thử trước khi nhân rộng.

## 16. Nguồn đối chiếu

Source chính: `MGTA/mgta_fe/src`, `MGTA/mgta_be/src/routes`, controller/validator liên quan; tham chiếu kiến trúc `NGOCLINH/ngoclinh_fe/src/features`, `src/lib`, `src/components/common`, `src/app/providers.tsx`. Không đọc hoặc chép nội dung secret từ env vào tài liệu này.

- Next.js, chuyển từ Vite: https://nextjs.org/docs/app/guides/migrating/from-vite
- shadcn/ui, form với React Hook Form: https://ui.shadcn.com/docs/forms/react-hook-form
- shadcn/ui, bảng dữ liệu: https://ui.shadcn.com/docs/components/base/data-table
- Vercel, cấu hình build: https://vercel.com/docs/builds/configure-a-build

Khi triển khai phải đọc tài liệu tương ứng phiên bản thực tế đã chốt. Kế hoạch này không yêu cầu bắt chước toàn bộ thư viện của dự án mẫu.
