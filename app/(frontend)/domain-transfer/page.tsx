import Link from "next/link";
import {
  Check,
  Clock,
  Globe,
  Headphones,
  LayoutDashboard,
  Lock,
  Network,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import RevealSection from "@/components/marketing/RevealSection";
import FaqPanel from "@/components/marketing/FaqPanel";
import CtaBanner from "@/components/marketing/CtaBanner";
import TransferCostCard from "@/components/marketing/TransferCostCard";
import TransferPrices from "@/components/marketing/TransferPrices";

import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/domain-transfer");
}

const perks = [
  { icon: Clock, text: "Adds a year to your term" },
  { icon: ShieldCheck, text: "Site and mail keep running" },
  { icon: Network, text: "DNS records copied for you" },
  { icon: Headphones, text: "We chase the registry, not you" },
];

const why = [
  {
    icon: LayoutDashboard,
    title: "One dashboard for everything",
    text: "Domain, DNS, hosting and mailboxes on one login and one invoice, instead of chasing a password for a registrar you last used four years ago.",
  },
  {
    icon: Headphones,
    title: "Support that reads the error",
    text: "Registry failures come back in jargon. Our engineers read the response, fix the cause and tell you in plain words what happened.",
  },
  {
    icon: Lock,
    title: "Locked and watched",
    text: "Transfer lock on by default, authorisation codes released only to you, and renewal reminders that reach a person rather than an unattended inbox.",
  },
  {
    icon: RefreshCw,
    title: "Renewals lined up",
    text: "Bring several domains across and their renewal dates line up on one invoice, so nothing expires because it sat on an old card.",
  },
  {
    icon: Network,
    title: "Records set before cutover",
    text: "We copy your existing DNS records first, so the moment the transfer completes the site and mail answer exactly as they did before.",
  },
  {
    icon: Globe,
    title: "Local billing, local hours",
    text: "Pay in rupees or dollars, get a tax invoice, and talk to somebody in your timezone on your public holidays.",
  },
];

const steps = [
  {
    n: "1",
    title: "Unlock the domain",
    time: "5 minutes",
    text: "Sign in at your current registrar and switch off the transfer lock, sometimes called registrar lock or theft protection. It is usually one toggle on the domain's settings page.",
  },
  {
    n: "2",
    title: "Get the authorisation code",
    time: "Minutes to hours",
    text: "Ask the same registrar for the EPP or authorisation code. Most send it to the registrant email address within minutes. If WHOIS privacy hides that address, switch privacy off first so the mail reaches you.",
  },
  {
    n: "3",
    title: "Start the transfer with us",
    time: "5 minutes",
    text: "Enter the domain and press Start transfer. In the cart you paste the code and check out, paying by bank transfer or in cash. Once the payment is recorded we submit the request to the registry.",
  },
  {
    n: "4",
    title: "Approve the release",
    time: "Same day",
    text: "The registry emails the registrant to confirm the move, and your old registrar may ask separately. Approving both is what turns a five-day wait into a same-day transfer.",
  },
  {
    n: "5",
    title: "We finish the setup",
    time: "Up to 5 days",
    text: "Once the registry hands the domain over we confirm the DNS records, check mail still resolves and add a year to your registration. You get a note when it is done.",
  },
];

const checks = [
  {
    title: "The domain is at least 60 days old",
    text: "Registries block transfers within 60 days of registration, and within 60 days of a previous transfer. There is no way around it; wait out the window.",
  },
  {
    title: "The transfer lock is off",
    text: "Switch it off at your current registrar before you start. A locked domain is rejected by the registry within minutes of submitting.",
  },
  {
    title: "You can read the registrant email",
    text: "Approval messages go to the address in the WHOIS record. If that inbox no longer exists, update it at the old registrar first, then start the transfer.",
  },
  {
    title: "WHOIS privacy is switched off",
    text: "Privacy services hide the address the registry writes to. Turn it off for the day of the transfer and we will turn it back on afterwards where the registry allows it.",
  },
];

const stayingOnline = [
  {
    title: "Your nameservers do not change",
    text: "Unless you ask us to move them, the domain keeps pointing exactly where it points today, so the site and mailboxes answer throughout.",
  },
  {
    title: "We copy records first",
    text: "Before submitting the request we take a copy of your current DNS records. If anything is missing at the far end, we restore it in minutes rather than rebuilding from memory.",
  },
  {
    title: "Mail is checked last",
    text: "Mail is the part that hurts when it breaks, so MX, SPF, DKIM and DMARC records are verified after the transfer completes and before we close the ticket.",
  },
];

