import Link from "next/link";
import SectionHeading from "@/components/marketing/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import DomainSearchForm from "@/components/marketing/DomainSearchForm";
import { FreeEmailToolsSection } from "@/components/marketing/EmailResourcePage";
import {
  Globe, Server, Mail, Cloud, ShieldCheck, Search, ArrowRight, Check, Lock, RefreshCcw, Headset, Zap, Users, TrendingUp, BadgeCheck,
} from "lucide-react";

const products = [
  { title: "Domains", href: "/domains", text: "Register, transfer and manage .com, .net and 343 extensions, with live search and prices in rupees or dollars." },
  { title: "Web Hosting", href: "/web-hosting", text: "Four ways to be hosted, on NVMe storage, with free SSL and free migration on every one." },
  { title: "Business Email", href: "/business-email", text: "Enterprise mail on your own domain — centrally administered, with retention and audit controls.", popular: true },
  { title: "VPS Hosting", href: "/web-hosting", text: "Full root access on SSD and NVMe virtual servers, ready in minutes." },
  { title: "Cloud Servers", href: "/managed-cloud", text: "Elastic cores, RAM and storage for applications whose traffic refuses to sit still." },
  { title: "Dedicated Servers", href: "/web-hosting", text: "Single-tenant hardware with anti-DDoS for regulated and high-load workloads." },
  { title: "Cloud Hosting", href: "/web-hosting", text: "Managed cloud hosting with no CPU, RAM or process caps." },
  { title: "WordPress Hosting", href: "/web-hosting", text: "A stack tuned for WordPress: LiteSpeed cache, one-click installs, staging and automatic core updates." },
  { title: "Managed Cloud Servers", href: "/managed-cloud", text: "Your own cloud server, built, patched, backed up and monitored by our engineers." },
  { title: "Managed AWS Servers", href: "/managed-cloud", text: "EC2 compute in any AWS region with isolated VPC networking — fully managed." },
  { title: "Managed GCP Servers", href: "/managed-cloud", text: "Google Cloud compute on the premium tier network, in the region you choose." },
  { title: "Managed Magento Hosting", href: "/managed-cloud", text: "A stack tuned for Magento 2 — Redis, Elasticsearch and dedicated resources." },
];

const featuredPlans = [
  { tag: "Most chosen", title: "Cloud Hosting", subtitle: "The one most businesses settle on", price: "PKR 7,500", per: "a month", features: ["10 websites, unmetered bandwidth", "50 GB NVMe storage", "No CPU, RAM or process caps", "Autoscaling and high availability", "10 mailboxes at 10 GB each", "Free migration, CDN and wildcard SSL"], dark: true },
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
  { tag: "Managed", title: "LoxaMail Cloud", text: "Our own cloud platform, billed in rupees and supported from Lahore.", price: "PKR 6,600", spec: "1 vCPU · 1 GB RAM · 25 GB · 1 TB", list: ["Eight data centres across three continents", "Free migration from your current host", "Daily off-site backups", "Scale CPU, RAM or disk on request"] },
  { tag: "Managed", title: "Google Cloud", text: "Google Cloud compute on the premium tier network, run by us.", price: "PKR 27,600", spec: "1 vCPU · 3.75 GB RAM · 20 GB · Pay as you go", list: ["Choose your Google Cloud region", "Premium tier network routing", "Cloud CDN and load balancing on request", "Built, patched and monitored by us"] },
  { tag: "Managed", title: "AWS", text: "EC2 power for demanding, compliance-heavy workloads.", price: "PKR 8,400", spec: "2 vCPU · 1 GB RAM · 20 GB · Pay as you go", list: ["Deploy in any AWS region", "Isolated VPC networking", "Suited to enterprise and regulated data", "Built, patched and monitored by us"] },
];

