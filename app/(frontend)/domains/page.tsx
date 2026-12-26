import Header from "@/components/marketing/Header";
import RevealSection from "@/components/marketing/RevealSection";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import Stepper from "@/components/marketing/Stepper";
import FaqPanel from "@/components/marketing/FaqPanel";
import CtaBanner from "@/components/marketing/CtaBanner";
import DomainSearchForm from "@/components/marketing/DomainSearchForm";
import PopularExtensions from "@/components/marketing/PopularExtensions";

import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/domains");
}

const heroTlds = [
  { t: ".com", p: "PKR 4,500" },
  { t: ".net", p: "PKR 4,880" },
  { t: ".org", p: "PKR 4,620" },
  { t: ".co", p: "PKR 11,280" },
  { t: ".io", p: "PKR 21,540" },
  { t: ".online", p: "PKR 14,420" },
];

const included = [
  { title: "DNS you actually control", text: "Manage the records that connect your domain to websites, mail servers and other verified services." },
  { title: "Transfer lock, on by default", text: "Use registrar locking and keep the authorization code private until a transfer is planned." },
  { title: "Renewals you cannot miss", text: "Keep your registrant email current and review the renewal reminder before the expiry date." },
  { title: "Mail records set for you", text: "Configure the mail records required by your chosen provider, including Microsoft 365 or Google Workspace." },
  { title: "Privacy where the registry allows", text: "Check the extension's privacy options before ordering; individual registry rules determine which data is public." },
  { title: "Engineers on the paperwork", text: "Ask our team about eligibility, documentation and registry-specific procedures when choosing an extension." },
];

const parties = [
  { n: "01", title: "A registry owns the extension", text: "The registry operates the extension and defines its registration requirements. For example, .pk and .com have different policies." },
  { n: "02", title: "A registrar registers it for you", text: "The registrar or registration provider submits the request and helps administer the registration under the registry's rules." },
  { n: "03", title: "DNS points the name somewhere", text: "Your DNS configuration directs visitors and email to the appropriate services. Keep a record of your settings before changing providers." },
];

const nameChecks = [
  { title: "Short enough to say out loud", text: "Choose a name that customers can recognize, pronounce and enter without assistance." },
  { title: "Match the trading name", text: "Use a domain that reflects the business name or a recognizable abbreviation." },
  { title: "Skip hyphens and digits", text: "Consider how the name will sound when shared over the phone; punctuation can introduce ambiguity." },
  { title: "Type it on a phone first", text: "Test the name on a mobile keyboard and check for easily confused characters." },
  { title: "Check the name is free elsewhere", text: "Research existing brands and relevant social handles before using a new name." },
  { title: "Hold the obvious variants", text: "Consider whether protecting a local or commonly mistyped variation is worth its separate renewal cost." },
];

const families = [
  { title: "Global extensions", text: "General-purpose extensions are useful for businesses serving customers across markets.", tlds: [".com", ".net", ".org", ".co"], best: "Almost every business, in Pakistan and outside it" },
  { title: "Country extensions", text: "Country-code extensions can communicate a connection with a particular market; check local eligibility rules.", tlds: [".uk", ".us", ".ca", ".de"], best: "Local trading names and protecting a brand at home" },
  { title: "Specialist extensions", text: "Specialized extensions can communicate the purpose of a site; compare their renewal costs before buying.", tlds: [".io", ".shop", ".studio", ".app"], best: "Products, niches and newer brands" },
];

const steps = [
  { number: "01", title: "Search", description: "Search the intended name and compare available extensions and pricing." },
  { number: "02", title: "Register", description: "Review the domain, registrant details, term and available payment methods before submitting the order." },
  { number: "03", title: "Point it", description: "Determine where your website and business email will be hosted, then configure the corresponding DNS records." },
  { number: "04", title: "Keep it", description: "Keep the registration locked when appropriate, monitor renewal dates and maintain access to your account." },
];

const records = [
  { r: "A", does: "Points the domain at a server's IPv4 address, which is how most websites are reached.", ex: "@ → 203.0.113.10" },
  { r: "AAAA", does: "The same thing for IPv6, used where the network supports it.", ex: "@ → 2001:db8::10" },
  { r: "CNAME", does: "Points one name at another name, commonly for www or a service subdomain.", ex: "www → example.com" },
  { r: "MX", does: "Sends mail for the domain to the right mail servers, with a priority for each.", ex: "@ → mail.example.com (10)" },
  { r: "TXT", does: "Holds verification strings and mail policies such as SPF, DKIM and DMARC.", ex: "v=spf1 include:_spf.example.com ~all" },
  { r: "NS", does: "Names the servers that answer for the domain. Change these to move DNS somewhere else.", ex: "ns1.loxamail.pk" },
];

const seo = [
  { title: "Extensions do not rank", text: "Select a name that helps people recognize your organization; the website's usefulness matters more than inserting keywords into the domain." },
  { title: "Pick one address and redirect the rest", text: "Use a consistent preferred hostname and redirect duplicate versions of each page." },
  { title: "Keep the domain through a redesign", text: "If replacing a website, keep useful URLs or redirect them to relevant new pages where possible." },
  { title: "Country extensions signal audience", text: "Choose a country extension when it matches the intended market and registration requirements." },
  { title: "Put the domain beside your hosting", text: "Review domain and hosting options together if you are setting up a new website." },
];

