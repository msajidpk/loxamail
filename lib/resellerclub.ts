/**
 * Client for the ResellerClub legacy HTTP API (https://httpapi.com/api/).
 *
 * Environment selection:
 *   RESELLERCLUB_ENV=live → https://httpapi.com/api/        (real registrations, real charges)
 *   anything else         → https://test.httpapi.com/api/   (sandbox, the safe default)
 *
 * Authentication is passed as `auth-userid` (RESELLERCLUB_CUSTOMER_ID) and
 * `api-key` (RESELLERCLUB_API_KEY) on every call, as the legacy API requires.
 * ResellerClub also whitelists the calling server IP in its control panel
 * (Settings → API); unwhitelisted calls are answered with a Cloudflare block page.
 *
 * DNS: the system resolver is used first, and only when it cannot answer for
 * httpapi.com (SERVFAIL/NXDOMAIN on many home and small-office networks) is the
 * name resolved through public DNS. Override the fallback servers with
 * RESELLERCLUB_DNS_SERVERS (comma separated).
 */

import dns from "node:dns";
import https from "node:https";
import type { LookupFunction } from "node:net";

const TEST_API_BASE = "https://test.httpapi.com/api/";
const LIVE_API_BASE = "https://httpapi.com/api/";

const REQUEST_TIMEOUT_MS = 30_000;

export type ResellerClubErrorKind = "config" | "blocked" | "network" | "api";

export class ResellerClubError extends Error {
  readonly kind: ResellerClubErrorKind;

  constructor(message: string, kind: ResellerClubErrorKind = "api") {
    super(message);
    this.name = "ResellerClubError";
    this.kind = kind;
  }
}

export type AvailabilityStatus =
  | "available"
  | "regthroughus"
  | "regthroughothers"
  | "unknown"
  | (string & {});

type ApiParamValue = string | number | boolean | string[];

export function resellerClubApiBase(): string {
  return process.env.RESELLERCLUB_ENV === "live" ? LIVE_API_BASE : TEST_API_BASE;
}

function requireCredentials(): { authUserId: string; apiKey: string } {
  const authUserId = process.env.RESELLERCLUB_CUSTOMER_ID;
  const apiKey = process.env.RESELLERCLUB_API_KEY;

  if (!authUserId || !apiKey) {
    throw new ResellerClubError(
      "ResellerClub credentials are not configured. Set RESELLERCLUB_CUSTOMER_ID and RESELLERCLUB_API_KEY in the environment.",
      "config",
    );
  }

  return { authUserId, apiKey };
}

function buildQueryString(params: Record<string, ApiParamValue>): URLSearchParams {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        query.append(key, item);
      }
      continue;
    }

    query.append(key, String(value));
  }

  return query;
}

function looksLikeHtml(text: string): boolean {
  return text.trimStart().startsWith("<");
}

function throwIfApiError(data: unknown): void {
  if (!data || typeof data !== "object") {
    return;
  }

  const record = data as Record<string, unknown>;
  const status = typeof record.status === "string" ? record.status : "";

  if (status !== "ERROR" && status !== "error" && status !== "Failed") {
    return;
  }

  const message = [record.message, record.error, record.actionstatusdesc].find(
    (value) => typeof value === "string" && value.length > 0,
  );

  throw new ResellerClubError(
    typeof message === "string" ? `ResellerClub: ${message}` : "ResellerClub returned an error response.",
    "api",
  );
}

/**
 * Human-readable text for a transport-level failure, based on the underlying
 * error code so the message names the real problem (DNS vs connectivity vs
 * timeout) instead of a generic "check the connection".
 *
 * Exported for tests.
 */
export function networkErrorMessage(
  hostname: string,
  code: string | undefined,
  timedOut: boolean,
): string {
  if (timedOut) {
    return "ResellerClub did not respond in time. Please try again.";
  }

  if (code === "ENOTFOUND" || code === "EAI_AGAIN") {
    return `Could not resolve ${hostname} — the DNS lookup failed (${code}). The server's resolver cannot answer for this domain: check your router or system DNS settings (a public resolver such as 8.8.8.8 usually works).`;
  }

  return "Could not reach ResellerClub. Check the server's network connection.";
}

