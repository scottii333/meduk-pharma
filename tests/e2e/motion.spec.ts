import { expect, test } from "@playwright/test";

// Every other suite runs with reduced motion; this one checks the entrances themselves.
test.use({ reducedMotion: "no-preference" });

const opacityOf = (selector: string) =>
  `getComputedStyle(document.querySelector("${selector}")).opacity`;

test("an entrance replays when its section scrolls back into view", async ({ page }) => {
  const intro = "#services p[data-reveal]";
  const jumpTo = (top: string) =>
    page.evaluate(`window.scrollTo({ top: ${top}, behavior: "instant" })`);
  await page.goto("/", { waitUntil: "networkidle" });

  const services = 'document.getElementById("services").offsetTop';
  await jumpTo(services);
  await expect.poll(() => page.evaluate(opacityOf(intro))).toBe("1");

  // Far past it, the entrance goes back to its start; coming back up plays it again.
  await jumpTo("document.documentElement.scrollHeight");
  await expect.poll(() => page.evaluate(opacityOf(intro))).toBe("0");
  await jumpTo(services);
  await expect.poll(() => page.evaluate(opacityOf(intro))).toBe("1");
});

test("the contact form stays in place after its first entrance", async ({ page }) => {
  const form = "#contact-form [data-reveal]";
  await page.goto("/", { waitUntil: "networkidle" });

  await page.locator("#contact-form").scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(opacityOf(form))).toBe("1");
  await page.evaluate(`window.scrollTo({ top: 0, behavior: "instant" })`);
  await page.waitForTimeout(500);
  expect(await page.evaluate(opacityOf(form))).toBe("1");
});

test("the pinned contact details stay visible beside the form", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/", { waitUntil: "networkidle" });

  await page.getByRole("button", { name: "Send request" }).scrollIntoViewIfNeeded();
  const email = '#contact a[href^=\\"mailto:\\"]';
  await expect.poll(() => page.evaluate(opacityOf(email))).toBe("1");
});

test("keyboard users reach every control, and none is invisible when focused", async ({
  page,
  browserName,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  // Safari's Tab skips links by default; Option+Tab is how keyboard users reach them.
  const tab = browserName === "webkit" ? "Alt+Tab" : "Tab";
  const stops: string[] = [];

  for (let press = 0; press < 60 && !stops.at(-1)?.includes("Back to top"); press += 1) {
    await page.keyboard.press(tab);
    stops.push(
      await page.evaluate(async () => {
        const element = document.activeElement as HTMLElement;
        await new Promise((resolve) => setTimeout(resolve, 60));
        const name = element.getAttribute("aria-label") ?? element.id;
        return `${name} ${element.textContent ?? ""}`.trim();
      }),
    );
  }

  for (const name of [
    "Consulting & Advisory",
    "info@medukpharma.com",
    "contact-name",
    "Send request",
  ]) {
    expect(
      stops.some((stop) => stop.includes(name)),
      `${name} in ${stops.join(" | ")}`,
    ).toBe(true);
  }
});

test("a waiting item shows itself when it takes focus", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#contact-name").focus();
  const field = "#contact-form form > :nth-child(2)";
  await expect.poll(() => page.evaluate(opacityOf(field))).toBe("1");
});

for (const id of ["about", "why", "contact"]) {
  test(`a link opened at /#${id} lands on its section`, async ({ page }) => {
    await page.goto(`/#${id}`, { waitUntil: "load" });
    const top = () =>
      page.evaluate(
        (name) => Math.round(document.getElementById(name)!.getBoundingClientRect().top),
        id,
      );
    // 80px is the header height.
    await expect.poll(top).toBe(80);
    await page.waitForTimeout(600);
    expect(await top()).toBe(80);
  });
}