const faq = [
  { q: "How long does registration take?", a: "Timing depends on payment, availability and the extension's requirements. Some country extensions require additional verification." },
  { q: "Will the renewal price be higher than the first year?", a: "Compare the registration and renewal columns for the extension you are considering. Promotional first-year pricing may differ from the ongoing rate." },
  { q: "Who owns the domain I register?", a: "Use the appropriate individual or company registrant details when ordering. Check the relevant registry rules and transfer eligibility." },
  { q: "Can I move a domain I registered somewhere else?", a: "Many extensions can be transferred when eligible. Review authorization requirements, registration term and existing DNS before requesting the move." },
  { q: "Can my details be hidden from WHOIS?", a: "Privacy depends on the registry and extension. Check the advertised privacy option before registering." },
  { q: "What happens if I forget to renew?", a: "Monitor the published expiry date and renewal reminders. Auto-renew still depends on successful payment and applicable registry rules." },
  { q: "Can I register several domains at once?", a: "Check availability for each desired domain and contact us if you need assistance managing a larger portfolio." },
  { q: "Do you charge in rupees or dollars?", a: "Use the currency selector to compare the quoted price and confirm the actual order total before payment." },
];

export default function DomainsPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/domains" />
      <main className="overflow-hidden">
        <RevealSection className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-600">Domain registration</p>
            <h1 className="font-display mt-4 max-w-4xl text-[clamp(3rem,6.5vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-slate-950">
              Register the name your <span className="gradient-text">customers will type.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Find an available address for your business, compare 343 extensions and budget for renewal as well as registration. LoxaMail offers domain management and support from Lahore.
            </p>

            <DomainSearchForm />

            <div className="mt-10 flex flex-wrap gap-2.5">
              {heroTlds.map((t) => (
                <span key={t.t} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300">
                  {t.t} <span className="text-slate-500">{t.p}</span>
                </span>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Included with every domain" title="Registering is the easy part. Keeping it yours is the job." lead="Manage the registration throughout its lifecycle, including DNS records, locking and renewal reminders." />
            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {included.map((i) => (
                <article key={i.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg">
                  <h3 className="font-display text-lg font-semibold text-slate-950">{i.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{i.text}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Popular extensions" title="What the common extensions cost" lead="Every price includes DNS management, the transfer lock and renewal reminders. Prices are per year." />
            <PopularExtensions />
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="How domains work" title="Three parties stand between a name and a website" lead="Understand the parties that manage your domain and why requirements can differ between extensions." />
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {parties.map((p) => (
                <article key={p.n} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1.5 hover:bg-white hover:shadow-xl">
                  <span className="font-display text-3xl font-semibold text-blue-200">{p.n}</span>
                  <h3 className="font-display mt-4 text-xl font-semibold text-slate-950">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-[#eef4ff]">
          <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div>
              <SectionHeading eyebrow="Choosing a name" title="Six things worth checking before you buy" lead="Choose a domain with the future of your brand in mind, including how it appears in email addresses and printed material." />
              <ol className="mt-10 space-y-6">
                {nameChecks.map((n, i) => (
                  <li key={n.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
                    <div>
                      <h4 className="font-semibold text-slate-950">{n.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{n.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SectionHeading eyebrow="Types of extension" title="Which extension should you register?" lead="Compare general, country-code and specialized extensions based on audience, eligibility and renewal costs." />
              <div className="mt-10 space-y-4">
                {families.map((f) => (
                  <article key={f.title} className="rounded-2xl border border-blue-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                    <h4 className="font-display text-lg font-semibold text-slate-950">{f.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{f.text}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {f.tlds.map((t) => <span key={t} className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">{t}</span>)}
                    </div>
                    <p className="mt-4 text-xs font-semibold text-blue-600">Best for: {f.best}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="How it works" title="From search to live in four steps" lead="Activation timing depends on the registry's processing requirements and payment confirmation." />
            <Stepper steps={steps} />
          </div>
        </RevealSection>

        <RevealSection className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="After you register" title="The records that make a domain do something" lead="Review the target supplied by your website or email provider before entering DNS records." />
            <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-950 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    <th className="px-6 py-4">Record</th>
                    <th className="px-6 py-4">What it does</th>
                    <th className="px-6 py-4">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {records.map((r, i) => (
                    <tr key={r.r} className={`transition hover:bg-blue-50/40 ${i % 2 ? "bg-slate-50/60" : ""}`}>
                      <td className="px-6 py-4 font-display font-semibold text-slate-950">{r.r}</td>
                      <td className="px-6 py-4 text-slate-600">{r.does}</td>
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">{r.ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Domains and search" title="What a domain does, and does not do, for SEO" lead="Practical guidance for using a domain consistently when launching or moving a website." />
            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {seo.map((s) => (
                <article key={s.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg">
                  <h3 className="font-display text-lg font-semibold text-slate-950">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{s.text}</p>
                </article>
              ))}

              <article className="flex flex-col justify-center rounded-[1.5rem] bg-slate-950 p-7 text-white">
                <p className="font-display text-3xl font-semibold">343</p>
                <p className="mt-1 text-sm text-slate-400">Extensions available</p>
                <p className="font-display mt-6 text-2xl font-semibold">PKR · USD</p>
                <p className="mt-1 text-sm text-slate-400">Priced in either currency</p>
                <p className="font-display mt-6 text-2xl font-semibold">24/7</p>
                <p className="mt-1 text-sm text-slate-400">Support, including holidays</p>
              </article>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-10">
            <SectionHeading eyebrow="Questions" title="Before you register" lead="The things people ask us most about domains." />
            <FaqPanel items={faq} />
          </div>
        </RevealSection>

        <CtaBanner eyebrow="Register" title="Find your name and keep it yours" body="Compare available names, registration terms and ongoing costs before registering." ctaLabel="Search availability" ctaHref="#top" />
      </main>
      <Footer />
    </>
  );
}
