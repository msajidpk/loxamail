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
    description: "One GB is more room than a site like that usually fills in years.",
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
    description: "For sites that are past the first draft and growing.",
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
  { title: "Free SSL certificate", text: "A certificate is issued and renewed for you, so the padlock is there from the first day and stays there. Nobody has to remember an expiry date." },
  { title: "A control panel you can use", text: "Files, email accounts, databases, sub-domains and backups in one place, in a browser, without a command line or a manual." },
  { title: "One-click app installs", text: "WordPress and the other common applications install from a menu rather than by uploading files and editing a configuration by hand." },
  { title: "Email on your own domain", text: "Mailboxes at your own name rather than a free address, with webmail and the usual IMAP and SMTP settings for your phone." },
  { title: "MySQL databases", text: "Databases for WordPress or anything else that needs one, created from the panel with their own users and passwords." },
  { title: "Security on the server", text: "Virus and malware scanning runs on the server, and the platform is patched and watched by us rather than by you." },
  { title: "We move your site for you", text: "Bring an existing site and domain across and we will do the moving. Nothing switches over until you have seen it working here." },
  { title: "Support that answers", text: "A phone number and a ticket system, 24 hours a day, every day of the year, answered by the people who run the platform." },
];

const steps = [
  { number: "1", title: "Pick a plan", description: "Three of them, and the smallest is enough for most first sites. You can move up at any time and we bill the difference." },
  { number: "2", title: "Point a domain at it", description: "Bring one you already own, or buy one with the plan at half price for the first year. Either way we set the records up for you." },
  { number: "3", title: "Install what you need", description: "WordPress in one click, or upload your own files. The SSL certificate is issued while you do it." },
  { number: "4", title: "Tell us when something is wrong", description: "Phone or ticket, any hour. If you would rather we moved an existing site across, say so and we will do that part too." },
];

const forYou = [
  { title: "A first website", text: "A portfolio, a CV, a small blog or a single-page site for a shop. One GB is more room than a site like that usually fills in years." },
  { title: "A small business site", text: "A few pages, a contact form and mailboxes on your own domain. LXP3 has the room and the mailboxes for a small team." },
  { title: "A WordPress site with normal traffic", text: "WordPress installs in one click and runs perfectly well here. If it becomes the main way you take orders, move up to cloud hosting." },
];

const notForYou = [
  { title: "Not for a busy online store", text: "A shop with a real catalogue and constant checkout traffic wants resources that do not sit behind a shared ceiling. Start on cloud hosting instead." },
  { title: "Not for an application you are building", text: "If you need SSH, Git, your own PHP build or a background worker, this is the wrong shape. A cloud server gives you the whole machine." },
  { title: "Not for something that cannot go down", text: "We commit to 99.9% and we mean it, but anything where an hour of downtime costs real money belongs on a platform that autoscales." },
];

export const faqItems = [
  { q: "Is a domain included?", a: "No. A domain is a separate thing you own, and we would rather sell it to you honestly than give it away and recover the cost at renewal. Buy one with a plan and the first year is half price; it renews at our normal published rate." },
  { q: "Can I pay monthly?", a: "These plans are billed once a year. If you would rather pay monthly, cloud hosting is billed that way and can be cancelled at the end of any month." },
  { q: "Which plan should I start on?", a: "LXP1, unless you already know you need more than three mailboxes. One GB of space is more than most first sites use, and moving up later takes minutes and costs only the difference." },
  { q: "Can I run WordPress on it?", a: "Yes, and it installs in one click. If WordPress becomes the way your business actually earns, our WordPress hosting runs it on the autoscaling platform instead, with caching and staging." },
  { q: "What happens if I go over the bandwidth?", a: "We tell you rather than switching the site off without warning. In practice a personal site rarely comes close, and if yours does it is usually a sign the site should move up a tier." },
  { q: "Do you move my existing site?", a: "Yes, and we do the work. Nothing is switched over until you have looked at the copy running here and told us it is right." },
  { q: "Can I get a refund if I change my mind?", a: "We do not offer a money-back guarantee, so please ask us anything you are unsure about before you buy rather than after. Tell us what you are building and we will say honestly whether this is the right plan for it, or whether you want something else. A domain, once registered, belongs to you and cannot be refunded by anyone." },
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
                Somewhere to put the site
                <br />
                <span className="gradient-text">you have been meaning to build.</span>
              </h1>

              <div className="mt-12 grid items-start gap-14 lg:grid-cols-[1fr_.9fr]">
              <div>
                <p className="max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                  A first website does not need a server, a cloud platform or a
                  monthly subscription you forget about. It needs space, an address,
                  a padlock in the browser and somebody to answer when it breaks.
                  That is the whole of this product, paid once a year, in rupees.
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
                Prices are per year and include everything listed. Paying for
                two, three or four years takes 10%, 15% or 25% off. There is no
                setup fee and nothing renews at a surprise rate.
              </p>
            </div>
          </div>
        </section>

        <section id="plans" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <SectionHeading
                eyebrow="Plans and prices"
                title="Three plans, one price each, billed once a year"
              />
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                They differ in room rather than in kind: every plan has the same
                control panel, the same free SSL and the same support. Paying for
                two, three or four years takes 10%, 15% or 25% off. There is no
                setup fee and nothing renews at a surprise rate.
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
              The differences between the three are space and mailboxes. Nothing
              in this list is held back for the dearer plan, and nothing here is
              an add-on you discover at the checkout.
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
              A dedicated IP address, extra storage and extra mailboxes can be
              added to any plan. Ask and we will quote before anything changes.
            </p>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Getting started"
              title="Online this afternoon, not next week"
              lead="Nothing here needs a phone call unless you want one, and nothing needs you to understand hosting. Tell us what you are moving and we will say how long it will take before you pay for anything."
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
              title="The domain is not free any more, it is half price"
              lead="A free domain is only free once, and it usually renews at a price nobody mentioned at the time. We stopped doing that. Buy a domain with a plan and its first year is half price; after that it renews at our normal published rate, which you can check before you commit."
            />
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 sm:px-8 lg:grid-cols-2 lg:px-10">
            <SectionHeading
              eyebrow="Worth asking"
              title="Personal hosting, answered plainly"
              lead="Not sure which one? Tell us what you are building and we will say. Ask us anytime."
            />
            <FaqAccordion items={faqItems} />
          </div>
        </section>

        <CtaBanner
          eyebrow="Get started"
          title="Get the site up"
          body="Pick a plan, point a domain at it, and put the thing online. If you would rather we did the moving, that part is on us."
          ctaLabel="See plans and prices"
          ctaHref="#plans"
        />
      </main>

      <Footer />
    </>
  );
}
