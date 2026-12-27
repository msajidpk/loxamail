import Link from "next/link";
import SectionHeading from "@/components/marketing/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import DomainSearchForm from "@/components/marketing/DomainSearchForm";
import { FreeEmailToolsSection } from "@/components/marketing/EmailResourcePage";
import {
  Globe, Server, Mail, Cloud, ShieldCheck, Search, ArrowRight, Check, RefreshCcw, Headset, Zap, Users, TrendingUp, LayoutTemplate, ShoppingCart, Code2, Smartphone, Workflow, BrainCircuit, Megaphone, Database, Gauge, FolderSync, Cpu, HardDrive, CloudCog, Layers, Boxes,
} from "lucide-react";

const products = [
  { title: "Domain Registration & DNS", icon: Globe, href: "/domains", action: "Search your domain", text: "Start with an address customers can remember. Check 343 extensions, compare first-year and renewal costs, and plan the DNS records for your website and email." },
  { title: "Professional Business Email", icon: Mail, href: "/business-email", action: "Compare mailbox plans", text: "Replace personal email addresses with company-domain accounts. Choose mailbox storage and collaboration features for each employee, with migration assistance." },
  { title: "Website Hosting", icon: LayoutTemplate, href: "/web-hosting", action: "Compare hosting", text: "Publish a company site, portfolio or business application with a plan that matches your platform, monthly traffic, databases and storage needs." },
  { title: "WordPress Hosting", icon: Layers, href: "/web-hosting", action: "Review WordPress options", text: "Keep your website manageable as content and plugins grow. Compare WordPress environments for staging, caching and available update features." },
  { title: "Virtual Private Servers (VPS)", icon: Cpu, href: "/web-hosting", action: "Review VPS options", text: "Need root access or a custom application runtime? Compare SSD and NVMe virtual servers by CPU, memory and storage." },
  { title: "Cloud Hosting for Websites", icon: Cloud, href: "/web-hosting", action: "Review cloud hosting", text: "Plan for visitor peaks, additional websites and changing resource demand. Review the available cloud hosting allocations and billing terms." },
  { title: "Dedicated Server Hosting", icon: HardDrive, href: "/web-hosting", action: "Review dedicated options", text: "When a workload requires an isolated physical server, compare processor, RAM, disk and network requirements before choosing hardware." },
  { title: "Cloud Server Infrastructure", icon: Server, href: "/managed-cloud", action: "Compare cloud platforms", text: "Size a server for your application rather than a generic package. Assess compute, memory, storage and region alongside administration needs." },
  { title: "Managed Cloud Operations", icon: CloudCog, href: "/managed-cloud", action: "Explore managed cloud", text: "Spend less time coordinating server maintenance. Discuss the setup, updates, monitoring and backup responsibilities covered by the selected plan." },
  { title: "AWS Server Management", icon: Boxes, href: "/managed-cloud", action: "Explore AWS options", text: "Deploy on Amazon EC2 with a planned VPC, region and resource allocation. Review the management scope and AWS usage charges before launch." },
  { title: "Google Cloud Management", icon: Cloud, href: "/managed-cloud", action: "Explore Google Cloud", text: "Choose a Google Cloud deployment location and network configuration suited to your users, with help managing the server environment." },
  { title: "Managed Magento Hosting", icon: ShoppingCart, href: "/managed-cloud", action: "Plan Magento hosting", text: "Size the store around catalogue volume, checkout demand and search indexing. Review Magento 2 infrastructure with Redis and Elasticsearch requirements." },
];

const featuredPlans = [
  { tag: "Cloud option", title: "Cloud Hosting", subtitle: "For growing websites and applications", price: "PKR 7,500", per: "a month", features: ["10 websites, unmetered bandwidth", "50 GB NVMe storage", "No CPU, RAM or process caps", "Autoscaling and high availability", "10 mailboxes at 10 GB each", "Free migration, CDN and wildcard SSL"], dark: true },
  { tag: "", title: "Personal Hosting", subtitle: "A first site, a portfolio or a blog", price: "PKR 1,042", per: "a month", features: ["1 GB space, 15 GB a month", "3 mailboxes, free SSL"] },
  { tag: "", title: "Business Hosting", subtitle: "A business site on cPanel, on US servers", price: "PKR 2,500", per: "a month", features: ["20 GB NVMe, 200 GB transfer", "400+ one-click applications"] },
  { tag: "", title: "Windows Hosting", subtitle: "ASP.NET and MS SQL Server on Plesk", price: "PKR 2,100", per: "a month", features: ["Unmetered disk and transfer", "Unlimited mailboxes, free SSL"] },
  { tag: "", title: "Dedicated Servers", subtitle: "A whole machine, with root", price: "PKR 18,000", per: "a month", features: ["6 cores, 32 GB DDR4 ECC", "2 x 512 GB NVMe, 1 Gbps"] },
];

