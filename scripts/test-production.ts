import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const cwd = fileURLToPath(new URL("../", import.meta.url));
const next = require.resolve("next/dist/bin/next");
const playwright = join(
  dirname(require.resolve("@playwright/test/package.json")),
  "cli.js",
);
const testEnv = {
  ...process.env,
  NEXT_PUBLIC_API_URL: "http://127.0.0.1:4401/api/v1/",
  NEXT_PUBLIC_SOCKET_URL: "http://127.0.0.1:4401",
  NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3100",
  MGTA_E2E_PRODUCTION: "1",
};
const run = (command: string, args: string[], env: NodeJS.ProcessEnv) =>
  spawnSync(process.execPath, [command, ...args], {
    cwd,
    env,
    stdio: "inherit",
  }).status ?? 1;
let status = 1;
try {
  status = run(next, ["build"], testEnv);
  if (status === 0) status = run(playwright, ["test"], testEnv);
} finally {
  console.log("Restoring the production build with your normal environment…");
  const restore = run(next, ["build"], process.env);
  if (restore !== 0) status = restore;
}
process.exitCode = status;
