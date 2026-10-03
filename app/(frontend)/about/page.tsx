import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import CtaBanner from "@/components/marketing/CtaBanner";

export const metadata = { title: "About — LoxaMail" };

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[#f7f9fc]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="About"
              title="A product of ONLYZER."
              lead="LoxaMail exists for businesses that want professional Microsoft 365 email without becoming their own IT department."
            />
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10">
            <p className="text-lg leading-8 text-slate-600">
              We deploy, migrate, secure and manage Microsoft 365 for small and
              growing businesses. From the first domain decision to daily
              support, one team handles the technical work around your email.
            </p>
            <p className="text-lg leading-8 text-slate-600">
              LoxaMail is built and operated by ONLYZER, focused on practical,
              properly configured business infrastructure.
            </p>
          </div>
        </section>

        <CtaBanner
          eyebrow="Get started"
          title="Ready to hand off your email?"
          body="Tell us what you use today and we'll plan the move."
          ctaLabel="Contact us"
          ctaHref="/contact"
        />
      </main>
      <Footer />
    </>
  );
}