const alsoAvailable = [
  { title: "WordPress Hosting", text: "The cloud platform, tuned for WordPress", price: "from PKR 7,500 a month" },
  { title: "Cloud Compute", text: "Linux, Windows and storage, sized in slices", price: "from PKR 1,800 a month" },
  { title: "Cloud VPS", text: "Basic, Pro and Power, with full root", price: "from PKR 4,950 a month" },
  { title: "LoxaMail Cloud Servers", text: "Unmanaged servers in 3 regions", price: "from PKR 15,000 a month" },
];

const managed = [
  { tag: "Managed", title: "LoxaMail Cloud", text: "Compare LoxaMail Cloud resources and location options with billing in Pakistani rupees.", price: "PKR 6,600", spec: "1 vCPU · 1 GB RAM · 25 GB · 1 TB", list: ["Eight data centres across three continents", "Free migration from your current host", "Daily off-site backups", "Scale CPU, RAM or disk on request"] },
  { tag: "Managed", title: "Google Cloud", text: "Combine Google Cloud infrastructure with help operating and maintaining your server.", price: "PKR 27,600", spec: "1 vCPU · 3.75 GB RAM · 20 GB · Pay as you go", list: ["Choose your Google Cloud region", "Premium tier network routing", "Cloud CDN and load balancing on request", "Built, patched and monitored by us"] },
  { tag: "Managed", title: "AWS", text: "Use AWS infrastructure when your project has particular networking or deployment requirements.", price: "PKR 8,400", spec: "2 vCPU · 1 GB RAM · 20 GB · Pay as you go", list: ["Deploy in any AWS region", "Isolated VPC networking", "Suited to enterprise and regulated data", "Built, patched and monitored by us"] },
];

const managedFeatures = [
  { title: "Setup", text: "Built & tuned by us" },
  { title: "Control panel", text: "cPanel included" },
  { title: "Updates", text: "Patching & hardening" },
  { title: "Backups", text: "Daily, off-site" },
  { title: "Monitoring", text: "24/7, we fix it" },
  { title: "Migration", text: "Migration planning included" },
];

const journey = [
  { title: "Domain", text: "Get your brand online." },
  { title: "Website", text: "Build your digital presence." },
  { title: "Hosting", text: "Launch on reliable infrastructure." },
  { title: "Email", text: "A professional identity for your team." },
  { title: "Growth", text: "Reach more customers with SEO and ads." },
  { title: "Scale", text: "Move to VPS, cloud or dedicated as you grow." },
];

const services = [
  { title: "Business Website Development", icon: LayoutTemplate, text: "Turn your company information into a website customers can navigate, with enquiry forms, useful service pages and a structure you can maintain.", stack: "WordPress, Laravel, Next.js" },
  { title: "Online Store Development", icon: ShoppingCart, text: "Build the buying experience around your products: catalogue, checkout, payment and delivery workflows that suit your operation.", stack: "Shopify, WooCommerce, custom stores" },
  { title: "Custom Business Software", icon: Code2, text: "Replace repeated manual tasks with purpose-built portals, dashboards and business applications that follow your existing workflow.", stack: "Web applications, SaaS, business systems" },
  { title: "Mobile App Engineering", icon: Smartphone, text: "Give customers or field staff a mobile interface for the tasks they need to perform away from their desks.", stack: "iOS, Android, cross-platform" },
  { title: "AI Workflow Automation", icon: Workflow, text: "Identify repetitive business tasks and design AI-assisted workflows with human approval where decisions or records are affected.", stack: "AI agents, assistants, automation" },
  { title: "Knowledge & AI Applications", icon: BrainCircuit, text: "Help staff retrieve information from approved documents and internal systems, with access and data-handling requirements defined before deployment.", stack: "Custom AI apps, RAG, integrations" },
  { title: "Search & AI Discoverability", icon: Search, text: "Improve the pages customers use to find you. Align search intent, technical SEO, local business information and answer-ready content.", stack: "SEO, AEO, GEO, local search" },
  { title: "Performance Marketing", icon: Megaphone, text: "Plan paid campaigns around what an enquiry or sale is worth, with relevant landing pages and measurement of actual conversions.", stack: "Google, Meta, campaign analytics" },
  { title: "Connected ERP & CRM Systems", icon: Database, text: "Link incoming leads, customer records, inventory and operational handovers so teams can work from consistent business information.", stack: "Odoo, ERP implementation, custom CRM" },
  { title: "Website Maintenance & Protection", icon: ShieldCheck, text: "Make a maintenance plan for software updates, monitoring and backups so the team knows what to check and how to respond to issues.", stack: "Updates, monitoring, security, recovery" },
  { title: "Website Speed Engineering", icon: Gauge, text: "Find what slows visitors down and prioritize fixes to loading, images, caching and page responsiveness using measured results.", stack: "Core Web Vitals, technical performance" },
  { title: "Business File Sharing & Recovery", icon: FolderSync, text: "Organize team documents, sharing permissions and backup arrangements around the people who need access and the files that matter.", stack: "Cloud storage, file sharing, backup" },
];

