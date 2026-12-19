import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import SeoPagesClient from "@/components/admin/seo/SeoPagesClient";
import { privateMetadata, publicSeoDefaults } from "@/lib/seo";
import { getSeoPageOverrides } from "@/lib/seo-store";

export const metadata = privateMetadata("Page SEO", "/admin/seo/pages");

export default async function SeoPagesPage() {
  const overrides = await getSeoPageOverrides();
  const overrideByPath = new Map(overrides.map((item) => [item.path, item]));
  const pages = publicSeoDefaults.map((page) => ({
    ...page,
    override: overrideByPath.get(page.path) ?? null,
  }));

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Search and AI visibility"
        title="Page SEO"
        description="Edit title, description, canonical, social and code snippets for each public page."
      >
        <Link
          href="/admin/seo/sitemap"
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300"
        >
          Sitemap settings
        </Link>
      </PageHeader>
      <SeoPagesClient pages={pages} />
    </div>
  );
}
