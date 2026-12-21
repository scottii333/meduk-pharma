import { expect, test } from "@playwright/test";

import { ROUTES } from "./routes";

for (const route of ROUTES) {
  test(`${route} has title, description, canonical and lang`, async ({ page }) => {
    await page.goto(route);
    await expect(page).toHaveTitle(/.{10,60}/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,160}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  for (const route of ROUTES) {
    test(`${route} renders its h1 in server HTML`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
    });
  }
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
});