const stalls = [
  {
    title: "The domain is still locked",
    text: "The registry rejects a locked domain. Sign in to the old registrar, switch the lock off and we resubmit at no extra cost.",
  },
  {
    title: "The authorisation code is wrong or expired",
    text: "Codes can expire or be regenerated. Ask the old registrar for a fresh one and send it to us; nothing else needs redoing.",
  },
  {
    title: "The approval email never arrived",
    text: "Check spam, then check the registrant address in WHOIS. If it points at an old inbox, update it at the current registrar first.",
  },
  {
    title: "The domain was registered or transferred in the last 60 days",
    text: "Registry rules block it. We diarise the date and start the transfer the day it becomes eligible.",
  },
  {
    title: "The old registrar is dragging",
    text: "Registries complete a valid transfer automatically after five days even without a response. We track the clock and escalate where the registry allows it.",
  },
  {
    title: "An unpaid invoice or dispute is open",
    text: "Registries refuse transfers on domains with a hold. Clear the balance or close the dispute and the block lifts within a day.",
  },
];

const related = [
  {
    title: "Register a domain",
    text: "Search and register a new name, with DNS, transfer lock and reminders included.",
    href: "/domains",
  },
  {
    title: "Domain pricing",
    text: "Registration, renewal and transfer prices for every extension, in rupees or dollars.",
    href: "/domain-pricing",
  },
  {
    title: "Hosting plans",
    text: "Bring the domain and the site together, with free migration from your current host.",
    href: "/web-hosting",
  },
];

const faq = [
  {
    q: "Will my website or email go down during the transfer?",
    a: "No. A transfer changes the registrar that manages the domain, not where it points. Your nameservers stay as they are unless you ask us to change them, so the site and mailboxes keep answering throughout.",
  },
  {
    q: "How long does a domain transfer take?",
    a: "Usually within 24 hours for extensions such as .com, .net and .org, provided the domain is unlocked and both approval emails are answered. Registries allow up to five days before completing a valid transfer automatically. Country extensions follow their own timetable.",
  },
  {
    q: "Do I lose the time left on my registration?",
    a: "No. A transfer adds a year to the registration and keeps every day already on it. If your domain had eight months left, it will have twenty months after the transfer.",
  },
  {
    q: "What is an EPP or authorisation code?",
    a: "It is a password the registry uses to prove you authorised the move. Your current registrar issues it, usually by email to the registrant address, and it is only valid for a limited time.",
  },
  {
    q: "Why was my transfer rejected?",
    a: "Almost always a lock left on, an expired authorisation code, an approval email sent to an old address, or the sixty-day rule after a registration or previous transfer. We tell you which one it was and resubmit without charging again.",
  },
  {
    q: "Can I transfer a .pk domain?",
    a: "Not online yet: .pk and .com.pk are not in our online price list. They follow the national registry's own process rather than the standard flow, so contact us and our team will tell you how.",
  },
  {
    q: "Can I move several domains at once?",
    a: "Yes. Add each one to the cart and enter its authorisation code there; they go on one order and one invoice.",
  },
  {
    q: "What does it cost?",
    a: "The transfer price for that extension, charged once, which also extends the registration by a year. Prices are in the table above and on the pricing page, in rupees or dollars.",
  },
];

