import { test, expect, type Page } from "@playwright/test";
const STUDENT_ROLE = "68a29c2aedfc0eb3a39c37ac";
const ADMIN_ROLE = "68ada708a19888b3462e7a6f";
const TEACHER_ROLE = "507f1f77bcf86cd799439022";
const signIn = (page: Page, roleId = TEACHER_ROLE) =>
  page.addInitScript((roleId) => {
    const accountId = "507f1f77bcf86cd799439012";
    const token = `e30.${btoa(JSON.stringify({ accountId, roleId }))}.signature`;
    localStorage.setItem(
      "auth-storage",
      JSON.stringify({
        state: { accessToken: token, user: { accountId, roleId } },
        version: 0,
      }),
    );
  }, roleId);
const json = (data: unknown, status = 200) => ({
  status,
  contentType: "application/json",
  body: JSON.stringify({ statusCode: status, message: "", data }),
});
const grant = (page: Page, permissions: string[]) =>
  page.route("**/auth/me", (route) =>
    route.fulfill(json({ username: "teacher", permissions })),
  );
/** Các API quản trị mà trang đã gọi */
const watchAdminCalls = (page: Page) => {
  const calls: string[] = [];
  page.on("request", (request) => {
    const path = request.url().split("/api/v1/")[1];
    if (path?.startsWith("admin/")) calls.push(path.split("?")[0]);
  });
  return calls;
};
const noAccess = (page: Page) =>
  page.getByRole("alert").filter({ hasText: "không có quyền" });

test("staff log in to the admin area", async ({ page }) => {
  await page.goto("/auth/login");
  await page.getByLabel("Tên đăng nhập").fill("teacher");
  await page.getByLabel(/^Mật khẩu/).fill("test-password");
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(page).toHaveURL("/admin/overview");
  await expect(
    page.getByRole("heading", { name: "Tổng quan", exact: true }),
  ).toBeVisible();
});

test("the menu shows only what the role allows", async ({ page }) => {
  await signIn(page);
  await page.goto("/admin/overview");
  const menu = page.getByRole("navigation", { name: "Quản trị" });
  await expect(menu.getByRole("link")).toHaveText([
    "Tổng quan",
    "Tài khoản",
    "Lớp học",
  ]);
  await expect(page.getByRole("main").getByRole("link")).toHaveCount(2);
  await expect(page.getByText("Cài đặt website")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Thông báo/ })).toHaveCount(0);
});

test("pages offer only the allowed actions", async ({ page }) => {
  await signIn(page);
  await page.goto("/admin/classMana");
  const table = page.getByRole("table");
  await expect(table).toContainText("Lớp 6A");
  await expect(table.getByRole("button")).toHaveText(["Sửa"]);
  await expect(page.getByRole("button", { name: "Thêm mới" })).toHaveCount(0);
});

test("a page without permission is closed and calls nothing", async ({
  page,
}) => {
  await signIn(page);
  const calls = watchAdminCalls(page);
  for (const route of ["scoreMana", "permissionMana", "recycleBin"]) {
    await page.goto(`/admin/${route}`);
    await expect(noAccess(page)).toBeVisible();
  }
  expect(calls).toEqual([]);
});

test("staff can only manage student accounts", async ({ page }) => {
  await signIn(page);
  const calls = watchAdminCalls(page);
  const account = (_id: string, username: string, roleId: string) => ({
    _id,
    username,
    status: "active",
    roleId: { _id: roleId, name: username },
  });
  await page.route("**/admin/account/accounts?*", (route) =>
    route.fulfill(
      json({
        items: [
          account("507f1f77bcf86cd799439031", "hocsinh", STUDENT_ROLE),
          account("507f1f77bcf86cd799439032", "dongnghiep", TEACHER_ROLE),
        ],
        pagination: { currentPage: 1, limit: 10, count: 2, totalPage: 1 },
      }),
    ),
  );
  await page.goto("/admin/accountMana");
  const row = (name: string) => page.getByRole("row").filter({ hasText: name });
  await expect(row("hocsinh").getByRole("button")).toHaveText(["Đổi mật khẩu"]);
  await expect(row("dongnghiep").getByRole("button")).toHaveCount(0);
  // Không gọi các danh sách mà nhân viên không có quyền xem
  expect(calls).not.toContain("admin/role/roles");
  expect(calls).not.toContain("admin/student/students");
});

test("staff who may create accounts can only create students", async ({
  page,
}) => {
  await signIn(page);
  await grant(page, [
    "GET /api/v1/admin/account/accounts",
    "POST /api/v1/admin/account",
  ]);
  await page.goto("/admin/accountMana");
  await page.getByRole("button", { name: "Thêm mới" }).click();
  await page.getByRole("dialog").getByLabel("Vai trò").click();
  await expect(page.getByRole("option")).toHaveText([
    "Chọn vai trò",
    "Học sinh",
  ]);
});

test("tabs follow the permissions too", async ({ page }) => {
  await signIn(page);
  await grant(page, ["GET /api/v1/admin/class-session/class-sessions"]);
  await page.goto("/admin/classScheduleMana");
  await expect(page.getByRole("tab")).toHaveText(["Ca học"]);
  await expect(page.getByRole("table")).toContainText("Ca sáng");
});

test("a role without any admin permission stays out", async ({ page }) => {
  await signIn(page);
  await grant(page, ["GET /api/v1/comment/comments/:exerciseId"]);
  await page.goto("/admin/overview");
  await expect(noAccess(page)).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Quản trị" })).toHaveCount(
    0,
  );
});

test("a failed permission check can be retried", async ({ page }) => {
  await signIn(page);
  let broken = true;
  await page.route("**/auth/me", (route) =>
    broken ? route.fulfill(json(null, 500)) : route.continue(),
  );
  await page.goto("/admin/classMana");
  const retry = page.getByRole("button", { name: "Thử lại" });
  await expect(retry).toBeVisible();
  broken = false;
  await retry.click();
  await expect(page.getByRole("table")).toContainText("Lớp 6A");
});

test("the student role is never offered admin permissions", async ({
  page,
}) => {
  await signIn(page, ADMIN_ROLE);
  const permission = (_id: string, name: string, apiPath: string) => ({
    _id,
    name,
    apiPath,
    method: "GET",
    module: "Nhóm",
  });
  await page.route("**/admin/role/roles", (route) =>
    route.fulfill(
      json(
        [STUDENT_ROLE, TEACHER_ROLE].map((_id) => ({
          _id,
          name: _id === STUDENT_ROLE ? "Học sinh" : "Giáo viên",
          description: "Mô tả",
          permissions: [],
        })),
      ),
    ),
  );
  await page.route("**/admin/permission/permissions?*", (route) =>
    route.fulfill(
      json({
        permissions: {
          items: [
            permission(
              "507f1f77bcf86cd799439041",
              "Xem hồ sơ",
              "/api/v1/student/profile",
            ),
            permission(
              "507f1f77bcf86cd799439042",
              "Xem điểm",
              "/api/v1/admin/exercise/results",
            ),
          ],
          pagination: { currentPage: 1, limit: 100, count: 2, totalPage: 1 },
        },
      }),
    ),
  );
  await page.goto("/admin/permissionMana");
  await expect(page.getByText("Xem hồ sơ")).toBeVisible();
  await expect(page.getByText("Xem điểm")).toHaveCount(0);
  await page.getByRole("button", { name: /Giáo viên/ }).click();
  await expect(page.getByText("Xem điểm")).toBeVisible();
});
