import { checkMx } from "../../lib/email-security";
import { describe, expect, it } from "vitest";
import {
  generateSpf,
  generateDmarc,
  calculateEmailCost,
} from "../../lib/email-tools";
import { emailResources } from "../../content/email-resources";

const spf = { microsoft: false, includes: "", addresses: "", policy: "~all" };
const dmarc = {
  domain: "example.com",
  email: "",
  policy: "none",
  alignment: "r",
};
const costs = {
  users: "10",
  license: "6.50",
  support: "20",
  migration: "10",
  setup: "50",
  existing: "100",
};

describe("SPF generator", () => {
  it("creates a commercial Microsoft 365 draft", () =>
    expect(generateSpf({ ...spf, microsoft: true }).value).toBe(
      "v=spf1 include:spf.protection.outlook.com ~all",
    ));
  it("deduplicates includes and handles IPv4 and IPv6 CIDRs", () =>
    expect(
      generateSpf({
        ...spf,
        microsoft: true,
        includes: "SPF.PROTECTION.OUTLOOK.COM, a.example.com",
        addresses: "192.0.2.10, 2001:db8::/48",
        policy: "-all",
      }).value,
    ).toBe(
      "v=spf1 ip4:192.0.2.10 ip6:2001:db8::/48 include:spf.protection.outlook.com include:a.example.com -all",
    ));
  it.each([
    "999.0.0.1",
    "1.2.3.4/33",
    "2001:xx::",
    "2001:db8::/129",
    "1.2.3.4/",
    "1.2.3.4/24/2",
  ])("rejects invalid IP %s", (addresses) =>
    expect(() => generateSpf({ ...spf, addresses })).toThrow(),
  );
  it("rejects injected SPF terms", () =>
    expect(() =>
      generateSpf({ ...spf, includes: "example.com +all" }),
    ).toThrow());
  it("rejects more than ten include terms", () =>
    expect(() =>
      generateSpf({
        ...spf,
        includes: Array.from(
          { length: 11 },
          (_, i) => "s" + i + ".example.com",
        ).join(" "),
      }),
    ).toThrow());
  it("requires one sender", () => expect(() => generateSpf(spf)).toThrow());
});
describe("DMARC generator", () => {
  it("defaults to monitoring and relaxed alignment", () =>
    expect(generateDmarc(dmarc)).toMatchObject({
      host: "_dmarc.example.com",
      value: "v=DMARC1; p=none; adkim=r; aspf=r",
    }));
  it("includes reporting and strict alignment", () =>
    expect(
      generateDmarc({
        ...dmarc,
        email: "reports@other.example.com",
        policy: "reject",
        alignment: "s",
      }).value,
    ).toBe(
      "v=DMARC1; p=reject; rua=mailto:reports@other.example.com; adkim=s; aspf=s",
    ));
  it("warns of external reporting", () =>
    expect(
      generateDmarc({ ...dmarc, email: "reports@other.com" }).warnings.join(
        " ",
      ),
    ).toContain("authorization"));
  it.each([
    "https://example.com",
    "foo@bar.com",
    "example.com; p=reject",
    "bad..com",
  ])("rejects bad domain %s", (domain) =>
    expect(() => generateDmarc({ ...dmarc, domain })).toThrow(),
  );
  it("rejects injected report tags", () =>
    expect(() =>
      generateDmarc({ ...dmarc, email: "a@example.com; p=reject" }),
    ).toThrow());
});
describe("Cost calculator", () => {
  it("computes all totals from entered figures", () =>
    expect(calculateEmailCost(costs)).toEqual({
      monthly: 85,
      oneTime: 150,
      firstYear: 1170,
      ongoingYear: 1020,
      difference: 30,
    }));
  it("handles exact cents", () =>
    expect(
      calculateEmailCost({
        ...costs,
        users: "3",
        license: "0.10",
        support: "0",
        migration: "0",
        setup: "0",
      }).monthly,
    ).toBe(0.3));
  it.each(["-1", "1.234", "1e4", "Infinity"])(
    "rejects invalid estimate %s",
    (license) =>
      expect(() => calculateEmailCost({ ...costs, license })).toThrow(),
  );
  it("rejects fractional users", () =>
    expect(() => calculateEmailCost({ ...costs, users: "2.5" })).toThrow());
});
it("has five unique resource routes", () =>
  expect(new Set(emailResources.map((x) => x.path)).size).toBe(5));

describe("MX lookup", () => {
  it("sorts by numeric preference", async () => {
    const result = await checkMx("example.com", {
      resolveMx: async () => [
        { priority: 20, exchange: "second.example.com" },
        { priority: 5, exchange: "first.example.com" },
      ],
    });
    expect(result.records).toEqual([
      "5 first.example.com",
      "20 second.example.com",
    ]);
  });
  it("does not treat an unavailable resolver as missing DNS", async () => {
    const result = await checkMx("example.com", {
      resolveMx: async () => {
        throw Object.assign(new Error("timeout"), { code: "ETIMEOUT" });
      },
    });
    expect(result.status).toBe("unavailable");
  });
});