export default function DomainTransferPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/domain-transfer" />
      <main className="overflow-hidden">
        <RevealSection id="top" className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_.92fr] lg:px-10 lg:pb-28 lg:pt-24">
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-600">
                Domain transfer
              </p>
              <h1 className="font-display mt-4 max-w-4xl text-[clamp(3rem,6.5vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-slate-950">
                Move your domain <span className="gradient-text">without taking anything offline.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                Bring a domain from any registrar and manage it beside your hosting and
                mail. The transfer adds a year to your registration and keeps every day
                already on it, and nothing about your live site changes while it runs.
              </p>

              <div className="mt-10 grid gap-3.5 sm:grid-cols-2">
                {perks.map(({ icon: Icon, text }) => (
                  <span
                    key={text}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700"
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 text-blue-600" />
                    {text}
                  </span>
                ))}
              </div>
            </div>

            <div className="min-w-0">
              <TransferCostCard />
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Why move to us"
              title="What changes when the domain sits with your host"
              lead="Nothing about the name changes. What changes is who answers when something breaks at two in the morning."
            />
            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {why.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection id="how-it-works" className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="How a transfer runs"
              title="Five steps, most of them ours"
              lead="You do the first two at your current registrar. We do the rest and keep you posted."
            />
            <ol className="mt-14 list-none">
              {steps.map((step, index) => (
                <li
                  key={step.n}
                  className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-5 pb-9 last:pb-0 sm:grid-cols-[44px_minmax(0,1fr)_160px]"
                >
                  {index < steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-[21px] top-11 w-px bg-slate-200"
                    />
                  ) : null}
                  <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-sm font-bold text-blue-600">
                    {step.n}
                  </span>
                  <div className="min-w-0 pt-1.5">
                    <h3 className="font-display text-lg font-semibold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[620px] text-sm leading-7 text-slate-600">
                      {step.text}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 sm:hidden">
                      {step.time}
                    </span>
                  </div>
                  <span className="hidden pt-2 text-xs font-bold uppercase tracking-[.1em] text-slate-400 sm:block">
                    {step.time}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-4xl border-t border-slate-200 pt-7 text-sm leading-7 text-slate-500">
              Most gTLD transfers complete within 24 hours when both approvals come back
              quickly. Registries allow up to five days before a transfer completes
              automatically, and country extensions follow their own process.
            </p>
          </div>
        </RevealSection>

        <RevealSection className="bg-[#eef4ff]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Before you start"
              title="Four things that decide whether it goes through today"
              lead="Every failed transfer we see comes down to one of these."
            />
            <div className="mt-12 grid gap-3.5 md:grid-cols-2">
              {checks.map((check) => (
                <div
                  key={check.title}
                  className="flex gap-3.5 rounded-2xl border border-blue-100 bg-white px-5 py-5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold text-slate-950">{check.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">{check.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-4xl text-sm leading-6 text-slate-600">
              Not sure about any of these? Send us the domain and we will look up its
              status, tell you what is blocking it and what to click.
            </p>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <TransferPrices />
            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-slate-200 pt-7">
              <p className="max-w-[620px] text-sm leading-6 text-slate-500">
                Some country extensions work differently, and a few cannot be transferred
                at all while a dispute or a registry hold is open. We check before taking
                payment.
              </p>
              <Link
                href="/domain-pricing"
                className="text-sm font-semibold text-blue-600 transition hover:underline"
              >
                See every extension and price →
              </Link>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-10 lg:pb-28">
            <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white sm:p-12 lg:p-16">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl" />
              <div className="absolute inset-0 bg-grid opacity-[0.35]" />
              <div className="relative">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                  Staying online
                </p>
                <h2 className="font-display mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Why nothing goes dark during a transfer
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                  A transfer changes who bills you for the name. It does not, by itself,
                  move your website or your mail.
                </p>

                <div className="mt-10 grid gap-x-8 gap-y-7 lg:grid-cols-3">
                  {stayingOnline.map((item) => (
                    <div key={item.title} className="border-t border-white/20 pt-6">
                      <h3 className="text-[17px] font-semibold text-white">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-7 text-slate-300">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-10 lg:pb-28">
            <SectionHeading
              eyebrow="When a transfer stalls"
              title="The usual reasons, and what fixes each one"
              lead="If a transfer has not moved in a day, it is almost always one of these."
            />
            <dl className="mt-14 grid">
              {stalls.map((item, index) => (
                <div
                  key={item.title}
                  className={`grid gap-x-10 gap-y-2 border-b border-slate-200 py-6 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] ${
                    index === 0 ? "border-t" : ""
                  }`}
                >
                  <dt className="font-display text-base font-semibold text-slate-950">
                    {item.title}
                  </dt>
                  <dd className="text-sm leading-7 text-slate-600">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-4xl text-sm leading-6 text-slate-500">
              Every stalled transfer we take on gets a status and a next action, not an
              automated reply telling you to contact your old registrar.
            </p>
          </div>
        </RevealSection>

        <RevealSection className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Keep reading" title="Related pages" />
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <span className="block font-display text-lg font-semibold text-slate-950 transition group-hover:text-blue-600">
                    {item.title}
                  </span>
                  <span className="mt-2 block flex-1 text-sm leading-6 text-slate-600">
                    {item.text}
                  </span>
                  <span className="mt-4 block text-sm font-semibold text-blue-600">
                    Read more →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-10">
            <SectionHeading
              eyebrow="Questions"
              title="About moving a domain"
              lead="What people ask before starting a transfer."
            />
            <FaqPanel items={faq} />
          </div>
        </RevealSection>

        <CtaBanner
          eyebrow="Domain transfer"
          title="Bring your domains home"
          body="Send us the list and we will check each one, tell you what is blocking it and move them together."
          ctaLabel="Start a transfer"
          ctaHref="#top"
          secondaryLabel="Talk to an expert"
          secondaryHref="/contact"
        />
      </main>
      <Footer />
    </>
  );
}
