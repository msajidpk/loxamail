"use client";

import { useState } from "react";
import { findTransferQuote, formatTransferPrice, type Currency } from "@/lib/transfer-pricing";

export default function TransferCostCard() {
  const [currency, setCurrency] = useState<Currency>("pkr");
  const [domain, setDomain] = useState("");
  const quote = findTransferQuote(domain);

  return (
    <div className="min-w-0 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-xl font-semibold text-slate-950">
            What will it cost?
          </h2>
          <p className="mt-2 max-w-[380px] text-sm leading-6 text-slate-500">
            Type the domain you want to move and see the transfer price for that extension.
          </p>
        </div>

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

      <form className="mt-5 flex flex-col gap-2.5" onSubmit={(event) => event.preventDefault()}>
        <input
          type="text"
          aria-label="Domain to transfer"
          autoComplete="off"
          spellCheck={false}
          placeholder="yourbusiness.com"
          value={domain}
          onChange={(event) => setDomain(event.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-base text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
        />
        <p className="text-xs leading-5 text-slate-500">
          Have the authorisation (EPP) code from your current registrar ready: you
          enter it in the cart, never in a link.{" "}
          <a href="#how-it-works" className="font-semibold text-blue-600 transition hover:underline">
            Where do I find it?
          </a>
        </p>
        <button
          type="submit"
          disabled={domain.trim().length === 0}
          className="w-full rounded-xl bg-blue-600 px-7 py-3.5 text-base font-bold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-blue-600"
        >
          Start transfer
        </button>
      </form>

      <div
        className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4"
        aria-live="polite"
      >
        {quote ? (
          <p className="text-sm leading-6 text-slate-600">
            Transfer{" "}
            <strong className="font-semibold text-slate-900">{quote.tld}</strong> for{" "}
            <strong className="font-semibold text-slate-900">
              {formatTransferPrice(quote, currency)}
            </strong>
            , charged once. Your registration is extended by a year and keeps every
            day already on it.
          </p>
        ) : (
          <p className="text-sm leading-6 text-slate-600">
            Every transfer adds a year to your registration and keeps the time already
            on it.
          </p>
        )}
      </div>
    </div>
  );
}