const tech = [
  { icon: Zap, title: "Performance", text: "NVMe storage, per-site caching, PHP 5.6 to 8.4 and local peering in Pakistan." },
  { icon: RefreshCcw, title: "Reliability", text: "Review the applicable uptime commitment and recovery arrangements for the hosting plan you select." },
  { icon: ShieldCheck, title: "Security", text: "DDoS protection, malware scanning, brute-force lockouts and free SSL on every domain." },
  { icon: TrendingUp, title: "Scalability", text: "Choose a hosting tier that matches your current workload and plan the next upgrade before capacity becomes an issue." },
  { icon: Headset, title: "Expert support", text: "Discuss technical requirements with our Lahore-based team through the available support channels." },
  { icon: Users, title: "One partner", text: "Plan your domain, hosting and employee email together so each service supports the next." },
];

const businessScenarios = [
  { initials: "01", name: "New business", site: "Domain and email", quote: "Register the company domain, identify who needs individual mailboxes, and plan account security before opening communication with customers." },
  { initials: "02", name: "Growing team", site: "Microsoft 365 migration", quote: "Inventory current mailboxes, calendars and shared addresses. Agree a migration window and validate access before changing mail delivery records." },
  { initials: "03", name: "Online store", site: "Website hosting and cloud", quote: "Review visitor traffic, checkout load, available backups and application dependencies. Size the hosting around typical demand as well as peak periods." },
];

export const faqItems = [
  { q: "Which hosting plan should I choose?", a: "Start with your application requirements. A lightweight company website may fit personal hosting; a site needing cPanel or more capacity may fit business hosting. ASP.NET and SQL Server applications require a compatible Windows environment. For larger workloads, compare cloud, VPS and dedicated resources." },
  { q: "Can I transfer my existing domain to LoxaMail?", a: "Yes. Check whether the extension permits transfer, confirm the current registration status and obtain any required authorization code. Review the transfer price and renewal term before starting." },
  { q: "Will you migrate my site from my current host?", a: "Website migration is included on eligible hosting plans. Share the current platform, site size and any connected email services so we can plan the transfer and DNS change." },
  { q: "What's the difference between shared hosting and VPS?", a: "Shared hosting suits websites that can operate within a plan allocation. A VPS is better when an application requires administrative access or separately allocated resources." },
  { q: "Do you offer professional business email?", a: "Business email starts at PKR 900 per mailbox each month. Compare our mailbox plans with Microsoft 365 or Google Workspace based on the applications your team actually uses." },
  { q: "How do I pay, and can I pay in rupees?", a: "Review the available payment options, billing currency and term at checkout. Hosting and mailbox billing intervals differ by service." },
  { q: "Can I cancel, and do you refund?", a: "Review the cancellation terms for your chosen plan before purchase. Domain registrations and other non-refundable services have separate conditions." },
  { q: "How do I reach support?", a: "Use the contact page to choose the support channel for your request. Include the domain or service name and any relevant error message." },
  { q: "Can I register a domain, host my website and set up business email with LoxaMail?", a: "Yes. LoxaMail offers domain registration and transfer, web hosting and business email on your own domain. Review the separate plans, registration and renewal prices, and the configuration you need before ordering." },
  { q: "What should I compare when choosing a web hosting provider?", a: "Consider the website platform, expected traffic, disk and resource limits, backups, SSL, migration scope, support and renewal charges. Compare the current plan terms rather than just the introductory price." },
  { q: "Can LoxaMail help a small business move to Microsoft 365?", a: "LoxaMail provides Microsoft 365 setup, email migration, domain and DNS configuration, email security and ongoing administration. Use the free migration guide to prepare your mailbox inventory and cutover checklist, and request a quote based on your team’s needs." },
];

