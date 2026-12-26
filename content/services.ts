export type Service = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  intro: string;
  features: {
    number: string;
    title: string;
    text: string;
  }[];
  process: {
    number: string;
    title: string;
    text: string;
  }[];
  audience: string[];
  ctaTitle: string;
  ctaText: string;
};

export const services: Service[] = [
  {
    slug: "microsoft-365",
    navLabel: "Microsoft 365",
    eyebrow: "Microsoft 365",
    title: "Microsoft 365 for",
    highlight: "your business team.",
    description:
      "Plan and configure Microsoft 365 for your organization: licenses, users, domain records, account security and post-launch administration.",
    intro:
      "A successful Microsoft 365 rollout starts with an inventory of employees, mailboxes, shared addresses and existing applications. LoxaMail helps translate those requirements into a deployment plan, with domain verification, account setup and security configuration.",
    features: [
      {
        number: "01",
        title: "Microsoft 365 setup",
        text: "Identify the tenant, licensing requirements and administration roles before provisioning accounts.",
      },
      {
        number: "02",
        title: "Domains & DNS",
        text: "Verify ownership of the domain and prepare the mail-related DNS records before changing delivery.",
      },
      {
        number: "03",
        title: "Users & mailboxes",
        text: "Prepare individual user accounts and shared mailbox requirements based on how departments communicate.",
      },
      {
        number: "04",
        title: "Security configuration",
        text: "Review sign-in protection and configure supported MFA and email authentication controls.",
      },
    ],
    process: [
      ["01", "Understand", "Review your current setup, domains, users and requirements."],
      ["02", "Configure", "Configure the tenant, verified domains, user accounts and mail delivery."],
      ["03", "Secure", "Configure essential security and email authentication controls."],
      ["04", "Launch", "Move your team onto the new environment."],
      ["05", "Support", "Continue with administration, changes and technical support."],
    ].map(([number, title, text]) => ({ number, title, text })),
    audience: [
      "Companies with 5–100 employees",
      "Businesses starting with Microsoft 365",
      "Businesses moving from hosting email",
      "Companies needing ongoing administration",
    ],
    ctaTitle: "Plan your Microsoft 365 deployment",
    ctaText:
      "Share your employee count, mail provider and required applications so we can discuss the right configuration.",
  },
  {
    slug: "business-email",
    navLabel: "Business Email",
    eyebrow: "Business Email",
    title: "Company email,",
    highlight: "configured for your team.",
    description:
      "Configure professional business email with Microsoft 365, domain authentication and ongoing technical administration.",
    intro:
      "A business email address is connected to your domain, identity and day-to-day customer communication. We help organize mailbox access, domain configuration and authentication settings, then verify the setup before users begin sending mail.",
    features: [
      {
        number: "01",
        title: "Business mailboxes",
        text: "Plan named accounts and shared addresses for the roles that need them.",
      },
      {
        number: "02",
        title: "Domain configuration",
        text: "Review MX and other mail-related DNS records before changing where messages are delivered.",
      },
      {
        number: "03",
        title: "Email authentication",
        text: "Configure domain authentication around the services that send messages on your behalf.",
      },
      {
        number: "04",
        title: "Ongoing administration",
        text: "Discuss account changes, troubleshooting and mailbox administration after launch.",
      },
    ],
    process: [
      ["01", "Review", "Understand your domain, current email and business requirements."],
      ["02", "Configure", "Set up the business email environment and domain records."],
      ["03", "Verify", "Check the configuration and email authentication."],
      ["04", "Go live", "Put your team on the new business email environment."],
      ["05", "Support", "Keep the environment maintained as your business changes."],
    ].map(([number, title, text]) => ({ number, title, text })),
    audience: [
      "SMEs needing professional email",
      "Businesses replacing basic hosting email",
      "New businesses setting up business domains",
      "Teams needing ongoing email administration",
    ],
    ctaTitle: "Build a company email plan",
    ctaText:
      "Share the domain, current mail provider and expected mailbox count to start the service discussion.",
  },
  {
    slug: "migration",
    navLabel: "Migration",
    eyebrow: "Email Migration",
    title: "Email migration to",
    highlight: "Microsoft 365.",
    description:
      "Plan a Microsoft 365 email migration from hosted or legacy mail systems with mailbox inventory, validation and cutover coordination.",
    intro:
      "Before changing mail delivery, identify active accounts, shared addresses, archives, calendars and devices. LoxaMail helps define the migration scope, prepare the destination and agree a cutover plan that accounts for the source system and business hours.",
    features: [
      {
        number: "01",
        title: "Current setup review",
        text: "Document the source system, mailbox sizes, user access and special data requirements.",
      },
      {
        number: "02",
        title: "Migration planning",
        text: "Choose the migration method and agree validation, communication and rollback steps.",
      },
      {
        number: "03",
        title: "Microsoft 365 setup",
        text: "Provision the target domain and mailboxes and verify credentials before copying data.",
      },
      {
        number: "04",
        title: "Go-live support",
        text: "Validate mail flow and user access after the switch; reconcile data that needs a follow-up pass.",
      },
    ],
    process: [
      ["01", "Assess", "Review the current email system and migration requirements."],
      ["02", "Plan", "Define the migration and transition approach."],
      ["03", "Prepare", "Configure the Microsoft 365 destination environment."],
      ["04", "Migrate", "Move the required business email data."],
      ["05", "Switch", "Complete the domain transition and support the go-live."],
    ].map(([number, title, text]) => ({ number, title, text })),
    audience: [
      "Businesses moving from cPanel or hosting email",
      "Companies changing email platforms",
      "Teams moving to Microsoft 365",
      "Businesses wanting help with a planned migration",
    ],
    ctaTitle: "Prepare your email move",
    ctaText:
      "Tell us where mail is hosted, how many accounts are involved and what needs to be transferred.",
  },
  {
    slug: "security",
    navLabel: "Security",
    eyebrow: "Email & Microsoft 365 Security",
    title: "Strengthen your domain",
    highlight: "and account security.",
    description:
      "Review Microsoft 365 sign-in protection and domain email authentication with MFA, SPF, DKIM and DMARC configuration support.",
    intro:
      "Email security depends on both who can sign in and which servers are authorized to send mail for the domain. We help review supported Microsoft 365 account controls and public DNS authentication records, including the risk of disrupting legitimate senders during policy changes.",
    features: [
      {
        number: "01",
        title: "Multi-factor authentication",
        text: "Review supported multi-factor authentication options and prepare staff for account enrollment.",
      },
      {
        number: "02",
        title: "SPF",
        text: "Identify legitimate sending services and check that the SPF policy represents them.",
      },
      {
        number: "03",
        title: "DKIM",
        text: "Enable supported DKIM signing and verify the corresponding public DNS records.",
      },
      {
        number: "04",
        title: "DMARC",
        text: "Plan DMARC monitoring and policy around the alignment of legitimate email sources.",
      },
    ],
    process: [
      ["01", "Review", "Understand the existing domain and Microsoft 365 configuration."],
      ["02", "Configure", "Apply the required identity and email security settings."],
      ["03", "Verify", "Check DNS and email authentication configuration."],
      ["04", "Test", "Validate the environment and user access."],
      ["05", "Support", "Help maintain the configuration as the environment changes."],
    ].map(([number, title, text]) => ({ number, title, text })),
    audience: [
      "Businesses using Microsoft 365",
      "Companies improving email security",
      "Businesses configuring a new domain",
      "Teams needing technical security administration",
    ],
    ctaTitle: "Review your email security configuration",
    ctaText:
      "Start with your domain and current mail provider; avoid sharing passwords or recovery codes.",
  },
  {
    slug: "support",
    navLabel: "Support",
    eyebrow: "Managed Support",
    title: "Microsoft 365 support",
    highlight: "as your team changes.",
    description:
      "Managed technical assistance for Microsoft 365 accounts, mailbox changes, domain configuration and business email troubleshooting.",
    intro:
      "Routine changes to business email should have an owner and a documented process. LoxaMail helps with agreed administration tasks, such as onboarding staff, reviewing mailbox access, troubleshooting mail delivery and preparing configuration changes.",
    features: [
      {
        number: "01",
        title: "User administration",
        text: "Coordinate approved account creation, access changes and mailbox administration.",
      },
      {
        number: "02",
        title: "Configuration changes",
        text: "Review planned changes to mail routing and DNS against existing service dependencies.",
      },
      {
        number: "03",
        title: "Troubleshooting",
        text: "Investigate delivery or access issues using symptoms, relevant records and error messages.",
      },
      {
        number: "04",
        title: "Ongoing management",
        text: "Agree recurring administrative requirements and identify which responsibilities stay with your team.",
      },
    ],
    process: [
      ["01", "Understand", "Review the issue, request or configuration change."],
      ["02", "Plan", "Identify the appropriate technical action."],
      ["03", "Implement", "Apply the required configuration or administration."],
      ["04", "Verify", "Check the result and confirm the environment is working."],
      ["05", "Continue", "Remain available for future administration and support."],
    ].map(([number, title, text]) => ({ number, title, text })),
    audience: [
      "SMEs without dedicated Microsoft 365 staff",
      "Growing businesses",
      "Teams needing ongoing email administration",
      "Businesses wanting a technical point of contact",
    ],
    ctaTitle: "Discuss ongoing email administration",
    ctaText:
      "Share your current environment, user count and recurring support needs to discuss the scope.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