function causeCode(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) {
    return undefined;
  }

  // `fetch` wraps the transport error, so its code lives on `cause`; a raw
  // `https.request` error carries the code directly. Accept both.
  const direct = (error as { code?: unknown }).code;
  if (typeof direct === "string") {
    return direct;
  }

  const cause =
    "cause" in error ? (error as { cause?: unknown }).cause : undefined;

  return typeof cause === "object" && cause !== null && "code" in cause
    ? String((cause as { code?: unknown }).code)
    : undefined;
}

function isDnsFailure(error: unknown): boolean {
  const code = causeCode(error);
  return code === "ENOTFOUND" || code === "EAI_AGAIN";
}

function toNetworkError(error: unknown, hostname: string): ResellerClubError {
  const timedOut = error instanceof Error && error.name.includes("Timeout");

  return new ResellerClubError(
    networkErrorMessage(hostname, causeCode(error), timedOut),
    "network",
  );
}

type ResolvedAddress = { address: string; family: number };

/**
 * Public resolvers, used only when the system resolver cannot answer for the
 * API host. Overridable with RESELLERCLUB_DNS_SERVERS (comma separated).
 */
const FALLBACK_DNS_SERVERS = (
  process.env.RESELLERCLUB_DNS_SERVERS ?? "1.1.1.1,8.8.8.8"
)
  .split(",")
  .map((server) => server.trim())
  .filter((server) => server.length > 0);

let publicResolver: dns.Resolver | undefined;

function getPublicResolver(): dns.Resolver {
  if (!publicResolver) {
    publicResolver = new dns.Resolver();
    publicResolver.setServers(FALLBACK_DNS_SERVERS);
  }

  return publicResolver;
}

function resolveWithPublicDns(
  hostname: string,
  callback: (error: Error | null, addresses: ResolvedAddress[]) => void,
): void {
  const resolver = getPublicResolver();

  resolver.resolve4(hostname, (ipv4Error, ipv4) => {
    if (!ipv4Error && ipv4.length > 0) {
      callback(null, ipv4.map((address) => ({ address, family: 4 })));
      return;
    }

    resolver.resolve6(hostname, (ipv6Error, ipv6) => {
      if (!ipv6Error && ipv6.length > 0) {
        callback(null, ipv6.map((address) => ({ address, family: 6 })));
        return;
      }

      callback(ipv4Error ?? ipv6Error ?? new Error("DNS resolution failed"), []);
    });
  });
}

/**
 * DNS lookup for the ResellerClub transport. The system resolver is tried
 * first so local and split-horizon DNS keeps working; when it cannot answer
 * for the host (surfacing as ENOTFOUND/EAI_AGAIN), the name is resolved through
 * public DNS instead of failing the request. This is what keeps the API
 * reachable on networks whose router resolver refuses to answer for httpapi.com.
 */
export const dnsLookupWithFallback: LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, options, (systemError, address, family) => {
    if (!systemError) {
      callback(null, address, family);
      return;
    }

    resolveWithPublicDns(hostname, (fallbackError, addresses) => {
      if (fallbackError || addresses.length === 0) {
        callback(systemError, "", 0);
        return;
      }

      if ((options as dns.LookupAllOptions).all) {
        callback(null, addresses);
        return;
      }

      callback(null, addresses[0].address, addresses[0].family);
    });
  });
};

type HttpResponse = {
  status: number;
  ok: boolean;
  text: string;
};

/**
 * Minimal HTTPS transport for the API. Uses `fetch`-free `https.request` so the
 * custom DNS lookup above can be supplied, which `fetch` does not allow.
 */