export default function HomeV2() {
  return (
    <main className="overflow-hidden">
      <JsonLd data={faqJsonLd(faqItems)} />
      {/* Hero */}
      <section className="relative bg-[#f7f9fc]">
        <div className="absolute inset-0 bg-grid" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[.2em] text-blue-600">LoxaMail · A brand of ONLYZER</p>
          <h1 className="animate-fade-up-delay-1 font-display mt-4 max-w-3xl text-[clamp(2.7rem,5.5vw,5.4rem)] font-semibold leading-[.95] tracking-[-0.065em] text-slate-950">
            Business email, Microsoft 365 &amp; <span className="gradient-text">web hosting.</span>
          </h1>

          <div className="mt-16 grid items-start gap-14 lg:grid-cols-[1fr_.9fr]">
            <div>
              <p className="max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                Your company deserves a digital setup that is easy to operate. Connect your domain, website, company email and Microsoft 365 with a team based in Johar Town, Lahore.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-8">
                <Link href="/microsoft-365" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Microsoft 365</Link>
                <Link href="/business-email" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:border-blue-600">Business Email</Link>
                <Link href="/tools/email-security-checker" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:border-blue-600">Free Email Security Checker</Link>
                <Link href="/contact" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:border-blue-600">Contact LoxaMail</Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_30px_80px_-30px_rgba(15,23,42,.4)]">
              <h3 className="font-display text-xl font-semibold">Find your domain</h3>
              <p className="mt-2 text-sm text-slate-400">Enter your preferred domain to compare available extensions and their published prices.</p>
              <DomainSearchForm className="mt-6 max-w-xl text-slate-950" />
              <div className="mt-6 flex flex-wrap gap-2">
                {[".com", ".net", ".org", ".co", ".io", ".shop"].map((tld) => (
                  <span key={tld} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-blue-400 hover:text-white">{tld}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FreeEmailToolsSection />

      {/* Platform grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading
            eyebrow="Infrastructure & communication"
            title="Choose the technology your business needs"
            lead="Establish your digital identity, host your workload and equip your team to communicate. Compare each service by its practical purpose."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Hosting and communication services">
            {products.map((p) => (
              <Link key={p.title} href={p.href} className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <p.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-slate-950">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{p.text}</p>
                <span className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm font-semibold text-blue-700">
                  {p.action}
                  <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="Plans and prices" title="Hosting for the next stage of your business" lead="Compare website and server options by workload, resource limits and monthly equivalent cost before selecting a plan." />

          <div className="mt-14 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {featuredPlans.map((plan) => (
              <article key={plan.title} className={`rounded-[1.75rem] p-8 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${plan.dark ? "bg-slate-950 text-white" : "border border-slate-200 bg-white"}`}>
                {plan.tag ? <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">{plan.tag}</span> : null}
                <h3 className={`font-display mt-4 text-2xl font-semibold ${plan.dark ? "text-white" : "text-slate-950"}`}>{plan.title}</h3>
                <p className={`mt-1 text-sm ${plan.dark ? "text-slate-400" : "text-slate-500"}`}>{plan.subtitle}</p>
                <p className={`mt-6 font-display text-3xl font-semibold ${plan.dark ? "text-white" : "text-slate-950"}`}>{plan.price} <span className={`text-sm font-normal ${plan.dark ? "text-slate-400" : "text-slate-500"}`}>{plan.per}</span></p>
                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.dark ? "text-slate-300" : "text-slate-700"}`}>
                      <Check className="mt-0.5 h-4 w-4 text-blue-500" /> {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {alsoAvailable.map((a) => (
              <article key={a.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <h4 className="font-semibold text-slate-950">{a.title}</h4>
                <p className="mt-1 text-sm text-slate-500">{a.text}</p>
                <p className="mt-4 text-sm font-semibold text-blue-600">{a.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cloud share */}
      <section className="bg-blue-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Cloud Share</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Your files. Your cloud. Backed up twice.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">Use managed Nextcloud to organize company files, synchronize devices and collaborate under your own domain.</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#" className="rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-100">Explore Cloud Share</a>
            <a href="#" className="rounded-full border border-white/40 px-7 py-4 text-center text-sm font-semibold transition hover:bg-white/10">Request a demo →</a>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["End-to-end encryption and 2FA", "Fully managed, updated 24/7", "Docs, calendar and video calls", "Your own domain and branding"].map((f) => (
              <div key={f} className="rounded-2xl border border-white/20 bg-white/10 p-5">
                <Check className="h-5 w-5 text-blue-200" />
                <p className="mt-3 font-medium">{f}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Managed cloud */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="Managed Cloud Servers" title="Cloud infrastructure with managed administration" lead="Choose the underlying cloud platform, then discuss provisioning, security updates, backups and ongoing administration." />

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {managed.map((m) => (
              <article key={m.title} className="rounded-[1.75rem] border border-white/10 bg-white/[.05] p-8 transition hover:-translate-y-1.5 hover:border-blue-400/40">
                <span className="rounded-full bg-blue-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-300">{m.tag}</span>
                <h3 className="font-display mt-4 text-2xl font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{m.text}</p>
                <p className="mt-6 font-display text-3xl font-semibold">{m.price}<span className="text-sm font-normal text-slate-400"> /mo</span></p>
                <p className="mt-2 text-xs text-slate-500">{m.spec}</p>
                <ul className="mt-6 space-y-2.5">
                  {m.list.map((f) => <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300"><Check className="mt-0.5 h-4 w-4 text-blue-400" />{f}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {managedFeatures.map((f) => (
              <div key={f.title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-5">
                <ShieldCheck className="h-8 w-8 text-blue-400" />
                <div>
                  <p className="font-semibold">{f.title}</p>
                  <p className="text-sm text-slate-400">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="The journey" title="From your first domain to your next stage of growth" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {journey.map((j, i) => (
              <div key={j.title} className="text-center transition hover:-translate-y-1.5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm">
                  <span className="font-display text-lg font-semibold text-blue-600">{i + 1}</span>
                </div>
                <h3 className="mt-4 font-semibold text-slate-950">{j.title}</h3>
                <p className="mt-1 text-xs text-slate-500">{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital services */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading
            eyebrow="Digital project services"
            title="Solve your next business challenge"
            lead="From customer-facing websites to internal processes, choose the capability that addresses a real need in your organization."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Digital project services">
            {services.map((service) => (
              <article key={service.title} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6">
                <service.icon className="h-8 w-8 text-blue-700" aria-hidden="true" />
                <h3 className="font-display mt-5 text-xl font-semibold text-slate-950">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.text}</p>
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-5 font-medium text-slate-500">{service.stack}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
              Discuss your project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why / technology */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="Why LoxaMail" title="Make technology choices with confidence" lead="Make informed technology decisions using plan specifications, support options and a migration checklist." />

          <div className="mt-14 grid grid-cols-3 gap-4 pb-14">
            {[
              { v: "365", l: "Microsoft 365 services" },
              { v: "DNS", l: "Domain and email configuration" },
              { v: "PKR", l: "Local pricing options" },
            ].map((s) => (
              <div key={s.l} className="rounded-3xl bg-slate-50 p-8 text-center">
                <p className="font-display text-4xl font-semibold text-slate-950">{s.v}</p>
                <p className="mt-2 text-sm text-slate-500">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tech.map((t) => (
              <article key={t.title} className="rounded-[1.5rem] border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <t.icon className="h-8 w-8 text-blue-600" />
                <h3 className="font-display mt-5 text-xl font-semibold text-slate-950">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Customers */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="Business scenarios" title="Plan your next technology decision" lead="Explore these illustrative scenarios and the questions a business should ask before selecting a service." />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {businessScenarios.map((t) => (
              <figure key={t.name} className="rounded-[1.75rem] border border-slate-200 bg-white p-7 transition hover:-translate-y-1.5 hover:shadow-xl">
                <blockquote className="text-sm leading-7 text-slate-600">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{t.initials}</span>
                  <div>
                    <p className="font-semibold text-slate-950">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.site}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="FAQ" title="Questions, answered" lead="Find answers about setup, pricing, migration and support before making a decision." />
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center sm:px-8 lg:py-28">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">Plan your business technology with LoxaMail</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-50">Tell us what you want to launch or move. We can help compare your options and identify the details needed for a proposal.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/business-email" className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">Explore plans</a>
            <a href="/contact" className="rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10">Talk to an expert</a>
          </div>
        </div>
      </section>
    </main>
  );
}
