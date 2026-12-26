import Link from "next/link";
import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import CtaBanner from "@/components/marketing/CtaBanner";
import ManagedCloudPlans from "@/components/marketing/ManagedCloudPlans";
import ManagedCloudUseCases from "@/components/marketing/ManagedCloudUseCases";
import ManagedCloudDataCentres from "@/components/marketing/ManagedCloudDataCentres";
import { Check, Server, Headphones, Code2, ShieldCheck, Cpu, LayoutGrid, LifeBuoy, Zap, Wallet, Sparkles, Gauge, Mail, Globe, BarChart3, Leaf, Wind, HardHat, BatteryCharging, Headset, MessageCircleQuestion, Phone, ArrowRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/managed-cloud");
}

const heroChips = [
  "Unlimited websites on every server",
  "99.99% uptime guarantee",
  "24/7 expert support",
  "No contract, cancel any time",
];

const heroLocations = [
  "Dallas",
  "Los Angeles",
  "Miami",
  "Washington, D.C.",
  "Amsterdam",
  "+3 more",
];

const includedGroups = [
  {
    title: "Hosting and management",
    count: "9 included",
    icon: Server,
    items: [
      "LoxaMail control panel",
      "Unlimited websites, as far as the server allows",
      "Free, unlimited migrations",
      "Free daily backups",
      "Unlimited free SSL certificates",
      "Unlimited 10 GB mailboxes",
      "Free CDN and edge cache",
      "Image and code optimisation, no plugins",
      "AI assistant in the control panel",
    ],
  },
  {
    title: "Support and service",
    count: "5 included",
    icon: Headphones,
    items: [
      "24/7 expert support",
      "99.99% uptime guarantee",
      "Your choice of data centre",
      "Green hosting",
      "No contract, cancel any time",
    ],
  },
  {
    title: "Developer tools",
    count: "12 included",
    icon: Code2,
    items: [
      "Unlimited databases",
      "Unlimited PHP workers",
      "Optimised PHP-FPM and OPcache",
      "Multiple PHP versions",
      "Redis and Elasticsearch included",
      "SSH and SFTP access",
      "Unlimited cron jobs",
      "Unlimited FTP and SFTP accounts",
      "Git version control",
      "Full DNS management",
      "File manager",
      "WordPress, Magento and Laravel tools",
    ],
  },
  {
    title: "Security",
    count: "8 included",
    icon: ShieldCheck,
    items: [
      "Enterprise DDoS protection",
      "Web application firewall",
      "Anti-bot protection",
      "Automatic malware scanning",
      "PCI-compliant hosting",
      "FTP lock",
      "Two-factor authentication",
      "Brute-force login protection",
    ],
  },
];

const clouds = [
  {
    name: "LoxaMail Cloud",
    from: "PKR 6,600",
    text: "Compare disk capacity, bandwidth and deployment locations on the LoxaMail Cloud platform.",
    points: [
      "10 plans, from 1 to 48 cores",
      "Up to 1,920 GB SSD and 40 TB bandwidth included",
      "8 data centres in the US, Europe and Singapore",
    ],
  },
  {
    name: "AWS",
    from: "PKR 8,400",
    text: "Use AWS infrastructure with managed administration and review the included resources and usage charges.",
    points: [
      "8 plans, up to 32 cores and 128 GB RAM",
      "27 AWS regions, including Mumbai, Bahrain and the UAE",
      "AWS Shield DDoS protection",
    ],
  },
  {
    name: "Google Cloud",
    from: "PKR 27,600",
    text: "Choose Google Cloud where the region or network is important to your application, with management through LoxaMail.",
    points: [
      "8 plans, up to 64 cores and 256 GB RAM",
      "36 regions, including Mumbai, Delhi and Tel Aviv",
      "Google Cloud Armor DDoS protection",
    ],
  },
];

const expect = [
  { title: "We run the server", tone: "blue", icon: Server, text: "Managed service covers the server administration described by the plan. Agree responsibility for application updates and configuration before deployment." },
  { title: "Next-generation cloud servers", tone: "sky", icon: Cpu, text: "Review the storage and PHP runtime configuration against the requirements of your web applications." },
  { title: "Unlimited websites", tone: "indigo", icon: LayoutGrid, text: "Estimate combined site resource usage and upgrade the server allocation when capacity requires it." },
  { title: "24/7 expert support", tone: "emerald", icon: LifeBuoy, text: "Use the available technical support channels and documentation for server administration questions." },
  { title: "Fast, reliable network", tone: "amber", icon: Zap, text: "Assess network, availability and traffic requirements when sizing your environment." },
  { title: "One clear monthly price", tone: "violet", icon: Wallet, text: "Review the included support, SSL, CDN and email services alongside the server subscription." },
  { title: "Build almost anything", tone: "rose", icon: Code2, text: "Match the server environment to your application, including supported PHP, Node.js or .NET workloads." },
  { title: "Ultra-secure hosting", tone: "cyan", icon: ShieldCheck, text: "PCI-compliant hosting, malware scanning, 1 Tbps+ DDoS protection, a web application firewall, brute-force protection, FTP lock and two-factor login." },
  { title: "AI assistant", tone: "fuchsia", icon: Sparkles, text: "Some administrative tasks can use the included control panel assistant. Verify its output before applying changes." },
];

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

