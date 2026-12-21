import { describe, expect, it } from "vitest";

import { GROUP, SITE } from "@/content/site";

import { organizationJsonLd, toJsonLdScript, websiteJsonLd } from "./organization";

describe("JSON-LD", () => {
  it("names the organization and its parent group from the content files", () => {
    expect(organizationJsonLd()).toMatchObject({
      name: SITE.name,
      parentOrganization: { name: GROUP.name, url: GROUP.url },
    });
  });

  it("ties the website to the organization", () => {
    expect(websiteJsonLd()).toMatchObject({ publisher: { "@id": `${SITE.url}/#organization` } });
  });

  it("escapes < so data cannot close the script tag", () => {
    expect(toJsonLdScript({ text: "</script>" })).not.toContain("<");
  });
});
