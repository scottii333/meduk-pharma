import { expect, test } from "@playwright/test";

import { ROUTES } from "./routes";

const WIDTHS = [320, 375, 414, 768, 1024, 1280, 1440, 1920];
const MIN_TAP_TARGET = 44;
// iOS Safari zooms the page into any field whose text is smaller than this when it is tapped.
const MIN_FIELD_TEXT = 16;

for (const route of ROUTES) {
  test(`${route} has no horizontal scroll from 320px up`, async ({ page }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test(`${route} tap targets are at least 44px at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(route);
    const tooSmall = await page.evaluate((min) => {
      const targets = document.querySelectorAll<HTMLElement>(
        "a[href], button, input, select, textarea, [role='button']",
      );
      return (
        [...targets]
          .filter((el) => el.offsetParent !== null && !el.classList.contains("sr-only"))
          .map((el) => ({ el, box: el.getBoundingClientRect() }))
          // 1px elements are visually hidden on purpose (the select's hidden form input), never tapped.
          .filter(
            ({ box }) => (box.width > 1 || box.height > 1) && (box.width < min || box.height < min),
          )
          .map(({ el, box }) => `${el.outerHTML.slice(0, 80)} (${box.width}x${box.height})`)
      );
    }, MIN_TAP_TARGET);
    expect(tooSmall).toEqual([]);
  });

  test(`${route} form fields never trigger iOS focus zoom`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(route);
    // Scrolling to the form lets its reveal finish before the fields are measured.
    await page.locator("#contact-form").scrollIntoViewIfNeeded();
    const tooSmall = await page.evaluate((min) => {
      const fields = document.querySelectorAll<HTMLElement>(
        "input:not([type='hidden']), textarea, select",
      );
      return [...fields]
        .map((el) => ({ el, size: parseFloat(getComputedStyle(el).fontSize) }))
        .filter(({ size }) => size < min)
        .map(({ el, size }) => `${el.outerHTML.slice(0, 80)} (${size}px)`);
    }, MIN_FIELD_TEXT);
    expect(tooSmall).toEqual([]);
  });
}
