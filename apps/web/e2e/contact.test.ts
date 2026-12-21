import { expect, test } from "@playwright/test";

import { waitForPageReady } from "./fixtures";

test("offers email and a copy button", async ({ page }) => {
  await page.goto("/");
  await waitForPageReady(page);
  const contact = page.locator("#contact");
  const email = "youcanfindbenjamin@gmail.com";
  await expect(contact.getByRole("link", { name: email })).toHaveAttribute(
    "href",
    `mailto:${email}`
  );
  await expect(
    contact.getByRole("button", { name: "Copy email address" })
  ).toBeVisible();
});
