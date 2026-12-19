import type { MetadataRoute } from "next";
import { getRobotsDirectives } from "@/lib/seo-store";

const privatePaths = [
  "/api/",
  "/admin/",
  "/portal/",
  "/login",
  "/no-access",
  "/domains/register",
];

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "Amazonbot",
  "CCBot",
  "cohere-ai",
  "Meta-ExternalAgent",
];

function unique(values: string[]) {
  return Array.from(new Set(values));
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const directives = await getRobotsDirectives();
  const allow = unique(["/", ...directives.allow]);
  const disallow = unique([...privatePaths, ...directives.disallow]);

  return {
    rules: [
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow,
        disallow,
      })),
      {
        userAgent: "*",
        allow,
        disallow,
        other: directives.other,
      },
    ],
    sitemap: directives.sitemap,
  };
}
