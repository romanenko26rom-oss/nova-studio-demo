import { test, expect } from "./fixtures";
import seed from "../../src/lib/seed.json" with { type: "json" };
import AxeBuilder from "@axe-core/playwright";

import type { Page } from "@playwright/test";

async function signInAsDemo(page: Page) {
  await expect(async () => {
    await page.getByRole("button", { name: "Use demo credentials" }).click();
    await expect(page.getByLabel("Email address")).toHaveValue(
      "demo@demo.com",
      { timeout: 500 },
    );
  }).toPass({ timeout: 5000 });
  await page.getByRole("button", { name: "Sign In", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Studio dashboard" }),
  ).toBeVisible();
}

test("homepage and desktop navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Digital experiences.*Built for what’s next/,
  );
  await expect(
    page.getByRole("link", { name: "Explore Our Work", exact: true }),
  ).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await nav.getByRole("link", { name: "About" }).click();
  await expect(
    page.getByRole("heading", { name: "Good design is only the beginning." }),
  ).toBeVisible();
  await nav.getByRole("link", { name: "Services" }).click();
  await expect(
    page.getByRole("link", { name: /Web Development/ }).first(),
  ).toBeVisible();
});
test("mobile menu is keyboard dismissible and selects a route", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Open menu" });
  await opener.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(opener).toBeFocused();
  await opener.click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Open Dashboard", exact: true })
    .click();
  await expect(page).toHaveURL(/\/admin\/login\/$/);
  await expect(page.getByRole("dialog")).toBeHidden();
});
test("portfolio filtering, search, list view, detail and missing page", async ({
  page,
}) => {
  await page.goto("/work");
  const portfolio = page.getByRole("region", { name: "Project portfolio" });
  await portfolio
    .getByRole("button", { name: "Artificial Intelligence" })
    .click();
  await expect(
    portfolio.getByRole("heading", { name: "Neural AI" }),
  ).toBeVisible();
  await expect(portfolio.getByRole("heading", { name: "Finora" })).toHaveCount(
    0,
  );
  await portfolio.getByRole("searchbox").fill("no-match");
  await expect(portfolio.getByRole("status")).toContainText("No results");
  await portfolio.getByRole("button", { name: "Clear filters" }).click();
  await portfolio.getByRole("searchbox").fill("supabase");
  await portfolio.getByRole("button", { name: "List view" }).click();
  await expect(
    portfolio.getByRole("button", { name: "List view" }),
  ).toHaveAttribute("aria-pressed", "true");
  await portfolio.getByRole("link", { name: /Neural AI/ }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Neural AI" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Planned functionality" }),
  ).toBeVisible();
  const errorPath =
    process.env.NOVA_PLAYWRIGHT_BUILD === "true"
      ? "/404.html"
      : "/work/unknown-project";
  await page.goto(errorPath);
  await expect(
    page.getByRole("heading", { name: "Looks like this page went exploring." }),
  ).toBeVisible();
});
test("journal search, article table of contents and metadata", async ({
  page,
}) => {
  await page.goto("/insights");
  await page.getByRole("searchbox").fill("website performance");
  await page
    .getByRole("link", { name: /The Importance of Website Performance/ })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Importance of Website Performance",
  );
  await expect(
    page
      .getByRole("navigation", { name: "Table of contents" })
      .getByRole("link", { name: "Start with the largest element" }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /the-importance-of-website-performance/,
  );
});
test("theme persists across reloads", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("banner")
    .getByRole("button", { name: "Switch to light theme" })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const hero = page.locator(".hero");
  await expect(hero).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveCSS(
    "color",
    "rgb(9, 9, 11)",
  );
  const artwork = hero.locator("img");
  await expect(artwork).toHaveAttribute(
    "src",
    "/images/orbit-transparent.webp",
  );
  const corners = await artwork.evaluate(async (image: HTMLImageElement) => {
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d")!;
    context.drawImage(image, 0, 0);
    return [
      [0, 0],
      [canvas.width - 1, 0],
      [0, canvas.height - 1],
      [canvas.width - 1, canvas.height - 1],
    ].map(([x, y]) => context.getImageData(x, y, 1, 1).data[3]);
  });
  expect(corners).toEqual([0, 0, 0, 0]);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(hero).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await page
    .getByRole("banner")
    .getByRole("button", { name: "Switch to dark theme" })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(hero).toHaveCSS("background-color", "rgb(9, 9, 11)");
});
test("contact validates and completes in the browser without a request", async ({
  page,
}) => {
  await page.goto("/contact");
  const submit = page.getByRole("button", { name: "Preview Submission" });
  await submit.click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await page.getByLabel("Full name").fill("Demo Visitor");
  await page.getByLabel("Email address").fill("visitor@example.test");
  await page.getByLabel("Subject").fill("A sample inquiry");
  await page
    .getByLabel("Message", { exact: true })
    .fill("A complete synthetic contact message for the test.");
  await page.getByRole("checkbox").check();
  await page.context().setOffline(true);
  await submit.click();
  await expect(page.getByRole("status")).toContainText(
    "Demo submission complete",
  );
});
test("project wizard preserves previous choices and completes the demo", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/start-project");
  const next = page.getByRole("button", { name: "Continue" });
  await next.click();
  await expect(page.getByText("Choose at least one service.")).toBeVisible();
  await page.getByRole("checkbox", { name: "Web Development" }).check();
  await next.click();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(
    page.getByRole("checkbox", { name: "Web Development" }),
  ).toBeChecked();
  await next.click();
  await page.getByRole("radio", { name: "Not sure yet" }).check();
  await next.click();
  await page.getByRole("radio", { name: "Flexible" }).check();
  await next.click();
  await page.getByLabel("Project name").fill("Sample portfolio");
  await page
    .getByLabel("Project description")
    .fill("A sample project description for this inquiry.");
  await page
    .getByLabel("Business objectives")
    .fill("Show the portfolio work on mobile.");
  await next.click();
  await page.getByLabel("Full name").fill("Demo Visitor");
  await page.getByLabel("Email address").fill("visitor@example.test");
  await next.click();
  await expect(page.getByText("Sample portfolio")).toBeVisible();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Finish Demo" }).click();
  await expect(page).toHaveURL(/start-project\/confirmation/);
  await expect(
    page.getByRole("heading", { name: "Demo submission complete." }),
  ).toBeVisible();
});
test("dashboard sign-in, activity filters and sign-out work with the shared demo account", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const banner = page.getByRole("banner");
  await expect(
    banner
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Start a Project" }),
  ).toBeVisible();
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "Open Dashboard" }),
  ).toHaveAttribute("href", "/admin/login/");
  const dashboardLink = banner.getByRole("link", {
    name: "Open Dashboard",
    exact: true,
  });
  await expect(dashboardLink).toHaveClass(/nav-dashboard/);
  await dashboardLink.click();
  await expect(page).toHaveURL(/\/admin\/login\/$/);
  await page.getByLabel("Email address").fill("demo@demo.com");
  await page.getByLabel("Password", { exact: true }).fill("wrong-password");
  await page.getByRole("button", { name: "Sign In", exact: true }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText(
    "Enter the demo email",
  );
  await signInAsDemo(page);
  await expect(page).toHaveURL(/\/admin\/demo\/$/);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Studio dashboard" }),
  ).toBeVisible();
  const table = page.getByRole("table", { name: "Recent activity" });
  await page.getByRole("searchbox", { name: "Search activity" }).fill("Finora");
  await expect(table.getByRole("row")).toHaveCount(2);
  await page.getByLabel("Filter by status").selectOption("Completed");
  await expect(
    page.getByText("No activity matches those filters."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login\/$/);
  await page.goto("/admin/demo/");
  await expect(page).toHaveURL(/\/admin\/login\/$/);
  await expect(
    page.getByRole("heading", { name: "Studio dashboard" }),
  ).toHaveCount(0);
  expect((await request.get("/api/inquiries/")).status()).toBe(404);
});

