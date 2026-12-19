import PageHeader from "@/components/ui/PageHeader";
import SeoSettingsClient from "@/components/admin/seo/SeoSettingsClient";
import { privateMetadata } from "@/lib/seo";
import { getSeoSettings } from "@/lib/seo-store";

export const metadata = privateMetadata("SEO Settings", "/admin/seo");

export default async function SeoSettingsPage() {
  const settings = await getSeoSettings();

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow="Search and AI visibility"
        title="SEO settings"
        description="Control site-wide metadata, verification codes, tracking snippets and robots rules."
      />
      <SeoSettingsClient settings={settings} />
    </div>
  );
}
