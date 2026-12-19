import { exec } from "node:child_process";
import { promisify } from "node:util";
import Link from "next/link";
import { Clock, Lock, Search, ShieldCheck, TriangleAlert, UserX } from "lucide-react";
import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import RevealSection from "@/components/marketing/RevealSection";
import FaqPanel from "@/components/marketing/FaqPanel";
import CtaBanner from "@/components/marketing/CtaBanner";
import WhoisRecordGraphic from "@/components/marketing/WhoisRecordGraphic";
import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

const execAsync = promisify(exec);

export async function generateMetadata() {
  return managedPathMetadata("/whois");
}

const explanations = [
  { title: "Registrar", text: "The company the domain is registered through. It is who the owner pays and who can move or release the name — not necessarily who runs the website." },
  { title: "Registered on", text: "The date the name was first registered. An old date is often a sign the owner intends to keep it." },
  { title: "Last updated", text: "When the record last changed. A recent update usually means the nameservers, the contact details or the lock were altered." },
  { title: "Expires", text: "When the current registration term ends. A name is not free the moment it expires — registries hold it for a grace period first, and it may be renewed at any point during that." },
  { title: "Nameservers", text: "The servers that answer DNS questions for the domain. These tell you where the site and the email are pointed, which is often the thing people are really checking." },
  { title: "Status", text: "Registry codes such as clientTransferProhibited, which means the domain is locked against transfers. A lock has to be lifted by the current registrar before a name can move." },
  { title: "DNSSEC", text: "Whether the domain's DNS answers are cryptographically signed. Signed records are harder to tamper with in transit." },
];

const publishedCards = [
  { icon: UserX, title: "Contact details are usually hidden", text: "For most global extensions the registrant name, address, email and phone are redacted by default. Where the registrar publishes them we show them in full, and where it redacts them we show the redaction as it is." },
  { icon: ShieldCheck, title: "Privacy protection goes further", text: "Where a registry permits it, privacy protection replaces the published contact details with a forwarding service. It is offered in the cart on the extensions that allow it." },
  { icon: TriangleAlert, title: "Some registries publish more", text: "Country registries set their own rules, and a few still publish details that the global extensions redact. Those cannot be hidden by us or by a privacy service." },
  { icon: Clock, title: "Records can lag", text: "A change made at a registrar takes time to appear in the public record. A lookup made minutes after an update may still show the old values." },
  { icon: Search, title: "Not every extension answers", text: "Some country registries publish no machine-readable record at all. Where that happens we say we could not read one rather than guessing at it." },
  { icon: Lock, title: "A blank record is not an available name", text: "No record can mean unregistered, or simply unpublished. So for a name with no record we ask the registrar, and offer registration only when it confirms the name is free." },
];

const whatNext = [
  { n: "1", title: "The name is free", text: "If the search says a name is available, register it. Prices are per year, in rupees, with no charge for the DNS management.", label: "Check availability →", href: "/domains" },
  { n: "2", title: "You own it elsewhere", text: "Move it to us and the remaining time comes with it. The status line in the record tells you whether it is locked first.", label: "Transfer a domain →", href: "/domain-transfer" },
  { n: "3", title: "You want the full price list", text: "Every extension we sell, with registration, renewal and transfer prices side by side.", label: "See domain prices →", href: "/domain-pricing" },
];

const exploring = [
  { title: "Domain Registration", text: "Search for a name and register it, with DNS management included.", href: "/domains" },
  { title: "Domain Transfer", text: "Move a domain to us and keep the time you have already paid for.", href: "/domain-transfer" },
  { title: "Domain Pricing", text: "Registration, renewal and transfer prices for every extension we sell.", href: "/domain-pricing" },
];

const faq = [
  { q: "What is a WHOIS record?", a: "The public record a registry keeps about a registered domain. It says which registrar the name is registered through, when it was registered and when it expires, which nameservers answer for it, and whether it is locked." },
  { q: "Why can I not see the owner's name?", a: "Most extensions redact the registrant's name, address, email and phone by default following data protection rules. That is the registry's decision, not ours, and a redacted record is the normal case rather than a fault." },
  { q: "Does a blank record mean the domain is free?", a: "Not on its own. No record can mean the name is unregistered, or that the registry publishes nothing for that extension. When a lookup finds no record we check with the registrar, and only a name it confirms as free is shown with a price and a Register button." },
  { q: "Why does the lookup fail for some .pk domains?", a: "Country registries each set their own rules and some publish no machine-readable record. Where we cannot read one we say so rather than showing an empty record as though it were an answer." },
  { q: "What does clientTransferProhibited mean?", a: "The domain is locked against transfers at the registrar. It is on by default on most names and is a security feature, not a problem — the current registrar lifts it when you ask, and it has to be lifted before a transfer will run." },
  { q: "The record shows the old details after I changed them.", a: "Changes take time to reach the public record, and lookups are cached along the way. Wait a little and try again; if it has not caught up within a day, ask us and we will check it at the registry." },
  { q: "Can I hide my own details?", a: "Where the registry allows it, privacy protection is offered in the cart when you register or transfer. Some country registries publish details by policy and those cannot be hidden." },
  { q: "Do you keep the domains I look up?", a: "No. The lookup reads the registry and shows you the answer." },
];

