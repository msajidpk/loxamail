"use client";

import { useState } from "react";

const terms = ["Monthly", "1 year", "2 years", "3 years", "4 years"];
const discounts = [null, "−17%", "−25%", "−30%", "−33%"];

const plans = [
  {
    name: "Basic",
    tagline: "Personal and small business",
    description:
      "A private, ad-free mailbox on your domain with webmail, calendar and contacts, for people who mostly send and receive email.",
    price: [
      { pkr: 900, usd: 3 },
      { pkr: 750, usd: 2.5 },
      { pkr: 700, usd: 2.25 },
      { pkr: 650, usd: 2.1 },
      { pkr: 600, usd: 2 },
    ],
    totals: [
      { pkr: 9000, usd: 30 },
      { pkr: 16800, usd: 54 },
      { pkr: 23400, usd: 75.6 },
      { pkr: 28800, usd: 96 },
      { pkr: 28800, usd: 96 },
    ],
    specs: [
      ["Mailbox", "10 GB"],
      ["Grows to", "50 GB"],
      ["Personal drive", "5 GB"],
      ["Sends per day", "300"],
      ["Deleted mail kept", "30 days"],
    ],
    features: [
      "Webmail with calendar, contacts, notes and tasks",
      "Email on any app over IMAP, POP and SMTP",
      "AI writing assistant, schedule send and snooze",
      "Chat and video calls inside webmail",
      "Two-factor login and spam and virus filtering",
    ],
    orderUrl:
      "https://billing.loxamail.com/cart/add?product=business-email&plan=ws-email-basic",
    className: "bg-[#eaf2ff]",
  },
  {
    name: "Enhanced",
    tagline: "Businesses and professionals",
    description:
      "Everything in Basic, plus calendar and contact sync to every phone, document editing with your team, and a year of deleted-mail recovery.",
    popular: true,
    price: [
      { pkr: 1350, usd: 4.5 },
      { pkr: 1200, usd: 4 },
      { pkr: 1100, usd: 3.6 },
      { pkr: 1000, usd: 3.4 },
      { pkr: 950, usd: 3.2 },
    ],
    totals: [
      { pkr: 14400, usd: 48 },
      { pkr: 26400, usd: 86.4 },
      { pkr: 36000, usd: 122.4 },
      { pkr: 45600, usd: 153.6 },
      { pkr: 45600, usd: 153.6 },
    ],
    specs: [
      ["Mailbox", "25 GB"],
      ["Grows to", "200 GB"],
      ["Personal drive", "15 GB"],
      ["Sends per day", "1,200"],
      ["Deleted mail kept", "365 days"],
    ],
    features: [
      "Webmail with calendar, contacts, notes and tasks",
      "Email, calendar and contacts on any app over ActiveSync",
      "AI writing assistant, schedule send and snooze",
      "Chat, video calls and online booking page",
      "Document co-editing and a 15 GB drive",
    ],
    orderUrl:
      "https://billing.loxamail.com/cart/add?product=business-email&plan=ws-email-enhanced",
    className: "bg-[#f5f1ff]",
  },
];

const fmt = (n: number, currency: "pkr" | "usd") =>
  currency === "pkr"
    ? `PKR ${n.toLocaleString()}`
    : `$${n % 1 === 0 ? n : n.toFixed(2)}`;

type PlanData = (typeof plans)[number];

export default function PlansSection({
  data = plans,
  termOptions = terms,
  termDiscounts = discounts,
  unitLabel = "per mailbox / month",
  billingNote = "Billed monthly · cancel anytime",
  note = "Pay for longer and save up to 33%",
}: {
  data?: PlanData[];
  termOptions?: string[];
  termDiscounts?: (string | null)[];
  unitLabel?: string;
  billingNote?: string;
  termBilling?: (t: string) => string;
  note?: string;
}) {
  const [currency, setCurrency] = useState<"pkr" | "usd">("pkr");
  const [term, setTerm] = useState(0);

  return (
    <>
      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          {(["pkr", "usd"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              aria-pressed={currency === c}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                currency === c
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {c.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {termOptions.map((t, index) => (
            <button
              key={t}
              type="button"
              onClick={() => setTerm(index)}
              aria-pressed={term === index}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                term === index
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {t}
              {termDiscounts[index] ? (
                <span className={`ml-1.5 ${term === index ? "text-blue-100" : "text-blue-600"}`}>
                  {termDiscounts[index]}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        {note}
      </p>

      <div
        className={`mt-10 grid gap-4 ${data.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
      >
        {data.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-[1.75rem] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-slate-900/10 ${plan.className}`}
          >
            {plan.popular ? (
              <span className="absolute -top-3 left-8 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                Most popular
              </span>
            ) : null}

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              {plan.tagline}
            </p>
            <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              {plan.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {plan.description}
            </p>

            <div className="mt-8">
              <p className="font-display text-4xl font-semibold tracking-tight text-slate-950">
                {fmt(plan.price[term][currency], currency)}
                <span className="ml-1.5 text-sm font-normal text-slate-500">
                  {unitLabel}
                </span>
              </p>
              <p className="mt-1.5 text-xs text-slate-500">
                {term === 0
                  ? billingNote
                  : `${fmt(plan.totals[term][currency], currency)} billed up front for ${termOptions[term]}`}
              </p>
            </div>

            <a
              href={plan.orderUrl}
              className="mt-6 rounded-full bg-slate-950 px-6 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Order {plan.name}
            </a>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-950 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    <th className="px-5 py-3">Included</th>
                    <th className="px-5 py-3 text-right">{plan.name}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white/60">
                  {plan.specs.map(([label, value], i) => (
                    <tr
                      key={label}
                      className={`transition hover:bg-blue-50/60 ${i % 2 === 1 ? "bg-slate-50/60" : ""}`}
                    >
                      <td className="px-5 py-3.5 text-slate-500">{label}</td>
                      <td className="px-5 py-3.5 text-right font-display text-base font-semibold text-slate-950">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-6 space-y-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1 text-blue-600">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
