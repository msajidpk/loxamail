import {
  checkEmailSecurity,
  checkMx,
  normalizeDomain,
  normalizeSelector,
  publicDnsResolver,
} from "@/lib/email-security";

export const runtime = "nodejs";

let active = 0;
const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const domain = normalizeDomain(params.get("domain") ?? "");
  const rawSelector = params.get("selector") ?? "";
  const selector = rawSelector.trim() ? normalizeSelector(rawSelector) : null;
  if (
    !domain ||
    (rawSelector.trim() && !selector) ||
    (selector && selector.length + domain.length + 12 > 253)
  ) {
    return Response.json(
      {
        error:
          "Enter a valid public domain and, optionally, a single DKIM selector (e.g. selector1).",
      },
      { status: 400, headers },
    );
  }
  if (active >= 6) {
    return Response.json(
      { error: "The checker is busy. Please try again shortly." },
      { status: 429, headers },
    );
  }
  active++;
  let resolver: ReturnType<typeof publicDnsResolver> | undefined;
  const cancel = () => resolver?.cancel();
  try {
    resolver = publicDnsResolver();
    request.signal.addEventListener("abort", cancel, { once: true });
    if (request.signal.aborted)
      return Response.json(
        { error: "Request cancelled." },
        { status: 408, headers },
      );
    const results =
      params.get("type") === "mx"
        ? [await checkMx(domain, resolver)]
        : await checkEmailSecurity(domain, selector, resolver);
    return Response.json({ domain, results }, { headers });
  } catch {
    return Response.json(
      { error: "DNS checking is temporarily unavailable." },
      { status: 503, headers },
    );
  } finally {
    request.signal.removeEventListener("abort", cancel);
    active--;
  }
}
