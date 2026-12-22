import EmailResourcePage from "@/components/marketing/EmailResourcePage";
import { RecordGenerator } from "@/components/marketing/EmailResourceTools";
import { managedPathMetadata } from "@/lib/seo-store";

const path = "/tools/dmarc-record-generator";
export async function generateMetadata() {
  const metadata = await managedPathMetadata(path);
  // These resources have HTML pages only.
  return {
    ...metadata,
    alternates: { canonical: metadata.alternates?.canonical },
  };
}

export default function Page() {
  return (
    <EmailResourcePage path={path}>
      <RecordGenerator kind="dmarc" />
    </EmailResourcePage>
  );
}
