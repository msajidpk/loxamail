import { createHash } from "node:crypto";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { prisma } from "@/lib/db";
import {
  pageMetadata,
  formatSeoTitle,
  publicSeoDefaults,
  siteUrl,
  type SeoChangeFrequency,
  type SeoPageDefault,
} from "@/lib/seo";

export type SeoSettingsView = {
  siteName: string;
  defaultDescription: string;
  canonicalUrl: string;
  googleVerification: string;
  bingVerification: string;
  yandexVerification: string;
  ga4MeasurementId: string;
  headCode: string;
  bodyCode: string;
  robotsExtra: string;
};

export type SeoPageOverrideView = {
  path: string;
  title: string;
  description: string;
  canonicalUrl: string;
  indexable: boolean;
  follow: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  jsonLd: string;
  headCode: string;
  bodyCode: string;
  updatedAt: string;
};

export type SitemapEntryView = {
  path: string;
  included: boolean;
  changeFrequency: SeoChangeFrequency;
  priority: number;
  lastModified: string;
  isCustom: boolean;
  defaultChangeFrequency: SeoChangeFrequency;
  defaultPriority: number;
};

export const DEFAULT_SEO_SETTINGS: SeoSettingsView = {
  siteName: site.name,
  defaultDescription: site.description,
  canonicalUrl: siteUrl,
  googleVerification: "",
  bingVerification: "",
  yandexVerification: "",
  ga4MeasurementId: "",
  headCode: "",
  bodyCode: "",
  robotsExtra: "",
};

const RESERVED_META_NAMES = new Set([
  "title",
  "description",
  "robots",
  "canonical",
  "viewport",
]);

function text(value: string | null | undefined) {
  return value ?? "";
}

function normalizeBaseUrl(value: string) {
  return value.trim().replace(/\/+$/, "") || siteUrl;
}

function absoluteUrl(baseUrl: string, path: string) {
  return path === "/" ? normalizeBaseUrl(baseUrl) : `${normalizeBaseUrl(baseUrl)}${path}`;
}

function hashPath(path: string) {
  return createHash("sha256").update(path).digest("hex").slice(0, 36);
}