test("dashboard shows a loading screen, animates, and draws an interactive Chart.js chart", async ({
  page,
}) => {
  await page.goto("/admin/login/");
  await page.getByRole("button", { name: "Use demo credentials" }).click();
  await page.getByRole("button", { name: "Sign In", exact: true }).click();
  await expect(page.getByRole("status")).toContainText(
    "Opening your dashboard",
  );
  await expect(
    page.getByRole("heading", { name: "Studio dashboard" }),
  ).toBeVisible();
  expect(
    await page
      .locator('[data-dashboard-entry="1"]')
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toContain("dashboardEnter");
  await expect(page.locator(".dashboard-number").first()).toHaveText("06");
  const chart = page.getByRole("img", {
    name: "Monthly design and development hours",
  });
  await expect(chart).toBeVisible();
  const bitmap = () =>
    chart.evaluate((element: HTMLCanvasElement) => element.toDataURL());
  // Measure the fully drawn chart before comparing it with the filtered chart.
  await expect
    .poll(async () =>
      chart.evaluate((element: HTMLCanvasElement) => {
        const context = element.getContext("2d");
        return (
          context &&
          context
            .getImageData(0, 0, element.width, element.height)
            .data.some((value) => value > 0)
        );
      }),
    )
    .toBe(true);
  const design = page.getByRole("button", { name: "Design", exact: true });
  const development = page.getByRole("button", {
    name: "Development",
    exact: true,
  });
  const before = await bitmap();
  await design.click();
  await expect(design).toHaveAttribute("aria-pressed", "false");
  await expect(development).toBeDisabled();
  await expect.poll(bitmap).not.toBe(before);
  await page.getByText("View monthly values").click();
  await expect(page.getByText("54 h design · 66 h development")).toBeVisible();
  await page.setViewportSize({ width: 320, height: 640 });
  await expect(
    page.getByRole("list", { name: "Recent activity on mobile" }),
  ).toBeVisible();
  await expect(chart).toBeVisible();
});

test("navbar links enter a fresh page transition and honor reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const transition = page.locator(".public-page-transition");
  for (const [label, path] of [
    ["Work", "/work/"],
    ["Services", "/services/"],
    ["About", "/about/"],
    ["Insights", "/insights/"],
    ["Start a Project", "/start-project/"],
    ["Home", "/"],
  ]) {
    await transition.evaluate((element) =>
      element.setAttribute("data-previous-page", "true"),
    );
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === path);
    await expect(transition).not.toHaveAttribute("data-previous-page", "true");
    expect(
      await transition.evaluate(
        (element) => getComputedStyle(element).animationName,
      ),
    ).toBe("publicPageEnter");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await nav.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/\/work\/$/);
  expect(
    await transition.evaluate(
      (element) => getComputedStyle(element).animationName,
    ),
  ).toBe("none");
});

