import { expect, test } from "@playwright/test";

import { enableMotion, waitForPageReady } from "./fixtures";

// Regex patterns at top level
const ABOUT_HASH_REGEX = /#about$/;
const SKIP_LINK_REGEX = /skip to main content/i;
const TOGGLE_THEME_REGEX = /toggle theme/i;

test.describe("Navigation", () => {
  test("skip link appears on tab", async ({ browserName, page }) => {
    await page.goto("/");
    await waitForPageReady(page);
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");

    const skipLink = page.getByRole("link", { name: SKIP_LINK_REGEX });
    await expect(skipLink).toBeVisible();
    await expect(skipLink).toBeFocused();
  });

  test("nav links work", async ({ page }) => {
    await page.goto("/");
    await waitForPageReady(page);

    // Use first() to avoid strict mode violation (nav has About, footer also has About)
    await page.getByRole("link", { name: "About" }).first().click();
    await expect(page).toHaveURL(ABOUT_HASH_REGEX);
  });

  test("keeps projects reachable after skipping and reducing motion", async ({
    page,
  }) => {
    await enableMotion(page);
    await page.goto("/");
    const root = page.locator("html");
    const project = page.locator(".project-card-item").first();
    await expect(root).toHaveCSS("scroll-behavior", "smooth");
    await expect(page.locator(".hero-badge")).toHaveCSS("opacity", "1");
    await page.keyboard.press("Escape");
    await expect(project).toHaveCSS("opacity", "1");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(root).toHaveCSS("scroll-behavior", "auto");
    await page.getByRole("link", { name: "View Projects" }).first().click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(project).toBeInViewport();
    await project.click();
    await expect(page.locator(".overview-text")).toBeVisible();
    await expect(page.locator(".site-navbar")).toHaveCount(0);
  });

  test("expanded experience stays readable across layout changes", async ({
    page,
  }) => {
    await enableMotion(page);
    await page.goto("/");
    await waitForPageReady(page);
    const button = page.locator(".experience-item button").nth(1);
    const details = button.locator("[id^='experience-content-']");
    await button.scrollIntoViewIfNeeded();
    await button.click();
    for (const width of [1280, 390, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(button).toHaveAttribute("aria-expanded", "true");
      await expect(details).toHaveCSS("opacity", "1");
      await expect(details).toBeVisible();
    }
    await button.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(details).toBeHidden();
  });

  test("theme toggle works", async ({ page }) => {
    await page.goto("/");
    await waitForPageReady(page);

    const themeToggle = page.getByRole("button", { name: TOGGLE_THEME_REGEX });
    const initialIsDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );

    await themeToggle.click();

    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.classList.contains("dark"))
      )
      .not.toBe(initialIsDark);
  });
});