function parseMetaTags(html: string | null | undefined) {
  const result: Record<string, string | string[]> = {};
  if (!html) return result;

  const tagPattern = /<meta\s+([^>]+)\/?>/gi;
  const attributePattern = /([a-zA-Z-]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g;

  for (const tag of html.matchAll(tagPattern)) {
    const attributes: Record<string, string> = {};

    for (const match of tag[1].matchAll(attributePattern)) {
      attributes[match[1].toLowerCase()] = match[3] ?? match[4] ?? match[5] ?? "";
    }

    const name = attributes.name || attributes.property || attributes.httpequiv;
    const content = attributes.content;

    if (!name || content === undefined) continue;
    if (name.startsWith("og:") || name.startsWith("twitter:")) continue;
    if (RESERVED_META_NAMES.has(name.toLowerCase())) continue;

    const existing = result[name];
    result[name] = existing
      ? Array.isArray(existing)
        ? [...existing, content]
        : [existing, content]
      : content;
  }

  return result;
}

function parseRobotsExtra(value: string | null | undefined) {
  const allow: string[] = [];
  const disallow: string[] = [];
  const other: Record<string, string | string[]> = {};

  for (const rawLine of text(value).split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const separator = line.indexOf(":");
    if (separator === -1) continue;

    const directive = line.slice(0, separator).trim().toLowerCase();
    const content = line.slice(separator + 1).trim();
    if (!content) continue;

    if (directive === "allow") allow.push(content);
    else if (directive === "disallow") disallow.push(content);
    else other[directive] = content;
  }

  return { allow, disallow, other };
}

export async function getSeoSettings(): Promise<SeoSettingsView> {
  try {
    const row = await prisma.seoSettings.findUnique({
      where: { id: "default" },
    });

    if (!row) return DEFAULT_SEO_SETTINGS;

    return {
      siteName: row.siteName || site.name,
      defaultDescription: row.defaultDescription || site.description,
      canonicalUrl: row.canonicalUrl || siteUrl,
      googleVerification: text(row.googleVerification),
      bingVerification: text(row.bingVerification),
      yandexVerification: text(row.yandexVerification),
      ga4MeasurementId: text(row.ga4MeasurementId),
      headCode: text(row.headCode),
      bodyCode: text(row.bodyCode),
      robotsExtra: text(row.robotsExtra),
    };
  } catch {
    return DEFAULT_SEO_SETTINGS;
  }
}

export async function getSeoPageOverride(
  path: string,
): Promise<SeoPageOverrideView | null> {
  try {
    const row = await prisma.seoPage.findUnique({ where: { path } });
    if (!row) return null;

    return {
      path: row.path,
      title: text(row.title),
      description: text(row.description),
      canonicalUrl: text(row.canonicalUrl),
      indexable: row.indexable,
      follow: row.follow,
      ogTitle: text(row.ogTitle),
      ogDescription: text(row.ogDescription),
      ogImage: text(row.ogImage),
      jsonLd: text(row.jsonLd),
      headCode: text(row.headCode),
      bodyCode: text(row.bodyCode),
      updatedAt: row.updatedAt.toISOString(),
    };
  } catch {
    return null;
  }
}

export async function getSeoPageOverrides(): Promise<SeoPageOverrideView[]> {
  try {
    const rows = await prisma.seoPage.findMany({ orderBy: { path: "asc" } });

    return rows.map((row) => ({
      path: row.path,
      title: text(row.title),
      description: text(row.description),
      canonicalUrl: text(row.canonicalUrl),
      indexable: row.indexable,
      follow: row.follow,
      ogTitle: text(row.ogTitle),
      ogDescription: text(row.ogDescription),
      ogImage: text(row.ogImage),
      jsonLd: text(row.jsonLd),
      headCode: text(row.headCode),
      bodyCode: text(row.bodyCode),
      updatedAt: row.updatedAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function managedPathMetadata(path: string): Promise<Metadata> {
  const defaults = publicSeoDefaults.find((entry) => entry.path === path);
  return defaults ? managedPageMetadata(defaults) : {};
}

export async function managedPageMetadata(
  defaults: SeoPageDefault,
): Promise<Metadata> {
  const [settings, override] = await Promise.all([
    getSeoSettings(),
    getSeoPageOverride(defaults.path),
  ]);

  const title = override?.title || defaults.title;
  const description = override?.description || defaults.description;
  const siteName = settings.siteName || site.name;
  const base = pageMetadata({ title, description, path: defaults.path, siteName });
  const canonical =
    override?.canonicalUrl || absoluteUrl(settings.canonicalUrl, defaults.path);
  const ogTitle = override?.ogTitle || title;
  const ogDescription = override?.ogDescription || description;
  const customMeta = {
    ...parseMetaTags(settings.headCode),
    ...parseMetaTags(override?.headCode),
  };

  return {
    ...base,
    alternates: {
      canonical,
      types: {
        "text/markdown":
          defaults.path === "/" ? "/index.md" : `${defaults.path}/index.md`,
      },
    },
    openGraph: {
      ...base.openGraph,
      url: canonical,
      siteName,
      title: formatSeoTitle(ogTitle, defaults.path, siteName),
      description: ogDescription,
      images: override?.ogImage ? [{ url: override.ogImage }] : undefined,
    },
    twitter: {
      ...base.twitter,
      title: formatSeoTitle(ogTitle, defaults.path, siteName),
      description: ogDescription,
    },
    robots: {
      index: override?.indexable ?? true,
      follow: override?.follow ?? true,
      googleBot: {
        index: override?.indexable ?? true,
        follow: override?.follow ?? true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: settings.googleVerification || undefined,
      yandex: settings.yandexVerification || undefined,
      other: settings.bingVerification
        ? { "msvalidate.01": settings.bingVerification }
        : undefined,
    },
    other: Object.keys(customMeta).length > 0 ? customMeta : undefined,
  };
}

export async function getSitemapViewEntries(): Promise<SitemapEntryView[]> {
  const defaults = publicSeoDefaults.map((entry) => ({
    ...entry,
    isCustom: false,
  }));

  try {
    const rows = await prisma.sitemapEntry.findMany();
    const rowByPath = new Map(rows.map((row) => [row.path, row]));
    const merged = defaults.map((entry) => {
      const row = rowByPath.get(entry.path);
      rowByPath.delete(entry.path);

      return {
        path: entry.path,
        included: row?.included ?? true,
        changeFrequency: (row?.changeFrequency?.toLowerCase() ||
          entry.changeFrequency) as SeoChangeFrequency,
        priority: row ? Number(row.priority) : entry.priority,
        lastModified: row?.lastModified
          ? row.lastModified.toISOString()
          : new Date().toISOString(),
        isCustom: false,
        defaultChangeFrequency: entry.changeFrequency,
        defaultPriority: entry.priority,
      };
    });

    for (const row of rows) {
      if (!rowByPath.has(row.path)) continue;

      merged.push({
        path: row.path,
        included: row.included,
        changeFrequency: row.changeFrequency.toLowerCase() as SeoChangeFrequency,
        priority: Number(row.priority),
        lastModified: row.lastModified
          ? row.lastModified.toISOString()
          : new Date().toISOString(),
        isCustom: row.isCustom,
        defaultChangeFrequency: row.changeFrequency.toLowerCase() as SeoChangeFrequency,
        defaultPriority: Number(row.priority),
      });
    }

    return merged;
  } catch {
    return defaults.map((entry) => ({
      ...entry,
      included: true,
      lastModified: new Date().toISOString(),
      defaultChangeFrequency: entry.changeFrequency,
      defaultPriority: entry.priority,
    }));
  }
}

export async function getSitemap() {
  const [entries, settings] = await Promise.all([
    getSitemapViewEntries(),
    getSeoSettings(),
  ]);

  return entries
    .filter((entry) => entry.included)
    .map((entry) => ({
      url: absoluteUrl(settings.canonicalUrl, entry.path),
      lastModified: new Date(entry.lastModified),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    }));
}

export async function getRobotsDirectives() {
  const settings = await getSeoSettings();
  const extra = parseRobotsExtra(settings.robotsExtra);

  return {
    sitemap: `${normalizeBaseUrl(settings.canonicalUrl)}/sitemap.xml`,
    allow: extra.allow,
    disallow: extra.disallow,
    other: extra.other,
  };
}

export async function recordSeoAudit(
  userId: string | undefined,
  action: string,
  targetKind: string,
  targetPath: string,
) {
  if (!userId) return;

  const targetId = targetPath === "default" ? "default" : hashPath(targetPath);

  await prisma.auditEvent.create({
    data: {
      actorType: "USER",
      actorUserId: userId,
      targetKind,
      targetId,
      action,
    },
  });
}
