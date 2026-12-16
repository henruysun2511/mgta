import { test, expect, type Page } from "@playwright/test";
const id = "507f1f77bcf86cd799439011";
async function studentSession(page: Page) {
  await page.addInitScript(() => {
    const user = {
      accountId: "507f1f77bcf86cd799439012",
      roleId: "68a29c2aedfc0eb3a39c37ac",
      username: "student",
    };
    localStorage.setItem(
      "auth-storage",
      JSON.stringify({
        state: {
          user,
          accessToken: `e30.${btoa(JSON.stringify(user))}.signature`,
        },
        version: 0,
      }),
    );
  });
}
test("reload preserves the draft for the server attempt", async ({ page }) => {
  await studentSession(page);
  await page.goto(`/practice/${id}`);
  await page.getByLabel("Câu 1", { exact: true }).fill("Draft answer");
  await page.reload();
  await expect(page.getByLabel("Câu 1", { exact: true })).toHaveValue(
    "Draft answer",
  );
});
test("timeout uses the latest answers and sends only one submission", async ({
  page,
}) => {
  await studentSession(page);
  await page.clock.install();
  await page.goto(`/practice/${id}`);
  await page.getByLabel("Câu 1", { exact: true }).fill("A");
  let count = 0;
  page.on("request", (request) => {
    if (
      request.method() === "POST" &&
      request.url().includes("/exercise/submit/")
    )
      count++;
  });
  await page.clock.fastForward("31:00");
  await expect(page.getByRole("alertdialog")).toContainText("Đã hết giờ");
  const request = page.waitForRequest(
    (item) =>
      item.method() === "POST" && item.url().includes("/exercise/submit/"),
  );
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Xác nhận", exact: true })
    .click();
  expect((await request).postDataJSON()).toEqual({
    answers: [
      { index: 1, answer: "A" },
      { index: 2, answer: "" },
    ],
  });
  await expect(page).toHaveURL(`/score/${id}`);
  expect(count).toBe(1);
});
test("mobile navigation fits the viewport and opens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBeLessThanOrEqual(2);
  await page.getByRole("button", { name: "Mở menu", exact: true }).click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("link", { name: "Chương trình học", exact: true }),
  ).toBeVisible();
});

test("profile upload accepts the backend string URL and saves a string image field", async ({
  page,
}) => {
  await studentSession(page);
  await page.goto("/profile");
  const uploaded = page.waitForResponse(
    (response) =>
      response.request().method() === "POST" &&
      response.url().endsWith("/upload"),
  );
  await page
    .locator("input[type=file]")
    .setInputFiles({
      name: "avatar.png",
      mimeType: "image/png",
      buffer: Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6V3sAAAAASUVORK5CYII=",
        "base64",
      ),
    });
  await uploaded;
  await expect(
    page.getByRole("button", { name: "Chọn ảnh", exact: true }),
  ).toBeEnabled();
  const saved = page.waitForRequest(
    (request) =>
      request.method() === "PATCH" && request.url().endsWith("/student"),
  );
  await page
    .getByRole("button", { name: "Lưu thông tin", exact: true })
    .click();
  expect((await saved).postDataJSON().image).toBe("/assets/images/gv.png");
});
