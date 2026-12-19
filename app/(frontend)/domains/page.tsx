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
  { title: "DNS you actually control", text: "Edit A, AAAA, CNAME, MX, TXT and SRV records yourself, with changes live within minutes." },
  { title: "Transfer lock, on by default", text: "Nobody moves your domain without the authorisation code, and we confirm with you before releasing one." },
  { title: "Renewals you cannot miss", text: "Email reminders well before expiry, plus optional auto-renew so a live site never drops over an unpaid invoice." },
  { title: "Mail records set for you", text: "Point mail at LoxaMail business email, Google Workspace or Microsoft 365 and we configure the records." },
  { title: "Privacy where the registry allows", text: "WHOIS privacy protection is offered in the cart for extensions that permit it. Some country registries publish details by policy, and those cannot be hidden." },
  { title: "Engineers on the paperwork", text: "Registry rules differ by extension. When a document check or a transfer stalls, our team chases it rather than sending you a link." },
];

const parties = [
  { n: "01", title: "A registry owns the extension", text: "Every extension sits with a registry: Verisign runs .com, PKNIC runs .pk. The registry sets the rules, the wholesale price and how long registrations last." },
  { n: "02", title: "A registrar registers it for you", text: "That is our side of the job. We hold the accreditation, submit your details to the registry, keep the registration current and handle correspondence when the registry asks questions." },
  { n: "03", title: "DNS points the name somewhere", text: "A domain on its own does nothing. DNS records connect it to your website, your mail and anything else you run, which is why the records matter as much as the name." },
];

const nameChecks = [
  { title: "Short enough to say out loud", text: "If you have to spell it during a phone call, it is too long. A customer should be able to repeat it from memory after hearing it once." },
  { title: "Match the trading name", text: "The closer the domain is to the name above your door, the less explaining you do. Abbreviations work when customers already use them." },
  { title: "Skip hyphens and digits", text: "Both get lost in speech, and a customer typing from memory usually leaves them out and lands on somebody else's site." },
  { title: "Type it on a phone first", text: "Most visitors arrive from a phone. Awkward letter combinations and doubled letters cause more typos there than on a keyboard." },
  { title: "Check the name is free elsewhere", text: "Look for an existing trademark and check the handle is available on the networks you use, so the brand stays consistent." },
  { title: "Hold the obvious variants", text: "Registering the common misspelling, and the local extension beside the global one, costs little and keeps somebody else from trading on your name." },
];

const families = [
  { title: "Global extensions", text: "The names customers assume by default. If you sell beyond one city or expect anyone abroad to find you, this is where to start.", tlds: [".com", ".net", ".org", ".co"], best: "Almost every business, in Pakistan and outside it" },
  { title: "Country extensions", text: "Tied to a place. They tell a visitor, and a search engine, which market you serve, which helps for local searches and does nothing for international ones.", tlds: [".uk", ".us", ".ca", ".de"], best: "Local trading names and protecting a brand at home" },
  { title: "Specialist extensions", text: "The word after the dot carries meaning. Useful when the exact global name has gone, or when the extension itself describes what you do.", tlds: [".io", ".shop", ".studio", ".app"], best: "Products, niches and newer brands" },
];

const steps = [
  { number: "01", title: "Search", description: "Type the name once. We check it live and suggest the extensions worth holding beside it, each with its price." },
  { number: "02", title: "Register", description: "Add the names to the cart and check out. You get an order number and an invoice, and pay by bank transfer or in cash at our office." },
  { number: "03", title: "Point it", description: "Use our nameservers or your own. Tell us where the site and mail live and we set the records." },
  { number: "04", title: "Keep it", description: "Transfer lock on, reminders before expiry and every domain you own in one dashboard." },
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
  { title: "Extensions do not rank", text: "Search engines rank pages, not the letters after the dot. A .com does not outrank a .pk, and stuffing a keyword into the domain stopped being a shortcut years ago." },
  { title: "Pick one address and redirect the rest", text: "Serve the site from a single canonical hostname, with or without www, and redirect every other version to it." },
  { title: "Keep the domain through a redesign", text: "Links and history accumulate against the domain, not the design. Rebuild the site on the same address where you can." },
  { title: "Country extensions signal audience", text: "A .pk tells a search engine your audience is in Pakistan. That helps for local queries and is neutral to unhelpful for international ones." },
  { title: "Put the domain beside your hosting", text: "Take a hosting plan with your domain and the two sit on one account and one invoice." },
];

