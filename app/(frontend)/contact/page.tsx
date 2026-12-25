import { site } from "@/content/site";
import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import ContactForm from "@/components/marketing/ContactForm";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import CtaBanner from "@/components/marketing/CtaBanner";
import { Mail, MapPin, Phone, Headphones, AlertTriangle, LifeBuoy, Sparkles, Receipt, KeyRound, Building2, MessageCircle, Clock, ArrowUpRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/contact");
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

const channels = [
  {
    icon: Phone,
    tone: "blue",
    label: "Sales and general enquiries",
    value: "03024599997",
    sub: "Plans, pricing, migrations and anything else",
    href: "tel:+923024599997",
  },
  {
    icon: Headphones,
    tone: "emerald",
    label: "24/7 helpline",
    value: "03024599997",
    sub: "Open every hour, including public holidays",
    href: "tel:+923024599997",
  },
  {
    icon: Mail,
    tone: "violet",
    label: "Email",
    value: "hello@loxamail.com",
    sub: "For questions that do not need an answer today",
    href: "mailto:hello@loxamail.com",
  },
];

const routes: {
  title: string;
  text: string;
  icon: typeof Mail;
  tone: string;
  actions: [string, string][];
}[] = [
  {
    title: "A website or email is down right now",
    icon: AlertTriangle,
    tone: "rose",
    text: "Call the helpline. A phone call is the quickest thing to act on, and the line is answered at any hour. Have the domain name ready.",
    actions: [["Call 03024599997", "tel:+923024599997"]],
  },
  {
    title: "A technical question that can wait a few hours",
    icon: LifeBuoy,
    tone: "blue",
    text: "Open a support ticket. It keeps the whole conversation, logs and screenshots in one place. If you are already a customer, sign in first so the ticket is attached to your account.",
    actions: [
      ["Open a ticket", "https://billing.loxamail.com/portal/support"],
      ["Sign in first", "https://billing.loxamail.com/login"],
    ],
  },
  {
    title: "Choosing a plan, or moving your email to us",
    icon: Sparkles,
    tone: "violet",
    text: "Answer a few plain questions and our team emails you a proposal within one working day, or call the sales line. Tell us what you run today and we will say which plan fits.",
    actions: [
      ["Get a quote", "#message"],
      ["Call 03024599997", "tel:+923024599997"],
    ],
  },
  {
    title: "Invoices, payments and renewals",
    icon: Receipt,
    tone: "amber",
    text: "Your invoices, payment history and renewal dates are all in the client area. Sign in with the email address the account was opened with.",
    actions: [["Go to the client area", "https://billing.loxamail.com/login"]],
  },
  {
    title: "Locked out of your client area",
    icon: KeyRound,
    tone: "emerald",
    text: "Reset the password yourself with the email address on the account. If you no longer have access to that address, call the office line.",
    actions: [
      ["Reset your password", "https://billing.loxamail.com/forgot-password"],
      ["Call 03024599997", "tel:+923024599997"],
    ],
  },
];

const prep = [
  {
    title: "The domain or service",
    text: "The domain name, or the name of the plan or server, so we look at the right account from the first message.",
  },
  {
    title: "The email on your account",
    text: "The address you signed up with, so we can find your account without guessing.",
  },
  {
    title: "What happened, and when",
    text: "What you were doing, what you expected, and roughly when it started. Something that began after a change is quicker to trace.",
  },
  {
    title: "The exact error",
    text: 'Copy the message word for word, or attach a screenshot. "It is not working" and "Error 500 on the checkout page" lead to very different first steps.',
  },
];

const contactTerms: { icon: typeof Mail; tone: string; term: string; value: string; href: string }[] = [
  { icon: Building2, tone: "blue", term: "Office", value: "03024599997", href: "tel:+923024599997" },
  { icon: Headphones, tone: "emerald", term: "24/7 helpline", value: "03024599997", href: "tel:+923024599997" },
  { icon: MessageCircle, tone: "cyan", term: "WhatsApp", value: "03024599997", href: "https://wa.me/923024599997" },
  { icon: Mail, tone: "violet", term: "Email", value: "hello@loxamail.com", href: "mailto:hello@loxamail.com" },
];

export const faqItems = [
  {
    q: "What is the quickest way to report a service that is down?",
    a: "Call the 24/7 helpline on 03024599997 and give the domain name. It is answered at any hour, including public holidays, and a call is quicker to act on than an email or a ticket.",
  },
  {
    q: "Which number should I call?",
    a: "Call 03024599997. The line is answered around the clock for problems with a service that is already running, and in office hours for sales, pricing, migrations and general enquiries.",
  },
  {
    q: "Do I need an account to open a support ticket?",
    a: "No. Anyone can open one with their name and email address. If you are already a customer, sign in to the client area first so the ticket is linked to your account and services.",
  },
  {
    q: "Where do I find my invoices?",
    a: "In the client area at billing.loxamail.com. Sign in with the email address on your account to see every invoice, what has been paid and when each service renews.",
  },
  {
    q: "How can I pay?",
    a: "We accept Visa, Mastercard, JazzCash and Easypaisa. Your invoices are in the client area at billing.loxamail.com.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/contact" />
      <JsonLd data={faqJsonLd(faqItems)} />

      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl animate-glow-pulse" />

          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 sm:px-8 lg:px-10 lg:pb-28 lg:pt-24">
            <SectionHeading
              eyebrow="Contact"
              title="Talk to the people who run your email."
              lead="Call, write or open a ticket. If a service is down, the helpline is answered around the clock, public holidays included. For everything else, pick the route below that fits what you need."
            />

            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              <MapPin className="h-4 w-4 text-blue-600" />
              Based in Lahore since 2007
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {channels.map(({ icon: Icon, label, value, sub, href, tone }) => (
                <a
                  key={label}
                  href={href}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${tones[tone]} text-white shadow-lg`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <p className="relative mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {label}
                  </p>

                  <p className="relative font-display mt-1.5 text-xl font-semibold text-slate-950">
                    {value}
                  </p>

                  <p className="relative mt-1 text-sm text-slate-500">{sub}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Which way to reach us"
              title="Start in the right place and skip the hand-offs"
              lead="Five common reasons people get in touch, and the route that suits each. Customers and newcomers can use all of them."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {routes.map((route) => (
                <div
                  key={route.title}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:bg-white hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[route.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />

                  <div className="relative flex items-start gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[route.tone]} text-white shadow-lg`}
                    >
                      <route.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-slate-950">
                      {route.title}
                    </h3>
                  </div>

                  <p className="relative mt-4 flex-1 text-sm leading-6 text-slate-600">
                    {route.text}
                  </p>

                  <div className="relative mt-5 flex flex-wrap items-center gap-2.5">
                    {route.actions.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[13px] font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-600 hover:text-white"
                      >
                        {label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="message" className="bg-[#f7f9fc]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div>
              <SectionHeading
                eyebrow="Send us a message"
                title="Tell us what you use today and where you want to go"
                lead="We read every message and reply within one working day."
              />

              <ContactForm />
            </div>

            <div>
              <SectionHeading
                eyebrow="Before you get in touch"
                title="Four things that get a problem fixed faster"
                lead="Most of the back-and-forth on a support request is collecting details. Have these to hand and we can start on the problem sooner."
              />

              <ol className="mt-8 space-y-4">
                {prep.map((item, index) => (
                  <li
                    key={item.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lg hover:shadow-slate-900/5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-mono text-sm font-semibold text-white shadow-lg">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div>
              <SectionHeading
                eyebrow="Visit the office"
                title="Johar Town, Lahore"
                lead="Our office is in Johar Town, Lahore. If you would like to meet in person about a project or a migration, call first so the right person is there to see you."
              />

              <address className="relative mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm not-italic leading-6 text-slate-600">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 opacity-10 blur-2xl" />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="relative mt-4 block font-semibold text-slate-950">
                  LoxaMail
                </span>
                <span className="relative block">
                  {site.officeAddress}
                  <br />
                  Lahore, Punjab {site.postalCode}
                  <br />
                  Pakistan
                </span>
              </address>

              <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                {contactTerms.map(({ icon: Icon, tone, term, value, href }) => (
                  <div
                    key={term}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lg hover:shadow-slate-900/5"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tones[tone]} text-white shadow-md`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                        {term}
                      </dt>
                      <dd className="mt-0.5 truncate">
                        <a
                          href={href}
                          className="font-medium text-slate-900 transition hover:text-blue-600"
                        >
                          {value}
                        </a>
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=122L%20Johar%20Town%2C%20Lahore"
                target="_blank"
                rel="noreferrer"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
              >
                Get directions
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="min-h-[320px] overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <iframe
                title="LoxaMail office, 122L Johar Town, Lahore"
                src="https://maps.google.com/maps?q=122L%20Johar%20Town%2C%20Lahore&z=16&hl=en&output=embed"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#f7f9fc]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Questions"
                title="Getting hold of us"
                lead="Short answers to what people usually ask before they call."
              />

              <div className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/10 blur-2xl" />

                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                  <Clock className="h-6 w-6" />
                </span>

                <h3 className="relative mt-5 font-display text-xl font-semibold text-slate-950">
                  How fast we answer
                </h3>
                <p className="relative mt-2 text-sm leading-6 text-slate-600">
                  A rough guide, so you know what to expect before you pick a route.
                </p>

                <ul className="relative mt-6 space-y-3 border-t border-slate-100 pt-6">
                  {[
                    { icon: Headphones, tone: "emerald", label: "24/7 helpline", value: "Answered at any hour" },
                    { icon: LifeBuoy, tone: "blue", label: "Support tickets", value: "Within a couple of hours" },
                    { icon: Mail, tone: "violet", label: "Email", value: "Within one working day" },
                  ].map((row) => (
                    <li key={row.label} className="flex items-center gap-3 text-sm text-slate-700">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tones[row.tone]} text-white shadow-md`}
                      >
                        <row.icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="font-semibold text-slate-950">{row.label}</span>
                        <span className="block text-xs text-slate-500">{row.value}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-blue-600" />
                  122L Johar Town, Lahore
                </p>
              </div>
            </div>

            <FaqAccordion items={faqItems} />
          </div>
        </section>

        <CtaBanner
          eyebrow="Not a customer yet?"
          title="See what we host and what it costs"
          body="Pick a mailbox for your team, or check whether the domain you want is still free."
          ctaLabel="Explore business email"
          ctaHref="/business-email"
          secondaryLabel="Search for a domain"
          secondaryHref="/domains"
        />
      </main>

      <Footer />
    </>
  );
}
