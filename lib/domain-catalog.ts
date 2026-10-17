/**
 * Catalogue data for the domain registration flow.
 *
 * Every price below mirrors a value already published on the marketing pages
 * (`/domains`, `/domain-pricing` and `PopularExtensions`). Do not add prices
 * that are not written there — pricing is a business decision recorded in
 * LOXAMAIL_MASTER_SPEC.md and must not be invented in code.
 */

export type DomainTld = {
  /** TLD including the leading dot, e.g. `.com`. */
  tld: string;
  /** First-year registration price in PKR, as published on the pricing pages. */
  pricePkr: number;
  /** First-year registration price in USD, or null when no USD price is published. */
  priceUsd: number | null;
  /** Renewal price per year in PKR, as published on the pricing pages. */
  renewalPkr: number;
  /** Renewal price per year in USD, or null when no USD renewal price is published. */
  renewalUsd: number | null;
  /** Minimum registration period in years (the registry sets this, e.g. `.ai` is sold in 2-year terms). */
  minYears: number;
};

export const DOMAIN_TLDS: DomainTld[] = [
  { tld: ".com", pricePkr: 4500, priceUsd: 14.99, renewalPkr: 4500, renewalUsd: 14.99, minYears: 1 },
  { tld: ".net", pricePkr: 4880, priceUsd: null, renewalPkr: 4880, renewalUsd: null, minYears: 1 },
  { tld: ".org", pricePkr: 4620, priceUsd: null, renewalPkr: 4620, renewalUsd: null, minYears: 1 },
  { tld: ".co", pricePkr: 11280, priceUsd: 37.59, renewalPkr: 13640, renewalUsd: null, minYears: 1 },
  { tld: ".io", pricePkr: 21540, priceUsd: 71.79, renewalPkr: 25740, renewalUsd: null, minYears: 1 },
  { tld: ".online", pricePkr: 14420, priceUsd: null, renewalPkr: 14420, renewalUsd: null, minYears: 1 },
  { tld: ".app", pricePkr: 6780, priceUsd: 22.59, renewalPkr: 8280, renewalUsd: null, minYears: 1 },
  { tld: ".ai", pricePkr: 36470, priceUsd: 121.54, renewalPkr: 36470, renewalUsd: 121.54, minYears: 2 },
  { tld: ".biz", pricePkr: 8530, priceUsd: 28.41, renewalPkr: 10500, renewalUsd: null, minYears: 1 },
  { tld: ".info", pricePkr: 6630, priceUsd: 22.09, renewalPkr: 6630, renewalUsd: 22.09, minYears: 1 },
];

/** TLDs (without the dot) checked by the availability search and sellable through the registration flow. */
export const SEARCH_TLDS: string[] = DOMAIN_TLDS.map((entry) => entry.tld.slice(1));

const LABEL_PATTERN = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;

function isKnownTld(label: string): boolean {
  return SEARCH_TLDS.includes(label.toLowerCase());
}

/**
 * Normalises what a visitor typed into the search box into the bare name the
 * availability check runs against, e.g. `https://www.example.com` → `example`.
 *
 * Returns null when the input cannot be a domain name at all.
 */
export function normalizeDomainQuery(raw: string): string | null {
  const candidate = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");

  if (!candidate) {
    return null;
  }

  const labels = candidate.split(".");

  if (labels.some((label) => !LABEL_PATTERN.test(label))) {
    return null;
  }

  // The visitor typed an extension we do not sell (example.xyz) — treat the last label as the extension.
  if (labels.length > 1 && !isKnownTld(labels[labels.length - 1])) {
    labels.pop();
  }

  // Drop known extensions, including pairs such as example.com.pk.
  while (labels.length > 1 && isKnownTld(labels[labels.length - 1])) {
    labels.pop();
  }

  const name = labels.join(".");

  if (!name || name.length > 63 || labels.some((label) => !LABEL_PATTERN.test(label))) {
    return null;
  }

  return name;
}

/**
 * Splits a full domain name into its name and catalogue TLD.
 * Returns null when the TLD is not part of the catalogue or the name is malformed.
 */
export function splitDomain(domain: string): { name: string; tldInfo: DomainTld } | null {
  const lowerDomain = domain.trim().toLowerCase();
  const tldInfo = findTld(lowerDomain);

  if (!tldInfo) {
    return null;
  }

  const name = lowerDomain.slice(0, lowerDomain.length - tldInfo.tld.length);

  if (!name || name.length > 63 || name.split(".").some((label) => !LABEL_PATTERN.test(label))) {
    return null;
  }

  return { name, tldInfo };
}

export function findTld(domain: string): DomainTld | null {
  const lowerDomain = domain.trim().toLowerCase();

  for (const entry of DOMAIN_TLDS) {
    // The TLD pattern includes the leading dot, so a plain suffix match is
    // already a label-boundary match — as long as something precedes it.
    if (lowerDomain.length > entry.tld.length && lowerDomain.endsWith(entry.tld)) {
      return entry;
    }
  }

  return null;
}

/** Price of a single registration year: year 1 uses the registration price, later years the renewal price. */
export function yearCost(tld: DomainTld, year: number): { pkr: number; usd: number | null } {
  return year <= 1
    ? { pkr: tld.pricePkr, usd: tld.priceUsd }
    : { pkr: tld.renewalPkr, usd: tld.renewalUsd };
}

/** Total cost of registering a domain for the given number of years. */
export function totalCost(tld: DomainTld, years: number): { pkr: number; usd: number | null } {
  let pkr = 0;
  let usd = 0;
  let usdComplete = true;

  for (let year = 1; year <= Math.max(years, tld.minYears); year += 1) {
    const cost = yearCost(tld, year);
    pkr += cost.pkr;

    if (cost.usd === null) {
      usdComplete = false;
    } else {
      usd += cost.usd;
    }
  }

  return { pkr, usd: usdComplete ? Number(usd.toFixed(2)) : null };
}

/** Selectable registration periods, starting at the registry minimum. */
export function yearOptions(tld: DomainTld): number[] {
  return Array.from({ length: 5 }, (_, index) => tld.minYears + index);
}

const PKR_FORMATTER = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function formatPkr(amount: number): string {
  return `PKR ${PKR_FORMATTER.format(amount)}`;
}

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
