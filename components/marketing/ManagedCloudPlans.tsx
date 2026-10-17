"use client";

import Link from "next/link";
import { useState } from "react";
import { Info } from "lucide-react";

type Money = { pkr: number; usd: number };
type Currency = "pkr" | "usd";

const plans = [
  { name: "Micro", tagline: "Compact power for smaller sites and personal projects", cores: "1", ram: "1 GB", ssd: "25 GB", bw: "1 TB", monthly: { pkr: 6600, usd: 21.98 }, yearlyMonthly: { pkr: 5940, usd: 19.78 }, yearlyTotal: { pkr: 71280, usd: 237.36 } },
  { name: "Small", tagline: "Ideal for growing sites or several small projects", cores: "1", ram: "2 GB", ssd: "50 GB", bw: "2 TB", monthly: { pkr: 13200, usd: 43.98 }, yearlyMonthly: { pkr: 11880, usd: 39.58 }, yearlyTotal: { pkr: 142560, usd: 474.96 } },
  { name: "Medium", tagline: "Room to grow for businesses running one or more core sites", cores: "2", ram: "4 GB", ssd: "80 GB", bw: "4 TB", popular: true, monthly: { pkr: 26400, usd: 87.98 }, yearlyMonthly: { pkr: 23760, usd: 79.18 }, yearlyTotal: { pkr: 285120, usd: 950.16 } },
  { name: "Large", tagline: "Extra headroom for growing brands and busier sites", cores: "4", ram: "8 GB", ssd: "160 GB", bw: "5 TB", monthly: { pkr: 52800, usd: 175.98 }, yearlyMonthly: { pkr: 47520, usd: 158.38 }, yearlyTotal: { pkr: 570240, usd: 1900.56 } },
  { name: "X Large", tagline: "Optimised for high-traffic, content-heavy sites", cores: "8", ram: "16 GB", ssd: "320 GB", bw: "10 TB", monthly: { pkr: 79200, usd: 263.98 }, yearlyMonthly: { pkr: 71280, usd: 237.58 }, yearlyTotal: { pkr: 855360, usd: 2850.96 } },
  { name: "2X Large", tagline: "Capacity for complex workloads on one or more sites", cores: "12", ram: "32 GB", ssd: "640 GB", bw: "20 TB", monthly: { pkr: 151800, usd: 505.98 }, yearlyMonthly: { pkr: 136620, usd: 455.38 }, yearlyTotal: { pkr: 1639440, usd: 5464.56 } },
  { name: "4X Large", tagline: "High performance for scaling multi-site setups", cores: "16", ram: "32 GB", ssd: "640 GB", bw: "30 TB", monthly: { pkr: 264000, usd: 879.98 }, yearlyMonthly: { pkr: 237600, usd: 791.98 }, yearlyTotal: { pkr: 2851200, usd: 9503.76 } },
  { name: "8X Large", tagline: "Built to support large brands running many sites", cores: "24", ram: "64 GB", ssd: "1280 GB", bw: "40 TB", monthly: { pkr: 462000, usd: 1539.98 }, yearlyMonthly: { pkr: 415800, usd: 1385.98 }, yearlyTotal: { pkr: 4989600, usd: 16631.76 } },
  { name: "16X Large", tagline: "Enterprise-grade resources for demanding apps and services", cores: "32", ram: "96 GB", ssd: "1440 GB", bw: "40 TB", monthly: { pkr: 660000, usd: 2199.98 }, yearlyMonthly: { pkr: 594000, usd: 1979.98 }, yearlyTotal: { pkr: 7128000, usd: 23759.76 } },
  { name: "32X Large", tagline: "Maximum power and performance for mission-critical workloads", cores: "48", ram: "128 GB", ssd: "1920 GB", bw: "40 TB", powerful: true, monthly: { pkr: 1056000, usd: 3519.98 }, yearlyMonthly: { pkr: 950400, usd: 3167.98 }, yearlyTotal: { pkr: 11404800, usd: 38015.76 } },
];

const clouds = [
  { name: "LoxaMail Cloud", from: { pkr: 6600, usd: 21.98 } },
  { name: "AWS", from: { pkr: 8400, usd: 27.98 } },
  { name: "Google Cloud", from: { pkr: 27600, usd: 91.98 } },
];

const terms = ["Monthly", "Yearly"];

const fmt = (money: Money, currency: Currency) =>
  currency === "pkr"
    ? `PKR ${money.pkr.toLocaleString("en-US")}`
    : `$${money.usd.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

export default function ManagedCloudPlans() {
  const [currency, setCurrency] = useState<Currency>("pkr");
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
          {terms.map((t, index) => (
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
              {index === 1 ? (
                <span className={`ml-1.5 ${term === index ? "text-blue-100" : "text-blue-600"}`}>
                  −10%
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Pay yearly and save 10%. Prices shown in rupees or US dollars.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {clouds.map((cloud) => (
          <div key={cloud.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-950">{cloud.name}</p>
            <p className="mt-1 text-sm text-slate-500">
              from <span className="font-semibold text-slate-950">{fmt(cloud.from, currency)}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-[1.75rem] border p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
              plan.popular
                ? "border-blue-300 bg-white shadow-lg shadow-blue-900/5"
                : "border-slate-200 bg-slate-50 hover:bg-white"
            }`}
          >
            {plan.popular ? (
              <span className="absolute -top-3 left-6 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                Most popular
              </span>
            ) : null}
            {plan.powerful ? (
              <span className="absolute -top-3 left-6 rounded-full bg-slate-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                Most powerful
              </span>
            ) : null}

            <h3 className="font-display text-xl font-semibold text-slate-950">
              {plan.name}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
              {plan.tagline}
            </p>

            <p className="mt-5 font-display text-2xl font-semibold text-slate-950">
              {fmt(term === 0 ? plan.monthly : plan.yearlyMonthly, currency)}
              <span className="text-sm font-normal text-slate-500"> / month</span>
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              {term === 0
                ? "Billed monthly · cancel anytime"
                : `${fmt(plan.yearlyTotal, currency)} billed every year`}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 text-sm">
              {[
                ["Cores", plan.cores],
                ["RAM", plan.ram],
                ["SSD", plan.ssd],
                ["Bandwidth", plan.bw],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    {label}
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900">{value}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/contact"
              className="mt-6 rounded-full bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Order now
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <Info className="h-4 w-4" />
        </span>
        <p className="text-sm leading-6 text-slate-600">
          Every plan costs the same in all eight data centres. Bandwidth beyond
          the allowance is charged at{" "}
          {currency === "pkr" ? "PKR 7.50" : "$0.03"} per GB used.
        </p>
      </div>
    </>
  );
}
