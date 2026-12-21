import type { Organization, WebSite, WithContext } from "schema-dts";

import { CONTACT, GROUP, SITE } from "@/content/site";

/** Organization JSON-LD built from `src/content/`, so search and AI engines read the same facts as the page. */
export function organizationJsonLd(): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/icon.svg`,
    image: `${SITE.url}/opengraph-image`,
    description: SITE.description,
    slogan: SITE.tagline,
    email: CONTACT.email,
    address: { "@type": "PostalAddress", addressCountry: CONTACT.countryCode },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: CONTACT.email,
    },
    parentOrganization: { "@type": "Organization", name: GROUP.name, url: GROUP.url },
  };
}

/** WebSite JSON-LD: names the site and ties it to the organization that publishes it. */
export function websiteJsonLd(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/** Serialises JSON-LD for a script tag, escaping `<` so the data can never close the tag. */
export function toJsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
