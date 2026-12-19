import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";

import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/privacy");
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/privacy" />
      <main>
        <section className="bg-white">
          <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 lg:py-28">
            <SectionHeading eyebrow="Legal" title="Privacy Policy" />
            <div className="mt-10 space-y-6 text-base leading-7 text-slate-600">
              <p>
                LoxaMail collects only the information needed to operate the
                service: account details, billing information and support
                correspondence.
              </p>
              <p>
                We do not sell personal data. Customer email content is processed
                only to provide the managed Microsoft 365 services you have
                engaged us for.
              </p>
              <p>
                Full policy text will be published here before general
                availability. Questions: hello@loxamail.com.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
