import CodeSnippet from "@/components/seo/CodeSnippet";
import JsonLd from "@/components/seo/JsonLd";
import { getSeoPageOverride, getSeoSettings } from "@/lib/seo-store";

function isJsonLdData(
  value: unknown,
): value is Record<string, unknown> | Record<string, unknown>[] {
  if (Array.isArray(value)) {
    return value.every(
      (item) => typeof item === "object" && item !== null && !Array.isArray(item),
    );
  }

  return typeof value === "object" && value !== null;
}

function parseJsonLd(value: string) {
  if (!value.trim()) return null;

  try {
    const parsed: unknown = JSON.parse(value);
    return isJsonLdData(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export default async function SeoPageExtras({ path }: { path: string }) {
  const [settings, override] = await Promise.all([
    getSeoSettings(),
    getSeoPageOverride(path),
  ]);

  const ga4Id = settings.ga4MeasurementId.trim();
  const extraJsonLd = parseJsonLd(override?.jsonLd ?? "");

  return (
    <>
      {ga4Id ? (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(ga4Id)});`.replace(
                /<\/script/gi,
                "<\\/script",
              ),
            }}
          />
        </>
      ) : null}

      <CodeSnippet html={settings.headCode} />
      <CodeSnippet html={override?.headCode ?? ""} />
      {extraJsonLd ? <JsonLd data={extraJsonLd} /> : null}
      <CodeSnippet html={settings.bodyCode} />
      <CodeSnippet html={override?.bodyCode ?? ""} />
    </>
  );
}
