import { expect, test } from "@playwright/test";

import { enableMotion, projectSlugs, waitForPageReady } from "./fixtures";

test.describe("Project Pages", () => {
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "Full project route coverage stays Chromium-only"
  );
  test.setTimeout(60_000);

  for (const slug of projectSlugs) {
    test(`${slug} loads correctly`, async ({ page }) => {
      await page.goto(`/projects/${slug}`);
      await waitForPageReady(page);
      await expect(page.locator("h1")).toBeVisible({ timeout: 15_000 });

      const url = `https://codedbyben.com/projects/${slug}`;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        url
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        "content",
        url
      );
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        `https://codedbyben.com/projects/${slug}/hero.png`
      );
    });
  }

  test("never hides the project hero while loading", async ({ page }) => {
    await enableMotion(page);
    await page.addInitScript(() => {
      const check = () => {
        const image = document.querySelector('img[alt$=" hero"]');
        if (image?.checkVisibility({ opacityProperty: true }) === false) {
          document.documentElement.dataset.heroHidden = "true";
        }
        requestAnimationFrame(check);
      };
      requestAnimationFrame(check);
    });
    await page.goto("/projects/zucchini");
    await waitForPageReady(page);
    await expect(page.locator("html")).not.toHaveAttribute("data-hero-hidden");
  });

  test("keeps the project hero still with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/projects/zucchini");
    await waitForPageReady(page);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(
        () =>
          document
            .getAnimations()
            .filter(
              (animation) =>
                animation instanceof CSSAnimation &&
                animation.animationName === "rise"
            ).length
      )
    ).toBe(0);
  });

  test("loads the overview video only when visible", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await enableMotion(page);
    await page.goto("/projects/disknee");
    await waitForPageReady(page);
    const video = page.locator(".details-video video");
    await expect(video).not.toBeInViewport();
    await expect(video).not.toHaveAttribute("src", /.+/);
    await video.scrollIntoViewIfNeeded();
    await expect(video).toHaveAttribute("src", "/projects/disknee/video.mp4");
    await expect
      .poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime))
      .toBeGreaterThan(0);
    await video.click();
    await expect(page.getByRole("dialog").locator("video")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("project previews pause on exit and respect reduced motion", async ({
    page,
  }) => {
    await enableMotion(page);
    await page.goto("/");
    await waitForPageReady(page);
    await page.keyboard.press("Escape");
    const card = page.locator(".project-card-item").first();
    const video = card.locator("video");
    await card.hover();
    await expect(video).toHaveJSProperty("paused", false);
    await page.mouse.move(1, 1);
    await expect(video).toHaveJSProperty("paused", true);
    await expect(video).toHaveCSS("opacity", "0");
    await expect(card.locator('img[src*="preview-poster"]')).toHaveCount(0);
    await card.hover();
    await expect(video).toHaveJSProperty("paused", false);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(video).toHaveCount(0);
    await page.mouse.move(1, 1);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
    await expect(video).toHaveCount(0);
    await card.focus();
    await expect(video).toHaveJSProperty("paused", false);
  });
});
