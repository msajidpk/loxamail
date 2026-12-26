export const emailResources = [
  {
    path: "/tools/mx-record-lookup",
    title: "Free MX Record Lookup – Check Domain Mail Servers",
    description:
      "Check incoming mail servers and MX priorities for any public domain. Use this free MX lookup before changing email providers or troubleshooting delivery.",
    heading: "MX record lookup",
    intro:
      "Check which mail servers receive messages for your business domain. Enter a domain name, run the free MX lookup and review the destination hostnames and priorities before troubleshooting delivery or planning a migration.",
    sections: [
      [
        "How to interpret MX priority",
        "Mail systems generally try the lowest numerical preference first. Multiple records can provide alternate mail routing. Equal priorities can distribute delivery attempts.",
      ],
      [
        "What if no MX record appears?",
        "A missing explicit MX record is not proof that mail cannot be delivered: SMTP may fall back to an address record. A single null MX explicitly indicates that the domain does not accept email.",
      ],
      [
        "Before changing mail providers",
        "Record your existing MX values, verify the destination mailboxes, and use the exact target supplied by your provider. Keep the old service available while you verify delivery.",
      ],
      [
        "MX priority example",
        "Imagine a domain has MX priority 10 pointing to mail1.example.com and priority 20 pointing to mail2.example.com. The lower numeric value is preferred; the second destination may be tried if delivery to the first fails. These are illustrative hostnames, not live provider settings.",
      ],
      [
        "Why is incoming email still going to the old provider?",
        "Compare the published MX targets with the exact values in your new provider’s administration console. A resolver may retain older answers until its cached record expires. Check that you edited DNS at the authoritative provider rather than a different control panel.",
      ],
      [
        "What to check after MX changes",
        "Send a test message from an external mailbox and verify that the expected recipient receives it. Review SPF, DKIM and DMARC separately: MX governs incoming routing rather than outgoing sender authentication. Use the related email security checker to inspect those records.",
      ],
    ],
  },
  {
    path: "/tools/spf-record-generator",
    title: "Free SPF Record Generator – Microsoft 365 & Custom Senders",
    description:
      "Create an SPF TXT record for Microsoft 365, custom sender IPs and provider includes. Generate a draft for your domain and review it before publishing DNS changes.",
    heading: "SPF record generator",
    intro:
      "Build an SPF TXT record for your business domain using the Microsoft 365 option, verified email provider include domains and authorized IP addresses. Review the generated record before updating DNS; this tool never publishes DNS changes for you.",
    sections: [
      [
        "Where does SPF go?",
        "Add or update the TXT record at the sending domain in your DNS provider. Some DNS consoles call the apex host @. Never publish multiple SPF policies at the same name.",
      ],
      [
        "Why does the lookup limit matter?",
        "SPF evaluation permits a limited number of DNS-querying terms, including nested includes. This generator checks syntax and the direct include count, not recursive DNS evaluation.",
      ],
      [
        "What SPF cannot do",
        "SPF authenticates a sending source for the envelope domain. It does not by itself authenticate the visible From address or stop all phishing. Pair it with DKIM and DMARC.",
      ],
      [
        "Microsoft 365 SPF record example",
        "For a commercial Microsoft 365 environment using only Exchange Online as a sender, an illustrative policy is v=spf1 include:spf.protection.outlook.com -all. Confirm your cloud environment and inventory every legitimate sender first. A website, CRM or newsletter platform may need additional authorization.",
      ],
      [
        "How to avoid duplicate SPF TXT records",
        "Look up the existing SPF policy before generating a replacement. Preserve authorized sending sources, combine them into one valid policy, then have your DNS administrator update the existing SPF TXT value. Do not remove unrelated TXT records used for ownership verification or other services.",
      ],
      [
        "Soft fail, hard fail and validation",
        "The ~all qualifier signals soft fail for unmatched sending sources; -all signals fail. Neither forces every recipient to reject a message. Before using a restrictive policy, verify all legitimate sending paths and evaluate nested DNS lookups. SPF evaluation allows at most ten DNS-querying terms.",
      ],
    ],
  },
  {
    path: "/tools/dmarc-record-generator",
    title: "Free DMARC Record Generator – Create a DNS TXT Policy",
    description:
      "Generate a DMARC TXT policy with reporting and alignment options. Start with monitoring, understand quarantine and reject, and validate DNS before enforcement.",
    heading: "DMARC record generator",
    intro:
      "Generate a domain-specific DMARC TXT record with a monitoring, quarantine or reject policy, an optional aggregate report address and relaxed or strict alignment. Review your legitimate email sources before tightening enforcement.",
    sections: [
      [
        "Which policy should I choose?",
        "None requests no special disposition; quarantine requests suspicious treatment; reject requests refusal of failed messages. Receivers apply their own policies. Begin by monitoring and verify every legitimate sender.",
      ],
      [
        "How does alignment work?",
        "DMARC compares the visible From domain with an authenticated SPF or DKIM domain. Relaxed alignment allows related domains under the same organizational domain; strict requires an exact match.",
      ],
      [
        "Where do reports go?",
        "Use a dedicated mailbox you control for aggregate reports. Reports can contain operational information; store and process them appropriately. Additional authorization may be required for off-domain recipients.",
      ],
      [
        "A monitoring-mode DMARC example",
        "For example.com, a draft TXT value at _dmarc.example.com could be v=DMARC1; p=none; rua=mailto:dmarc@example.com. Replace the example domain and report mailbox with your own verified values. Monitoring requests no DMARC-based quarantine or rejection, but other receiver filtering may still apply.",
      ],
      [
        "Where to publish the DMARC record",
        "Your DNS host may expect the relative record name _dmarc rather than the entire hostname. Verify how your control panel handles names so you do not accidentally append the domain twice. Inspect existing TXT records at the DMARC name and update the existing policy instead of creating a duplicate.",
      ],
      [
        "When to move from monitoring to enforcement",
        "Confirm SPF or DKIM alignment for your own legitimate mail, review aggregate reports over a representative sending period, and resolve failures from business applications and external providers. Plan and monitor policy changes with your administrator before moving toward quarantine or reject.",
      ],
    ],
  },
  {
    path: "/tools/business-email-cost-calculator",
    title: "Free Business Email Cost Calculator – Monthly & Annual",
    description:
      "Calculate monthly, annual and first-year business email costs based on your Microsoft 365 or other provider quotes, support, migration and setup fees.",
    heading: "Business email cost calculator",
    intro:
      "Use this free business email cost calculator to compare Microsoft 365 and other provider quotes for your team. Enter your user count, monthly licensing, support and migration costs in one currency to estimate recurring and first-year expenses.",
    sections: [
      [
        "What is included?",
        "The estimate combines per-user monthly licensing, flat monthly support, per-user migration and one-time setup costs. The first year assumes twelve months at the same rate.",
      ],
      [
        "What is not included?",
        "Taxes, exchange rates, renewal increases, discounts, billing commitments and additional services are not calculated. Enter all figures in one currency and verify your contract.",
      ],
      [
        "How to compare providers",
        "Compare like-for-like mailbox features, storage, support scope, security, retention and migration requirements. A lower license cost may not cover the same workload.",
      ],
      [
        "Worked example for a 10-user business",
        "With illustrative figures of USD 6 per user per month, USD 20 monthly support, USD 15 per user for migration and USD 50 setup, the recurring monthly total is USD 80. Annual recurring cost is USD 960 and first-year cost is USD 1,160. These are hypothetical inputs, not provider prices or a LoxaMail quotation.",
      ],
      [
        "Budget for an email migration",
        "Ask the provider whether moving existing mail, contacts, calendars, shared mailboxes, archives, DNS setup and employee onboarding is included. Enter applicable per-user migration and one-time setup charges separately so the first-year budget does not hide transition costs.",
      ],
      [
        "Compare renewals and ongoing support",
        "Run the calculator once for each quote using identical headcount and currency. Compare monthly recurring cost, first-year total and the cost of your current provider if available. Check renewal terms, taxes and billing commitments separately with the provider.",
      ],
    ],
  },
  {
    path: "/guides/microsoft-365-migration",
    title: "Microsoft 365 Email Migration Guide & Checklist",
    description:
      "Plan a Microsoft 365 email migration with a practical checklist for inventory, pilot testing, mail routing, security and cutover.",
    heading: "Microsoft 365 email migration guide",
    intro:
      "A practical checklist for moving business email to Microsoft 365. Work through discovery, pilot, migration, cutover and validation with your administrator.",
    sections: [
      [
        "Choose the right migration method",
        "IMAP moves message folders, not contacts, calendars or tasks. Other migration methods may be better for Exchange or Google Workspace. Check supported content, source restrictions, target licenses and mailbox sizes before scheduling.",
      ],
      [
        "Plan the cutover",
        "Verify the custom domain without changing mail routing first. Create target mailboxes and test a pilot. Export the existing DNS configuration and agree a rollback plan. During the change window, use Microsoft-provided domain-specific DNS values and continue to monitor both systems.",
      ],
      [
        "Validate before retiring the old service",
        "Test internal and external messages, mobile access, shared mailboxes, aliases, permissions, calendars and mail applications. Compare migrated content and investigate failures. Do not cancel the old service until the agreed retention and validation requirements are met.",
      ],
      [
        "Prepare an email migration inventory",
        "Create a list of active accounts, mailbox sizes, aliases, shared mailboxes and any applications that send mail. Identify accounts that require calendar or contact migration and agree the target license and storage for each. Assign an owner and validation step to every item.",
      ],
      [
        "How to prepare DNS before cutover",
        "Record existing MX, SPF, DKIM and DMARC values before the change. Verify the exact records issued by Microsoft 365 for your custom domain. Check other sending platforms, then plan who will update DNS and how to restore mail routing if the cutover needs to be reversed.",
      ],
      [
        "Email migration budget and sign-off",
        "Separate recurring licensing and support from migration, training and one-time configuration costs. Use the related business email cost calculator with your provider’s quote. Agree who tests mail flow, migrated content and user access before the source service is retired.",
      ],
    ],
  },
] as const;

export const migrationTasks = [
  "Inventory users, mailbox sizes, aliases, shared mailboxes and application senders.",
  "Confirm source access, data retention requirements and the appropriate migration method.",
  "Verify the domain in Microsoft 365; create licensed target mailboxes and configure access.",
  "Export current DNS settings and plan a documented rollback and user communication window.",
  "Pilot migration with representative users; verify data and client access.",
  "Migrate remaining mailboxes and review synchronization failures.",
  "Verify all target recipients, then update MX and provider-specific DNS values during cutover.",
  "Review SPF, publish and enable DKIM, and monitor DMARC alignment.",
  "Test inbound/outbound email, shared resources, mobile clients and application senders.",
  "Complete final synchronization, sign off validation and retain the source as required.",
] as const;
