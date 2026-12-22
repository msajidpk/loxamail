import { Resolver } from "node:dns/promises";
import { isIP } from "node:net";
import { domainToASCII } from "node:url";

export type CheckStatus =
  "found" | "warning" | "missing" | "unavailable" | "skipped";
export type CheckResult = {
  name: "MX" | "SPF" | "DMARC" | "DKIM";
  status: CheckStatus;
  summary: string;
  records: string[];
};

type Dns = Pick<Resolver, "resolveMx" | "resolveTxt">;

export function normalizeDomain(input: string): string | null {
  const raw = input.trim().replace(/\.$/, "");
  if (!raw || raw.length > 253 || /[\s/@:#?%\\\u0000-\u001f\u007f]/u.test(raw))
    return null;
  const domain = domainToASCII(raw).toLowerCase();
  const labels = domain.split(".");
  if (
    domain.length > 246 ||
    isIP(domain) ||
    labels.length < 2 ||
    !labels.every((label) =>
      /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
    ) ||
    !/[a-z]/i.test(labels.at(-1) ?? "") ||
    /^(localhost|local|internal|invalid|test|example|onion|arpa)$/.test(
      labels.at(-1) ?? "",
    )
  )
    return null;
  return domain;
}

export function normalizeSelector(input: string): string | null {
  const selector = input.trim().toLowerCase();
  return selector.length <= 63 &&
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(selector)
    ? selector
    : null;
}

function result(
  name: CheckResult["name"],
  status: CheckStatus,
  summary: string,
  records: string[] = [],
): CheckResult {
  return {
    name,
    status,
    summary,
    records: records.slice(0, 10).map((r) => r.slice(0, 2000)),
  };
}

function tags(record: string): Map<string, string> | null {
  const values = new Map<string, string>();
  for (const part of record.split(";")) {
    if (!part.trim()) continue;
    const match = part.trim().match(/^([a-z][a-z0-9_]*)\s*=\s*(.*)$/i);
    if (!match || values.has(match[1].toLowerCase())) return null;
    values.set(match[1].toLowerCase(), match[2].trim());
  }
  return values;
}

async function lookup<T>(
  name: CheckResult["name"],
  query: () => Promise<T>,
  evaluate: (data: T) => CheckResult,
): Promise<CheckResult> {
  try {
    return evaluate(await query());
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    return code === "ENODATA" || code === "ENOTFOUND"
      ? result(
          name,
          "missing",
          "No matching record was returned by public DNS.",
        )
      : result(
          name,
          "unavailable",
          "The DNS lookup could not be completed. Please try again later.",
        );
  }
}

export function checkMx(domain: string, dns: Pick<Dns, "resolveMx">) {
  return lookup(
    "MX",
    () => dns.resolveMx(domain),
    (items) => {
      const records = [...items]
        .sort((a, b) => a.priority - b.priority)
        .map((row) => `${row.priority} ${row.exchange || "."}`);
      if (!items.length)
        return result("MX", "missing", "No explicit MX record was found.");
      if (items.some((row) => !row.exchange || row.exchange === ".")) {
        return result(
          "MX",
          "warning",
          "A null MX record indicates that the domain does not accept mail, or the MX configuration needs review.",
          records,
        );
      }
      return result(
        "MX",
        "found",
        "Incoming mail server records are published.",
        records,
      );
    },
  );
}

export async function checkEmailSecurity(
  domain: string,
  selector: string | null,
  dns: Dns,
): Promise<CheckResult[]> {
  const mx = checkMx(domain, dns);
  const spf = lookup(
    "SPF",
    () => dns.resolveTxt(domain),
    (items) => {
      const records = items
        .map((parts) => parts.join(""))
        .filter((record) => /^v=spf1(?:\s|$)/i.test(record));
      if (!records.length)
        return result(
          "SPF",
          "missing",
          "No SPF policy was found. Review which services send mail for this domain.",
        );
      if (records.length !== 1)
        return result(
          "SPF",
          "warning",
          "Multiple SPF records were found. A domain should publish one SPF policy.",
          records,
        );
      if (!/(?:^|\s)[-~]all\s*$/i.test(records[0]))
        return result(
          "SPF",
          "warning",
          "SPF is published, but its final policy needs review.",
          records,
        );
      return result(
        "SPF",
        "found",
        "One SPF record is published. This does not validate every mechanism or DNS lookup.",
        records,
      );
    },
  );
  const dmarc = lookup(
    "DMARC",
    () => dns.resolveTxt(`_dmarc.${domain}`),
    (items) => {
      const records = items
        .map((parts) => parts.join(""))
        .filter((r) => /^v\s*=\s*DMARC1(?:\s*;|\s*$)/i.test(r));
      if (!records.length)
        return result(
          "DMARC",
          "missing",
          "No DMARC record was found at this domain. A parent-domain policy may still apply.",
        );
      const values = tags(records[0]);
      const policy = values?.get("p")?.toLowerCase();
      if (
        records.length !== 1 ||
        !values ||
        !policy ||
        !["none", "quarantine", "reject"].includes(policy)
      ) {
        return result(
          "DMARC",
          "warning",
          "DMARC records or the required policy tag need review.",
          records,
        );
      }
      return policy === "none"
        ? result(
            "DMARC",
            "warning",
            "DMARC is published in monitoring mode (p=none); it does not request enforcement.",
            records,
          )
        : result(
            "DMARC",
            "found",
            `DMARC requests a ${policy} policy. Alignment and delivery are not tested.`,
            records,
          );
    },
  );
  const dkim = selector
    ? lookup(
        "DKIM",
        () => dns.resolveTxt(`${selector}._domainkey.${domain}`),
        (items) => {
          const records = items
            .map((parts) => parts.join(""))
            .filter((r) => /(?:^|;)\s*p\s*=/i.test(r));
          if (!records.length)
            return result(
              "DKIM",
              "missing",
              "No DKIM public key was found for this selector.",
            );
          const values = tags(records[0]);
          if (
            records.length !== 1 ||
            !values?.get("p") ||
            (values.has("v") && values.get("v") !== "DKIM1")
          ) {
            return result(
              "DKIM",
              "warning",
              "The selector's public key is empty, duplicated or needs review.",
              records,
            );
          }
          return result(
            "DKIM",
            "found",
            "A public key record is published for this selector; message signatures are not verified.",
            records,
          );
        },
      )
    : Promise.resolve(
        result(
          "DKIM",
          "skipped",
          "Enter a DKIM selector from your email provider to check its published key.",
        ),
      );
  return Promise.all([mx, spf, dmarc, dkim]);
}

export function publicDnsResolver() {
  const resolver = new Resolver({ timeout: 2500, tries: 1 });
  // Query public DNS only; never resolve against the hosting provider's private DNS.
  resolver.setServers(["1.1.1.1", "8.8.8.8"]);
  return resolver;
}
