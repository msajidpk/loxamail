import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import Stepper from "@/components/marketing/Stepper";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import CtaBanner from "@/components/marketing/CtaBanner";
import { Check, Globe, ShieldCheck, MousePointerClick, Mail, Database, Server, ArrowRightLeft, Headset } from "lucide-react";
import PlansSection from "@/components/marketing/PlansSection";

import Image from "next/image";
import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/shared-hosting");
}


const sharedPlans = [
  {
    name: "LXP1",
    tagline: "A first site, a portfolio, a small blog",
    description: "For a small publishing project with limited storage and mailbox requirements.",
    price: [
      { pkr: 12500, usd: 41.5 },
      { pkr: 21250 / 2, usd: 71 / 2 },
      { pkr: 28125 / 3, usd: 94 / 3 },
      { pkr: 35000 / 4, usd: 116.5 / 4 },
    ],
    totals: [
      { pkr: 12500, usd: 41.5 },
      { pkr: 21250, usd: 71 },
      { pkr: 28125, usd: 94 },
      { pkr: 35000, usd: 116.5 },
    ],
    specs: [
      ["Web space", "1 GB"],
      ["Bandwidth", "15 GB a month"],
      ["Email accounts", "3"],
      ["MySQL databases", "2"],
      ["Sub-domains", "Included"],
      ["Free SSL certificate", "Included"],
    ],
    features: [
      "Control panel included",
      "One-click app installs",
      "24/7 support",
      "Free migration from your old host",
    ],
    orderUrl: "#",
    className: "bg-[#eaf2ff]",
  },
  {
    name: "LXP2",
    tagline: "A growing site with a few mailboxes",
    description: "For websites that need a larger allocation for media, data and staff accounts.",
    popular: true,
    price: [
      { pkr: 15000, usd: 50 },
      { pkr: 25500 / 2, usd: 85 / 2 },
      { pkr: 33750 / 3, usd: 112.5 / 3 },
      { pkr: 42000 / 4, usd: 140 / 4 },
    ],
    totals: [
      { pkr: 15000, usd: 50 },
      { pkr: 25500, usd: 85 },
      { pkr: 33750, usd: 112.5 },
      { pkr: 42000, usd: 140 },
    ],
    specs: [
      ["Web space", "3 GB"],
      ["Bandwidth", "25 GB a month"],
      ["Email accounts", "5"],
      ["MySQL databases", "5"],
      ["Sub-domains", "Included"],
      ["Free SSL certificate", "Included"],
    ],
    features: [
      "Control panel included",
      "One-click app installs",
      "24/7 support",
      "Free migration from your old host",
    ],
    orderUrl: "#",
    className: "bg-[#f5f1ff]",
  },
  {
    name: "LXP3",
    tagline: "A small business site that is actually busy",
    description: "The room and the mailboxes for a small team.",
    price: [
      { pkr: 17500, usd: 58.5 },
      { pkr: 29750 / 2, usd: 99 / 2 },
      { pkr: 39375 / 3, usd: 131.5 / 3 },
      { pkr: 49000 / 4, usd: 163.5 / 4 },
    ],
    totals: [
      { pkr: 17500, usd: 58.5 },
      { pkr: 29750, usd: 99 },
      { pkr: 39375, usd: 131.5 },
      { pkr: 49000, usd: 163.5 },
    ],
    specs: [
      ["Web space", "5 GB"],
      ["Bandwidth", "50 GB a month"],
      ["Email accounts", "10"],
      ["MySQL databases", "10"],
      ["Sub-domains", "Included"],
      ["Free SSL certificate", "Included"],
    ],
    features: [
      "Control panel included",
      "One-click app installs",
      "24/7 support",
      "Free migration from your old host",
    ],
    orderUrl: "#",
    className: "bg-[#eef9f3]",
  },
];

