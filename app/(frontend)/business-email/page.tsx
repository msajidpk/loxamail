import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import BusinessEmailCard from "@/components/marketing/BusinessEmailCard";
import SectionHeading from "@/components/marketing/SectionHeading";
import ServiceCard from "@/components/marketing/ServiceCard";
import Stepper from "@/components/marketing/Stepper";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import CtaBanner from "@/components/marketing/CtaBanner";
import {
  Mail,
  Mailbox,
  Check,
  Sparkles,
  CalendarClock,
  Clock,
  Video,
  MessagesSquare,
  CalendarCheck,
  ShieldCheck,
  KeyRound,
  Lock,
  Trash2,
  History,
  EyeOff,
  Store,
  Briefcase,
  Scale,
  Layers,
  Monitor,
  Smartphone,
  FolderOpen,
  CheckCircle2,
  ArrowRight,
  MessageCircleQuestion,
  Phone,
  Headset,
} from "lucide-react";
import PlansSection from "@/components/marketing/PlansSection";
import Link from "next/link";

import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";
import { FreeEmailToolsSection } from "@/components/marketing/EmailResourcePage";

export async function generateMetadata() {
  return managedPathMetadata("/business-email");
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

function FeatureValue({ value }: { value: string }) {
  if (value === "✓") {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <Check className="h-3 w-3" />
      </span>
    );
  }
  if (value === "–") {
    return <span className="text-slate-300">—</span>;
  }
  return <>{value}</>;
}

const compareRows: { group: string; icon: typeof Mail; tone: string; rows: [string, string, string, string?][] }[] = [
  {
    group: "Mailboxes and users",
    icon: Mailbox,
    tone: "blue",
    rows: [
      ["Mailbox size", "10 GB", "25 GB", "Included storage for mail"],
      ["Maximum mailbox size", "50 GB", "200 GB", "With extra storage added"],
      ["Mix plans on one domain", "✓", "✓", "Different people on different plans, same domain"],
      ["Shared storage pool", "✓", "✓", "Move storage between mailboxes as needs change"],
      ["Emails sent per day", "300", "1,200", "Per mailbox"],
      ["Deleted mail recovery", "30 days", "365 days", "Daily archive you can restore from"],
      ["Free migration", "✓", "✓", "We move your mail from your current provider"],
    ],
  },
  {
    group: "Webmail and productivity",
    icon: Sparkles,
    tone: "violet",
    rows: [
      ["Webmail", "✓", "✓", "Works in any browser, on any device"],
      ["AI writing assistant", "✓", "✓", "Draft, summarise, reply and translate"],
      ["Schedule send and snooze", "✓", "✓", "Send later, or hide a message until you are ready"],
      ["Chat and video calls", "–", "✓", "Built into webmail"],
      ["Team chat by topic", "–", "✓", "Group discussions organised into topics"],
      ["Online booking page", "–", "✓", "Clients pick a free slot in your calendar"],
    ],
  },
  {
    group: "Files and documents",
    icon: FolderOpen,
    tone: "amber",
    rows: [
      ["Personal drive", "5 GB", "15 GB", "Private file storage inside webmail"],
      ["Word, Excel, PowerPoint and PDF", "View only", "Edit and co-edit", "Open documents in the browser"],
      ["Real-time co-editing", "–", "✓", "Several people in one document at once"],
      ["Desktop and mobile apps", "–", "Free apps, offline editing", "Syncs back when online"],
    ],
  },
  {
    group: "Apps and devices",
    icon: Smartphone,
    tone: "cyan",
    rows: [
      ["Connection protocols", "IMAP · POP · SMTP", "+ ActiveSync · CalDAV · CardDAV", "How email apps connect"],
      ["Desktop apps", "Email", "Email, calendar, contacts", "Outlook, Apple Mail, Thunderbird"],
      ["Phones and tablets", "Email", "Email, calendar, contacts", "iPhone, Android and any app"],
    ],
  },
  {
    group: "Security and control",
    icon: ShieldCheck,
    tone: "emerald",
    rows: [
      ["Spam and virus filtering", "✓", "✓", "Every message scanned, with allow and block lists"],
      ["Two-factor login", "✓", "✓", "A second step on top of the password"],
      ["Your logo on the webmail login", "✓", "✓", "Branded sign-in page for your company"],
      ["One inbox for several mailboxes", "–", "✓", "Read Basic and Enhanced mailboxes together"],
      ["Control panel", "✓", "✓", "Aliases, forwards, lists, catch-alls, autoresponders"],
    ],
  },
];

