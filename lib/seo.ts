import type { Metadata } from "next";
import { emailResources } from "@/content/email-resources";
import { site } from "@/content/site";
import { services, type Service } from "@/content/services";

export const siteUrl = "https://loxamail.com";
export const homeTitle = "Web Hosting, Domains, Business Email & Microsoft 365";
export const homeDescription = "LoxaMail, a brand of ONLYZER in Lahore, provides Microsoft 365, professional business email, email migration, security, domain registration and web hosting.";

export const brandIcons: NonNullable<Metadata["icons"]> = {
  icon: [
    { url: "/favicon.ico", type: "image/x-icon" },
    { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
  ],
  apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
};

export function formatSeoTitle(title: string, path: string, siteName = site.name) {
  return path === "/" ? `${siteName} | ${title}` : `${title} | ${siteName}`;
}

type PageSeo = {
  title: string;
  description: string;
  path: string;
  siteName?: string;
};

export type SeoChangeFrequency =
  "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

export type SeoPageDefault = {
  path: string;
  title: string;
  description: string;
  changeFrequency: SeoChangeFrequency;
  priority: number;
};

type FaqItem = {
  q: string;
  a: string;
};

function markdownPath(path: string) {
  return path === "/" ? "/index.md" : `${path}/index.md`;
}

export function pageMetadata({
  title,
  description,
  path,
  siteName = site.name,
}: PageSeo): Metadata {
  const fullTitle = formatSeoTitle(title, path, siteName);

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
      types: { "text/markdown": markdownPath(path) },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName,
      title: fullTitle,
      description,
      locale: "en_PK",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function privateMetadata(title: string, path: string): Metadata {
  return {
    title: `${title} | ${site.name}`,
    alternates: { canonical: path },
    robots: { index: false, follow: false },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: site.name,
  alternateName: site.alternateName,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/brand/loxamail-logo.webp`,
  sameAs: [site.facebookUrl, site.mapsUrl],
  hasMap: site.mapsUrl,
  description: site.description,
  parentOrganization: {
    "@type": "Organization",
    name: site.company,
  },
  email: site.contactEmail,
  telephone: site.telephone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.officeAddress,
    postalCode: site.postalCode,
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:30",
    closes: "18:00",
  },
  areaServed: {
    "@type": "Country",
    name: "Pakistan",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: site.telephone,
      email: site.contactEmail,
      availableLanguage: "en",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "LoxaMail services",
    itemListElement: [
      { name: "Domain registration", path: "/domains" },
      { name: "Domain transfer", path: "/domain-transfer" },
      { name: "Web hosting", path: "/web-hosting" },
      { name: "Shared hosting", path: "/shared-hosting" },
      { name: "Managed cloud servers", path: "/managed-cloud" },
      { name: "Business email", path: "/business-email" },
      { name: "Microsoft 365", path: "/microsoft-365" },
      { name: "Email migration", path: "/migration" },
      { name: "Email security", path: "/security" },
      { name: "Managed support", path: "/support" },
      { name: "AI and app services", path: "/ai-apps-services" },
    ].map(({ name, path }) => ({
      "@type": "Offer",
      url: `${siteUrl}${path}`,
      itemOffered: {
        "@type": "Service",
        name,
        url: `${siteUrl}${path}`,
        provider: { "@id": `${siteUrl}/#organization` },
      },
    })),
  },
  knowsAbout: [
    "Domain registration",
    "Domain transfer",
    "WHOIS lookup",
    "Web hosting",
    "Shared hosting",
    "Business email",
    "Microsoft 365",
    "Managed cloud",
    "AWS",
    "Google Cloud",
    "AI applications",
    "Website development",
    "SEO",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: site.name,
  alternateName: site.alternateName,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#organization` },
};

export function servicePath(service: Service) {
  return service.slug === "business-email"
    ? `/services/${service.slug}`
    : `/${service.slug}`;
}

export const publicSeoDefaults: SeoPageDefault[] = [
  ...emailResources.map(({ path, title, description }): SeoPageDefault => ({
    path,
    title,
    description,
    changeFrequency: "monthly",
    priority: 0.7,
  })),
  {
    path: "/",
    title: homeTitle,
    description: homeDescription,
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/about",
    title: "About Us",
    description:
      "LoxaMail is a brand of ONLYZER in Lahore, providing domains, website hosting, business email, Microsoft 365 and managed cloud services.",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/contact",
    title: "Contact Us",
    description:
      "Call the 24/7 helpline, email hello@loxamail.com or open a support ticket. LoxaMail is based in Johar Town, Lahore.",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/domains",
    title: "Domain Registration & Transfer",
    description:
      "Search and register domains from 343 extensions with DNS management, transfer locks and renewal reminders, priced in rupees or dollars.",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/domain-transfer",
    title: "Transfer Your Domain",
    description:
      "Review domain transfer eligibility, authorization codes, DNS continuity and the applicable transfer cost with LoxaMail.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/domain-pricing",
    title: "Domain Pricing",
    description:
      "Compare registration, renewal and transfer prices across extensions, in rupees or dollars, with first-year discounts shown plainly.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/tools/email-security-checker",
    title: "Free Email Security Checker – MX, SPF, DKIM & DMARC",
    description:
      "Check your domain's public MX, SPF, DKIM and DMARC records for free. Find common business email DNS configuration issues with LoxaMail.",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/whois",
    title: "WHOIS Lookup",
    description:
      "Look up the public WHOIS record for any domain: registrar, registration and expiry dates, nameservers and lock status.",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/web-hosting",
    title: "Web Hosting",
    description:
      "Compare website hosting plans for storage, traffic, mailboxes and migration needs. Review published annual prices and contact LoxaMail in Lahore.",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/shared-hosting",
    title: "Shared Hosting",
    description:
      "Choose shared hosting for a small website, portfolio or blog. Compare storage, mailbox limits, SSL and migration options.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/business-email",
    title: "Business Email",
    description:
      "Compare professional business email mailbox plans, Microsoft 365, migration and domain authentication options for your organization.",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/managed-cloud",
    title: "Managed Cloud Servers",
    description:
      "Compare managed cloud servers on LoxaMail Cloud, AWS and Google Cloud by region, resources, backup requirements and administration.",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/ai-apps-services",
    title: "AI & App Services",
    description:
      "Explore AI application hosting, self-hosted software and automation with deployment and maintenance support from LoxaMail.",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How LoxaMail handles account details, billing information and support correspondence. Questions: hello@loxamail.com.",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/terms",
    title: "Terms of Service",
    description:
      "Terms governing the use of LoxaMail services, including Microsoft 365 deployment, migration, security configuration and managed support.",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  ...services.map<SeoPageDefault>((service) => ({
    path: servicePath(service),
    title: `${service.navLabel} Services`,
    description: service.description,
    changeFrequency: "monthly",
    priority: 0.8,
  })),
];

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${servicePath(service)}#service`,
    name: service.navLabel,
    description: service.description,
    serviceType: service.eyebrow,
    url: `${siteUrl}${servicePath(service)}`,
    provider: { "@id": `${siteUrl}/#organization` },
  };
}

export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