const faq = [
  { q: "How long does registration take?", a: "Registration is sent to the registry the moment your checkout is completed. Global extensions such as .com, .net and .org are usually live within minutes of that. Country extensions go through their own registry and can take longer when documents need checking." },
  { q: "Will the renewal price be higher than the first year?", a: "For established extensions such as .com, .net and .org, no: the renewal matches the registration price. Many newer extensions carry a promotional first year set by the registry, and those do renew higher. Both numbers are printed side by side on the pricing page." },
  { q: "Who owns the domain I register?", a: "You do. The registrant is you or your company, not LoxaMail. You can transfer the domain away whenever you like, and we release the authorisation code on request." },
  { q: "Can I move a domain I registered somewhere else?", a: "Yes, for most extensions. A transfer usually adds a year to your registration and keeps any time already on it. Your website and email keep working throughout, and our team handles the registry paperwork." },
  { q: "Can my details be hidden from WHOIS?", a: "Where the registry allows it, privacy protection is offered in the cart; the search results say for each name whether it is included free or available as an add-on. Some registries publish registrant details as a matter of policy, and those cannot be hidden." },
  { q: "What happens if I forget to renew?", a: "We send reminders by email before expiry, and most extensions have a grace period during which the domain can still be renewed. Turning on auto-renew removes the risk entirely." },
  { q: "Can I register several domains at once?", a: "Yes. Tick the names you want in the search results and add them to the cart together: they go on one order and one invoice. For larger batches we will quote and register them for you." },
  { q: "Do you charge in rupees or dollars?", a: "Both. Prices are shown in either currency and you choose at checkout. The dollar rate we charge at is set slightly above the interbank rate because payment gateways deduct a fee on every transaction." },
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
              Search once and we check the name, then suggest the extensions worth holding beside it from the 343 we sell. Every domain comes with DNS management, a transfer lock and renewal reminders, priced in rupees or dollars and supported from Lahore.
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
            <SectionHeading eyebrow="Included with every domain" title="Registering is the easy part. Keeping it yours is the job." lead="No upsell for the basics. DNS, locking, reminders and the registry paperwork come with the domain." />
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
            <SectionHeading eyebrow="How domains work" title="Three parties stand between a name and a website" lead="Worth understanding before you buy, because it explains why some extensions cost more and why a few take longer to activate." />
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
              <SectionHeading eyebrow="Choosing a name" title="Six things worth checking before you buy" lead="A domain is cheap to register and expensive to change once it is printed on a vehicle, a signboard and every invoice." />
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
              <SectionHeading eyebrow="Types of extension" title="Which extension should you register?" lead="There are three broad families, and most businesses end up holding one of each." />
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
            <SectionHeading eyebrow="How it works" title="From search to live in four steps" lead="Most global extensions are registered within minutes of your payment being recorded." />
            <Stepper steps={steps} />
          </div>
        </RevealSection>

        <RevealSection className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="After you register" title="The records that make a domain do something" lead="Edit them yourself in the dashboard, or send us the target and we will set them for you." />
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
            <SectionHeading eyebrow="Domains and search" title="What a domain does, and does not do, for SEO" lead="Plainly, because a lot of advice about this is a decade out of date." />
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

        <CtaBanner eyebrow="Register" title="Find your name and keep it yours" body="343 extensions, DNS included, transfer lock on by default, support 24/7." ctaLabel="Search availability" ctaHref="#top" />
      </main>
      <Footer />
    </>
  );
}
