// Browser-safe, pure validation and calculation for public email tools.
export type RecordDraft = { value: string; warnings: string[] };

function domainName(input: string): string {
  const value = input.trim().toLowerCase().replace(/\.$/, "");
  if (
    value.length > 253 ||
    !value.includes(".") ||
    !value
      .split(".")
      .every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ||
    !/[a-z]/.test(value.split(".").at(-1) ?? "")
  ) {
    throw new Error(
      "Enter a DNS domain name (ASCII or punycode), not a URL or email address.",
    );
  }
  return value;
}

function uniqueList(input: string) {
  return [
    ...new Set(
      input
        .trim()
        .split(/[\s,]+/)
        .filter(Boolean)
        .map((x) => x.toLowerCase()),
    ),
  ];
}

function ipMechanism(input: string): string {
  const [ip, prefix, ...rest] = input.split("/");
  const ipv6 = ip.includes(":");
  const max = ipv6 ? 128 : 32;
  if (
    rest.length ||
    (prefix !== undefined &&
      (!/^\d{1,3}$/.test(prefix) || Number(prefix) > max))
  ) {
    throw new Error("Use a valid IP address or CIDR prefix.");
  }
  if (ipv6) {
    if (!/^[0-9a-f:.]+$/i.test(ip)) throw new Error("Invalid IPv6 address.");
    try {
      new URL("http://[" + ip + "]/");
    } catch {
      throw new Error("Invalid IPv6 address.");
    }
  } else if (
    ip.split(".").length !== 4 ||
    !ip
      .split(".")
      .every((part) => /^(0|[1-9]\d{0,2})$/.test(part) && Number(part) <= 255)
  ) {
    throw new Error("Invalid IPv4 address.");
  }
  return (
    (ipv6 ? "ip6:" : "ip4:") +
    ip +
    (prefix === undefined ? "" : "/" + Number(prefix))
  );
}

export function generateSpf(input: {
  microsoft: boolean;
  includes: string;
  addresses: string;
  policy: string;
}): RecordDraft {
  if (!["~all", "-all"].includes(input.policy))
    throw new Error("Select a valid SPF policy.");
  const includes = [
    ...new Set([
      ...(input.microsoft ? ["spf.protection.outlook.com"] : []),
      ...uniqueList(input.includes).map(domainName),
    ]),
  ];
  const addresses = uniqueList(input.addresses).map(ipMechanism);
  if (includes.length > 10)
    throw new Error(
      "Too many include mechanisms; SPF allows at most ten DNS-lookup terms, including nested terms.",
    );
  if (includes.length + addresses.length === 0)
    throw new Error("Add at least one authorized sending source.");
  const value = [
    "v=spf1",
    ...addresses,
    ...includes.map((x) => "include:" + x),
    input.policy,
  ].join(" ");
  if (value.length > 450)
    throw new Error(
      "This record is too long for this generator. Consult your DNS administrator.",
    );
  const warnings = [
    "Publish only one SPF TXT policy. Merge all existing legitimate senders before replacing it.",
  ];
  if (includes.length)
    warnings.push(
      "Includes can trigger additional nested DNS lookups. This tool does not measure the full ten-lookup limit.",
    );
  if (value.length > 255)
    warnings.push(
      "Your DNS provider may need to split this value into multiple quoted strings within one TXT record.",
    );
  if (input.policy === "-all")
    warnings.push(
      "Use hard fail only after verifying every legitimate sending source.",
    );
  return { value, warnings };
}

export function generateDmarc(input: {
  domain: string;
  policy: string;
  email: string;
  alignment: string;
}): RecordDraft & { host: string } {
  const domain = domainName(input.domain);
  if (domain.length > 246)
    throw new Error("Domain is too long for a DMARC record name.");
  if (
    !["none", "quarantine", "reject"].includes(input.policy) ||
    !["r", "s"].includes(input.alignment)
  )
    throw new Error("Select a valid DMARC policy and alignment.");
  const email = input.email.trim();
  const warnings = [
    "Publish a single TXT record at the indicated host. Review SPF/DKIM alignment and aggregate reports before enforcement.",
  ];
  const parts = ["v=DMARC1", "p=" + input.policy];
  if (email) {
    if (
      email.length > 254 ||
      !/^[a-z0-9][a-z0-9._+-]{0,63}@[a-z0-9.-]+$/i.test(email) ||
      email.split("@")[0].includes("..") ||
      email.split("@")[0].endsWith(".")
    )
      throw new Error(
        "Enter one valid reporting mailbox, without spaces or mailto:.",
      );
    const reportDomain = domainName(email.split("@")[1]);
    parts.push("rua=mailto:" + email);
    if (reportDomain !== domain)
      warnings.push(
        "A reporting address on a different domain may require external-report authorization in DNS.",
      );
  } else
    warnings.push(
      "No aggregate reporting mailbox was supplied; monitoring will not receive reports through this record.",
    );
  if (input.alignment === "s")
    warnings.push(
      "Strict alignment can disrupt legitimate mail from related subdomains.",
    );
  if (input.policy !== "none")
    warnings.push(
      "Enforcement may affect valid mail if authentication or alignment is incomplete. Test with monitoring first.",
    );
  parts.push("adkim=" + input.alignment, "aspf=" + input.alignment);
  return { host: "_dmarc." + domain, value: parts.join("; "), warnings };
}

function cents(value: string): number {
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(value.trim()))
    throw new Error("Enter non-negative prices with up to two decimal places.");
  return Math.round(Number(value) * 100);
}

export function calculateEmailCost(input: {
  users: string;
  license: string;
  support: string;
  migration: string;
  setup: string;
  existing: string;
}) {
  if (
    !/^\d{1,5}$/.test(input.users) ||
    Number(input.users) < 1 ||
    Number(input.users) > 10000
  )
    throw new Error("Enter between 1 and 10,000 users.");
  const users = Number(input.users);
  const monthly = users * cents(input.license) + cents(input.support);
  const oneTime = users * cents(input.migration) + cents(input.setup);
  const firstYear = monthly * 12 + oneTime;
  const ongoingYear = monthly * 12;
  const currentYear = cents(input.existing) * 12;
  return {
    monthly: monthly / 100,
    oneTime: oneTime / 100,
    firstYear: firstYear / 100,
    ongoingYear: ongoingYear / 100,
    difference: (currentYear - firstYear) / 100,
  };
}
