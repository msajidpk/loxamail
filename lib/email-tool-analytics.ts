const emailToolNames = [
  "email-security-checker",
  "spf-record-generator",
  "dmarc-record-generator",
  "mx-record-lookup",
  "business-email-cost-calculator",
] as const;

export type EmailToolName = (typeof emailToolNames)[number];

type AnalyticsEvent = "email_tool_completed" | "email_resource_contact_click";
type Gtag = (command: "event", name: AnalyticsEvent, params: { resource_name: string }) => void;

function sendEvent(name: AnalyticsEvent, resource: string) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  // Analytics must never interrupt a tool or contact navigation.
  try {
    gtag("event", name, { resource_name: resource });
  } catch {
    // The existing tag may be blocked or unavailable.
  }
}

export function trackEmailToolCompleted(tool: EmailToolName) {
  if (!emailToolNames.includes(tool)) return;
  sendEvent("email_tool_completed", tool);
}

export function trackEmailResourceContactClick(path: string) {
  const tool = emailToolNames.find((name) => path === `/tools/${name}`);
  const resource = tool ?? (path === "/guides/microsoft-365-migration" ? "microsoft-365-migration" : undefined);
  if (resource) sendEvent("email_resource_contact_click", resource);
}
