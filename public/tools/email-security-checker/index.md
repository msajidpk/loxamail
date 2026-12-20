# Free email security checker

Use https://loxamail.com/tools/email-security-checker to inspect the public MX, SPF, DKIM and DMARC records for your business domain. DKIM requires the selector assigned by your email provider.

- MX: incoming mail server records.
- SPF: a sending-source policy published in TXT.
- DKIM: a public key record for the supplied selector.
- DMARC: the policy record at the entered domain.

The checker distinguishes missing DNS records from failed lookups. Published records do not guarantee email security or deliverability; it does not test actual message signatures or sender alignment. A parent-domain DMARC policy may still apply.

Need configuration help? Visit https://loxamail.com/contact or https://loxamail.com/business-email.
