import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";

export const metadata = { title: "Terms — LoxaMail" };

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-white">
          <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8 lg:py-28">
            <SectionHeading eyebrow="Legal" title="Terms of Service" />
            <div className="mt-10 space-y-6 text-base leading-7 text-slate-600">
              <p>
                These terms govern the use of LoxaMail services, including
                Microsoft 365 deployment, migration, security configuration and
                managed support.
              </p>
              <p>
                Full terms will be published here before general availability.
                Questions: hello@loxamail.com.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
