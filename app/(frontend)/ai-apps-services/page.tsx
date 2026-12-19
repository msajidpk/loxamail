import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import CtaBanner from "@/components/marketing/CtaBanner";
import AiAppsProducts from "@/components/marketing/AiAppsProducts";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Lock,
  RefreshCw,
  FileText,
  ShieldCheck,
  Headset,
  MessageCircle,
  Workflow,
  Network,
  FileSearch,
  Brain,
  HardDrive,
  MessageCircleQuestion,
  Phone,
  Mail,
} from "lucide-react";

import Image from "next/image";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/ai-apps-services");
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

const heroBullets = [
  "Root access from the first hour",
  "Your own model keys, your own costs",
  "No contract, billed monthly in rupees",
];

const heroStats = [
  { value: "5", label: "applications, installed for you" },
  { value: "PKR 4,950", label: "from, a month per application" },
  { value: "24/7", label: "engineers, not scripts" },
];

const chooser = [
  {
    need: "I want an AI assistant that answers me in WhatsApp",
    product: "OpenClaw Hosting",
    icon: MessageCircle,
    tone: "emerald",
    href: "#ai-on-your-server",
  },
  {
    need: "I want my tools to talk to each other without me in the middle",
    product: "n8n Hosting",
    icon: Workflow,
    tone: "violet",
    href: "#automation",
  },
  {
    need: "I want my team on a private network",
    product: "WireGuard Server",
    icon: Network,
    tone: "blue",
    href: "#automation",
  },
  {
    need: "I want to ask questions about my own documents",
    product: "Paperclip AI Hosting",
    icon: FileSearch,
    tone: "amber",
    href: "#ai-on-your-server",
  },
  {
    need: "I want an AI that remembers across sessions",
    product: "Hermes AI Hosting",
    icon: Brain,
    tone: "fuchsia",
    href: "#ai-on-your-server",
  },
  {
    need: "I just need somewhere to keep the files",
    product: "Storage Hosting",
    icon: HardDrive,
    tone: "cyan",
    href: "#storage",
  },
];

const benefits = [
  {
    icon: Layers,
    tone: "blue",
    title: "We build the machine",
    text: "You choose a size and a location; we build the server with the software already installed and send you the credentials.",
  },
  {
    icon: Lock,
    tone: "violet",
    title: "Root access from day one",
    text: "It is your server. SSH in, change what you like, install something else alongside it. We do not lock the box we sold you.",
  },
  {
    icon: RefreshCw,
    tone: "cyan",
    title: "We keep it running",
    text: "Patching, restarts and the awkward upgrades. Tell us when you want a version bump and we do it rather than leaving you to it.",
  },
  {
    icon: FileText,
    tone: "amber",
    title: "Your keys, your costs",
    text: "Where a model provider is involved, the key is yours and you pay them directly. We never sit between you and the bill.",
  },
  {
    icon: ShieldCheck,
    tone: "emerald",
    title: "Nothing shared, nothing read",
    text: "Conversations, files and memory stay on your disk. We have no product that reads them and no reason to.",
  },
  {
    icon: Headset,
    tone: "rose",
    title: "Engineers, not scripts",
    text: "Chat, phone and tickets 24/7, answered by people who have installed this software before.",
  },
];

const faq = [
  {
    q: "Is the software itself free?",
    a: "Yes. Every application on this page is free and open source. What you pay us for is the server, the install, and keeping it running — you could do all of it yourself, and some people do.",
  },
  {
    q: "Who pays for the AI model?",
    a: "You do, directly to whichever provider you choose. The key is yours and goes in your own configuration, so you set the spending limits and see the usage. We never see the key and we never mark up the model.",
  },
  {
    q: "Can I run more than one of these on a single server?",
    a: "Usually yes, if the machine is big enough. Tell us what you want on it and we will size it — it is normally cheaper than running two.",
  },
  {
    q: "Do you back these up?",
    a: "Not by default. These are servers, and backups on a server are not included; where we help recover something it is a courtesy, not an obligation. Add Storage Hosting or Cloud Share as a backup target if the data matters.",
  },
  {
    q: "What happens if I want to leave?",
    a: "It is your server and your data. Take a copy off it whenever you like, and we will help you move it. There is no contract and nothing is locked to us.",
  },
  {
    q: "Can you install something not on this list?",
    a: "Often, yes. If it is open software that runs on Linux, ask — we will tell you honestly whether we can support it properly or whether you would be better running it yourself.",
  },
];

