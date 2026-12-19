import Header from "@/components/marketing/Header";
import Footer from "@/components/marketing/Footer";
import SectionHeading from "@/components/marketing/SectionHeading";
import CtaBanner from "@/components/marketing/CtaBanner";

import { managedPathMetadata } from "@/lib/seo-store";
import SeoPageExtras from "@/components/seo/SeoPageExtras";

export async function generateMetadata() {
  return managedPathMetadata("/domain-pricing");
}

const rows = [
  { ext: ".ai", tag: "Popular", register: "PKR 36,470", renew: "PKR 36,470", transfer: "PKR 36,470" },
  { ext: ".com", tag: "", register: "PKR 4,500", renew: "PKR 4,500", transfer: "PKR 4,500" },
  { ext: ".net", tag: "", register: "PKR 4,880", renew: "PKR 4,880", transfer: "PKR 4,880" },
  { ext: ".org", tag: "", register: "PKR 4,620", renew: "PKR 4,620", transfer: "PKR 4,620" },
  { ext: ".co", tag: "", register: "PKR 11,280", renew: "PKR 11,280", transfer: "PKR 11,280" },
  { ext: ".io", tag: "", register: "PKR 21,540", renew: "PKR 21,540", transfer: "PKR 21,540" },
  { ext: ".online", tag: "New", register: "PKR 14,420", renew: "PKR 14,420", transfer: "PKR 14,420" },
];

export default function DomainPricingPage() {
  return (
    <>
      <Header />
      <SeoPageExtras path="/domain-pricing" />
      <main className="overflow-hidden">
        <section className="relative bg-[#f7f9fc]">
          <div className="absolute inset-0 bg-grid" />
          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-600">Domain pricing</p>
            <h1 className="font-display mt-4 max-w-4xl text-[clamp(3rem,6.5vw,5.6rem)] font-semibold leading-[.95] tracking-[-0.06em] text-slate-950">
              Every extension, <span className="gradient-text">priced in rupees or dollars.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Registration, renewal and transfer prices side by side. Many newer extensions are discounted for the first year, so the renewal column shows exactly what you pay from year two.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
            <SectionHeading eyebrow="Price list" title="Register, renew and transfer" lead="Switch currency at the top of the page. Where a first year is discounted, the renewal column holds the real number." />
            <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-950 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    <th className="px-6 py-4">Extension</th>
                    <th className="px-6 py-4">Register</th>
                    <th className="px-6 py-4">Renew</th>
                    <th className="px-6 py-4">Transfer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r, i) => (
                    <tr key={r.ext} className={`transition hover:bg-blue-50/40 ${i % 2 ? "bg-slate-50/60" : ""}`}>
                      <td className="px-6 py-4 font-display text-lg font-semibold text-slate-950">{r.ext} {r.tag && <span className="ml-2 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-700">{r.tag}</span>}</td>
                      <td className="px-6 py-4 text-slate-600">{r.register}<span className="text-slate-400">/year</span></td>
                      <td className="px-6 py-4 font-medium text-slate-900">{r.renew}<span className="text-slate-400">/year</span></td>
                      <td className="px-6 py-4 text-slate-600">{r.transfer}<span className="text-slate-400">/year</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <CtaBanner eyebrow="Your name" title="Find it. Register it. Keep it." body="343 extensions across global, country and new & specialist TLDs." ctaLabel="Search domains" ctaHref="/domains" />
      </main>
      <Footer />
    </>
  );
}
