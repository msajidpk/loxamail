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
    text: "Use the optional AI assistant to draft, summarize, translate or search messages. Review the selected provider's data handling and usage terms before enabling it.",
    badge: "Basic and Enhanced",
  },
  {
    title: "Schedule send",
    icon: CalendarClock,
    text: "Schedule messages for the planned follow-up date, while reviewing their content before sending.",
    badge: "Basic and Enhanced",
  },
  {
    title: "Snooze",
    icon: Clock,
    text: "Temporarily defer a message until the time you intend to handle it.",
    badge: "Basic and Enhanced",
  },
  {
    title: "Chat and video calls",
    icon: Video,
    text: "Use integrated conversations and meetings where the selected mailbox supports those features.",
    badge: "Enhanced",
  },
  {
    title: "Team chat by topic",
    icon: MessagesSquare,
    text: "Organize team discussions by topic and keep related files with the conversation.",
    badge: "Enhanced",
  },
  {
    title: "Online booking page",
    icon: CalendarCheck,
    text: "Publish availability for meeting bookings and configure scheduling preferences.",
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
  { title: "Spam and virus filtering", icon: ShieldCheck, tone: "emerald", text: "Review spam filtering and configure approved or blocked addresses, domains and IPs as needed." },
  { title: "Two-factor login", icon: KeyRound, tone: "blue", text: "Enable additional sign-in verification and review app-password requirements for connected devices." },
  { title: "Encrypted connections", icon: Lock, tone: "indigo", text: "Use encrypted protocol settings for supported mail applications and review the connection requirements." },
  { title: "Deleted mail recovery", icon: Trash2, tone: "amber", text: "Check the recovery window for your mailbox plan: Basic provides 30 days and Enhanced provides one year." },
  { title: "Sign-in history", icon: History, tone: "violet", text: "Review available sign-in history and administrator notifications for unusual account activity." },
  { title: "Ad-free and private", icon: EyeOff, tone: "rose", text: "Assess mailbox privacy and security settings as part of the onboarding process." },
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
  { number: "1", title: "Tell us what you have", description: "Share the domain, mailbox inventory, source platform and any migration constraints." },
  { number: "2", title: "We copy your mail", description: "Plan the initial copy of existing mail before changing the delivery records." },
  { number: "3", title: "Point the domain at us", description: "Update the mail delivery records at the agreed time after validating the destination." },
  { number: "4", title: "A final pass", description: "Reconcile messages that arrived during the change and verify user access on the new service." },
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
  { title: "Shops, clinics and small offices", icon: Store, tone: "blue", text: "For a small team that relies primarily on email, compare the Basic mailbox allocation and device access.", pick: "Basic" },
  { title: "Growing companies and consultants", icon: Briefcase, tone: "violet", text: "For staff who collaborate on files or manage appointments, review the Enhanced feature set.", pick: "Enhanced" },
  { title: "Finance, legal and Outlook-first teams", icon: Scale, tone: "emerald", text: "For frequent Outlook users, compare calendar synchronization, contacts and recovery requirements.", pick: "Enhanced" },
  { title: "Teams needing Google or Microsoft apps", icon: Layers, tone: "amber", text: "For teams using specialized productivity applications, review mailbox and suite licensing per employee.", pick: "Mix with Google Workspace or Microsoft 365" },
];

export const faqItems = [
  { q: "Can I use my own domain name?", a: "Yes. Use a company-owned domain for your mailbox addresses; register one first if needed." },
  { q: "Can different people be on different plans?", a: "Basic and Enhanced can share a domain. Review each employee's storage and feature needs before assigning plans." },
  { q: "Will I lose email when I move to you?", a: "Migration is included on the advertised mailbox plans. Prepare the mailbox list and source access so the copy and cutover can be planned." },
  { q: "What happens when a mailbox fills up?", a: "Additional mailbox storage is available in 25 GB increments within the stated Basic and Enhanced limits." },
  { q: "Does it work with Outlook?", a: "Outlook can connect through supported IMAP settings. Review Enhanced synchronization options for contacts and calendars." },
  { q: "Can I get my email on my phone?", a: "Standard mail apps can connect to the service. Compare the additional synchronization options of Enhanced." },
  { q: "How is this different from Google Workspace or Microsoft 365?", a: "Choose according to the applications your team needs: email and calendar, shared documents, Teams, Google apps or desktop Office. Compare the current licensing and features rather than assuming one plan fits everyone." },
  { q: "Can I recover an email I deleted?", a: "Review the mailbox recovery period: 30 days on Basic and one year on Enhanced." },
  { q: "How do I pay?", a: "Check available payment methods and the total per mailbox before checkout." },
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
                Create a professional email identity for every employee under your company domain. Compare storage, calendar, file features and access requirements, with help planning a migration from your existing provider.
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
                Plan mailbox subscriptions by role. Basic and Enhanced may be combined on a domain, and additional storage costs PKR 270 per 25 GB within the applicable limit.
              </p>
            </div>

            <PlansSection />

            <p className="mt-8 text-sm text-slate-500">
              Compare the price per mailbox, selected billing term, taxes and migration scope before ordering.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f9fc]">
          <div className="mx-auto max-w-7xl px-6 pb-20 pt-6 sm:px-8 lg:px-10 lg:pb-28">
            <SectionHeading
              eyebrow="Need a full office suite?"
              title="We also sell Google Workspace and Microsoft 365"
              lead="For teams that depend on a particular productivity suite, compare Microsoft 365 and Google Workspace licensing with standalone business email."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <ServiceCard
                index="01"
                title="Google Workspace"
                text="Consider Google Workspace when your team primarily works with Gmail, Docs, Sheets and Meet."
                className="bg-[#eef9f3]"
                icon={<Mail className="h-8 w-8" />}
              />
              <ServiceCard
                index="02"
                title="Microsoft 365"
                text="Consider Microsoft 365 when your staff relies on Outlook, Exchange, Teams and the Office apps included in the selected license."
                className="bg-[#fff4e8]"
                icon={<Mailbox className="h-8 w-8" />}
              />
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Suite licensing depends on the selected plan and term. LoxaMail mailbox plans start at PKR 900 per mailbox per month.
            </p>
          </div>
        </section>

        <section id="compare" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Compare every feature"
              title="What each mailbox includes"
              lead="Compare Basic and Enhanced against the needs of each mailbox user, including storage, collaboration and recovery."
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
              lead="Build a mailbox inventory first. Identify users who need more storage or collaboration features and assign a suitable plan to each."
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
              lead="Enhanced includes a 15 GB drive and browser document editing. Review file-sharing permissions before inviting colleagues to collaborate."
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
              lead="For every user, confirm the email protocol and whether their device also needs contact or calendar synchronization."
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
              lead="Review these available controls when preparing accounts for staff, particularly sign-in security and message recovery."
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
                lead="Before switching providers, prepare a mailbox inventory and identify calendars, contacts or archives that may need a separate migration approach."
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
              lead="Choose a mailbox plan according to how each employee works, not just the number of accounts."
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
                lead="Use these questions to prepare for licensing, device setup and mail migration."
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
          body="Compare plans for your team and request help organizing the move to your new company email service."
          ctaLabel="Compare plans"
          ctaHref="#plans"
        />
      </main>

      <Footer />
    </>
  );
}
