import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import Stepper from "@/components/marketing/Stepper";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import CtaBanner from "@/components/marketing/CtaBanner";
import PlansSection from "@/components/marketing/PlansSection";
import Link from "next/link";
import {
  Check,
  ShieldCheck,
  MousePointerClick,
  Globe,
  Mail,
  Database,
  ArrowRightLeft,
  Headset,
  LayoutGrid,
  Lock,
  CircleCheck,
  CircleAlert,
  Cloud,
  Sparkles,
  ArrowRight,
  MessageCircleQuestion,
  Phone,
} from "lucide-react";

import Image from "next/image";
import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/web-hosting");
}

const tones: Record<string, string> = {
  blue: "from-blue-500 to-indigo-600",
  sky: "from-sky-500 to-blue-600",
  indigo: "from-indigo-500 to-violet-600",
  emerald: "from-emerald-500 to-teal-600",
  amber: "from-amber-500 to-orange-600",
  violet: "from-violet-500 to-fuchsia-600",
  rose: "from-rose-500 to-pink-600",
  cyan: "from-cyan-500 to-sky-600",
  fuchsia: "from-fuchsia-500 to-purple-600",
};

const sharedPlans = [
  {
    name: "LXP1",
    tagline: "A first site, a portfolio, a small blog",
    description: "An entry-level option for modest content and a small number of email accounts.",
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
    ],
    orderUrl: "/contact",
    className: "bg-[#eaf2ff]",
  },
  {
    name: "LXP2",
    tagline: "A growing site with a few mailboxes",
    description: "More storage and transfer capacity for a site with regularly updated content.",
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
    ],
    orderUrl: "/contact",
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
    ],
    orderUrl: "/contact",
    className: "bg-[#eef9f3]",
  },
];

const features = [
  {
    title: "Free SSL certificate",
    icon: ShieldCheck,
    tone: "emerald",
    text: "SSL encrypts traffic between browsers and the website. Confirm the certificate is active after changing a domain.",
  },
  {
    title: "A control panel you can use",
    icon: LayoutGrid,
    tone: "blue",
    text: "Use the browser-based panel to organize files, databases, mailboxes, subdomains and backups.",
  },
  {
    title: "One-click app installs",
    icon: MousePointerClick,
    tone: "violet",
    text: "Start a compatible application through the installer instead of configuring its initial files manually.",
  },
  {
    title: "Email on your own domain",
    icon: Mail,
    tone: "sky",
    text: "Set up company-domain email addresses and connect supported mail applications via standard protocols.",
  },
  {
    title: "MySQL databases",
    icon: Database,
    tone: "indigo",
    text: "Create a database and separate credentials for each application through the hosting panel.",
  },
  {
    title: "Security on the server",
    icon: Lock,
    tone: "amber",
    text: "Server-side security scanning and updates complement the security of your own website software.",
  },
  {
    title: "We move your site for you",
    icon: ArrowRightLeft,
    tone: "cyan",
    text: "Plan the website transfer with us and test the destination before pointing the domain to it.",
  },
  {
    title: "Support that answers",
    icon: Headset,
    tone: "rose",
    text: "Use phone or ticket support for the hosting service and include your account or domain details.",
  },
];

const steps = [
  {
    number: "1",
    title: "Pick a plan",
    description:
      "Estimate your storage, monthly traffic and mailbox requirements before choosing an allocation.",
  },
  {
    number: "2",
    title: "Point a domain at it",
    description:
      "Use a domain you own or compare the discounted first-year price for a new domain purchased with hosting.",
  },
  {
    number: "3",
    title: "Install what you need",
    description:
      "Install the application or upload the website, then verify HTTPS and any required database settings.",
  },
  {
    number: "4",
    title: "Tell us when something is wrong",
    description:
      "If you are migrating, tell us about the existing site, email and database before scheduling the switch.",
  },
];

const forYou = [
  {
    title: "A first website",
    text: "For a portfolio or brochure website, estimate the combined size of images, documents and site files.",
  },
  {
    title: "A small business site",
    text: "A small company with multiple staff accounts may benefit from the larger LXP3 mailbox allowance.",
  },
  {
    title: "A WordPress site with normal traffic",
    text: "For WordPress, allow space for media uploads and database growth. Review cloud options if workload increases.",
  },
];

