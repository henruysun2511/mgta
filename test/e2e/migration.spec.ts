import { test, expect, type Page } from "@playwright/test";
const id = "507f1f77bcf86cd799439011";
const auth = async (page: Page, admin = false) => {
  await page.addInitScript(
    ({ admin }) => {
      const accountId = "507f1f77bcf86cd799439012";
      const roleId = admin
        ? "68ada708a19888b3462e7a6f"
        : "68a29c2aedfc0eb3a39c37ac";
      const token = `e30.${btoa(JSON.stringify({ accountId, roleId }))}.signature`;
      localStorage.setItem(
        "auth-storage",
        JSON.stringify({
          state: {
            accessToken: token,
            user: { accountId, roleId, username: admin ? "admin" : "student" },
          },
          version: 0,
        }),
      );
    },
    { admin },
  );
};
test("confirmation dialog supports cancel, escape, and confirm", async ({
  page,
}) => {
  await auth(page, true);
  await page.goto("/admin/skillMana");
  const deleteButton = page
    .getByRole("button", { name: "Xóa", exact: true })
    .first();
  await deleteButton.click();
  const dialog = page.getByRole("alertdialog");
  await expect(
    dialog.getByRole("heading", { name: "Xác nhận xóa?" }),
  ).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Hủy" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await deleteButton.click();
  await dialog.getByRole("button", { name: "Hủy" }).click();
  await expect(dialog).toBeHidden();
  await deleteButton.click();
  const request = page.waitForRequest(
    (item) =>
      item.method() === "DELETE" && item.url().includes("/admin/skill/"),
  );
  await dialog.getByRole("button", { name: "Xác nhận" }).click();
  await request;
  await expect(dialog).toBeHidden();
});
test("role permissions keep unavailable IDs when saved", async ({ page }) => {
  await auth(page, true);
  const missingId = "507f1f77bcf86cd799439099";
  const permissionId = "507f1f77bcf86cd799439015";
  const roleId = "68ada708a19888b3462e7a6f";
  await page.route("**/admin/role/roles", async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.data[0].permissions = [permissionId, missingId];
    await route.fulfill({ response, json: body });
  });
  await page.goto("/admin/permissionMana");
  await expect(page.getByText(/1 quyền đã gán không còn/)).toBeVisible();
  await page.getByLabel("Chọn tất cả quyền student").click();
  const request = page.waitForRequest(
    (item) =>
      item.method() === "PATCH" && item.url().endsWith(`/admin/role/${roleId}`),
  );
  await page.getByRole("button", { name: "Lưu phân quyền" }).click();
  expect((await request).postDataJSON()).toMatchObject({
    name: "Quản trị",
    permissions: [missingId],
    isActive: "true",
  });
});
test("role edits ask before switching to the permissions tab", async ({
  page,
}) => {
  await auth(page, true);
  await page.goto("/admin/permissionMana");
  await page.getByLabel("Chọn tất cả quyền student").click();
  page.once("dialog", (dialog) => void dialog.dismiss());
  await page.getByRole("tab", { name: "Quyền truy cập" }).click();
  await expect(
    page.getByRole("button", { name: "Lưu phân quyền" }),
  ).toBeEnabled();
  page.once("dialog", (dialog) => void dialog.accept());
  await page.getByRole("tab", { name: "Quyền truy cập" }).click();
  await expect(
    page.getByRole("heading", { name: "Quyền truy cập", exact: true }),
  ).toBeVisible();
});
test("selects support keyboard input and submit their values", async ({
  page,
}) => {
  await page.goto("/blog");
  const sort = page.getByRole("combobox", { name: "Sắp xếp" });
  await expect(sort).toHaveAttribute("data-state", "closed");
  await sort.focus();
  await page.keyboard.press("ArrowDown");
  await page.getByRole("option", { name: "Tên A–Z" }).click();
  await page.getByRole("button", { name: "Tìm kiếm" }).click();
  await expect(page).toHaveURL(/sort=title/);

  await auth(page, true);
  await page.goto("/admin/permissionMana");
  await page.getByRole("tab", { name: "Quyền truy cập" }).click();
  await page.getByRole("button", { name: "Thêm mới" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Tên quyền").fill("Thêm bài tập");
  await dialog.getByLabel("Module").fill("exercise");
  await dialog.getByLabel("Đường dẫn API").fill("/exercise");
  await dialog.getByLabel("Phương thức").click();
  await page.getByRole("option", { name: "POST", exact: true }).click();
  const request = page.waitForRequest(
    (item) =>
      item.method() === "POST" && item.url().endsWith("/admin/permission"),
  );
  await dialog.getByRole("button", { name: "Lưu thông tin" }).click();
  expect((await request).postDataJSON()).toMatchObject({
    method: "POST",
    module: "exercise",
  });
});
for (const [route, heading] of [
  ["/", "Tiếng Anh cấp 2 mất gốc"],
  ["/aboutUs", "Giỏi tiếng Anh"],
  ["/feedback", "FEEDBACK"],
  ["/blog", "Blog học tập"],
  ["/curriculum", "Chương trình học MGTA"],
  [`/blogDetail/${id}`, "Phương pháp học tiếng Anh"],
] as const) {
  test(`guest route ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(
      page.getByRole("heading", { name: new RegExp(heading) }).first(),
    ).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Application error");
  });
}
for (const [route, heading] of [
  ["login", "Đăng nhập"],
  ["register", "Đăng ký học"],
  ["forgotPassword", "Quên mật khẩu"],
  ["otp", "Xác nhận OTP"],
  ["resetPassword", "Đặt lại mật khẩu"],
] as const) {
  test(`auth route ${route}`, async ({ page }) => {
    await page.goto(`/auth/${route}`);
    await expect(
      page.getByText(heading, { exact: true }).first(),
    ).toBeVisible();
  });
}
for (const [route, heading] of [
  ["overview", "Tổng quan"],
  ["accountMana", "Tài khoản"],
  ["classMana", "Lớp học"],
  ["classScheduleMana", "Lịch học"],
  ["exerciseMana", "Bài tập"],
  ["skillMana", "Kỹ năng"],
  ["scoreMana", "Điểm số"],
  ["permissionMana", "Vai trò và phân quyền"],
  ["blogMana", "Bài viết"],
  ["recycleBin", "Thùng rác"],
  [`exerciseDetailMana/${id}`, "Unit 1 Reading"],
] as const) {
  test(`admin route ${route}`, async ({ page }) => {
    await auth(page, true);
    await page.goto(`/admin/${route}`);
    await expect(
      page.getByRole("heading", { name: heading, exact: true }).first(),
    ).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Application error");
  });
}
for (const [route, heading] of [
  ["profile", "Hồ sơ"],
  [`exerciseDetail/${id}`, "Unit 1 Reading"],
  [`practice/${id}`, "Unit 1 Reading"],
  [`score/${id}`, "Kết quả bài làm"],
] as const) {
  test(`student route ${route}`, async ({ page }) => {
    await auth(page);
    await page.goto(`/${route}`);
    await expect(
      page.getByRole("heading", { name: new RegExp(heading) }).first(),
    ).toBeVisible();
  });
}
test("logout URL clears the session and returns home", async ({ page }) => {
  await auth(page);
  await page.goto("/auth/logout");
  await expect(page).toHaveURL("/");
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("auth-storage") || "{}").state
            ?.accessToken,
      ),
    )
    .toBeNull();
});
test("guest guard preserves the requested URL", async ({ page }) => {
  await page.goto("/profile");
  await expect(page).toHaveURL(/auth\/login\?returnTo=%2Fprofile/);
});
test("student cannot open admin", async ({ page }) => {
  await auth(page);
  await page.goto("/admin/accountMana");
  await expect(
    page.getByRole("alert").filter({ hasText: /quy\u1ec1n/ }),
  ).toContainText("không có quyền");
});
test("login uses the MGTA endpoint and navigates by role", async ({ page }) => {
  await page.goto("/auth/login");
  await page.getByLabel("Tên đăng nhập").fill("admin");
  await page.getByLabel(/^M\u1eadt kh\u1ea9u/).fill("test-password");
  await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
  await expect(page).toHaveURL("/admin/overview");
});
test("creates a skill and sends the exact body", async ({ page }) => {
  await auth(page, true);
  await page.goto("/admin/skillMana");
  await page.getByRole("button", { name: "Thêm mới", exact: true }).click();
  await page.getByLabel("Tên kỹ năng").fill("Listening test");
  const request = page.waitForRequest(
    (req) => req.method() === "POST" && req.url().endsWith("/admin/skill"),
  );
  await page.getByRole("button", { name: "Lưu thông tin" }).click();
  expect((await request).postDataJSON()).toEqual({
    skillName: "Listening test",
  });
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.getByRole("table")).toContainText("Listening test");
});
test("submits the current answers once and shows the server result", async ({
  page,
}) => {
  await auth(page);
  await page.goto(`/practice/${id}`);
  await page
    .getByRole("radiogroup", { name: "Câu 1" })
    .getByRole("radio", { name: "A" })
    .check();
  const submission = page.waitForRequest(
    (req) => req.method() === "POST" && req.url().includes("/exercise/submit/"),
  );
  await page.getByRole("button", { name: "Nộp bài", exact: true }).click();
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Xác nhận", exact: true })
    .click();
  expect((await submission).postDataJSON()).toEqual({
    answers: [
      { index: 1, answer: "A" },
      { index: 2, answer: "" },
    ],
  });
  await expect(page).toHaveURL(`/score/${id}`);
  await expect(
    page.getByRole("heading", { name: "Kết quả bài làm" }),
  ).toBeVisible();
});
test("404 and the old lowercase About URL work", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(
    page.getByRole("heading", { name: "Không tìm thấy trang" }),
  ).toBeVisible();
  await page.goto("/aboutus");
  await expect(page).toHaveURL("/aboutUs");
});
test("receives all seven realtime event names", async ({ page, request }) => {
  await auth(page);
  await page.goto("/profile");
  await expect(page.getByRole("heading", { name: /Hồ sơ/ })).toBeVisible();
  // Wait for the real Socket.IO handshake against the local test server.
  await expect
    .poll(async () => {
      const response = await request.get(
        "http://127.0.0.1:4401/api/v1/__clients",
      );
      return (await response.json()).data;
    })
    .toBeGreaterThan(0);
  const events = [
    "new_schedule",
    "change_class",
    "assign_exercise",
    "join_class",
    "add_to_class",
    "change_class_schedule",
    "update_class",
  ];
  for (const event of events)
    await request.post("http://127.0.0.1:4401/api/v1/__emit", {
      data: { event },
    });
  await expect(
    page.getByRole("button", { name: "Thông báo, 7 mới", exact: true }),
  ).toBeVisible();
});
test("realtime comes back after the connection drops with an expired token", async ({
  page,
  request,
}) => {
  const api = "http://127.0.0.1:4401/api/v1";
  const clients = async () =>
    (await (await request.get(`${api}/__clients`)).json()).data;
  await auth(page);
  await page.goto("/profile");
  await expect.poll(clients).toBe(1);
  await request.post(`${api}/__drop`);
  await expect.poll(clients).toBe(0);
  await expect.poll(clients).toBe(1);
  await request.post(`${api}/__emit`, { data: { event: "new_schedule" } });
  await expect(
    page.getByRole("button", { name: "Thông báo, 1 mới", exact: true }),
  ).toBeVisible();
});
test("a failed create keeps the dialog and entered values", async ({
  page,
}) => {
  await auth(page, true);
  await page.goto("/admin/skillMana");
  await page.getByRole("button", { name: "Thêm mới", exact: true }).click();
  await page.getByLabel("Tên kỹ năng").fill("Keep this value");
  await page.route("**/api/v1/admin/skill", (route) =>
    route.fulfill({
      status: 400,
      contentType: "application/json",
      body: JSON.stringify({
        statusCode: 400,
        message: "Dữ liệu kiểm thử không hợp lệ",
        data: null,
      }),
    }),
  );
  await page.getByRole("button", { name: "Lưu thông tin" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Tên kỹ năng")).toHaveValue("Keep this value");
  await expect(
    page.getByText("Dữ liệu kiểm thử không hợp lệ", { exact: true }),
  ).toBeVisible();
});