function httpsRequestText(
  url: URL,
  init: { method: "GET" | "POST"; body?: URLSearchParams },
): Promise<HttpResponse> {
  return new Promise((resolve, reject) => {
    const request = https.request(
      url,
      {
        method: init.method,
        lookup: dnsLookupWithFallback,
        headers: {
          Accept: "application/json",
          "Accept-Encoding": "identity",
          ...(init.body
            ? { "Content-Type": "application/x-www-form-urlencoded" }
            : {}),
        },
      },
      (response) => {
        const chunks: Buffer[] = [];

        response.on("data", (chunk: Buffer) => chunks.push(chunk));

        response.on("end", () => {
          const status = response.statusCode ?? 0;

          resolve({
            status,
            ok: status >= 200 && status < 300,
            text: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );

    request.setTimeout(REQUEST_TIMEOUT_MS, () => {
      const timeoutError = new Error("ResellerClub request timed out");
      timeoutError.name = "TimeoutError";
      request.destroy(timeoutError);
    });

    request.on("error", reject);

    if (init.body) {
      request.write(init.body.toString());
    }

    request.end();
  });
}

async function request(
  method: "GET" | "POST",
  path: string,
  params: Record<string, ApiParamValue>,
): Promise<unknown> {
  const { authUserId, apiKey } = requireCredentials();
  const query = buildQueryString({ ...params, "auth-userid": authUserId, "api-key": apiKey });
  const url = new URL(path, resellerClubApiBase());

  if (method === "GET") {
    url.search = query.toString();
  }

  // DNS on some networks answers intermittently (SERVFAIL/NXDOMAIN under
  // load), so idempotent GETs get one quick retry. POSTs are never retried:
  // a signup or register call that reached ResellerClub must not run twice.
  const attempts = method === "GET" ? 2 : 1;
  let response: HttpResponse | undefined;
  let networkError: ResellerClubError | undefined;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (attempt > 0) {
      await new Promise((resolve) => setTimeout(resolve, 400));
    }

    try {
      response = await httpsRequestText(url, {
        method,
        body: method === "POST" ? query : undefined,
      });
      break;
    } catch (error) {
      networkError = toNetworkError(error, url.hostname);
      // Only a failed DNS lookup gets the quick retry — a timeout or any
      // other transport failure is re-thrown immediately.
      if (method !== "GET" || !isDnsFailure(error)) {
        throw networkError;
      }
    }
  }

  if (!response) {
    throw networkError ?? new ResellerClubError("Could not reach ResellerClub.", "network");
  }

  const text = response.text.trim();

  if (looksLikeHtml(text)) {
    if (/cloudflare|attention required/i.test(text)) {
      throw new ResellerClubError(
        "ResellerClub is blocking this server's IP. Whitelist it in your ResellerClub panel under Settings → API, then try again.",
        "blocked",
      );
    }

    throw new ResellerClubError(
      `ResellerClub responded with HTML instead of data (${response.status}) for ${path}.`,
      "api",
    );
  }

  let data: unknown;

  try {
    data = JSON.parse(text);
  } catch {
    // Some endpoints answer with a bare scalar (e.g. a created id) rather than JSON.
    data = text;
  }

  // The API reports failures such as missing parameters as JSON errors with
  // HTTP 404/500, so the body is checked before the status code — that way the
  // real message ("Required parameter missing: …") reaches the caller.
  throwIfApiError(data);

  if (!response.ok) {
    const detail =
      typeof data === "string" && data.length > 0 ? `: ${data.slice(0, 200)}` : "";
    throw new ResellerClubError(
      `ResellerClub responded with ${response.status} for ${path}${detail}`,
      "api",
    );
  }

  return data;
}

function readFirst(record: Record<string, unknown>, keys: string[]): unknown {
  for (const key of keys) {
    const value = record[key];
    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return undefined;
}

/**
 * Reads an availability response. ResellerClub has used two shapes:
 * keyed by TLD (`{ "com": "available" }`) and keyed by full domain
 * (`{ "example.com": { "status": "available" } }`). Both are accepted; anything
 * unreadable becomes "unknown" so the UI never claims a name is free by mistake.
 *
 * Exported for tests.
 */
export function parseAvailability(
  data: unknown,
  name: string,
  tlds: string[],
): Record<string, AvailabilityStatus> {
  const result: Record<string, AvailabilityStatus> = {};

  const lowerKeys = new Map<string, unknown>();
  if (data && typeof data === "object") {
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      lowerKeys.set(key.toLowerCase(), value);
    }
  }

  for (const tld of tlds) {
    const entry =
      lowerKeys.get(tld.toLowerCase()) ?? lowerKeys.get(`${name}.${tld}`.toLowerCase());

    result[tld] = readAvailabilityStatus(entry);
  }

  return result;
}

function readAvailabilityStatus(entry: unknown): AvailabilityStatus {
  if (typeof entry === "string") {
    return entry.trim().toLowerCase();
  }

  if (entry && typeof entry === "object") {
    const status = readFirst(entry as Record<string, unknown>, ["status", "Status", "domainstatus"]);
    if (typeof status === "string") {
      return status.trim().toLowerCase();
    }
  }

  return "unknown";
}

export async function checkAvailability(
  name: string,
  tlds: string[],
): Promise<Record<string, AvailabilityStatus>> {
  // Verified against the live sandbox: the path is `domains/available.json`
  // (no `v1`), and multiple TLDs must be sent as repeated `tlds` parameters —
  // a comma-joined value is treated as one literal (bogus) extension.
  const data = await request("GET", "domains/available.json", {
    "domain-name": name,
    tlds,
  });

  return parseAvailability(data, name, tlds);
}

export type ResellerClubCustomer = { customerId: number; username: string };

/**
 * Collects the row records from a `customers/search` response. The API has
 * used three shapes: a bare array, `{ result: [...] }`, and — what the live
 * sandbox returns today — rows keyed by position (`{ "recsonpage": "1",
 * "1": { "customer.customerid": … } }`), where the meta fields are strings
 * and only the row values are objects.
 */
function extractCustomerRows(data: unknown): unknown[] | null {
  if (Array.isArray(data)) {
    return data;
  }

  if (!data || typeof data !== "object") {
    return null;
  }

  const record = data as Record<string, unknown>;

  if (Array.isArray(record.result)) {
    return record.result;
  }

  const rowValues = Object.values(record).filter(
    (value) => value !== null && typeof value === "object" && !Array.isArray(value),
  );

  return rowValues.length > 0 ? rowValues : null;
}

/**
 * Reads a customer id out of a `customers/search` response.
 * Accepts the documented dotted-key rows (`{ "customer.customerid": 123 }`)
 * as well as plain/nested variants.
 *
 * Exported for tests.
 */
export function parseCustomerId(data: unknown, username: string): ResellerClubCustomer | null {
  const rows = extractCustomerRows(data);

  if (!rows) {
    return null;
  }

  for (const row of rows) {
    if (!row || typeof row !== "object") {
      continue;
    }

    const record = row as Record<string, unknown>;
    const nested = record.customer && typeof record.customer === "object" ? (record.customer as Record<string, unknown>) : null;

    const rawId = readFirst(record, ["customer.customerid", "customerid", "customer_id", "entityid"]) ??
      (nested ? readFirst(nested, ["customerid", "id"]) : undefined);

    if (rawId === undefined) {
      continue;
    }

    const customerId = Number(rawId);
    if (!Number.isInteger(customerId) || customerId <= 0) {
      continue;
    }

    const rawUsername = readFirst(record, ["customer.username", "username"]) ??
      (nested ? readFirst(nested, ["username"]) : undefined);

    if (
      typeof rawUsername === "string" &&
      rawUsername.toLowerCase() !== username.toLowerCase()
    ) {
      continue;
    }

    return { customerId, username: typeof rawUsername === "string" ? rawUsername : username };
  }

  return null;
}

/** Looks up an existing ResellerClub customer account by its username (an email address). */
export async function findCustomerByUsername(
  username: string,
): Promise<ResellerClubCustomer | null> {
  const data = await request("GET", "customers/search.json", {
    username,
    "no-of-records": 10,
    "page-no": 1,
  });

  return parseCustomerId(data, username);
}

export type ResellerClubCustomerInput = {
  username: string;
  password: string;
  name: string;
  company: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  phoneCc: string;
  phone: string;
};

/**
 * Creates a ResellerClub customer account. The caller re-reads the id with
 * `findCustomerByUsername` afterwards, because the signup response format has
 * changed between API versions.
 */
export async function createCustomer(input: ResellerClubCustomerInput): Promise<void> {
  await request("POST", "customers/v2/signup.json", {
    username: input.username,
    passwd: input.password,
    name: input.name,
    company: input.company,
    "address-line-1": input.addressLine1,
    ...(input.addressLine2 ? { "address-line-2": input.addressLine2 } : {}),
    city: input.city,
    state: input.state,
    country: input.country,
    zipcode: input.zipcode,
    "phone-cc": input.phoneCc,
    phone: input.phone,
    "lang-pref": "en",
    "accept-policy": true,
  });
}

export type ResellerClubContactInput = Omit<ResellerClubCustomerInput, "username" | "password"> & {
  email: string;
};

/**
 * Creates a contact under a customer and returns its contact id.
 * `type` is the registry-specific contact type (`Contact` for most TLDs,
 * `CoContact` for .co, etc.).
 */
export async function createContact(
  customerId: number,
  input: ResellerClubContactInput,
  type: string,
): Promise<number> {
  const data = await request("POST", "contacts/add.json", {
    "customer-id": customerId,
    type,
    email: input.email,
    name: input.name,
    company: input.company,
    "address-line-1": input.addressLine1,
    ...(input.addressLine2 ? { "address-line-2": input.addressLine2 } : {}),
    city: input.city,
    state: input.state,
    country: input.country,
    zipcode: input.zipcode,
    "phone-cc": input.phoneCc,
    phone: input.phone,
  });

  const record = data && typeof data === "object" ? (data as Record<string, unknown>) : null;
  const rawId =
    typeof data === "string" || typeof data === "number"
      ? data
      : record
        ? readFirst(record, ["contactid", "contact-id", "entityid", "id"])
        : undefined;

  const contactId = Number(rawId);

  if (!Number.isInteger(contactId) || contactId <= 0) {
    throw new ResellerClubError("ResellerClub did not return a contact id for the registrant contact.", "api");
  }

  return contactId;
}

/**
 * Reads a nameserver list from a `domains/customer-default-ns` response.
 * The exact shape varies, so arrays, ns1…ns4 maps and common wrapper keys
 * are all accepted. Returns [] when nothing readable is found.
 *
 * Exported for tests.
 */
export function parseNameServers(data: unknown): string[] {
  const clean = (values: unknown[]): string[] =>
    values
      .filter((value): value is string => typeof value === "string")
      .map((value) => value.trim())
      .filter((value) => value.length > 0);

  if (Array.isArray(data)) {
    return clean(data);
  }

  if (typeof data === "string") {
    return clean([data]);
  }

  if (!data || typeof data !== "object") {
    return [];
  }

  const record = data as Record<string, unknown>;

  const nsKeys = Object.keys(record)
    .filter((key) => /^ns\d+$/i.test(key))
    .sort();
  if (nsKeys.length > 0) {
    return clean(nsKeys.map((key) => record[key]));
  }

  for (const key of ["defaultns", "default_ns", "nameservers", "result", "data"]) {
    const value = record[key];
    if (Array.isArray(value)) {
      const list = clean(value);
      if (list.length > 0) {
        return list;
      }
    }
  }

  return clean(
    Object.values(record).filter(
      (value): value is string => typeof value === "string" && /^ns\d*\./i.test(value),
    ),
  );
}

/** The customer's default nameservers as configured in the ResellerClub panel. */
export async function getDefaultNameServers(customerId: number): Promise<string[]> {
  const data = await request("GET", "domains/customer-default-ns.json", {
    "customer-id": customerId,
  });

  return parseNameServers(data);
}

export type ResellerClubRegisterInput = {
  domain: string;
  years: number;
  nameServers: string[];
  customerId: number;
  contactId: number;
};

/**
 * Reads the order id from a `domains/register` response. The endpoint has
 * answered with a bare order id and with `{ status, "order-id" }` objects
 * across API versions; null is returned when neither is present.
 *
 * Exported for tests.
 */
export function parseOrderId(data: unknown): string | null {
  if (typeof data === "number" && Number.isFinite(data)) {
    return String(data);
  }

  if (typeof data === "string") {
    const trimmed = data.trim();
    return trimmed.length > 0 && !trimmed.startsWith("{") && !trimmed.startsWith("<") ? trimmed : null;
  }

  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    const raw = readFirst(record, ["order-id", "orderid", "OrderId", "order_id", "id"]);

    if (raw !== undefined && (typeof raw === "string" || typeof raw === "number")) {
      const value = String(raw).trim();
      if (value.length > 0) {
        return value;
      }
    }
  }

  return null;
}

/**
 * Registers a domain.
 *
 * `invoice-option` is `NoInvoice`: LoxaMail invoices the customer itself
 * (bank transfer / cash, as the /domains page describes), so no invoice is
 * raised inside the ResellerClub panel. `protect-privacy` is sent explicitly
 * as false so no paid WHOIS-privacy add-on is charged without a price decision.
 */
export async function registerDomain(
  input: ResellerClubRegisterInput,
): Promise<{ orderId: string | null }> {
  const data = await request("POST", "domains/register.json", {
    "domain-name": input.domain,
    years: input.years,
    ns: input.nameServers,
    "customer-id": input.customerId,
    "reg-contact-id": input.contactId,
    "admin-contact-id": input.contactId,
    "tech-contact-id": input.contactId,
    "billing-contact-id": input.contactId,
    "invoice-option": "NoInvoice",
    "protect-privacy": false,
  });

  return { orderId: parseOrderId(data) };
}