const webmailFeatures = [
  {
    title: "AI writing assistant",
    icon: Sparkles,
    text: "Turn a few bullet points into a finished email, summarise a long thread, suggest a reply, translate a message or search your mail in plain words. It runs on an AI provider key you choose, so your mail is not used to train public models.",
    badge: "Basic and Enhanced",
  },
  {
    title: "Schedule send",
    icon: CalendarClock,
    text: "Write now and have the email arrive at nine tomorrow, or on the day a payment falls due, even weeks ahead.",
    badge: "Basic and Enhanced",
  },
  {
    title: "Snooze",
    icon: Clock,
    text: "Clear a message out of the inbox until the moment you can deal with it, and get a reminder when it comes back.",
    badge: "Basic and Enhanced",
  },
  {
    title: "Chat and video calls",
    icon: Video,
    text: "One-to-one chat and video calls from inside webmail, with screen sharing, recording, password-protected rooms and a lobby for guests.",
    badge: "Enhanced",
  },
  {
    title: "Team chat by topic",
    icon: MessagesSquare,
    text: "Group conversations sorted into channels and topics, so a decision made last month is easy to find again. Share files and code inline.",
    badge: "Enhanced",
  },
  {
    title: "Online booking page",
    icon: CalendarCheck,
    text: "Share a link and let clients book a free slot in your calendar, with buffer times and a video call link sent automatically. No more back-and-forth to find a time.",
    badge: "Enhanced",
  },
];

const documentFeatures = [
  "Word, Excel, PowerPoint and PDF files, created or edited in the browser",
  "Live co-editing with named cursors and chat inside the document",
  "Version history with one-click restore",
  "Share by link with view or edit rights, and revoke it any time",
  "Free desktop and mobile apps, with offline editing that syncs back",
  "Basic mailboxes get 5 GB of drive and can view and download files",
];

const appClients = [
  "Microsoft Outlook",
  "Apple Mail",
  "Thunderbird",
  "eM Client",
  "Gmail app on Android",
  "Mail on iPhone and iPad",
  "Outlook for iOS and Android",
  "Any IMAP or ActiveSync app",
];

const securityFeatures = [
  { title: "Spam and virus filtering", icon: ShieldCheck, tone: "emerald", text: "Every incoming message is scanned before it reaches the inbox. Fine-tune it with your own allow and block lists for addresses, domains and IPs." },
  { title: "Two-factor login", icon: KeyRound, tone: "blue", text: "Add a code from your phone to the password on webmail, and use separate app passwords for desktop and phone apps. Available on Basic and Enhanced." },
  { title: "Encrypted connections", icon: Lock, tone: "indigo", text: "Webmail, IMAP, POP and SMTP all run over TLS 1.2 with forward secrecy, and mail to other servers is encrypted whenever they support it." },
  { title: "Deleted mail recovery", icon: Trash2, tone: "amber", text: "A daily archive of every folder means a deleted message can be brought back: for 30 days on Basic, and a full year on Enhanced." },
  { title: "Sign-in history", icon: History, tone: "violet", text: "Each user can see recent logins, and administrators are warned about suspicious access to accounts on the domain." },
  { title: "Ad-free and private", icon: EyeOff, tone: "rose", text: "No ads in webmail, no mining of your messages, and passwords stored only as strong one-way hashes." },
];

const adminFeatures = [
  "Create and manage mailboxes",
  "Aliases and extra addresses",
  "Forwards",
  "Distribution lists",
  "Catch-all addresses",
  "Domain aliases",
  "Out of office and autoresponders",
  "Message delivery rules",
  "Shared folders",
  "Allow and block lists",
  "Your logo on the webmail login",
  "Attachments up to 50 MB",
  "API access",
];

const migrationSteps = [
  { number: "1", title: "Tell us what you have", description: "Your domain, the mailboxes you want to move and where they are hosted today. We confirm the plan and a date with you." },
  { number: "2", title: "We copy your mail", description: "We copy every folder from your old mailboxes while you carry on using them, so nobody stops working." },
  { number: "3", title: "Point the domain at us", description: "The domain's mail records are pointed at your new mailboxes, so new mail starts arriving with us." },
  { number: "4", title: "A final pass", description: "A second copy picks up anything that arrived during the switch, and your team signs in to the new mailboxes." },
];

