import { test as base, chromium } from "@playwright/test";

export const test =
  process.env.NOVA_BROWSER_SINGLE_PROCESS === "true"
    ? base.extend({
        page: async ({ baseURL, launchOptions }, runPage) => {
          const browser = await chromium.launch(launchOptions);
          try {
            const context = await browser.newContext({ baseURL });
            await runPage(await context.newPage());
          } finally {
            await browser.close();
          }
        },
      })
    : base;
export { expect } from "@playwright/test";
