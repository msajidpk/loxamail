import { NextRequest, NextResponse } from "next/server";
import { findTld, normalizeDomainQuery, SEARCH_TLDS } from "@/lib/domain-catalog";
import {
  checkAvailability,
  ResellerClubError,
  type AvailabilityStatus,
} from "@/lib/resellerclub";

type SearchResult = {
  domain: string;
  tld: string;
  available: boolean;
  status: AvailabilityStatus;
  price: { pkr: number; usd: number | null } | null;
};

function searchError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET(req: NextRequest) {
  const domain = req.nextUrl.searchParams.get("domain") ?? "";
  const name = normalizeDomainQuery(domain);

  if (!name) {
    return searchError("Missing or invalid domain parameter", 400);
  }

  try {
    const availability = await checkAvailability(name, SEARCH_TLDS);

    const results: SearchResult[] = SEARCH_TLDS.map((tldLabel) => {
      // findTld expects a full domain (it matches ".com" only when a label
      // precedes it), so the queried name is passed, not the bare TLD.
      const tld = findTld(`${name}.${tldLabel}`);
      const status = availability[tldLabel] ?? "unknown";

      return {
        domain: `${name}.${tldLabel}`,
        tld: `.${tldLabel}`,
        available: status === "available",
        status,
        price: tld ? { pkr: tld.pricePkr, usd: tld.priceUsd } : null,
      };
    });

    return NextResponse.json({ results });
  } catch (error) {
    if (error instanceof ResellerClubError) {
      console.error(`GET /api/domains/search failed (${error.kind}): ${error.message}`);
      return searchError(error.message, 502);
    }

    console.error("GET /api/domains/search failed:", error);
    return searchError("Failed to check availability", 502);
  }
}
