"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const useCases = [
  {
    tab: "Magento stores",
    eyebrow: "Magento hosting",
    title: "Magento hosting with the stack pre-installed",
    text: "Redis, Elasticsearch, PHP-FPM and OPcache come pre-installed and tuned for Magento, so a store is quick from its first page view, with business-class email included.",
    points: [
      "Magento pre-installed",
      "Redis and Elasticsearch included",
      "PCI-compliant hosting",
      "Unlimited 10 GB business mailboxes",
    ],
  },
  {
    tab: "WooCommerce stores",
    eyebrow: "WooCommerce hosting",
    title: "WooCommerce hosting built to sell",
    text: "WooCommerce comes pre-installed on servers tuned for WordPress stores, with staging to test changes before your customers see them.",
    points: [
      "WooCommerce pre-installed",
      "One-click staging and cloning",
      "Redis cache and Elasticsearch",
      "Daily backups and malware scans",
    ],
  },
  {
    tab: "WordPress sites",
    eyebrow: "WordPress hosting",
    title: "Everything a WordPress site needs, without extra plugins",
    text: "Staging, cloning, backups, an unlimited CDN, image and code optimisation, edge caching and bulk WordPress management are all included at no extra cost.",
    points: [
      "One-click staging, then push to live",
      "Bulk manage themes, plugins and users",
      "Unlimited CDN and edge cache",
      "Automatic core updates and security patches",
    ],
  },
  {
    tab: "Multiple sites",
    eyebrow: "Multiple sites",
    title: "Run every website from one server",
    text: "Deploy as many websites as the server's resources allow, split disk space between them, and manage them all with filters built for large numbers of sites.",
    points: [
      "No website limits",
      "Split disk space per site",
      "Unlimited databases and FTP accounts",
      "Upgrade in a click, with no interruption",
    ],
  },
  {
    tab: "Publishers",
    eyebrow: "Publishers",
    title: "Stay fast and online through traffic spikes",
    text: "Servers built to handle sudden surges of visitors, with advanced DDoS protection and email, SSL, backups and a CDN built in.",
    points: [
      "Enterprise DDoS protection",
      "Free CDN and edge cache",
      "No cap on PHP workers",
      "99.99% uptime guarantee",
    ],
  },
];

export default function ManagedCloudUseCases() {
  const [active, setActive] = useState(0);
  const current = useCases[active];

  return (
    <div className="mt-10">
      <div
        className="flex flex-wrap gap-2.5"
        role="tablist"
        aria-label="Built for how you work"
      >
        {useCases.map((useCase, index) => (
          <button
            key={useCase.tab}
            type="button"
            role="tab"
            aria-selected={active === index}
            onClick={() => setActive(index)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
              active === index
                ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
            }`}
          >
            {useCase.tab}
          </button>
        ))}
      </div>

      <div
        key={current.tab}
        role="tabpanel"
        className="mt-8 grid gap-8 rounded-[2rem] border border-slate-800 bg-slate-950 p-8 text-white lg:grid-cols-2 lg:p-12"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
            {current.eyebrow}
          </p>
          <h3 className="font-display mt-4 text-2xl font-semibold leading-snug">
            {current.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">{current.text}</p>
          <a
            href="#plans"
            className="mt-7 inline-flex text-sm font-semibold text-blue-300 transition hover:text-blue-200"
          >
            See plans and prices →
          </a>
        </div>

        <ul className="grid gap-2.5 self-center">
          {current.points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-sm text-slate-200">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-400/15 text-blue-300">
                <Check className="h-3 w-3" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