export default function AiAppsPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/ai-apps-services" />

      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl animate-glow-pulse" />
          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
            <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_.96fr]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                  AI &amp; Apps Hosting
                </div>

                <h1 className="font-display mt-6 max-w-3xl text-[clamp(2.4rem,5.5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-slate-950">
                  Software that runs on your server,{" "}
                  <span className="gradient-text">not somebody else&apos;s.</span>
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                  Each of these is free, open software. What we sell is the
                  machine it runs on, the install, and keeping it running — so
                  your data stays on a disk you pay for, and nobody meters you
                  per seat.
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-700">
                  {heroBullets.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href="#products"
                    className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25"
                  >
                    See what we host
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="relative h-[clamp(240px,26vw,360px)] overflow-hidden rounded-[2rem] border border-slate-200 shadow-[0_30px_80px_-30px_rgba(15,23,42,.25)]">
                <Image
                  src="/home-desk.jpg"
                  alt="A bright desk with a laptop and a potted plant beside it"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <dl className="grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 bg-white">
                  {heroStats.map((stat) => (
                    <div key={stat.value} className="px-3 py-4 text-center">
                      <dt className="font-display text-lg font-semibold tracking-tight text-slate-950">
                        {stat.value}
                      </dt>
                      <dd className="mt-1.5 text-xs font-medium leading-5 text-slate-500">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <AiAppsProducts />

        <section className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
              <SectionHeading
                eyebrow="Which one do I need?"
                title="Rule most of it out in ten seconds"
              />
              <p className="max-w-md text-base leading-7 text-slate-600 lg:justify-self-end">
                If none of these is you, tell us the job and we will say which of
                them does it — including when the answer is none of them.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {chooser.map((row) => (
                <div
                  key={row.need}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[row.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <div className="relative flex items-start gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[row.tone]} text-white shadow-lg`}
                    >
                      <row.icon className="h-5 w-5" />
                    </span>
                    <p className="mt-1 text-[15.5px] font-medium leading-6 text-slate-900">
                      {row.need}
                    </p>
                  </div>
                  <Link
                    href={row.href}
                    className="relative mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-[13.5px] font-semibold text-white transition group-hover:bg-blue-600"
                  >
                    {row.product}
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
              <SectionHeading
                eyebrow="On every one"
                title="What you get whichever you pick"
              />
              <p className="max-w-md text-base leading-7 text-slate-600 lg:justify-self-end">
                The software is free and open. What you are paying for is
                everything around it.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[item.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[item.tone]} text-white shadow-lg`}
                  >
                    <item.icon className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-5 font-display text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="FAQ"
                title="Questions before you pick"
                lead="The things people ask about self-hosting these. If yours is not here, ask an engineer."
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
                  Our engineers answer around the clock, before and after you order.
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
                  Talk to an engineer
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {["Open-source software", "No contract", "24/7 engineers"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <FaqAccordion items={faq} />
          </div>
        </section>

        <CtaBanner
          title="Tell us what you want it to do."
          body="Describe the job and we will name the software, the size of machine it needs and the price — including when the honest answer is that you do not need a server at all."
          ctaLabel="Talk to an engineer"
          ctaHref="/contact"
          secondaryLabel="See what we host"
          secondaryHref="#products"
        />
      </main>

      <Footer />
    </>
  );
}
