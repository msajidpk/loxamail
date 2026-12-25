import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { site } from "@/content/site";
import {
  homeTitle,
  homeDescription,
  organizationJsonLd,
  pageMetadata,
  publicSeoDefaults,
  websiteJsonLd,
} from "@/lib/seo";

describe("LoxaMail brand SEO", () => {
  it("uses one canonical brand and homepage site identity", () => {
    expect(websiteJsonLd.name).toBe(site.name);
    expect(websiteJsonLd.alternateName).toBe("Loxa Mail");
    expect(websiteJsonLd.url).toBe("https://loxamail.com/");
    expect(websiteJsonLd.publisher["@id"]).toBe(organizationJsonLd["@id"]);
    expect(organizationJsonLd.parentOrganization.name).toBe("ONLYZER");
  });

  it("uses verified public contact details and avoids self-serving ratings", () => {
    expect(organizationJsonLd["@type"]).toBe("LocalBusiness");
    expect(organizationJsonLd.address.streetAddress).toBe(site.officeAddress);
    expect(organizationJsonLd.telephone).toBe(site.telephone);
    expect(organizationJsonLd.sameAs).toContain(site.facebookUrl);
    expect(organizationJsonLd).not.toHaveProperty("aggregateRating");
    expect(existsSync("public/brand/loxamail-logo.webp")).toBe(true);
  });

  it("puts the brand first on the homepage and preserves service title format", () => {
    const metadata = pageMetadata({ title: homeTitle, description: homeDescription, path: "/" });
    expect(metadata.title).toBe(`LoxaMail | ${homeTitle}`);
    expect(metadata.openGraph?.siteName).toBe(site.name);
    expect(metadata.openGraph?.title).toBe(metadata.title);
    expect(metadata.alternates?.canonical).toBe("/");
    expect(publicSeoDefaults.find((entry) => entry.path === "/")?.title).toBe(homeTitle);
    expect(pageMetadata({ title: "Business Email", description: "Email services", path: "/business-email" }).title).toBe("Business Email | LoxaMail");
  });
});
