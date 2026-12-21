import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ValuesSection } from "@/components/sections/values-section";
import { WhySection } from "@/components/sections/why-section";
import { organizationJsonLd, toJsonLdScript, websiteJsonLd } from "@/lib/seo/organization";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLdScript([organizationJsonLd(), websiteJsonLd()]),
        }}
      />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhySection />
      <ValuesSection />
      <ContactSection />
    </main>
  );
}
