import type { Page } from "@playwright/test";

// All project slugs to test
export const projectSlugs = [
  "disknee",
  "twinAI",
  "zucchini",
  "chip",
  "worldquant",
  "birds-of-a-feather",
] as const;

// Wait for page to be fully loaded
export const waitForPageReady = async (page: Page) => {
  await page.waitForLoadState("networkidle");
};

export const enableMotion = async (page: Page) => {
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      deviceMemory: { configurable: true, value: 8 },
      hardwareConcurrency: { configurable: true, value: 8 },
    });
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
};
