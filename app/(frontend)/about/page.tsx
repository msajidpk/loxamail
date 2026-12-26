import Link from "next/link";
import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import CtaBanner from "@/components/marketing/CtaBanner";
import { Check, MapPin, Phone, Mail } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/about");
}

const quickFacts = ["Lahore, Pakistan", "Invoices in rupees", "24/7 support"];

const startedServices = [
  "Web hosting",
  "Domain registration",
  "Business email",
  "Managed cloud",
  "AI & automation",
  "Website development",
];

const stats = [
  { value: "PKR", label: "Local billing currency" },
  { value: "365", label: "Microsoft 365 services" },
  { value: "24/7", label: "Support, by phone and by ticket, every day of the year" },
  { value: "99.9%", label: "Uptime commitment" },
];

const values = [
  {
    title: "Deliver reliable service",
    text: "Review service commitments, resource limits and recovery options before placing business-critical workloads on a plan.",
  },
  {
    title: "Keep the price right",
    text: "Compare published service prices and renewal terms so your budget includes the ongoing cost.",
  },
  {
    title: "Support customers conveniently",
    text: "Use the contact channel that suits your request, whether it is a sales inquiry, account question or technical issue.",
  },
  {
    title: "Be fair",
    text: "Choose technology for the actual business requirement rather than unnecessary features.",
  },
  {
    title: "Improve constantly",
    text: "Evaluate changes against the customer's workload, security needs and maintenance requirements.",
  },
];

const whatWeDo = [
  {
    title: "Domains",
    text: "Register and manage a business domain and understand its renewal and transfer conditions.",
    href: "/domains",
  },
  {
    title: "Web hosting",
    text: "Compare website hosting by application compatibility, resource allowance and migration requirements.",
    href: "/web-hosting",
  },
  {
    title: "Business email",
    text: "Create company-domain mailboxes and compare Microsoft 365 and other available productivity options.",
    href: "/business-email",
  },
  {
    title: "Managed cloud and servers",
    text: "Discuss managed cloud infrastructure and server allocation according to workload requirements.",
    href: "/managed-cloud",
  },
  {
    title: "AI and app services",
    text: "Explore practical automation and application deployment around existing business processes.",
    href: "/ai-apps-services",
  },
  {
    title: "Looking after it",
    text: "Plan ongoing administration, security configuration and backup requirements.",
    href: "/support",
  },
];

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "122L Johar Town, Lahore, Punjab",
    href: "https://www.google.com/maps/dir/?api=1&destination=122L%20Johar%20Town%2C%20Lahore",
  },
  { icon: Phone, label: "Phone", value: "03024599997", href: "tel:+923024599997" },
  { icon: Mail, label: "Email", value: "hello@loxamail.com", href: "mailto:hello@loxamail.com" },
];

export const faqItems = [
  {
    q: "Who operates LoxaMail?",
    a: "LoxaMail is a product of ONLYZER. Contact our Lahore team for service and company information.",
  },
  {
    q: "Where are you based?",
    a: "Our team is based in Johar Town, Lahore. Review the available infrastructure locations separately for each service.",
  },
  {
    q: "Can I pay in rupees?",
    a: "Prices are shown in rupees by default, with a currency selector where available.",
  },
  {
    q: "Do I have to sign a contract?",
    a: "Billing and cancellation terms depend on the service and selected term; review them before you order.",
  },
  {
    q: "Do you build websites as well as host them?",
    a: "Yes. Website development is quoted based on the project scope and technical requirements.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/about" />
      <JsonLd data={faqJsonLd(faqItems)} />

      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl animate-glow-pulse" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-28 lg:pt-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-700">
                About LoxaMail
              </p>

              <h1 className="font-display mt-5 max-w-xl text-[clamp(2.6rem,5.5vw,4.6rem)] font-semibold leading-[.98] tracking-[-0.055em] text-slate-950">
                Business technology, built around your work.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                LoxaMail is a business technology brand of ONLYZER based in Lahore, Pakistan. We help organizations establish a digital presence, communicate through company email and plan the infrastructure that supports their work.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="rounded-full bg-slate-950 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25"
                >
                  Talk to us
                </Link>
                <Link
                  href="/web-hosting"
                  className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600"
                >
                  See hosting plans
                </Link>
              </div>
            </div>

            <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5 lg:ml-auto">
              <p className="font-display text-[clamp(4.5rem,10vw,7.5rem)] font-semibold leading-none tracking-[-0.06em] text-slate-950">
                Lahore
              </p>

              <p className="mt-3 text-lg font-medium leading-7 text-slate-700">
                Our team supports businesses from Johar Town, Pakistan.
              </p>

              <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                {quickFacts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-center gap-3 text-sm font-medium text-slate-700"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Our approach"
              title="Connect your domain, communication and technology"
            />

            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <div className="space-y-6 text-lg leading-8 text-slate-600">
                <p>
                  A domain, website, email system and hosting environment are connected parts of a business. LoxaMail helps customers understand how these services fit together, starting with their current setup and what they need to achieve.
                </p>

                <p>
                  Our approach is to understand requirements before proposing technology. We consider how employees use their systems, who maintains them and what happens when a website, account or service needs to be moved.
                </p>

                <p>
                  LoxaMail operates as a brand of ONLYZER. Speak to our team in Lahore about your company&apos;s current technology and the next step you want to take.
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2.5">
                  {startedServices.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                    >
                      <p className="font-display text-2xl font-semibold text-slate-950">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-sm leading-6 text-slate-500">
                  Review service options and published plans, or request a proposal based on your requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-blue-300">
              Our mission
            </p>
            <h2 className="font-display mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Make technology practical for business
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              Our mission is to make business technology easier to understand and manage. We aim to help organizations select suitable services, establish professional communication and plan their systems with clear expectations about costs and responsibilities.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="What we hold to"
              title="How we approach customer needs"
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <span className="font-mono text-sm font-semibold text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-semibold text-slate-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {value.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Our services"
              title="Technology for your business operations"
              lead="Explore the services that connect your public website, company communication and ongoing technical operations."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {whatWeDo.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5"
                >
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                  <span className="mt-5 text-sm font-semibold text-blue-600 transition group-hover:text-blue-700">
                    Read more →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div>
              <SectionHeading
                eyebrow="Where we are"
                title="An office in Johar Town, Lahore"
                lead="Our office is in Lahore. Contact us before visiting for a project discussion or use the listed support channels."
              />

              <Link
                href="/contact"
                className="mt-8 inline-block rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25"
              >
                Contact us
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-1">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {label}
                    </p>
                    <a
                      href={href}
                      className="font-display mt-1.5 block text-lg font-semibold text-slate-950 transition hover:text-blue-600"
                    >
                      {value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f9fc]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Worth asking"
              title="About LoxaMail, answered plainly"
            />

            <FaqAccordion items={faqItems} />
          </div>
        </section>

        <CtaBanner
          eyebrow="Get started"
          title="Bring it over, or start something new"
          body="Tell us whether you are starting a new setup or replacing an existing provider. We can discuss the services, dependencies and migration requirements."
          ctaLabel="Talk to us"
          ctaHref="/contact"
          secondaryLabel="See hosting plans"
          secondaryHref="/web-hosting"
        />
      </main>

      <Footer />
    </>
  );
}
