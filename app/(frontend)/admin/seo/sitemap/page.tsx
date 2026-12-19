import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import SeoSitemapClient from "@/components/admin/seo/SeoSitemapClient";
import { privateMetadata } from "@/lib/seo";
import { getSitemapViewEntries } from "@/lib/seo-store";

export const metadata = privateMetadata("Sitemap Settings", "/admin/seo/sitemap");

export default async function SeoSitemapPage() {
  const entries = await getSitemapViewEntries();

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Search and AI visibility"
        title="Sitemap settings"
        description="Choose which public URLs appear in /sitemap.xml and control priority, frequency and last modified."
      >
        <Link
          href="/admin/seo/pages"
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300"
        >
          Page SEO
        </Link>
      </PageHeader>
      <SeoSitemapClient entries={entries} />
    </div>
  );
}