const notForYou = [
  {
    title: "Not for a busy online store",
    text: "An online store with sustained checkout activity may need cloud resources and a stronger recovery plan.",
  },
  {
    title: "Not for an application you are building",
    text: "If your application requires custom runtimes, background processes or administrative access, consider a cloud server.",
  },
  {
    title: "Not for something that cannot go down",
    text: "Business-critical workloads should be assessed against their availability, recovery and capacity requirements.",
  },
];

const domainPoints = [
  "Half price for the first year on a domain bought with a plan",
  "It renews at the standard rate, published on the domain pricing page",
  "Already own a domain? Point it here, or transfer it to us",
];

const relatedHosting = [
  {
    title: "Managed Cloud",
    icon: Cloud,
    tone: "blue",
    text: "Autoscaling hosting with no CPU or memory caps, for sites that have outgrown a shared ceiling.",
    href: "/managed-cloud",
  },
  {
    title: "Business Email",
    icon: Mail,
    tone: "violet",
    text: "Professional email on your own domain, configured and supported as part of a Microsoft 365 environment.",
    href: "/business-email",
  },
  {
    title: "Domain Registration",
    icon: Globe,
    tone: "sky",
    text: "Register the name first if you are not ready to build yet. Prices are published up front.",
    href: "/domains",
  },
  {
    title: "AI & App Services",
    icon: Sparkles,
    tone: "fuchsia",
    text: "Hosted applications and AI tools, set up and managed for you rather than left to you.",
    href: "/ai-apps-services",
  },
];

export const faqItems = [
  {
    q: "Is a domain included?",
    a: "The domain is purchased separately. Eligible domains purchased with a hosting plan receive the existing first-year discount and renew at the published standard rate.",
  },
  {
    q: "Can I pay monthly?",
    a: "These hosting plans use annual billing. Review cloud hosting if monthly billing is more suitable.",
  },
  {
    q: "Which plan should I start on?",
    a: "Start with LXP1 if its storage and three mailboxes fit your needs. Compare LXP2 or LXP3 for additional capacity.",
  },
  {
    q: "Can I run WordPress on it?",
    a: "Yes. WordPress can be installed through the application installer. Consider a cloud-based option if the site needs more resources.",
  },
  {
    q: "What happens if I go over the bandwidth?",
    a: "Compare your expected transfer volume with the plan allowance and contact us if the site is approaching its limit.",
  },
  {
    q: "Do you move my existing site?",
    a: "Website migration is included. Discuss the source environment and test the transferred website before DNS cutover.",
  },
  {
    q: "Can I get a refund if I change my mind?",
    a: "No money-back guarantee is offered on these plans. Check the service terms before ordering, especially the domain registration policy.",
  },
];

