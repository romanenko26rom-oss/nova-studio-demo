import { defineConfig, devices } from "@playwright/test";
const port = Number(process.env.NOVA_TEST_PORT) || 3100;
const sandbox = process.env.NOVA_BROWSER_SINGLE_PROCESS === "true";
const baseURL = "http://localhost:" + port;
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: sandbox ? 1 : process.env.CI ? 2 : 3,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL,
    trace: "retain-on-failure",
    launchOptions: sandbox
      ? {
          args: [
            "--single-process",
            "--no-zygote",
            "--in-process-gpu",
            "--disable-gpu",
            "--disable-crash-reporter",
            "--disable-features=AudioServiceOutOfProcess",
          ],
        }
      : undefined,
  },
  projects: [{ name: "Chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: process.env.NOVA_EXTERNAL_TEST_SERVER
    ? undefined
    : {
        command:
          process.env.NOVA_PLAYWRIGHT_BUILD === "true"
            ? "npm run preview -- " + port + " --bind localhost"
            : "npm run dev -- --hostname localhost --port " + port,
        url: baseURL,
        reuseExistingServer: false,
        timeout: 90000,
        env: { NEXT_PUBLIC_SITE_URL: baseURL },
      },
});