const migrationSources = [
  "Gmail and Google Workspace",
  "Microsoft 365 and Exchange",
  "Zoho Mail",
  "cPanel hosting",
  "GoDaddy and other hosts",
  "Any IMAP mailbox",
];

const planGuide = [
  { title: "Shops, clinics and small offices", icon: Store, tone: "blue", text: "Professional addresses for a handful of people who mainly send and receive email and use webmail or a phone.", pick: "Basic" },
  { title: "Growing companies and consultants", icon: Briefcase, tone: "violet", text: "Calendars shared across phones and laptops, client documents edited together, and a booking page for meetings.", pick: "Enhanced" },
  { title: "Finance, legal and Outlook-first teams", icon: Scale, tone: "emerald", text: "People who work in Outlook all day, with calendar and contacts synced to every device and a year of deleted-mail recovery behind them.", pick: "Enhanced" },
  { title: "Teams needing Google or Microsoft apps", icon: Layers, tone: "amber", text: "Give the few who need Docs, Meet, Teams or desktop Office a licence, and everyone else a mailbox from us on the same domain.", pick: "Mix with Google Workspace or Microsoft 365" },
];

export const faqItems = [
  { q: "Can I use my own domain name?", a: "Yes. Every mailbox uses your domain, such as name@yourcompany.pk. If you do not have a domain yet, you can register one with us first." },
  { q: "Can different people be on different plans?", a: "Yes. Basic and Enhanced mailboxes can live on the same domain, and storage is pooled across them. You pay for each mailbox's plan, not the most expensive one." },
  { q: "Will I lose email when I move to you?", a: "We copy every folder from your old provider before the domain is switched over, then run a second pass afterwards to pick up anything that arrived in between. Migration is free on every plan." },
  { q: "What happens when a mailbox fills up?", a: "Add storage in 25 GB steps, up to 50 GB on Basic and 200 GB on Enhanced, or move spare space across from another mailbox in your pool." },
  { q: "Does it work with Outlook?", a: "Yes. Basic and Enhanced connect to Outlook over IMAP for email, and Enhanced can add calendar and contacts with a free sync add-in." },
  { q: "Can I get my email on my phone?", a: "Yes, on iPhone, Android and any standard mail app. Basic syncs email; Enhanced also syncs calendar and contacts over ActiveSync." },
  { q: "How is this different from Google Workspace or Microsoft 365?", a: "Our mailboxes cost less than half of either entry plan and include webmail, calendars and document editing. If your team needs Google's apps or the Office desktop apps and Teams, we sell those too, and you can mix them with our mailboxes on one domain." },
  { q: "Can I recover an email I deleted?", a: "Yes. Every folder is archived daily, and deleted mail can be restored for 30 days on Basic and for a year on Enhanced." },
  { q: "How do I pay?", a: "In rupees, by Visa, Mastercard, JazzCash or Easypaisa, through the client area where your invoices are kept." },
];