const featureIcons = [<ShieldCheck key="a" className="h-5 w-5"/>,<MousePointerClick key="b" className="h-5 w-5"/>,<Globe key="c" className="h-5 w-5"/>,<Mail key="d" className="h-5 w-5"/>,<Database key="e" className="h-5 w-5"/>,<Server key="f" className="h-5 w-5"/>,<ArrowRightLeft key="g" className="h-5 w-5"/>,<Headset key="h" className="h-5 w-5"/>];

const features = [
  { title: "Free SSL certificate", text: "An SSL certificate allows visitors to connect over HTTPS; check it after linking your domain." },
  { title: "A control panel you can use", text: "Manage the everyday parts of a website from one hosting panel, including its files and database." },
  { title: "One-click app installs", text: "Use the app installer to deploy WordPress and other supported software." },
  { title: "Email on your own domain", text: "Create branded email accounts and connect them to supported mail clients using IMAP or SMTP." },
  { title: "MySQL databases", text: "Set application-specific database credentials in the control panel." },
  { title: "Security on the server", text: "Platform scanning and patching help complement updates to your applications." },
  { title: "We move your site for you", text: "Discuss migration requirements before transferring the current site to the new account." },
  { title: "Support that answers", text: "Get hosting assistance through the advertised phone and ticket channels." },
];

const steps = [
  { number: "1", title: "Pick a plan", description: "Select the tier by calculating disk usage, expected traffic and mailbox count." },
  { number: "2", title: "Point a domain at it", description: "Connect an existing domain or check the new-domain offer with your selected term." },
  { number: "3", title: "Install what you need", description: "Deploy your site and check that the application, domain and HTTPS work together." },
  { number: "4", title: "Tell us when something is wrong", description: "Ask for help with the hosting account or discuss an existing-site migration." },
];

const forYou = [
  { title: "A first website", text: "A personal website or portfolio with a limited media library can often start on a smaller allocation." },
  { title: "A small business site", text: "A small organization may need capacity for additional content, databases and employee mailboxes." },
  { title: "A WordPress site with normal traffic", text: "A WordPress blog can use shared hosting; monitor its resource needs as visitors and plugins increase." },
];

const notForYou = [
  { title: "Not for a busy online store", text: "A busy store needs capacity for concurrent customers and a plan for transaction recovery." },
  { title: "Not for an application you are building", text: "Custom environments that need server-level controls are better assessed for VPS or cloud hosting." },
  { title: "Not for something that cannot go down", text: "For business-critical applications, consider recovery objectives and available resources before selecting shared hosting." },
];

export const faqItems = [
  { q: "Is a domain included?", a: "No. A domain is ordered separately. Eligible first-year discounts and standard renewals are shown in the domain pricing information." },
  { q: "Can I pay monthly?", a: "Shared hosting is billed annually. Check the cloud hosting options if a monthly service is preferable." },
  { q: "Which plan should I start on?", a: "Compare the storage, data transfer and account limits with your current site before choosing LXP1, LXP2 or LXP3." },
  { q: "Can I run WordPress on it?", a: "Yes, through the application installer. Review the available cloud options as your WordPress workload grows." },
  { q: "What happens if I go over the bandwidth?", a: "Contact us before the site reaches its transfer limit to discuss available upgrade options." },
  { q: "Do you move my existing site?", a: "Yes. Discuss the source environment and migration timetable with our team." },
  { q: "Can I get a refund if I change my mind?", a: "These plans do not include a money-back guarantee. Review the published service and domain registration terms first." },
];

