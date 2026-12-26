import { afterEach, describe, expect, it, vi } from "vitest";
import { trackEmailResourceContactClick, trackEmailToolCompleted } from "../../lib/email-tool-analytics";

afterEach(() => vi.unstubAllGlobals());

describe("privacy-safe email tool analytics", () => {
  it("sends only the known tool identifier on completion", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });
    trackEmailToolCompleted("spf-record-generator");
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "email_tool_completed", { resource_name: "spf-record-generator" });
  });

  it("distinguishes contact intent from a confirmed lead", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });
    trackEmailResourceContactClick("/tools/business-email-cost-calculator");
    trackEmailResourceContactClick("/guides/microsoft-365-migration");
    expect(gtag.mock.calls).toEqual([
      ["event", "email_resource_contact_click", { resource_name: "business-email-cost-calculator" }],
      ["event", "email_resource_contact_click", { resource_name: "microsoft-365-migration" }],
    ]);
  });

  it("ignores unrelated or user-supplied paths", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });
    trackEmailResourceContactClick("/tools/mx-record-lookup?domain=example.com");
    trackEmailResourceContactClick("/contact");
    expect(gtag).not.toHaveBeenCalled();
  });

  it("does not interfere when analytics is missing or throws", () => {
    vi.stubGlobal("window", {});
    expect(() => trackEmailToolCompleted("mx-record-lookup")).not.toThrow();
    vi.stubGlobal("window", { gtag: () => { throw new Error("blocked"); } });
    expect(() => trackEmailToolCompleted("mx-record-lookup")).not.toThrow();
  });
});
