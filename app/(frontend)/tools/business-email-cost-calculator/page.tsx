import EmailResourcePage from "@/components/marketing/EmailResourcePage";
import { EmailCostCalculator } from "@/components/marketing/EmailResourceTools";
import { managedPathMetadata } from "@/lib/seo-store";

const path = "/tools/business-email-cost-calculator";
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
      <EmailCostCalculator />
    </EmailResourcePage>
  );
}