test("FAQ expands and collapses with a keyboard-triggered height transition", async ({
  page,
}) => {
  await page.goto("/");
  const faq = page.locator(".faq-layout");
  const question = faq.getByRole("button", {
    name: "What services does Nova Studio offer?",
  });
  const panel = faq.locator(".faq-panel").first();
  await expect(faq.locator(".faq-trigger")).toHaveCount(8);
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(question).toHaveAttribute("aria-expanded", "true");
  expect(
    await panel.evaluate((el) => getComputedStyle(el).transitionProperty),
  ).toContain("grid-template-rows");
  await expect
    .poll(() => panel.evaluate((el) => el.getBoundingClientRect().height))
    .toBeGreaterThan(32);
  await expect(panel).not.toHaveAttribute("inert", "");
  await page.keyboard.press("Space");
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await expect
    .poll(() => panel.evaluate((el) => el.getBoundingClientRect().height))
    .toBe(0);
  await expect(panel).toHaveAttribute("inert", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await panel.evaluate((el) =>
      Math.max(
        ...getComputedStyle(el)
          .transitionDuration.split(",")
          .map((value) => parseFloat(value)),
      ),
    ),
  ).toBeLessThan(0.001);
});

test("public layouts fit phones, tablets, landscape and ultrawide screens", async ({
  page,
}) => {
  test.setTimeout(150000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/admin/login/");
  await signInAsDemo(page);
  const paths = [
    "/",
    "/work/",
    "/work/finora/",
    "/services/",
    "/services/web-development/",
    "/insights/",
    "/insights/why-great-design-matters-for-digital-products/",
    "/about/",
    "/contact/",
    "/start-project/",
    "/admin/login/",
    "/admin/demo/",
  ];
  const viewports = [
    [280, 653],
    [320, 568],
    [390, 844],
    [540, 720],
    [768, 1024],
    [844, 390],
    [1024, 768],
    [1440, 900],
    [1920, 1080],
    [2560, 1440],
  ];
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    for (const path of paths) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      if (path === "/")
        await page
          .getByRole("button", {
            name: "What services does Nova Studio offer?",
          })
          .click();
      if (path === "/work/")
        await page.getByRole("button", { name: "List view" }).click();
      if (path === "/admin/demo/") {
        const workspace = await page
          .locator('[data-dashboard-entry="0"]')
          .first()
          .boundingBox();
        expect(workspace?.x).toBe(0);
        expect(workspace?.y).toBe(0);
        const usableWidth = await page.evaluate(
          () => document.documentElement.clientWidth,
        );
        expect(workspace?.width).toBeCloseTo(usableWidth, 0);
        expect(workspace?.height).toBeGreaterThanOrEqual(height);
      }
      const overflow = await page.evaluate(async () => {
        await document.fonts.ready;
        return (
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth
        );
      });
      expect(
        overflow,
        path + " at " + width + "×" + height,
      ).toBeLessThanOrEqual(1);
    }
  }
});
test("representative pages pass automated accessibility checks", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/admin/login/");
  await signInAsDemo(page);
  for (const path of [
    "/",
    "/work",
    "/contact",
    "/start-project",
    "/admin/demo",
  ]) {
    await page.goto(path);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
      path,
    ).toEqual([]);
  }
});

test("all seeded content routes and public utilities respond", async ({
  request,
}) => {
  const paths = [
    "/about",
    "/contact",
    "/start-project",
    "/privacy",
    "/terms",
    "/robots.txt",
    "/sitemap.xml",
    ...seed.projects.map((p) => "/work/" + p.slug),
    ...seed.services.map((s) => "/services/" + s.slug),
    ...seed.blog_posts.map((p) => "/insights/" + p.slug),
  ];
  for (const path of paths)
    expect((await request.get(path)).status(), path).toBe(200);
});
