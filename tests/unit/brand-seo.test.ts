import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { site } from "@/content/site";
import {
  homeTitle,
  brandIcons,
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

  it("describes real service pages under the organization catalog", () => {
    const catalog = organizationJsonLd.hasOfferCatalog;
    const knownPaths = new Set(publicSeoDefaults.map((entry) => entry.path));
    expect(catalog["@type"]).toBe("OfferCatalog");
    expect(catalog.itemListElement).toHaveLength(11);
    for (const offer of catalog.itemListElement) {
      expect(offer["@type"]).toBe("Offer");
      expect(offer.itemOffered["@type"]).toBe("Service");
      expect(offer.itemOffered.provider["@id"]).toBe(organizationJsonLd["@id"]);
      expect(knownPaths.has(new URL(offer.url).pathname)).toBe(true);
      expect(offer).not.toHaveProperty("price");
      expect(offer.itemOffered).not.toHaveProperty("aggregateRating");
    }
  });

  it("references all free email resources from the public AI index", () => {
    const index = readFileSync("public/llms.txt", "utf8");
    for (const path of [
      "/tools/email-security-checker",
      "/tools/spf-record-generator",
      "/tools/dmarc-record-generator",
      "/tools/mx-record-lookup",
      "/tools/business-email-cost-calculator",
      "/guides/microsoft-365-migration",
    ]) {
      expect(index).toContain(`https://loxamail.com${path})`);
    }
    expect(index).toContain("https://loxamail.com/llms-full.txt");
  });

  it("ships the declared browser and Apple icons at the expected dimensions", () => {
    expect(brandIcons).toEqual({
      icon: [
        { url: "/favicon.ico", type: "image/x-icon" },
        { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    });
    for (const [file, expected] of [["favicon-96.png", 96], ["apple-touch-icon.png", 180]] as const) {
      const png = readFileSync(`public/${file}`);
      expect(png.subarray(1, 4).toString()).toBe("PNG");
      expect(png.readUInt32BE(16)).toBe(expected);
      expect(png.readUInt32BE(20)).toBe(expected);
    }
    const ico = readFileSync("public/favicon.ico");
    expect(ico.readUInt16LE(2)).toBe(1);
    expect(ico.readUInt16LE(4)).toBe(3);
    expect(existsSync("public/brand/loxamail-monogram.webp")).toBe(true);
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
