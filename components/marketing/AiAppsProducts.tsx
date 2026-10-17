"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "@/components/marketing/SectionHeading";

type Money = { pkr: number; usd: number };

type Product = {
  name: string;
  subtitle: string;
  price: Money;
  features: string[];
  popular?: boolean;
};

type Group = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  tinted?: boolean;
  products: Product[];
};

const groups: Group[] = [
  {
    id: "ai-on-your-server",
    eyebrow: "AI on your own server",
    title: "The assistant and the models are yours",
    intro:
      "You supply the model key, so the running cost is yours and so is the conversation. Nothing is shared with us or with anyone else.",
    products: [
      {
        name: "OpenClaw Hosting",
        subtitle: "An assistant you talk to in the apps you already use",
        price: { pkr: 4950, usd: 16.5 },
        features: [
          "Talks on WhatsApp, Telegram and Slack",
          "Browses, runs commands, schedules tasks",
          "Memory stays on your disk",
        ],
        popular: true,
      },
      {
        name: "Hermes AI Hosting",
        subtitle: "A memory layer your other tools can query",
        price: { pkr: 4950, usd: 16.5 },
        features: [
          "Keeps what matters across sessions",
          "Yours to query, yours to delete",
        ],
      },
      {
        name: "Paperclip AI Hosting",
        subtitle: "Reads documents and answers questions about them",
        price: { pkr: 4950, usd: 16.5 },
        features: [
          "Point it at contracts, manuals or invoices",
          "The files never leave your server",
        ],
      },
    ],
  },
  {
    id: "automation",
    eyebrow: "Automation and networking",
    title: "The jobs you would rather not do twice",
    intro:
      "Two pieces of software that quietly remove a recurring chore, running on a machine only you have the keys to.",
    tinted: true,
    products: [
      {
        name: "n8n Hosting",
        subtitle: "Connect your tools and let the work run itself",
        price: { pkr: 4950, usd: 16.5 },
        features: [
          "Hundreds of integrations, no per-run fee",
          "Self-hosted, so the data stays with you",
        ],
      },
      {
        name: "WireGuard Server",
        subtitle: "A private VPN for you or the whole team",
        price: { pkr: 4950, usd: 16.5 },
        features: [
          "Modern, fast and small enough to audit",
          "Add and remove people yourself",
        ],
      },
    ],
  },
  {
    id: "storage",
    eyebrow: "Storage to go with it",
    title: "Somewhere for what these produce",
    intro:
      "Between them these applications generate files, backups and archives. Two ways to keep them, depending on how much you want to run yourself.",
    products: [
      {
        name: "Cloud Share & Backup",
        subtitle: "Storage and sharing run for you, on your domain",
        price: { pkr: 35000, usd: 116.67 },
        features: ["Nothing to administer", "Backed up off the server"],
      },
      {
        name: "Storage Hosting",
        subtitle: "200 GB to 20 TB, with one-click Nextcloud",
        price: { pkr: 3150, usd: 10.5 },
        features: ["The cheapest terabytes we sell", "rsync, FTP and a control panel"],
      },
    ],
  },
];

const fmt = (m: Money, currency: "PKR" | "USD") =>
  currency === "PKR"
    ? `PKR ${m.pkr.toLocaleString()}`
    : `$${m.usd % 1 === 0 ? m.usd : m.usd.toFixed(2)}`;

export default function AiAppsProducts() {
  const [currency, setCurrency] = useState<"PKR" | "USD">("PKR");

  return (
    <div id="products" className="scroll-mt-24">
      {groups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          className={`scroll-mt-24 ${group.tinted ? "border-y border-blue-100 bg-[#eef4ff]" : "bg-white"}`}
        >
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
              <SectionHeading eyebrow={group.eyebrow} title={group.title} />

              <div className="flex min-w-0 flex-col items-start gap-4 lg:items-end">
                <p className="max-w-md text-base leading-7 text-slate-600 lg:text-right">
                  {group.intro}
                </p>

                <div
                  role="group"
                  aria-label="Currency"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-[5px]"
                >
                  {(["PKR", "USD"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      aria-pressed={currency === c}
                      className={`rounded-full px-5 py-2 text-[13.5px] font-semibold transition ${
                        currency === c
                          ? "bg-blue-600 text-white"
                          : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.products.map((p) => (
                <article
                  key={p.name}
                  className={`flex flex-col rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1.5 ${
                    p.popular
                      ? "bg-slate-950 text-white shadow-xl shadow-slate-900/20"
                      : "border border-slate-200 bg-white shadow-sm hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`font-display text-xl font-semibold tracking-tight ${
                        p.popular ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {p.name}
                    </h3>
                    <ArrowRight
                      className={`mt-1 h-4 w-4 shrink-0 ${
                        p.popular ? "text-blue-300" : "text-blue-600"
                      }`}
                    />
                  </div>

                  <p
                    className={`mt-2 text-sm leading-6 ${
                      p.popular ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {p.subtitle}
                  </p>

                  <div
                    className={`mt-5 border-t pt-4 ${
                      p.popular ? "border-white/15" : "border-slate-100"
                    }`}
                  >
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[.12em] ${
                          p.popular ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        from
                      </span>
                      <span
                        className={`font-display text-2xl font-semibold tracking-tight ${
                          p.popular ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {fmt(p.price, currency)}
                      </span>
                      <span
                        className={`text-sm ${
                          p.popular ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        a month
                      </span>
                    </p>
                  </div>

                  <ul className="mt-5 grid gap-2.5">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-2.5 text-sm leading-6 ${
                          p.popular ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        <Check
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            p.popular ? "text-blue-300" : "text-blue-600"
                          }`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
