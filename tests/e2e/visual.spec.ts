import { expect, test } from "@playwright/test";

import { ROUTES } from "./routes";

// Baselines are stored per device and OS; update them only after an intended design change.
test.use({ reducedMotion: "reduce" });

const toName = (route: string) => (route === "/" ? "home" : route.slice(1).replaceAll("/", "-"));

for (const route of ROUTES) {
  test(`${route} matches its visual baseline @visual`, async ({ page }) => {
    await page.goto(route, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${toName(route)}.png`, { fullPage: true });
  });
}