const toneText: Record<string, string> = {
  blue: "text-blue-600",
  sky: "text-sky-600",
  indigo: "text-indigo-600",
  emerald: "text-emerald-600",
  amber: "text-amber-600",
  violet: "text-violet-600",
  rose: "text-rose-600",
  cyan: "text-cyan-600",
  fuchsia: "text-fuchsia-600",
};

const backupPoints = [
  "Automated daily backup snapshots of files and databases",
  "On-demand snapshots whenever you want one",
  "Unlimited backups with no storage limits",
  "Fully redundant infrastructure with off-site backups",
  "No impact on server resources or performance",
  "Automatic malware detection and alerts",
];

const fullyLoaded = [
  {
    title: "Performance",
    tone: "blue",
    icon: Gauge,
    items: [
      "Customised PHP-FPM and OPcache",
      "No cap on PHP workers",
      "Redis cache and Elasticsearch",
      "NGINX edge cache",
      "Free, unlimited CDN with pre-caching",
      "Image optimisation, minification and lazy loading",
    ],
  },
  {
    title: "Developer tools",
    tone: "indigo",
    icon: Code2,
    items: [
      "SSH and SFTP access",
      "Git deployment and repositories",
      "WP-CLI",
      "Unlimited cron jobs",
      "Unlimited MySQL databases, up to 5 GB each",
      "80+ one-click apps",
    ],
  },
  {
    title: "Security",
    tone: "cyan",
    icon: ShieldCheck,
    items: [
      "Web application firewall",
      "Enterprise DDoS protection",
      "Anti-bot protection",
      "Daily malware scans with reports",
      "Two-factor login, FTP lock and brute-force protection",
      "Block visitors by IP address or country",
    ],
  },
  {
    title: "Business email",
    tone: "violet",
    icon: Mail,
    items: [
      "Unlimited 10 GB mailboxes",
      "SMTP, POP3 and IMAP",
      "Multi-level spam and virus scanning",
      "Forwarders, autoresponders and catch-alls",
      "DKIM, subaddressing and mailbox autodiscover",
      "Mail kept on a separate clustered platform",
    ],
  },
  {
    title: "Domains, DNS and SSL",
    tone: "emerald",
    icon: Globe,
    items: [
      "Advanced DNS manager with DNSSEC",
      "Unlimited subdomains and alias domains",
      "DDoS-protected DNS",
      "Register and manage domains",
      "Unlimited free SSL, including wildcard certificates",
    ],
  },
  {
    title: "Reporting and site tools",
    tone: "amber",
    icon: BarChart3,
    items: [
      "Resource usage reports",
      "Active sessions monitoring",
      "Mail logs",
      "Website password manager",
      "File permissions checker",
      "Hotlink protection",
    ],
  },
];

const migrationSteps = [
  { number: "1", title: "Choose what to move", description: "Record the sites, mailboxes, databases and dependencies that will be moved." },
  { number: "2", title: "Everything is copied across", description: "Copy the workloads to the destination and test functionality before redirecting traffic." },
  { number: "3", title: "Go live without downtime", description: "Plan the cutover and a rollback option to reduce disruption and verify data consistency." },
];

const migrationChips = ["Always free", "Unlimited sites", "Zero downtime", "No data loss"];

const greenHosting = [
  { title: "Data-centre energy information", icon: Leaf, text: "Ask about the energy profile of your selected deployment location." },
  { title: "Low-PUE data centres", icon: Wind, text: "Compare the available facility and efficiency information for your selected region." },
  { title: "Onsite technicians 24x7x365", icon: HardHat, text: "Engineers on site around the clock, every day of the year." },
  { title: "Redundant power", icon: BatteryCharging, text: "Redundant power supplies, UPS and generators behind every rack." },
];

