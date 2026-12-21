import { describe, expect, it } from "vitest";
import {
  checkEmailSecurity,
  normalizeDomain,
  normalizeSelector,
} from "../../lib/email-security";

const dns = (
  txt: Record<string, string[][]> = {},
  mx = [{ exchange: "mx.example.com", priority: 10 }],
) => ({
  resolveMx: async () => mx,
  resolveTxt: async (name: string) => {
    if (!(name in txt))
      throw Object.assign(new Error("missing"), { code: "ENODATA" });
    return txt[name];
  },
});

describe("public email security checks", () => {
  it("normalizes DNS names and IDNs", () => {
    expect(normalizeDomain(" EXAMPLE.COM. ")).toBe("example.com");
    expect(normalizeDomain("bücher.de")).toBe("xn--bcher-kva.de");
  });
  it.each([
    "https://example.com",
    "user@example.com",
    "localhost",
    "127.0.0.1",
    "a.local",
    "a.internal",
    "bad..com",
    "-bad.com",
    "foo.com/path",
    "",
  ])("rejects invalid or nonpublic input %s", (value) =>
    expect(normalizeDomain(value)).toBeNull(),
  );
  it("validates selectors", () => {
    expect(normalizeSelector("Selector1")).toBe("selector1");
    expect(normalizeSelector("a.b")).toBeNull();
    expect(normalizeSelector("x".repeat(64))).toBeNull();
  });
  it("joins TXT chunks and identifies all published records", async () => {
    const records = await checkEmailSecurity(
      "example.com",
      "selector1",
      dns({
        "example.com": [["v=spf1 include:", "mail.example.com -all"]],
        "_dmarc.example.com": [["v=DMARC1; p=reject"]],
        "selector1._domainkey.example.com": [["v=DKIM1; p=abc"]],
      }),
    );
    expect(records.map((r) => r.status)).toEqual([
      "found",
      "found",
      "found",
      "found",
    ]);
  });
  it("reports duplicate SPF, monitoring DMARC and unknown selector honestly", async () => {
    const records = await checkEmailSecurity(
      "example.com",
      null,
      dns({
        "example.com": [["v=spf1 -all"], ["v=spf1 ~all"]],
        "_dmarc.example.com": [["v=DMARC1; p=none"]],
      }),
    );
    expect(records.map((r) => r.status)).toEqual([
      "found",
      "warning",
      "warning",
      "skipped",
    ]);
  });
  it("distinguishes DNS errors from missing records", async () => {
    const records = await checkEmailSecurity("example.com", "selector1", {
      resolveMx: async () => {
        throw Object.assign(new Error("timeout"), { code: "ETIMEOUT" });
      },
      resolveTxt: dns().resolveTxt,
    });
    expect(records.map((r) => r.status)).toEqual([
      "unavailable",
      "missing",
      "missing",
      "missing",
    ]);
  });
  it("flags null MX, duplicate DMARC tags and revoked DKIM key", async () => {
    const records = await checkEmailSecurity(
      "example.com",
      "selector1",
      dns(
        {
          "example.com": [["v=spf1 +all"]],
          "_dmarc.example.com": [["v=DMARC1; p=reject; p=none"]],
          "selector1._domainkey.example.com": [["v=DKIM1; p="]],
        },
        [{ exchange: ".", priority: 0 }],
      ),
    );
    expect(records.map((r) => r.status)).toEqual([
      "warning",
      "warning",
      "warning",
      "warning",
    ]);
  });
});
