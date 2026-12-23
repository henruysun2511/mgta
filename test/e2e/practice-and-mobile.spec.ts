import { test, expect, type Page } from "@playwright/test";
const id = "507f1f77bcf86cd799439011";
async function studentSession(page: Page, roleId = "68a29c2aedfc0eb3a39c37ac") {
  await page.addInitScript((roleId) => {
    const user = {
      accountId: "507f1f77bcf86cd799439012",
      roleId,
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
  }, roleId);
}
const adminSession = (page: Page) =>
  studentSession(page, "68ada708a19888b3462e7a6f");
test("recycle bin shows when an account was deleted", async ({ page }) => {
  await adminSession(page);
  await page.goto("/admin/recycleBin");
  await expect(page.getByRole("cell", { name: "15/12/2026" })).toBeVisible();
});
test("score sorting uses the backend sort syntax", async ({ page }) => {
  await adminSession(page);
  await page.goto("/admin/scoreMana");
  const request = page.waitForRequest((item) =>
    item.url().includes("sort=-score"),
  );
  await page.getByLabel("Sắp xếp").click();
  await page.getByRole("option", { name: "Điểm giảm dần" }).click();
  await request;
});
test("guests load the site settings", async ({ page }) => {
  const response = page.waitForResponse((item) =>
    item.url().endsWith("/api/v1/setting"),
  );
  await page.goto("/");
  expect((await response).status()).toBe(200);
});
test("reload preserves the draft for the server attempt", async ({ page }) => {
  await studentSession(page);
  await page.goto(`/practice/${id}`);
  await page.getByLabel("Câu 2", { exact: true }).fill("Draft answer");
  await page.reload();
  await expect(page.getByLabel("Câu 2", { exact: true })).toHaveValue(
    "Draft answer",
  );
});
test("answers are saved on the server and survive a new tab", async ({
  page,
}) => {
  await studentSession(page);
  await page.goto(`/practice/${id}`);
  await expect(page.getByAltText("Đề bài · Trang 1")).toBeVisible();
  const saved = page.waitForRequest(
    (item) =>
      item.method() === "PATCH" &&
      item.url().includes("/exercise/draft/") &&
      item.postData()!.includes("Server draft"),
  );
  await page.getByLabel("Câu 2", { exact: true }).fill("Server draft");
  expect((await saved).postDataJSON().answers).toContainEqual({
    index: 2,
    answer: "Server draft",
  });
  await page.evaluate(() => sessionStorage.clear());
  await page.addInitScript(() => sessionStorage.clear());
  await page.reload();
  await expect(page.getByLabel("Câu 2", { exact: true })).toHaveValue(
    "Server draft",
  );
});
test("a result shows a rounded score, the paper and that it was late", async ({
  page,
}) => {
  await studentSession(page);
  await page.goto(`/score/${id}`);
  await expect(page.getByText("3.33/10")).toBeVisible();
  await expect(page.getByText("Nộp muộn")).toBeVisible();
  await expect(page.locator("main img[src*='gv.webp']").first()).toBeVisible();
});
test("a practice link loads the questions and the attempt together, with compressed papers", async ({
  page,
}) => {
  await studentSession(page);
  const paper = "https://res.cloudinary.com/demo/image/upload/v1/paper.jpg";
  await page.route("https://res.cloudinary.com/**", (route) =>
    route.fulfill({ path: "public/assets/images/gv.webp" }),
  );
  const started = page.waitForRequest((item) =>
    item.url().includes("/exercise/start/"),
  );
  await page.route(`**/exercise/start/${id}`, async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.data.images = [paper];
    await route.fulfill({ response, json: body });
  });
  // The questions only arrive once the attempt was requested, so waiting in turn would hang.
  await page.route(`**/api/v1/exercise/${id}`, async (route) => {
    await started;
    await route.continue();
  });
  await page.goto(`/practice/${id}`);
  await expect(page.getByAltText("Đề bài · Trang 1")).toHaveAttribute(
    "src",
    paper.replace("/v1/", "/f_auto,q_auto,c_limit,w_1600/v1/"),
  );
});
test("timeout uses the latest answers and sends only one submission", async ({
  page,
}) => {
  await studentSession(page);
  await page.clock.install();
  await page.goto(`/practice/${id}`);
  await page
    .getByRole("radiogroup", { name: "Câu 1" })
    .getByRole("radio", { name: "A" })
    .check();
  await page.getByLabel("Câu 2", { exact: true }).fill("went");
  let count = 0;
  page.on("request", (request) => {
    if (
      request.method() === "POST" &&
      request.url().includes("/exercise/submit/")
    )
      count++;
  });
  const request = page.waitForRequest(
    (item) =>
      item.method() === "POST" && item.url().includes("/exercise/submit/"),
  );
  // An unanswered confirmation must not block the automatic submission.
  await page.getByRole("button", { name: "Nộp bài", exact: true }).click();
  await expect(page.getByRole("alertdialog")).toBeVisible();
  await page.clock.fastForward("31:00");
  expect((await request).postDataJSON()).toEqual({
    answers: [
      { index: 1, answer: "A" },
      { index: 2, answer: "went" },
    ],
  });
  await expect(page).toHaveURL(`/score/${id}`);
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  expect(count).toBe(1);
});
test("students tick only the choices each question offers", async ({
  page,
}) => {
  await studentSession(page);
  await page.route(`**/api/v1/exercise/${id}`, async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.data.questions = [
      { index: 1, options: ["A", "B", "C", "D", "E"] },
      { index: 2, options: ["True", "False", "Not given"] },
      { index: 3, options: [] },
    ];
    await route.fulfill({ response, json: body });
  });
  await page.goto(`/practice/${id}`);
  const first = page.getByRole("radiogroup", { name: "Câu 1" });
  const second = page.getByRole("radiogroup", { name: "Câu 2" });
  await expect(first.getByRole("radio")).toHaveCount(5);
  await expect(second.getByRole("radio")).toHaveCount(3);
  await expect(page.getByRole("radiogroup")).toHaveCount(2);
  await expect(page.getByRole("textbox")).toHaveCount(1);
  await first.getByRole("radio", { name: "A" }).check();
  await first.getByRole("radio", { name: "E" }).check();
  await expect(first.getByRole("radio", { name: "A" })).not.toBeChecked();
  await second.getByRole("radio", { name: "Not given" }).check();
  await page.getByLabel("Câu 3", { exact: true }).fill("went");
  const submission = page.waitForRequest(
    (item) =>
      item.method() === "POST" && item.url().includes("/exercise/submit/"),
  );
  await page.getByRole("button", { name: "Nộp bài", exact: true }).click();
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Xác nhận", exact: true })
    .click();
  expect((await submission).postDataJSON().answers).toEqual([
    { index: 1, answer: "E" },
    { index: 2, answer: "Not given" },
    { index: 3, answer: "went" },
  ]);
});
test("teachers see only the fields of the chosen question type", async ({
  page,
}) => {
  await adminSession(page);
  // Not stored, so that the other tests keep the original exercise.
  await page.route(`**/api/v1/admin/exercise/${id}`, (route) =>
    route.request().method() === "PATCH"
      ? route.fulfill({ json: { data: {} } })
      : route.continue(),
  );
  await page.goto(`/admin/exerciseDetailMana/${id}`);
  const pick = async (field: string, option: string) => {
    await page.getByRole("combobox", { name: field, exact: true }).click();
    await page.getByRole("option", { name: option, exact: true }).click();
  };
  const choices = page.getByRole("combobox", { name: /^Số lựa chọn/ });
  const first = page.getByRole("radiogroup", { name: "Đáp án câu 1" });
  // Question 2 is a written answer: no choices, only a text box.
  await expect(choices).toHaveCount(1);
  await expect(page.getByRole("radiogroup")).toHaveCount(1);
  await expect(page.getByRole("textbox", { name: "Đáp án câu 2" })).toHaveValue(
    "hello",
  );
  await expect(first.getByRole("radio", { name: "A" })).toBeChecked();

  await pick("Số lựa chọn câu 1", "5 (A–E)");
  await first.getByRole("radio", { name: "E" }).check();
  await pick("Dạng câu 2", "True / False / Not given");
  await expect(choices).toHaveCount(1);
  await expect(page.getByRole("textbox", { name: "Đáp án câu 2" })).toHaveCount(
    0,
  );
  const save = page.getByRole("button", { name: "Lưu thông tin" });
  await save.click();
  await expect(page.getByText("Chưa có đáp án cho câu 2")).toBeVisible();
  await page
    .getByRole("radiogroup", { name: "Đáp án câu 2" })
    .getByRole("radio", { name: "Not given" })
    .check();
  const saved = page.waitForRequest(
    (item) =>
      item.method() === "PATCH" && item.url().includes("/admin/exercise/"),
  );
  await save.click();
  expect((await saved).postDataJSON().questions).toEqual([
    { index: 1, answer: "E", options: ["A", "B", "C", "D", "E"] },
    {
      index: 2,
      answer: "Not given",
      options: ["True", "False", "Not given"],
    },
  ]);
});
test("a new question repeats the type of the one before it", async ({
  page,
}) => {
  await adminSession(page);
  await page.goto(`/admin/exerciseDetailMana/${id}`);
  await page.getByRole("button", { name: "Thêm câu hỏi" }).click();
  await expect(page.getByRole("textbox", { name: "Đáp án câu 3" })).toHaveValue(
    "",
  );
  await expect(page.getByRole("radiogroup")).toHaveCount(1);
});
test("exercise page groups questions without knowing the answers", async ({
  page,
}) => {
  await studentSession(page);
  await page.goto(`/exerciseDetail/${id}`);
  await expect(page.getByText("Trắc nghiệm: 1 · Điền đáp án: 1")).toBeVisible();
});
test("home fits the viewport and the mobile menu scrolls below the header", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  await page.getByRole("button", { name: "Mở menu", exact: true }).click();
  const menu = page.getByRole("dialog");
  await expect(
    menu.getByRole("link", { name: "Chương trình học", exact: true }),
  ).toBeVisible();
  await menu.getByRole("link", { name: "Học phí", exact: true }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#hocphi$/);
  await expect
    .poll(() =>
      page.locator("#hocphi h2").evaluate((heading) => {
        const header = document.querySelector("header")!;
        return (
          heading.getBoundingClientRect().top -
          header.getBoundingClientRect().bottom
        );
      }),
    )
    .toBeGreaterThanOrEqual(0);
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
  await page.locator("input[type=file]").setInputFiles({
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
  expect((await saved).postDataJSON().image).toBe("/assets/images/gv.webp");
});
for (const route of ["/aboutUs", "/feedback"]) {
  test(`${route} fits every screen and only loads images when needed`, async ({
    page,
  }) => {
    for (const width of [390, 800, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
    }
    // The menu prefetches these pages, and React preloads every image that is not lazy.
    expect(
      await page
        .locator("main img:not([loading=lazy])")
        .evaluateAll((images) =>
          images.map((image) => image.getAttribute("src")),
        ),
    ).toHaveLength(1);
  });
}
test("the footer stays below the screen while a page loads", async ({
  page,
}) => {
  await studentSession(page);
  await page.route("**/api/v1/student/profile", () => {});
  await page.goto("/profile");
  await expect(page.getByText("Đang tải dữ liệu…")).toBeVisible();
  await expect(page.locator("footer")).not.toBeInViewport();
});
