import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Footer from "@/components/marketing/Footer";
import Header from "@/components/marketing/Header";
import RegistrantCheckout from "@/components/domains/RegistrantCheckout";

import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata(
  "Complete Domain Registration",
  "/domains/register",
);

export default async function DomainRegisterPage() {
  const session = await auth();

  // Checkout is gated: the registration endpoint charges the ResellerClub
  // account, so it only ever runs for a signed-in, active account.
  if (!session?.user?.id || session.user.status !== "ACTIVE") {
    redirect(`/login?callbackUrl=${encodeURIComponent("/domains/register")}`);
  }

  const accountName = session.user.memberships?.[0]?.displayName ?? null;

  return (
    <>
      <Header />
      <main className="relative overflow-hidden bg-[#f7f9fc]">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
          <RegistrantCheckout accountEmail={session.user.email ?? ""} accountName={accountName} />
        </div>
      </main>
      <Footer />
    </>
  );
}
