import { defineConfig, devices } from "@playwright/test";
const production = process.env.MGTA_E2E_PRODUCTION === "1";
export default defineConfig({
  testDir: "./test/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    {
      command: "node --experimental-strip-types test/mock-api.ts",
      url: "http://127.0.0.1:4401/api/v1/health",
      reuseExistingServer: false,
    },
    {
      command: production
        ? "npm run start -- --port 3100"
        : "npm run dev -- --port 3100",
      url: "http://127.0.0.1:3100",
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        NEXT_PUBLIC_API_URL: "http://127.0.0.1:4401/api/v1/",
        NEXT_PUBLIC_SOCKET_URL: "http://127.0.0.1:4401",
        NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3100",
      },
    },
  ],
});