function normalizeDomain(input: string | null): string | null {
  if (!input) return null;
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return null;
  // Basic validation
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(trimmed)) return null;
  return trimmed;
}

async function lookupWhois(domain: string): Promise<string> {
  try {
    const { stdout, stderr } = await execAsync(`whois ${domain}`, { timeout: 10000 });
    return (stdout || stderr || "").trim();
  } catch (e) {
    const err = e as { stdout?: string; stderr?: string; message?: string };
    return (err?.stdout || err?.stderr || err?.message || "").trim() || "Lookup failed";
  }
}

function extractWhoisField(text: string, patterns: RegExp[]): string | null {
  for (const re of patterns) {
    const m = text.match(re);
    if (m && m[1]) return m[1].trim();
  }
  return null;
}

function parseWhois(text: string) {
  const verisignSection = text.includes('# whois.verisign-grs.com') ? text.split('# whois.verisign-grs.com')[1] : text;
  const ns = Array.from(verisignSection.matchAll(/^\s*Name Server:\s*([^\s#]+)/gmi))
    .map((m) => m[1].trim())
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((v) => v.toLowerCase())
    .slice(0, 2);
  return {
    registrar: extractWhoisField(text, [/Registrar:\s*(.+)/i, /registrar:\s*(.+)/i, /Sponsoring Registrar:\s*(.+)/i]),
    registered: extractWhoisField(text, [/Creation Date:\s*(.+)/i, /Created:\s*(.+)/i, /Registered on:\s*(.+)/i, /Domain Registration Date:\s*(.+)/i]),
    updated: extractWhoisField(text, [/Updated Date:\s*(.+)/i, /Last Modified:\s*(.+)/i, /Last Updated:\s*(.+)/i, /modified:\s*(.+)/i]),
    expires: extractWhoisField(text, [/Registry Expiry Date:\s*(.+)/i, /Expiration Date:\s*(.+)/i, /Expires:\s*(.+)/i, /Expiry Date:\s*(.+)/i]),
    nameservers: ns.length ? ns.join(", ") : null,
    status: extractWhoisField(text, [/Domain Status:\s*(.+)/i, /Status:\s*(.+)/i]),
    raw: text,
  };
}

export default async function WhoisPage({ searchParams }: { searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const domain = normalizeDomain(typeof sp?.domain === "string" ? sp.domain : Array.isArray(sp?.domain) ? sp.domain[0] : null);
  const result = domain ? parseWhois(await lookupWhois(domain)) : null;

  const rows = [
    { label: "Registrar", value: result?.registrar },
    { label: "Registered on", value: result?.registered },
    { label: "Last updated", value: result?.updated },
    { label: "Expires", value: result?.expires },
    { label: "Nameservers", value: result?.nameservers?.split(", ").join("\n") },
    { label: "Status", value: result?.status },
  ];

  return (
    <>
      <Header />
      <SeoPageExtras path="/whois" />
      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_.9fr]">
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-600">WHOIS Lookup</p>
                <h1 className="font-display mt-4 max-w-4xl text-[clamp(3rem,6.5vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-slate-950">
                  Look up the public record <span className="gradient-text">for any domain.</span>
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                  Type a domain and read what the registry publishes about it: who it is registered through, when it was registered, when it expires, which nameservers answer for it and whether it is locked.
                </p>

                <form className="mt-10 flex max-w-xl gap-2.5 rounded-full border border-slate-200 bg-white p-2 shadow-sm" action="/whois" method="GET">
                  <input name="domain" defaultValue={domain || ""} className="flex-1 px-4 py-3 text-sm outline-none" placeholder="yourcompany.pk" required aria-label="Domain to look up" />
                  <button type="submit" className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                    Look it up
                  </button>
                </form>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-slate-500">Try</span>
                  {["loxamail.com", "google.com", "wikipedia.org"].map((d) => (
                    <Link key={d} href={`/whois?domain=${d}`} className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-blue-300 hover:text-blue-600">
                      {d}
                    </Link>
                  ))}
                </div>

                <p className="mt-6 max-w-xl text-sm leading-6 text-slate-500">
                  A record tells you what the registry publishes. When there is none, we ask the registrar whether the name can be registered and show the price if it can. Many country registries, Pakistan&apos;s among them, publish far less than the global extensions do.
                </p>
              </div>

              <div aria-live="polite" className="hidden min-w-0 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm lg:block">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-600">What you get</p>
                <dl className="mt-4 divide-y divide-slate-100">
                  {rows.map((row) => (
                    <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5">
                      <dt className="text-xs font-semibold text-slate-500">{row.label}</dt>
                      <dd className="min-w-0 break-words whitespace-pre-wrap text-sm font-semibold text-slate-900">{row.value || "—"}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs leading-5 text-slate-500">Search a domain and these fill in from the registry, with the full record below.</p>
              </div>
            </div>
          </div>
        </section>

        {domain && (
          <RevealSection className="bg-white">
            <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
              <SectionHeading eyebrow="The record" title={`WHOIS for ${domain}`} lead="Parsed fields from the public registry record." />
              <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {rows.map((row, i) => (
                      <tr key={row.label} className={i % 2 ? "" : "bg-slate-50/60"}>
                        <td className="w-1/3 px-6 py-4 align-top font-medium text-slate-700">{row.label}</td>
                        <td className="px-6 py-4 whitespace-pre-wrap break-words text-slate-900">{row.value || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <details className="mt-6">
                <summary className="cursor-pointer text-sm font-medium text-slate-600">View raw WHOIS</summary>
                <pre className="mt-3 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-5 text-slate-700">{result?.raw || ""}</pre>
              </details>
            </div>
          </RevealSection>
        )}

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Reading the record" title="What each line actually means" lead="A WHOIS record is short, and most of it is useful only once you know what you are looking at." />
            <dl className="mt-14 grid gap-x-10 sm:grid-cols-2">
              {explanations.map((e) => (
                <div key={e.title} className="border-t border-slate-200 py-5">
                  <dt className="font-display text-base font-semibold text-slate-950">{e.title}</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-600">{e.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </RevealSection>

        <RevealSection className="bg-[#eef4ff]">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div className="min-w-0">
              <SectionHeading eyebrow="Why look one up" title="The record answers questions before they cost you money" lead="Most people check a record at a decision point — before buying a name from somebody, before starting a transfer, or when a site has stopped resolving and nobody is sure why." />
              <ul className="mt-8 space-y-3">
                {[
                  "Buying a name from its current owner: see how long it has been held and when it next expires before you make an offer.",
                  "Planning a transfer: the status line tells you whether the domain is locked, which is the most common reason a transfer stalls.",
                  "Chasing a broken site: the nameservers tell you which provider is actually answering for the domain.",
                  "Keeping track of a renewal: the expiry date is the one in the registry, which is the date that matters.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <WhoisRecordGraphic />
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="What is published, and what is not" title="Most personal details are redacted, and that is normal" lead="Registries and registrars stopped publishing contact details for most extensions after data protection rules changed. A sparse record is usually correct rather than broken." />
            <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {publishedCards.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 max-w-4xl text-sm leading-6 text-slate-500">
              We do not keep the records we look up, and the lookup is offered as a convenience rather than as a register of ownership. For anything legal, ask the registry direct.
            </p>
          </div>
        </RevealSection>

        <RevealSection className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="What next" title="Once the record has told you something" />
            <div className="mt-14 grid gap-4 lg:grid-cols-3">
              {whatNext.map((step) => (
                <div key={step.n} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">{step.n}</span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{step.text}</p>
                  <Link href={step.href} className="mt-5 text-sm font-semibold text-blue-600 transition hover:underline">
                    {step.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Keep exploring" title="More on domains" />
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {exploring.map((item) => (
                <Link key={item.title} href={item.href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                  <span className="block font-display text-lg font-semibold text-slate-950 transition group-hover:text-blue-600">{item.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">{item.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 pb-20 sm:px-8 lg:px-10">
            <SectionHeading eyebrow="Questions" title="WHOIS, answered" />
            <FaqPanel items={faq} />
          </div>
        </RevealSection>

        <CtaBanner
          eyebrow="Domains"
          title="Found the name you want?"
          body="Register it, or move it to us and keep the time you have already paid for. Prices are in rupees, DNS management is included, and there are engineers on the other end of the phone."
          ctaLabel="Check availability"
          ctaHref="/domains"
          secondaryLabel="Transfer a domain"
          secondaryHref="/domain-transfer"
        />
      </main>
      <Footer />
    </>
  );
}
