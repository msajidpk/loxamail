import net from "node:net";

export type WhoisResult = {
  registrar: string | null;
  registered: string | null;
  updated: string | null;
  expires: string | null;
  nameservers: string | null;
  status: string | null;
  raw: string;
  source: "rdap" | "whois";
};

type RdapEvent = { eventAction?: string; eventDate?: string };
type RdapEntity = {
  roles?: string[];
  vcardArray?: [string, Array<[string, Record<string, unknown>, string, unknown]>];
};
type RdapResponse = {
  ldhName?: string;
  handle?: string;
  status?: string[];
  events?: RdapEvent[];
  entities?: RdapEntity[];
  nameservers?: Array<{ ldhName?: string }>;
};

function extractWhoisField(text: string, patterns: RegExp[]): string | null {
  for (const re of patterns) {
    const m = text.match(re);
    if (m && m[1]) return m[1].trim();
  }
  return null;
}

function parseWhoisText(text: string): WhoisResult {
  const verisignSection = text.includes("# whois.verisign-grs.com")
    ? text.split("# whois.verisign-grs.com")[1]
    : text;
  const ns = Array.from(
    verisignSection.matchAll(/^\s*Name Server:\s*([^\s#]+)/gmi),
  )
    .map((m) => m[1].trim())
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((v) => v.toLowerCase())
    .slice(0, 2);

  return {
    registrar: extractWhoisField(text, [
      /Registrar:\s*(.+)/i,
      /registrar:\s*(.+)/i,
      /Sponsoring Registrar:\s*(.+)/i,
    ]),
    registered: extractWhoisField(text, [
      /Creation Date:\s*(.+)/i,
      /Created:\s*(.+)/i,
      /Registered on:\s*(.+)/i,
      /Domain Registration Date:\s*(.+)/i,
    ]),
    updated: extractWhoisField(text, [
      /Updated Date:\s*(.+)/i,
      /Last Modified:\s*(.+)/i,
      /Last Updated:\s*(.+)/i,
      /modified:\s*(.+)/i,
    ]),
    expires: extractWhoisField(text, [
      /Registry Expiry Date:\s*(.+)/i,
      /Expiration Date:\s*(.+)/i,
      /Expires:\s*(.+)/i,
      /Expiry Date:\s*(.+)/i,
    ]),
    nameservers: ns.length ? ns.join(", ") : null,
    status: extractWhoisField(text, [
      /Domain Status:\s*(.+)/i,
      /Status:\s*(.+)/i,
    ]),
    raw: text,
    source: "whois",
  };
}

function rdapDate(events: RdapEvent[] | undefined, action: string): string | null {
  const match = events?.find(
    (e) => e.eventAction?.toLowerCase() === action && e.eventDate,
  );
  return match?.eventDate ?? null;
}

function rdapRegistrar(entities: RdapEntity[] | undefined): string | null {
  for (const entity of entities ?? []) {
    if (!entity.roles?.some((r) => r.toLowerCase() === "registrar")) continue;
    const vcard = entity.vcardArray?.[1];
    const fn = vcard?.find((item) => item[0] === "fn");
    if (fn && typeof fn[3] === "string") return fn[3].trim();
  }
  return null;
}

async function lookupRdap(domain: string): Promise<WhoisResult | null> {
  try {
    const endpoint = `https://rdap.org/domain/${encodeURIComponent(domain)}`;
    const response = await fetch(endpoint, {
      headers: { Accept: "application/rdap+json, application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as RdapResponse;
    if (!data || typeof data !== "object") return null;

    const registrar = rdapRegistrar(data.entities);
    const registered = rdapDate(data.events, "registration");
    const updated =
      rdapDate(data.events, "last changed") ??
      rdapDate(data.events, "last update of rdap database");
    const expires = rdapDate(data.events, "expiration");
    const nameservers = (data.nameservers ?? [])
      .map((n) => n.ldhName?.toLowerCase())
      .filter((n): n is string => Boolean(n));
    const status = data.status?.join(", ") ?? null;

    const lines = [
      `% RDAP lookup via ${endpoint}`,
      registrar ? `Registrar: ${registrar}` : null,
      registered ? `Creation Date: ${registered}` : null,
      updated ? `Updated Date: ${updated}` : null,
      expires ? `Registry Expiry Date: ${expires}` : null,
      ...nameservers.map((n) => `Name Server: ${n}`),
      ...(data.status ?? []).map((s) => `Domain Status: ${s}`),
      data.handle ? `Registry Domain ID: ${data.handle}` : null,
      "",
      "--- Full RDAP response ---",
      JSON.stringify(data, null, 2),
    ].filter((line): line is string => line !== null);

    return {
      registrar,
      registered,
      updated,
      expires,
      nameservers: nameservers.length
        ? nameservers.slice(0, 2).join(", ")
        : null,
      status,
      raw: lines.join("\n"),
      source: "rdap",
    };
  } catch {
    return null;
  }
}

function rawWhoisQuery(server: string, query: string, timeoutMs = 7000): Promise<string> {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host: server, port: 43 });
    let output = "";
    socket.setEncoding("utf8");
    socket.setTimeout(timeoutMs);
    socket.on("connect", () => socket.write(`${query}\r\n`));
    socket.on("data", (chunk) => {
      output += chunk;
    });
    socket.on("timeout", () => socket.destroy(new Error("WHOIS query timed out")));
    socket.on("error", reject);
    socket.on("end", () => resolve(output));
  });
}

async function lookupWhoisTcp(domain: string): Promise<WhoisResult | null> {
  try {
    let text = await rawWhoisQuery("whois.iana.org", domain);
    const refer = text.match(/^refer:\s*(\S+)/im)?.[1]?.trim();
    if (refer) {
      try {
        text = await rawWhoisQuery(refer, domain);
      } catch {
        // Keep the IANA response if the referral server cannot be reached.
      }
    }
    if (!text.trim()) return null;
    return parseWhoisText(text.trim());
  } catch {
    return null;
  }
}

/**
 * Look up a domain's public registration record without relying on a system
 * `whois` binary (shared hosting such as cPanel usually does not provide one).
 * Uses RDAP over HTTPS first, then falls back to a direct port-43 WHOIS query.
 */
export async function lookupWhois(domain: string): Promise<WhoisResult> {
  const rdap = await lookupRdap(domain);
  if (rdap) return rdap;

  const tcp = await lookupWhoisTcp(domain);
  if (tcp) return tcp;

  return {
    registrar: null,
    registered: null,
    updated: null,
    expires: null,
    nameservers: null,
    status: null,
    raw: "Could not read a public WHOIS/RDAP record for this domain. The registry may not publish one, or outbound lookup requests are blocked by the hosting environment.",
    source: "whois",
  };
}