export default function SharedHostingPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/shared-hosting" />
      <JsonLd data={faqJsonLd(faqItems)} />

      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl animate-glow-pulse" />
          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm animate-fade-up">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                Personal web hosting
              </div>

              <h1 className="font-display max-w-4xl text-[clamp(3rem,6.5vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-slate-950">
                Launch your first site
                <br />
                <span className="gradient-text">with shared hosting.</span>
              </h1>

              <div className="mt-12 grid items-start gap-14 lg:grid-cols-[1fr_.9fr]">
              <div>
                <p className="max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                  Shared hosting is a starting point for portfolios, blogs and company information websites that do not require their own server. Compare each allocation and choose the annual term that fits your project.
                </p>

                <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-xl">
                  {[
                    "Free SSL on every plan",
                    "One-click app installs",
                    "Free migration from your old host",
                    "24/7 support",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                        <Check className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a href="#plans" className="group rounded-full bg-slate-950 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25">
                    See plans and prices <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
                  </a>
                  <a href="#about" className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600">
                    What you get
                  </a>
                </div>

              </div>

              <div className="flex flex-col gap-6 animate-fade-up-delay-2">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { value: "PKR 12,500", label: "A year for the smallest plan, billed once" },
                    { value: "50% off", label: "A domain's first year with a plan" },
                    { value: "99.9%", label: "Uptime commitment on every plan" },
                  ].map((stat) => (
                    <div
                      key={stat.value}
                      className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                    >
                      <p className="font-display text-2xl font-semibold tracking-tight text-slate-950">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-xs leading-5 text-slate-500">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="relative h-[clamp(240px,26vw,360px)] overflow-hidden rounded-[2rem] border border-slate-200 shadow-[0_30px_80px_-30px_rgba(15,23,42,.25)]">
                  <Image
                    src="/documents.jpg"
                    alt="A person working on a spreadsheet on a laptop at a shared table"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              </div>

              <p className="mt-10 text-sm text-slate-500">
                The plans use annual pricing, with published discounts for longer billing terms. Check the total before ordering.
              </p>
            </div>
          </div>
        </section>

        <section id="plans" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <SectionHeading
                eyebrow="Plans and prices"
                title="Choose the resource allowance that fits your site"
              />
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                The same core hosting features are available across the three plans. Compare disk space, traffic, databases and email capacity rather than paying for unused resources.
              </p>
            </div>

            <PlansSection
              data={sharedPlans}
              termOptions={["1 year", "2 years", "3 years", "4 years"]}
              termDiscounts={[null, "−15%", "−25%", "−30%"]}
              unitLabel="per year"
              billingNote="Billed once for the year"
              note="You can move up at any time and we bill the difference."
            />
          </div>
        </section>

        <section id="about" className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-blue-300">
              Everything on this page is on every plan
            </p>
            <h2 className="font-display mt-4 max-w-xl text-4xl font-semibold tracking-[-.045em] sm:text-6xl">
              Nothing held back,
              <br />
              <span className="gradient-text">no add-ons at checkout.</span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Review the included tools for launching and maintaining a modest website.
            </p>

            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {features.map((f, index) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-white/10 bg-white/[.05] p-6 transition hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[.09]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-400/10 text-blue-300 transition group-hover:bg-blue-400/20">
                    {featureIcons[index % featureIcons.length]}
                  </span>
                  <h3 className="font-display mt-6 text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{f.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Ask for a quotation if the site needs additional storage, mailboxes or a dedicated IP address.
            </p>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Getting started"
              title="Online this afternoon, not next week"
              lead="Prepare your domain and website details. For an existing site, share the platform and size before agreeing a migration date."
            />
            <Stepper steps={steps} />
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Is this the right one"
              title="Who this is for, and who it is not for"
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {forYou.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5">
                  <h3 className="font-display text-lg font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
              {notForYou.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5">
                  <h3 className="font-display text-lg font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f7f5]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="About the domain"
              title="Understand the domain cost beyond year one"
              lead="A discounted first-year domain may cost more at renewal. Use the domain pricing page to budget for the next term."
            />
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 sm:px-8 lg:grid-cols-2 lg:px-10">
            <SectionHeading
              eyebrow="Hosting questions"
              title="Personal hosting, answered plainly"
              lead="Compare common shared hosting requirements or ask our team about your particular website."
            />
            <FaqAccordion items={faqItems} />
          </div>
        </section>

        <CtaBanner
          eyebrow="Get started"
          title="Prepare your website for launch"
          body="Select the plan that suits your website today, with room to review capacity as it grows."
          ctaLabel="See plans and prices"
          ctaHref="#plans"
        />
      </main>

      <Footer />
    </>
  );
}