const keepExploring = [
  { title: "Managed support", tone: "emerald", icon: LifeBuoy, text: "Ongoing administration, security and email configuration, handled for you.", href: "/support" },
  { title: "Business email", tone: "violet", icon: Mail, text: "Mailboxes on your own domain, plus Google Workspace and Microsoft 365.", href: "/business-email" },
  { title: "Web hosting", tone: "blue", icon: Server, text: "Autoscaling hosting for one or a few sites, when you do not need a whole server.", href: "/web-hosting" },
];

export const faqItems = [
  { q: "What are managed cloud servers?", a: "Managed cloud combines server infrastructure with agreed administration. Review the application stack, supported software, backups, networking and response arrangements before deployment." },
  { q: "Which cloud should I choose?", a: "Compare workload requirements, location, disk and transfer charges. LoxaMail Cloud, AWS and Google Cloud each offer different infrastructure and billing models." },
  { q: "What level of support is included?", a: "Use the available support channels and management documentation. Ask which tasks are included with the selected service." },
  { q: "Can I host several websites on one server?", a: "Yes, subject to the combined resource needs of your sites. Review disk, memory and CPU usage when planning upgrades." },
  { q: "Do I get email?", a: "Review the included 10 GB mailboxes and clustered mail service, including any capacity and configuration conditions." },
  { q: "Can I choose a different operating system?", a: "Managed servers use the AlmaLinux 9 control panel environment. Ask about unmanaged server options if another operating system is required." },
  { q: "Is SSL included?", a: "The advertised managed plans include Let's Encrypt SSL certificates. Verify issue and renewal status after DNS changes." },
  { q: "I'm used to cPanel. How hard is it to switch?", a: "The included panel provides site administration and migration tools. Schedule a migration review and test the destination before routing traffic." },
  { q: "Do AWS and Google Cloud prices include their charges?", a: "Check the selected plan, included cloud resources and separately billed variable usage such as bandwidth." },
  { q: "Is there a contract?", a: "The displayed plans use monthly terms. Review the applicable cancellation and billing conditions before ordering." },
];

