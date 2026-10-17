/**
 * Transfer price list for the `/domain-transfer` page.
 *
 * Each price mirrors the transfer price published on the marketing pages so the
 * page and the sample reference agree. Do not invent prices here: update the
 * published pricing pages first, then keep this list in step with them.
 */

import { formatPkr, formatUsd } from "./domain-catalog";

export type TransferQuote = {
  /** TLD including the leading dot, e.g. `.com`. */
  tld: string;
  /** One-off transfer price in PKR. */
  pkr: number;
  /** One-off transfer price in USD. */
  usd: number;
};

export const TRANSFER_QUOTES: TransferQuote[] = [
  { tld: ".ai", pkr: 36470, usd: 121.54 },
  { tld: ".app", pkr: 6780, usd: 22.59 },
  { tld: ".biz", pkr: 8530, usd: 28.41 },
  { tld: ".co", pkr: 11280, usd: 37.6 },
  { tld: ".com", pkr: 4500, usd: 15 },
  { tld: ".info", pkr: 6630, usd: 22.1 },
  { tld: ".io", pkr: 22520, usd: 75.07 },
  { tld: ".me", pkr: 7410, usd: 24.69 },
];

export type Currency = "pkr" | "usd";

export function formatTransferPrice(quote: TransferQuote, currency: Currency): string {
  return currency === "pkr" ? formatPkr(quote.pkr) : formatUsd(quote.usd);
}

/**
 * Reads the extension from whatever a visitor typed and returns the matching
 * transfer quote, or null when the extension is not in the list.
 */
export function findTransferQuote(raw: string): TransferQuote | null {
  const domain = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");

  if (!domain.includes(".")) {
    return null;
  }

  const label = `.${domain.split(".").pop()}`;
  return TRANSFER_QUOTES.find((quote) => quote.tld === label) ?? null;
}