const managedFeatures = [
  { title: "Setup", text: "Built & tuned by us" },
  { title: "Control panel", text: "cPanel included" },
  { title: "Updates", text: "Patching & hardening" },
  { title: "Backups", text: "Daily, off-site" },
  { title: "Monitoring", text: "24/7, we fix it" },
  { title: "Migration", text: "Free, zero downtime" },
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
  { n: "01", title: "Website Development", stack: "WordPress · Laravel · Next.js · Custom", text: "Fast, responsive sites — WordPress, Laravel, headless or fully custom." },
  { n: "02", title: "eCommerce", stack: "WooCommerce · Shopify · Custom", text: "Stores with payments, shipping and analytics tuned before launch." },
  { n: "03", title: "Software Development", stack: "Web Apps · SaaS · Business Systems", text: "Secure, scalable systems that replace spreadsheets and disconnected tools." },
  { n: "04", title: "Mobile App Development", stack: "iOS · Android · Cross-platform", text: "Customer and business apps for iOS and Android, integrated with your systems." },
  { n: "05", title: "AI Agents & Automation", stack: "AI Agents · AI Assistants · Business Automation", text: "Agents, assistants and automated workflows that connect to your systems." },
  { n: "06", title: "Custom AI Development", stack: "AI Apps · RAG · AI Integrations", text: "AI applications, private knowledge systems and integrations built on your data." },
  { n: "07", title: "SEO, AEO & GEO", stack: "Technical SEO · AI Search · Local Search", text: "Be found across Google, local search and AI-powered generative search." },
  { n: "08", title: "PPC & Digital Marketing", stack: "Google · Meta · Analytics", text: "Campaigns focused on qualified traffic and measurable results." },
  { n: "09", title: "ERP & CRM Solutions", stack: "Odoo · ERP Implementation · Custom CRM", text: "Odoo implementation or custom systems linking sales, finance, inventory and HR." },
  { n: "10", title: "Website Care & Security", stack: "Maintenance · Monitoring · Security · Backups", text: "Ongoing maintenance, monitoring, security checks and recovery protection." },
  { n: "11", title: "Performance Optimisation", stack: "Core Web Vitals · Speed · Technical", text: "Fix the bottlenecks — code, images, caching and Core Web Vitals." },
  { n: "12", title: "Cloud Share & Backup", stack: "Secure Storage · Backup · File Sharing", text: "A shared drive for the whole team on your own domain, backed up off the server." },
];

const tech = [
  { icon: Zap, title: "Performance", text: "NVMe storage, per-site caching, PHP 5.6 to 8.4 and local peering in Pakistan." },
  { icon: RefreshCcw, title: "Reliability", text: "A 99.9% uptime commitment in writing, and 100% measured over the last twelve months." },
  { icon: ShieldCheck, title: "Security", text: "DDoS protection, malware scanning, brute-force lockouts and free SSL on every domain." },
  { icon: TrendingUp, title: "Scalability", text: "Shared, cloud or a server of your own, on one account — and we move the sites for you." },
  { icon: Headset, title: "Expert support", text: "Engineers, not scripts, on chat, phone and tickets, 24/7." },
  { icon: Users, title: "One partner", text: "Domains, hosting, servers, email and marketing on one invoice, in rupees." },
];

const testimonials = [
  { initials: "WH", name: "Wajeeh ul Hassan", site: "boutiquederoyal.pk", quote: "Over the years their domain, hosting, email and development services have consistently exceeded my expectations. Reliability and performance are unparalleled, and support always goes above and beyond." },
  { initials: "KM", name: "Khwaja Masood", site: "khushabtex.com", quote: "A customer since 2010. Their business email hosting is essential to how we communicate — seamless, reliable, and the support team responds fast enough that downtime never becomes a problem." },
  { initials: "AI", name: "Ali Imran", site: "ghanigroup.com.pk", quote: "We moved a decade of infrastructure across in a single night with zero downtime. I was completely impressed with their professionalism and customer service." },
];

