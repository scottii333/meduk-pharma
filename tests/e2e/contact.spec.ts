import { expect, test } from "@playwright/test";

test("a long interest choice stays inside the contact form", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });

  await page.getByRole("combobox", { name: "I am interested in" }).click();
  await page.getByRole("option", { name: "Pharmaceutical Distribution" }).click();

  const overflow = await page
    .locator("#contact-form form")
    .evaluate((form) => form.scrollWidth - form.clientWidth);
  expect(overflow).toBe(0);
});
