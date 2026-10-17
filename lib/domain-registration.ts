import { z } from "zod";
import { splitDomain } from "./domain-catalog";

/**
 * Shared request contract for POST /api/domains/register.
 * The same schema validates on the client (before submitting) and on the
 * server (before anything is sent to ResellerClub).
 */

export const registrantContactSchema = z.object({
  fullName: z.string().trim().min(2).max(191),
  company: z.string().trim().max(191),
  email: z
    .string()
    .trim()
    .email()
    .max(191)
    .transform((value) => value.toLowerCase()),
  phoneCc: z
    .string()
    .trim()
    .regex(/^\d{1,4}$/, "Country code must be 1 to 4 digits"),
  phone: z
    .string()
    .trim()
    .regex(/^\d{4,12}$/, "Phone number must be 4 to 12 digits"),
  addressLine1: z.string().trim().min(3).max(191),
  addressLine2: z.string().trim().max(191),
  city: z.string().trim().min(1).max(100),
  state: z.string().trim().max(100),
  country: z
    .string()
    .trim()
    .regex(/^[A-Z]{2}$/, "Country must be a two-letter ISO code"),
  zipcode: z.string().trim().min(1).max(20),
});

export const registerDomainsRequestSchema = z
  .object({
    domains: z
      .array(
        z.object({
          domain: z
            .string()
            .trim()
            .transform((value) => value.toLowerCase()),
          years: z.number().int().min(1).max(10),
        }),
      )
      .min(1)
      .max(10),
    contact: registrantContactSchema,
    acceptTerms: z.literal(true, {
      message: "You must accept the terms to register a domain.",
    }),
  })
  .superRefine((payload, ctx) => {
    const seen = new Set<string>();

    payload.domains.forEach((item, index) => {
      const parsed = splitDomain(item.domain);

      if (!parsed) {
        ctx.addIssue({
          code: "custom",
          path: ["domains", index, "domain"],
          message: `${item.domain} is not one of the extensions LoxaMail sells.`,
        });
        return;
      }

      if (seen.has(item.domain)) {
        ctx.addIssue({
          code: "custom",
          path: ["domains", index, "domain"],
          message: `${item.domain} is in the list more than once.`,
        });
      }
      seen.add(item.domain);

      if (item.years < parsed.tldInfo.minYears) {
        ctx.addIssue({
          code: "custom",
          path: ["domains", index, "years"],
          message: `${parsed.tldInfo.tld} registers for at least ${parsed.tldInfo.minYears} years.`,
        });
      }
    });
  });

export type RegisterDomainsRequest = z.infer<typeof registerDomainsRequestSchema>;
export type RegistrantContact = z.infer<typeof registrantContactSchema>;

export type DomainRegistrationResult = {
  domain: string;
  success: boolean;
  orderId: string | null;
  error?: string;
};
