import { expect, test } from "@playwright/test";

import { ROUTES } from "./routes";

for (const route of ROUTES) {
  test(`${route} loads with no console errors, page errors or failed requests`, async ({
    page,
  }) => {
    const problems: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") problems.push(`console: ${msg.text()}`);
    });
    page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`);
    });

    await page.goto(route, { waitUntil: "networkidle" });
    expect(problems).toEqual([]);
  });
}
