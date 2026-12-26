"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  addToCart,
  getCart,
  getServerCart,
  removeFromCart,
  subscribeToCart,
} from "@/lib/domain-cart";
import { findTld, formatPkr, formatUsd, totalCost } from "@/lib/domain-catalog";

type Result = {
  domain: string;
  tld: string;
  available: boolean;
  status: string;
  price: { pkr: number; usd: number | null } | null;
};

const STATUS_LABELS: Record<string, string> = {
  regthroughus: "Already yours",
  regthroughothers: "Taken",
  unknown: "Couldn't check",
};

export default function DomainSearchForm({ className = "mt-10 max-w-xl" }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // The cart lives in sessionStorage; hydration always starts from the empty
  // server snapshot and re-renders with the stored cart afterwards.
  const cart = useSyncExternalStore(subscribeToCart, getCart, getServerCart);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResults([]);
    setHasSearched(true);

    try {
      const res = await fetch(`/api/domains/search?domain=${encodeURIComponent(query.trim())}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Search failed");
      setResults(data.results ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  function toggle(result: Result) {
    const inCart = cart.some((item) => item.domain === result.domain);

    if (inCart) {
      removeFromCart(result.domain);
      return;
    }

    const tldInfo = findTld(result.domain);
    if (!tldInfo) return;

    addToCart({
      domain: result.domain,
      tld: tldInfo.tld,
      years: tldInfo.minYears,
    });
  }

  const totals = cart.reduce(
    (sum, item) => {
      const tldInfo = findTld(item.domain);
      if (!tldInfo) return sum;

      const { pkr, usd } = totalCost(tldInfo, item.years);
      sum.pkr += pkr;
      sum.usd = sum.usd === null || usd === null ? null : sum.usd + usd;
      return sum;
    },
    { pkr: 0, usd: 0 as number | null },
  );

  return (
    <div className={className}>
      <form aria-label="Domain availability search" onSubmit={search} className="flex gap-2.5 rounded-full border border-slate-200 bg-white p-2 shadow-sm">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          name="domain"
          aria-label="Domain name"
          required
          autoCapitalize="none"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-slate-950 outline-none"
          placeholder="yourname.com"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Checking…" : "Search"}
        </button>
      </form>

      {error ? (
        <p role="alert" className="mt-4 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">{error}</p>
      ) : null}

      {results.length ? (
        <ul className="mt-4 divide-y divide-slate-100 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
          {results.map((r) => {
            const inCart = cart.some((item) => item.domain === r.domain);

            return (
              <li key={r.domain} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-900">{r.domain}</p>
                  {r.price ? (
                    <p className="text-xs text-slate-500">
                      {formatPkr(r.price.pkr)}/year
                      {r.price.usd !== null ? ` · ${formatUsd(r.price.usd)}` : ""}
                    </p>
                  ) : null}
                </div>

                {r.available ? (
                  <button
                    type="button"
                    onClick={() => toggle(r)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      inCart
                        ? "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {inCart ? "Added ✓" : "Add"}
                  </button>
                ) : (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      r.status === "unknown"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {r.status === "available" ? "Available" : (STATUS_LABELS[r.status] ?? "Taken")}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : hasSearched && !loading && !error ? (
        <p className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
          No results — try a different name.
        </p>
      ) : null}

      {cart.length ? (
        <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900">
              Your cart <span className="text-slate-400">({cart.length})</span>
            </p>
          </div>

          <ul className="mt-3 space-y-2">
            {cart.map((item) => (
              <li key={item.domain} className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate text-slate-700">{item.domain}</span>
                <span className="flex items-center gap-3">
                  <span className="text-slate-500">
                    {item.years} {item.years === 1 ? "year" : "years"}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.domain)}
                    aria-label={`Remove ${item.domain}`}
                    className="text-slate-400 transition hover:text-red-500"
                  >
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div>
              <p className="text-sm font-semibold text-slate-950">{formatPkr(totals.pkr)}</p>
              {totals.usd !== null ? (
                <p className="text-xs text-slate-500">{formatUsd(totals.usd)} equivalent</p>
              ) : null}
            </div>
            <Link
              href="/domains/register"
              className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Continue
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

