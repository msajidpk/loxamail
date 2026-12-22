export const emailResources = [
  {
    path: "/tools/mx-record-lookup",
    title: "Free MX Record Lookup",
    description:
      "Find your domain's incoming mail servers and MX priorities. Check public DNS before an email migration.",
    heading: "MX record lookup",
    intro:
      "Find where incoming business email is routed. Enter a public domain to inspect the mail exchange records and their priorities.",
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
    ],
  },
  {
    path: "/tools/spf-record-generator",
    title: "Free SPF Record Generator",
    description:
      "Generate an SPF TXT record for Microsoft 365, authorized IP addresses and other email senders, with validation guidance.",
    heading: "SPF record generator",
    intro:
      "Create a draft TXT record that lists your authorized sending sources. Add only services and IP addresses you have verified.",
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
    ],
  },
  {
    path: "/tools/dmarc-record-generator",
    title: "Free DMARC Record Generator",
    description:
      "Create a DMARC TXT record with monitoring, quarantine or reject policy, reporting address and alignment options.",
    heading: "DMARC record generator",
    intro:
      "Draft your domain's DMARC policy. Start with monitoring and review legitimate mail before requesting stricter enforcement.",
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
    ],
  },
  {
    path: "/tools/business-email-cost-calculator",
    title: "Business Email Cost Calculator",
    description:
      "Estimate monthly and annual business email costs, migration and setup fees using your own provider quotes.",
    heading: "Business email cost calculator",
    intro:
      "Plan your email budget using your actual provider quotes. Compare recurring costs and one-time migration expenses without relying on advertised or assumed prices.",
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
