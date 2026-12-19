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
  { value: "2007", label: "The year LoxaMail was established" },
  { value: "Thousands", label: "Of websites hosted here over that time" },
  { value: "24/7", label: "Support, by phone and by ticket, every day of the year" },
  { value: "99.9%", label: "Uptime commitment" },
];

const values = [
  {
    title: "Deliver reliable service",
    text: "Uptime is the only feature nobody notices until it is missing. We commit to 99.9% and we publish what we actually measured.",
  },
  {
    title: "Keep the price right",
    text: "Prices are in rupees, invoices are in rupees, and we do not raise the rate on a customer already with us to pay for an upgrade everybody gets.",
  },
  {
    title: "Support customers conveniently",
    text: "A phone number that a person answers, tickets for anything that needs a record, and no contract to serve out if you would rather leave.",
  },
  {
    title: "Be fair",
    text: "We tell you when a product is not the right one for you, including when the cheaper one would do, and when the thing you want is not something we can promise.",
  },
  {
    title: "Improve constantly",
    text: "The platform is upgraded as better hardware and software earn their place, and existing customers get it without being asked to pay again.",
  },
];

const whatWeDo = [
  {
    title: "Domains",
    text: "Registration, transfers and renewals, with the pricing published up front.",
    href: "/domains",
  },
  {
    title: "Web hosting",
    text: "Shared, business and cloud hosting on NVMe storage, with free SSL and free migration on every plan.",
    href: "/web-hosting",
  },
  {
    title: "Business email",
    text: "Mailboxes on your own domain, plus Google Workspace and Microsoft 365 if you would rather have those.",
    href: "/business-email",
  },
  {
    title: "Managed cloud and servers",
    text: "Managed clouds, VPS and dedicated hardware, in Europe, the United States and Asia.",
    href: "/managed-cloud",
  },
  {
    title: "AI and app services",
    text: "AI agents, automation and the integrations that keep them running.",
    href: "/ai-apps-services",
  },
  {
    title: "Looking after it",
    text: "Backups, malware scanning, SSL and updates, handled for you rather than left on your list.",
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
    q: "How long have you been running?",
    a: "Since 2007. The business has not changed hands and has not been merged into anybody else in that time.",
  },
  {
    q: "Where are you based?",
    a: "Lahore. The office is in Johar Town and the phone is answered there. Our servers are in data centres abroad and, for some products, peered locally in Pakistan.",
  },
  {
    q: "Can I pay in rupees?",
    a: "Yes. Prices are shown in rupees by default and invoices are issued in rupees. You can switch the site to dollars if you would rather compare that way.",
  },
  {
    q: "Do I have to sign a contract?",
    a: "No. Hosting, email and servers are billed monthly or annually and you can stop at the end of a term. Annual billing is cheaper, but it is a choice rather than a commitment we ask for.",
  },
  {
    q: "Do you build websites as well as host them?",
    a: "Yes, and that was part of the business from the start. Development is quoted per project rather than sold from a price list, because no two are the same size.",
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
                The same people, looking after your business online.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                LoxaMail was set up to give businesses here a provider they could
                actually reach: domains, hosting, business email and the work
                that sits around them, bought in rupees and supported from
                Lahore. We have been doing the same thing ever since, for
                customers who are still with us.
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
                2007
              </p>

              <p className="mt-3 text-lg font-medium leading-7 text-slate-700">
                The year we started, and we have not changed hands since.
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
              eyebrow="How it started"
              title="One provider, so nobody has to chase three"
            />

            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <div className="space-y-6 text-lg leading-8 text-slate-600">
                <p>
                  In 2007 a business in Pakistan that wanted to go online
                  usually had to buy the domain in one place, the hosting in
                  another, and find somebody else to build the thing. We started
                  LoxaMail to put all of it in one place, on one invoice, with
                  one number to call when something breaks.
                </p>

                <p>
                  We understand what our customers need and we are committed to
                  delivering the fastest and most secure hosting we can at the
                  lowest price we can hold. To do that we keep innovating, take
                  on new technology as it earns its place, and upgrade the
                  service without putting the rate up on customers who are
                  already with us.
                </p>

                <p>
                  The business has not changed hands and has not been rolled into
                  anybody else. The people you speak to when something is wrong
                  are the people who run it.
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
                  We do not publish a customer count, because the number that
                  matters is how many of them are still here after a decade.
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
              Do it well, charge fairly, and be honest about both
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              To consistently deliver the highest quality hosting to a worldwide
              audience while keeping our honesty and integrity in how we do
              business. We want an arrangement where our business and our
              customers both do well out of it. We live, sleep and breathe
              hosting, as individuals and as a team, and we genuinely like doing
              it.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="What we hold to"
              title="Five things we do not trade away"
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
              eyebrow="What we do now"
              title="Domains, hosting, email, servers and the work around them"
              lead="The list has grown since 2007, but it is the same idea: everything a business needs to be online, from one provider, on one invoice."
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
                lead="We are a Pakistani company with a Pakistani address and a landline, which matters more than it should when something has gone wrong at nine in the evening. Come in, call, or open a ticket."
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
          body="Migrations are free and we will not move anything until you have seen it working on our side. If you are starting from nothing, tell us what the business does and we will tell you what it actually needs."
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