export default function ManagedCloudPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/managed-cloud" />
      <JsonLd data={faqJsonLd(faqItems)} />

      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl animate-glow-pulse" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-28 lg:pt-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-600">
                Managed Cloud Servers
              </p>
              <h1 className="font-display mt-4 max-w-2xl text-[clamp(2.6rem,5.5vw,4.6rem)] font-semibold leading-[.97] tracking-[-0.055em] text-slate-950">
                High-performance managed cloud servers on{" "}
                <span className="gradient-text">LoxaMail Cloud, AWS or Google Cloud.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
                Deploy business websites and applications on cloud infrastructure with an administration plan. Compare the platform, region, resource allocation, backup requirements and variable usage before choosing.
              </p>

              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {heroChips.map((chip) => (
                  <li key={chip} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <Check className="h-3 w-3" />
                    </span>
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#plans" className="rounded-full bg-slate-950 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/25">
                  See plans and prices
                </a>
                <Link href="/contact" className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-600">
                  Talk to an expert
                </Link>
              </div>
            </div>

            <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5 lg:ml-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                LoxaMail Cloud
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Review the LoxaMail Cloud locations and compare storage and bandwidth allowances.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-y border-slate-100 py-5 text-center">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">From</p>
                  <p className="font-display mt-1 text-base font-semibold text-slate-950">PKR 6,600</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">Locations</p>
                  <p className="font-display mt-1 text-base font-semibold text-slate-950">8</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">Sizes</p>
                  <p className="font-display mt-1 text-base font-semibold text-slate-950">10</p>
                </div>
              </div>

              <p className="mt-5 text-xs uppercase tracking-wide text-slate-400">
                Smallest size
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-slate-950">
                Micro
              </p>
              <p className="text-sm text-slate-600">1 vCPU · 1 GB · 25 GB</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {heroLocations.map((loc) => (
                  <span key={loc} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                    {loc}
                  </span>
                ))}
              </div>

              <a href="#plans" className="mt-6 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700">
                See LoxaMail Cloud plans →
              </a>
            </div>
          </div>
        </section>

        <section id="plans" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Plans and prices"
              title="Managed cloud servers built to scale"
              lead="Start with what the workload needs: application runtime, visitor traffic, memory, storage and recovery. Select the platform and allocation accordingly."
            />

            <ManagedCloudPlans />
          </div>
        </section>

        <section className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-blue-300">
              Included with every server, on every cloud
            </p>
            <h2 className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
              34 features, on every plan
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Compare the common management features and confirm which resources or additional services vary by cloud plan.
            </p>

            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {includedGroups.map((group) => (
                <div
                  key={group.title}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[.07] hover:shadow-2xl hover:shadow-blue-950/40"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-500/10 blur-2xl transition duration-300 group-hover:bg-blue-500/25" />

                  <div className="relative flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-950/50">
                      <group.icon className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-blue-300">
                        {group.count}
                      </p>
                    </div>
                  </div>

                  <ul className="relative mt-6 grid gap-2.5 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-300">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-400/10 text-blue-300">
                          <Check className="h-3 w-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Choose your cloud"
              title="LoxaMail Cloud, AWS or Google Cloud"
              lead="Compare infrastructure location, data transfer costs and included resources alongside the managed service."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {clouds.map((cloud) => (
                <div key={cloud.name} className="flex flex-col rounded-[1.75rem] border border-blue-100 bg-white p-7">
                  <h3 className="font-display text-xl font-semibold text-slate-950">
                    {cloud.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-blue-600">
                    from {cloud.from}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                    {cloud.text}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {cloud.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a href="#plans" className="mt-6 text-sm font-semibold text-blue-600 hover:text-blue-700">
                    See plans →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Built for how you work"
              title="From start-up to enterprise, a server that fits"
              lead="Plan each environment around the application and its usage pattern, particularly online stores, multiple sites and content-heavy websites."
            />

            <ManagedCloudUseCases />
          </div>
        </section>

        <section className="bg-[#f7f9fc]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="What you can expect"
              title="The best cloud platforms, managed and supported around the clock"
              lead="Review what the server management service covers and which application maintenance tasks remain with your team."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {expect.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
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
                  <p className="relative mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Free website backup and recovery"
              title="Daily backups, with unlimited restore points"
              lead="Understand backup frequency, retention, restoration process and coverage before running production workloads."
            />

            <div>
              <ul className="space-y-2.5">
                {backupPoints.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-blue-600 p-6 text-white">
                <p className="font-display text-lg font-semibold">Free daily backups</p>
                <p className="mt-1 text-sm text-blue-100">On every plan, on every cloud.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#eef4ff]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Fully loaded"
              title="All the server optimisations you need, already switched on"
              lead="Compare the included settings and management features for the platform you select."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {fullyLoaded.map((group) => (
                <div
                  key={group.title}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-blue-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-blue-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[group.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tones[group.tone]} opacity-0 transition duration-300 group-hover:opacity-100`}
                  />

                  <div className="relative flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[group.tone]} text-white shadow-lg`}
                    >
                      <group.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-slate-950">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="relative mt-5 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                        <Check className={`mt-1 h-4 w-4 shrink-0 ${toneText[group.tone]}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Unlimited one-click migrations"
              title="Plan a controlled website migration"
              lead="Prepare an inventory of sites, traffic, email and databases, and agree how the destination will be validated before changing DNS."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {migrationSteps.map((step) => (
                <div key={step.number} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                    {step.number}
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {migrationChips.map((chip) => (
                <span key={chip} className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <ManagedCloudDataCentres />
          </div>
        </section>

        <section className="bg-[#eef9f3]">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading
              eyebrow="Green hosting"
              title="Powered by renewable energy"
              lead="Ask about data-centre location, energy information and infrastructure requirements when choosing a deployment region."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {greenHosting.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-green-100 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-green-900/10"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 opacity-0 blur-2xl transition duration-300 group-hover:opacity-30" />
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-green-400 to-emerald-600 opacity-0 transition duration-300 group-hover:opacity-100" />

                  <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg shadow-green-900/20">
                    <item.icon className="h-6 w-6" />
                  </span>

                  <h3 className="relative mt-5 font-display text-base font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Keep exploring" title="Managed hosting for your platform" />

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {keepExploring.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:bg-white hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${tones[item.tone]} opacity-0 blur-2xl transition duration-300 group-hover:opacity-25`}
                  />
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 opacity-0 transition duration-300 group-hover:opacity-100" />

                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[item.tone]} text-white shadow-lg`}
                  >
                    <item.icon className="h-6 w-6" />
                  </span>

                  <h3 className="relative mt-5 font-display text-lg font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                  <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-all duration-300 group-hover:gap-2.5 group-hover:text-blue-700">
                    Read more <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f9fc]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Questions"
                title="Managed cloud servers, answered"
                lead="Use these questions to compare platform billing, server administration, site capacity and migration options."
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
                  Our experts answer around the clock, before and after you order.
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
                  Talk to an expert
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {["Free unlimited migrations", "No contract, cancel any time", "99.99% uptime"].map((chip) => (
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
          title="Get a managed cloud server that grows with you"
          body="Share your application requirements for a managed cloud sizing and migration discussion."
          ctaLabel="See plans and prices"
          ctaHref="#plans"
          secondaryLabel="Talk to an expert"
          secondaryHref="/contact"
        />
      </main>

      <Footer />
    </>
  );
}