export const faqItems = [
  { q: "Which hosting plan should I choose?", a: "Personal Hosting suits a first website or a small project. Business Hosting adds room and cPanel; Windows Hosting is the one to pick if you run ASP.NET or MS SQL Server. Growing companies usually land on Cloud Hosting, where nothing is capped on CPU, RAM or processes. High-traffic stores and applications belong on a VPS, a cloud server or dedicated hardware — and you can move up at any time." },
  { q: "Can I transfer my existing domain to LoxaMail?", a: "Yes. We handle the transfer end to end and the new term is added to your current registration at no extra cost." },
  { q: "Will you migrate my site from my current host?", a: "Yes — for free. We move files, databases and mail, and switch DNS only after you have confirmed the copy works." },
  { q: "What's the difference between shared hosting and VPS?", a: "Shared hosting runs your site on a server shared with others, which keeps it affordable. A VPS gives you dedicated slices of CPU, RAM and disk with root access, for heavier traffic." },
  { q: "Do you offer professional business email?", a: "Yes. Our own mailboxes are available from PKR 900 per mailbox a month, and we also sell Google Workspace and Microsoft 365." },
  { q: "How do I pay, and can I pay in rupees?", a: "In rupees by Visa, Mastercard, JazzCash or Easypaisa through the client area. Annual billing is standard; multi-year terms cost less." },
  { q: "Can I cancel, and do you refund?", a: "You can cancel before renewal. We do not offer a money-back guarantee, so ask us anything you are unsure about before you buy." },
  { q: "How do I reach support?", a: "Phone, chat or ticket, 24 hours a day, every day of the year — answered by the people who run the platform." },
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
            Microsoft 365, business email &amp; <span className="gradient-text">web hosting.</span>
          </h1>

          <div className="mt-16 grid items-start gap-14 lg:grid-cols-[1fr_.9fr]">
            <div>
              <p className="max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                LoxaMail helps businesses set up Microsoft 365, professional email,
                email migration and security, domains and web hosting.
                Speak to our team in Johar Town, Lahore.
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
              <p className="mt-2 text-sm text-slate-400">Check any name and we suggest the extensions worth holding beside it, with the real price of each.</p>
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
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <SectionHeading eyebrow="One platform" title="Everything you need online, under one roof" />
            <p className="max-w-2xl text-lg leading-8 text-slate-600">From your first domain to enterprise cloud — billed in rupees, supported in your timezone, migrated in for free.</p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article key={p.title} className={`group rounded-[1.75rem] border p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/5 ${p.popular ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-slate-50"}`}>
                {p.popular ? <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">Popular</span> : null}
                <h3 className={`font-display mt-4 text-xl font-semibold ${p.popular ? "text-white" : "text-slate-950"}`}>{p.title}</h3>
                <p className={`mt-2 text-sm leading-6 ${p.popular ? "text-slate-400" : "text-slate-600"}`}>{p.text}</p>
                <Link href={p.href} className="mt-6 inline-block text-sm font-semibold text-blue-600 transition group-hover:translate-x-1">Explore {p.title.toLowerCase()} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="Plans and prices" title="Start where you are. Move up without moving house." lead="Five ways to be hosted, from a first portfolio to a machine of your own. Every price below is read from that product's own page — what you see here is what you pay there." />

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
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">Managed Nextcloud hosted by LoxaMail — secure storage, sync and collaboration for your whole team, on your own domain, with no IT specialist required.</p>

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
          <SectionHeading eyebrow="Managed Cloud Servers" title="Enterprise cloud, without the enterprise admin." lead="Choose your platform — we handle provisioning, patching, backups, security and 24/7 monitoring. No sysadmin needed on your side." />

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
          <SectionHeading eyebrow="Digital services" title="Build it. Grow it. Scale it." lead="More than a hosting company — our in-house team builds digital products, implements business systems, applies AI and helps businesses grow." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <article key={s.n} className="group rounded-[1.5rem] border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-semibold text-slate-200 transition group-hover:text-blue-200">{s.n}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
                </div>
                <h3 className="font-display mt-4 text-xl font-semibold text-slate-950">{s.title}</h3>
                <p className="mt-1 text-xs font-semibold text-blue-600">{s.stack}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why / technology */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <SectionHeading eyebrow="Why LoxaMail" title="Technology that works for your business" lead="Nineteen years, thousands of websites and a support desk that has never gone dark." />

          <div className="mt-14 grid grid-cols-3 gap-4 pb-14">
            {[
              { v: "100%", l: "Uptime measured, 12 months" },
              { v: "Thousands", l: "Of websites hosted" },
              { v: "19 yrs", l: "Operating since 2007" },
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
          <SectionHeading eyebrow="Customers" title="Trusted by businesses that depend on being online" lead="Ghani Group, the Government of the Punjab, ITACEC, PakLawyer, EdTech Pakistan and Khushab Textile all run on LoxaMail." />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-[1.75rem] border border-slate-200 bg-white p-7 transition hover:-translate-y-1.5 hover:shadow-xl">
                <blockquote className="text-sm leading-7 text-slate-600">“{t.quote}”</blockquote>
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
          <SectionHeading eyebrow="FAQ" title="Questions, answered" lead="Pick a question and the answer opens right away." />
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center sm:px-8 lg:py-28">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">Ready to build something better?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-50">Pick a plan, move your work across and let us handle the rest. If you would rather talk first, an engineer will size the right stack.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/business-email" className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">Explore plans</a>
            <a href="/contact" className="rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10">Talk to an expert</a>
          </div>
        </div>
      </section>
    </main>
  );
}