export default function BusinessEmailPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/business-email" />
      <JsonLd data={faqJsonLd(faqItems)} />

      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl animate-glow-pulse" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-28 lg:pt-24">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm animate-fade-up">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                Business Email Hosting in Pakistan
              </div>

              <h1 className="font-display max-w-4xl text-[clamp(3rem,6.5vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-slate-950">
                Professional business email.
                <br />
                <span className="gradient-text">On your own domain.</span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                Give everyone on your team an address at yourcompany.pk, with
                webmail, calendars, file storage and spam protection built in.
                Mix plans on one domain, pay in rupees, and we move your existing
                mail across for free.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#plans" className="group rounded-full bg-slate-950 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25">
                  Compare plans <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href="#features" className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600">
                  See every feature
                </a>
              </div>
            </div>

            <div className="w-full max-w-xl lg:ml-auto">
              <BusinessEmailCard />

              <ul className="mt-24 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-xl">
                {[
                  "Mailboxes up to 200 GB",
                  "99.9% uptime commitment",
                  "Free migration",
                  "24/7 support from LoxaMail",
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
            </div>
          </div>
        </section>

        <section id="plans" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <SectionHeading
                eyebrow="Plans and prices"
                title="Two mailboxes, one domain, pay per person"
              />
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                Prices are per mailbox per month. Put the whole team on one
                plan, or mix both on the same domain and pay only for what each
                person uses. Extra mailbox storage: PKR 270 per 25 GB, added to
                any mailbox up to its plan&apos;s limit.
              </p>
            </div>

            <PlansSection />

            <p className="mt-8 text-sm text-slate-500">
              Prices are per mailbox per month and exclude taxes where they
              apply. Longer terms are billed up front for the whole term.
              Migration from your current provider is free on every plan.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f9fc]">
          <div className="mx-auto max-w-7xl px-6 pb-20 pt-6 sm:px-8 lg:px-10 lg:pb-28">
            <SectionHeading
              eyebrow="Need a full office suite?"
              title="We also sell Google Workspace and Microsoft 365"
              lead="If your team needs Google Docs and Meet, or the Office desktop apps and Teams, buy them from us and pay in rupees. You can also give only the people who need them a Google or Microsoft licence and put everyone else on our mailboxes, on the same domain."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <ServiceCard
                index="01"
                title="Google Workspace"
                text="Gmail on your domain with Drive, Docs, Sheets, Meet and Gemini built in. A good fit for teams that already work in Google's apps."
                className="bg-[#eef9f3]"
                icon={<Mail className="h-8 w-8" />}
              />
              <ServiceCard
                index="02"
                title="Microsoft 365"
                text="Outlook and Exchange mailboxes with Teams, OneDrive and, on Standard and Premium, the Word, Excel and PowerPoint desktop apps."
                className="bg-[#fff4e8]"
                icon={<Mailbox className="h-8 w-8" />}
              />
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Google Workspace and Microsoft 365 prices are their published list
              prices on an annual commitment, and both are also available month
              to month. Our Basic and Enhanced mailboxes cost less than half of
              either entry plan — ours start at PKR 900 a mailbox.
            </p>
          </div>
        </section>

        <section id="compare" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Compare every feature"
              title="What each mailbox includes"
              lead="Side by side, so you can give each person the mailbox that suits how they work. Both can share one domain."
            />

            <div className="mt-12 space-y-10">
              {compareRows.map((group) => (
                <div key={group.group}>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[group.tone]} text-white shadow-lg`}
                    >
                      <group.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      {group.group}
                    </h3>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-left">
                          <th className="px-5 py-3 font-semibold text-slate-700">Feature</th>
                          <th className="px-5 py-3 font-semibold text-slate-700">Basic</th>
                          <th className="px-5 py-3 font-semibold text-blue-700">Enhanced</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {group.rows.map(([feature, basic, enhanced, note]) => (
                          <tr key={feature} className="transition hover:bg-blue-50/40">
                            <td className="px-5 py-4">
                              <p className="font-medium text-slate-900">{feature}</p>
                              {note ? <p className="mt-0.5 text-xs text-slate-400">{note}</p> : null}
                            </td>
                            <td className="px-5 py-4 text-slate-600">
                              <FeatureValue value={basic} />
                            </td>
                            <td className="bg-blue-50/30 px-5 py-4 font-medium text-slate-900">
                              <FeatureValue value={enhanced} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Mix plans on one domain"
              title="Pay for the mailbox each person needs, not the most expensive one"
              lead="Most offices have a few people who live in their inbox and many who check it twice a day. Put them on different plans under the same domain. Everyone keeps a normal address, and storage is pooled, so you can hand space to whoever needs it without paying for more."
            />

            <div className="mt-12 overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                  <Layers className="h-5 w-5" />
                </span>
                <p className="font-display text-lg font-semibold text-slate-950">
                  One pool, shared across the team
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: Mailbox, tone: "blue", label: "Two Basic mailboxes", value: "10 GB each" },
                  { icon: Mailbox, tone: "violet", label: "Two Enhanced mailboxes", value: "25 GB each" },
                  { icon: Layers, tone: "indigo", label: "Total pool", value: "70 GB" },
                  { icon: Sparkles, tone: "emerald", label: "Give the sales lead", value: "32 GB" },
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                  >
                    <span
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[tile.tone]} text-white shadow-md`}
                    >
                      <tile.icon className="h-5 w-5" />
                    </span>
                    <p className="font-display mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                      {tile.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{tile.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-500">
                Two Basic mailboxes (10 GB each) and two Enhanced (25 GB each)
                make a 70 GB pool. Give the sales lead 32 GB without buying more,
                and keep the rest in reserve.
              </p>
            </div>
          </div>
        </section>

        <section id="features" className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-blue-300">
              Webmail that does more
            </p>
            <h2 className="font-display mt-4 max-w-xl text-4xl font-semibold tracking-[-.045em] sm:text-6xl">
              Built for the working day,
              <br />
              <span className="gradient-text">not just the inbox.</span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Webmail runs in any browser, on a desktop or a phone, and is
              available in more than 30 languages.
            </p>

            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {webmailFeatures.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-white/10 bg-white/[.05] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[.09]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-blue-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-300">
                      {f.badge}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{f.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-slate-500">
              The AI assistant needs an API key from an AI provider, which your
              administrator adds once for the domain. The provider bills for
              what you use.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Documents and drive"
              title="Open, edit and share office files without an Office licence"
              lead="Every Enhanced mailbox comes with 15 GB of private drive and a document editor in the browser. Open an attachment, edit it with a colleague at the same time, and send it back, all without leaving webmail."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {documentFeatures.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm">
                    <Check className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-slate-500">
              15 GB drive with every Enhanced mailbox. Basic mailboxes get 5 GB
              of drive and can view and download files.
            </p>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Apps and devices"
              title="Keep the email app you already use"
              lead="Every mailbox works in webmail and in standard email apps. The plan decides how much syncs beyond email itself. Basic: IMAP · POP · SMTP. Enhanced adds ActiveSync, CalDAV and CardDAV."
            />

            <div className="mt-12 flex flex-wrap gap-3">
              {appClients.map((client) => (
                <span
                  key={client}
                  className="rounded-full border border-blue-100 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600"
                >
                  {client}
                </span>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                  <Monitor className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-950">Desktop</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Basic: email in any desktop app over IMAP or POP. Enhanced:
                  email over IMAP, plus calendar and contacts with CalDAV and
                  CardDAV. Outlook needs a free sync add-in.
                </p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg">
                  <Smartphone className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-950">Phones and tablets</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Basic: email in any phone mail app over IMAP. Enhanced: email,
                  calendar and contacts over ActiveSync, CalDAV and CardDAV.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Security and privacy"
              title="Private by default, protected at every login"
              lead="Your email is not scanned for advertising and never sold. These are the protections behind every mailbox."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {securityFeatures.map((f) => (
                <div
                  key={f.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[f.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[f.tone]} text-white shadow-lg`}
                  >
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-5 font-display text-lg font-semibold text-slate-950">{f.title}</h3>
                  <p className="relative mt-2 text-sm leading-6 text-slate-600">{f.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Mail service is covered by our 99.9% uptime commitment, the same
              one that applies to our hosting.
            </p>
          </div>
        </section>

        <section className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-300">
              Control panel
            </p>
            <h2 className="font-display mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Everything an administrator needs, without a support ticket
            </h2>

            <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {adminFeatures.map((item) => (
                <div
                  key={item}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[.09]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-400/15 text-blue-300 transition group-hover:bg-blue-500 group-hover:text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-medium text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div>
              <SectionHeading
                eyebrow="Free migration"
                title="We move your existing mail across for you"
                lead="Moving email is the part people put off. Tell us where your mail lives now and we do the move for you, on every plan, at no charge."
              />

              <h3 className="font-display mt-10 text-lg font-semibold text-slate-950">
                We move people from
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {migrationSources.map((source) => (
                  <span key={source} className="rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-medium text-slate-600">
                    {source}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-sm text-slate-500">
                From Microsoft 365 and Exchange we import an Outlook data file
                instead, which also brings calendars and contacts. Contacts and
                calendars from other providers can be imported from standard
                export files.
              </p>
            </div>

            <Stepper steps={migrationSteps} />
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Which plan fits"
              title="Pick by how people work, not by job title"
              lead="A quick guide. If you are unsure, tell us how your team works and we will suggest a mix."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {planGuide.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[item.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[item.tone]} text-white shadow-lg`}
                  >
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-5 font-display text-lg font-semibold text-slate-950">{item.title}</h3>
                  <p className="relative mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                  <p className="relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {item.pick}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 sm:px-8 lg:grid-cols-2 lg:px-10">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Questions"
                title="Business email, answered"
                lead="What people usually ask before they move their email to us. Not sure which plan suits your team? Talk to us."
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
                  Our team answers around the clock, before and after you order.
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
                {["Free migration", "Pay per person", "99.9% uptime"].map((chip) => (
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

        <FreeEmailToolsSection />

        <CtaBanner
          eyebrow="Get started"
          title="Put your email on your own domain this week"
          body="Choose a plan for each person, and we will move your existing mail across for free."
          ctaLabel="Compare plans"
          ctaHref="#plans"
        />
      </main>

      <Footer />
    </>
  );
}
