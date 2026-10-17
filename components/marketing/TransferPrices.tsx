"use client";

import { useState } from "react";
import SectionHeading from "@/components/marketing/SectionHeading";
import {
  TRANSFER_QUOTES,
  formatTransferPrice,
  type Currency,
} from "@/lib/transfer-pricing";

export default function TransferPrices() {
  const [currency, setCurrency] = useState<Currency>("pkr");

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-7">
        <SectionHeading
          eyebrow="Transfer prices"
          title="What a transfer costs"
          lead="A transfer is charged once and adds a year to your registration. Switch between rupees and dollars at any time."
        />

        <div
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1"
          role="group"
          aria-label="Currency"
        >
          {(["pkr", "usd"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setCurrency(option)}
              aria-pressed={currency === option}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                currency === option
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
        {TRANSFER_QUOTES.map((quote) => (
          <div
            key={quote.tld}
            className="flex items-baseline justify-between gap-3 bg-white px-5 py-6"
          >
            <span className="font-display text-xl font-semibold text-slate-950">
              {quote.tld}
            </span>
            <span className="whitespace-nowrap text-base font-semibold text-slate-900">
              {formatTransferPrice(quote, currency)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
