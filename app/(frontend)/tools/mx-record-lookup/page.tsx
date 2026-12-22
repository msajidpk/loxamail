import EmailResourcePage from "@/components/marketing/EmailResourcePage";
import { MxLookup } from "@/components/marketing/EmailResourceTools";
import { managedPathMetadata } from "@/lib/seo-store";

const path = "/tools/mx-record-lookup";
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
      <MxLookup />
    </EmailResourcePage>
  );
}