export default function WebHostingPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/web-hosting" />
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
                Web hosting for
                <br />
                <span className="gradient-text">your business website.</span>
              </h1>

              <div className="mt-12 grid items-start gap-14 lg:grid-cols-[1fr_.9fr]">
                <div>
                  <p className="max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                    Publish your company website on a hosting plan sized for its content and visitors. Start by comparing storage, transfer allowance, mailboxes and included management features, then select an annual term.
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
                    <a
                      href="#plans"
                      className="group rounded-full bg-slate-950 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25"
                    >
                      See plans and prices{" "}
                      <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                    <a
                      href="#included"
                      className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600"
                    >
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
                Compare the annual price and displayed term discounts before ordering. Confirm the billing amount and any applicable taxes.
              </p>
            </div>
          </div>
        </section>

        <section id="plans" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <SectionHeading
                eyebrow="Plans and prices"
                title="Compare shared hosting by storage and account capacity"
              />
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                All three plans include core hosting features. The differences in storage, transfer, databases and email accounts help you match the plan to the site you intend to run.
              </p>
            </div>

            <PlansSection
              data={sharedPlans}
              termOptions={["1 year", "2 years", "3 years", "4 years"]}
              termDiscounts={[null, "−15%", "−25%", "−30%"]}
              unitLabel="per year"
              billingNote="Billed once for the year"
              note="Prices are in rupees, billed up front for the term you pick, and exclude taxes where they apply."
            />

            <div className="mt-6 flex flex-wrap items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <p className="min-w-0 flex-1 text-sm leading-6 text-slate-700">
                A domain is separate from hosting. Review the eligible first-year discount and standard renewal price on the domain pricing page.
              </p>
            </div>
          </div>
        </section>

        <section id="included" className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="What you get"
              title="Everything on this page is on every plan"
              lead="Use this checklist to understand the management features that are included across the tiers before comparing capacity."
            />

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[f.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[f.tone]} text-white shadow-lg`}
                  >
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-6 font-display text-lg font-semibold text-slate-950">
                    {f.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-6 text-slate-600">{f.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Additional IP addresses, storage and mailboxes are available by quotation.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Is this the right one"
              title="Who this is for, and who it is not for"
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CircleCheck className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-slate-950">
                    A good fit if you are building…
                  </h3>
                </div>

                <div className="mt-6 grid gap-4">
                  {forYou.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-lg hover:shadow-emerald-900/5"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
                          <Check className="h-4 w-4" />
                        </span>
                        <div>
                          <h4 className="font-display text-lg font-semibold text-slate-950">
                            {item.title}
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <CircleAlert className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-slate-950">
                    Probably not the right fit if…
                  </h3>
                </div>

                <div className="mt-6 grid gap-4">
                  {notForYou.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-amber-100 bg-amber-50/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-200 hover:bg-white hover:shadow-lg hover:shadow-amber-900/5"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500 text-white shadow-sm">
                          <CircleAlert className="h-4 w-4" />
                        </span>
                        <div>
                          <h4 className="font-display text-lg font-semibold text-slate-950">
                            {item.title}
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              <SectionHeading
                eyebrow="Getting started"
                title="Online this afternoon, not next week"
                lead="Prepare the domain, site files and database details before ordering or scheduling a migration."
              />
              <Stepper steps={steps} />
            </div>
            <p className="mt-8 text-sm text-slate-500">
              Share the current hosting environment and any deadline so we can discuss the transfer scope.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <div className="overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white sm:p-12 lg:p-14">
              <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[.16em] text-blue-300">
                    About the domain
                  </p>
                  <h2 className="font-display mt-4 max-w-xl text-3xl font-semibold tracking-[-.045em] sm:text-5xl">
                    Understand the domain cost beyond year one
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
                    Compare the first-year domain discount with the published renewal price to budget beyond the initial hosting term.
                  </p>
                  <Link
                    href="/domain-pricing"
                    className="mt-7 inline-flex rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/30"
                  >
                    See domain prices
                  </Link>
                </div>

                <ul className="grid gap-3">
                  {domainPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl bg-white/[.06] px-4 py-3.5 text-sm leading-6 text-slate-200"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="If this is not quite it"
              title="The rest of our hosting"
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedHosting.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[item.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[item.tone]} text-white shadow-lg`}
                  >
                    <item.icon className="h-6 w-6" />
                  </span>
                  <span className="relative mt-5 block font-display text-lg font-semibold text-slate-950 transition group-hover:text-blue-600">
                    {item.title}
                  </span>
                  <span className="relative mt-2 block flex-1 text-sm leading-6 text-slate-600">
                    {item.text}
                  </span>
                  <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-all duration-300 group-hover:gap-2.5 group-hover:text-blue-700">
                    Read more <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Hosting questions"
                title="Personal hosting, answered plainly"
                lead="Have a question about resources, email accounts or migration? Find the answers below or contact our team."
              />

              <div className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/10 blur-2xl" />

                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                  <Headset className="h-6 w-6" />
                </span>

                <h3 className="relative mt-5 font-display text-xl font-semibold text-slate-950">
                  Still have questions?
                </h3>
                <p className="relative mt-2 text-sm leading-6 text-slate-600">
                  Contact the team with your domain and website requirements before or after placing an order.
                </p>

                <ul className="relative mt-6 space-y-3 border-t border-slate-100 pt-6">
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <MessageCircleQuestion className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="font-semibold text-slate-950">24/7 live chat</span> and tickets
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Mail className="h-5 w-5" />
                    </span>
                    <a href="mailto:hello@loxamail.com" className="font-semibold text-slate-950 transition hover:text-blue-600">
                      hello@loxamail.com
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Phone className="h-5 w-5" />
                    </span>
                    <a href="tel:+923024599997" className="font-semibold text-slate-950 transition hover:text-blue-600">
                      03024599997
                    </a>
                  </li>
                </ul>

                <Link
                  href="/contact"
                  className="relative mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-600"
                >
                  Talk to us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {["Free migration from your old host", "No setup fee", "24/7 support"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <FaqAccordion items={faqItems} />
          </div>
        </section>

        <CtaBanner
          eyebrow="Get started"
          title="Prepare your website for launch"
          body="Choose the hosting allocation your website needs, or request help planning a transfer from another provider."
          ctaLabel="See plans and prices"
          ctaHref="#plans"
          secondaryLabel="Talk to us"
          secondaryHref="/contact"
        />
      </main>

      <Footer />
    </>
  );
}
