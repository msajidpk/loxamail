import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { auth } from "@/auth";
import { splitDomain } from "@/lib/domain-catalog";
import {
  registerDomainsRequestSchema,
  type DomainRegistrationResult,
  type RegistrantContact,
} from "@/lib/domain-registration";
import { prisma } from "@/lib/db";
import * as resellerclub from "@/lib/resellerclub";

/**
 * POST /api/domains/register
 *
 * Requires a signed-in LoxaMail account (this endpoint charges the
 * ResellerClub account, so it must never be anonymous). Flow:
 *
 *   1. validate the request
 *   2. re-check availability for every domain (nothing is registered if one fails)
 *   3. create or reuse the ResellerClub customer for this account's email
 *   4. create the registrant contact(s)
 *   5. resolve nameservers (env override, then the ResellerClub default)
 *   6. register each domain and record an audit event per success
 */

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function upstreamError(error: unknown, fallback: string) {
  if (error instanceof resellerclub.ResellerClubError) {
    console.error(`POST /api/domains/register upstream failure (${error.kind}): ${error.message}`);
    return errorResponse(error.message, error.kind === "config" ? 500 : 502);
  }

  console.error("POST /api/domains/register upstream failure:", error);
  return errorResponse(fallback, 502);
}

function availabilityMessage(domain: string, status: string): string {
  if (status === "regthroughus") {
    return `${domain} is already registered through LoxaMail.`;
  }

  if (status === "unknown") {
    return `${domain} could not be checked right now. Please try again in a moment.`;
  }

  return `${domain} is not available.`;
}

/** Contact type the registry requires for a TLD (most registries use the general `Contact`). */
function contactTypeForTld(tld: string): string {
  switch (tld) {
    case ".co":
      return "CoContact";
    case ".uk":
      return "UkContact";
    case ".eu":
      return "EuContact";
    default:
      return "Contact";
  }
}

/** Nameservers from the environment, when explicitly configured. */
function envNameServers(): string[] {
  const values = ["DOMAIN_NS1", "DOMAIN_NS2", "DOMAIN_NS3", "DOMAIN_NS4"]
    .map((key) => process.env[key]?.trim())
    .filter((value): value is string => Boolean(value));

  return values.length >= 2 ? values : [];
}

function generateCustomerPassword(): string {
  return randomBytes(18).toString("base64url");
}

function toCustomerInput(username: string, contact: RegistrantContact) {
  return {
    username,
    password: generateCustomerPassword(),
    name: contact.fullName,
    company: contact.company || "N/A",
    addressLine1: contact.addressLine1,
    addressLine2: contact.addressLine2 || undefined,
    city: contact.city,
    // The ResellerClub API requires a state value; "Not Applicable" is its
    // documented option when the address has no state.
    state: contact.state || "Not Applicable",
    country: contact.country,
    zipcode: contact.zipcode,
    phoneCc: contact.phoneCc,
    phone: contact.phone,
  };
}

function toContactInput(contact: RegistrantContact) {
  return {
    email: contact.email,
    name: contact.fullName,
    company: contact.company || "N/A",
    addressLine1: contact.addressLine1,
    addressLine2: contact.addressLine2 || undefined,
    city: contact.city,
    state: contact.state || "Not Applicable",
    country: contact.country,
    zipcode: contact.zipcode,
    phoneCc: contact.phoneCc,
    phone: contact.phone,
  };
}

async function recordRegistrationAudit(
  userId: string,
  domain: string,
  orderId: string | null,
): Promise<void> {
  try {
    await prisma.auditEvent.create({
      data: {
        actorType: "USER",
        actorUserId: userId,
        targetKind: "DOMAIN_ORDER",
        targetId: orderId ?? domain.slice(0, 36),
        action: "DOMAIN_REGISTERED",
      },
    });
  } catch (error) {
    // The registration itself already succeeded — a failed audit write must
    // never turn that into a client-visible failure.
    console.error("Failed to record domain registration audit event:", error);
  }
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id || session.user.status !== "ACTIVE") {
    return errorResponse("Sign in to register domains.", 401);
  }

  if (!session.user.email) {
    return errorResponse("Your account has no email address; contact support.", 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("Request body must be JSON.", 400);
  }

  const parsed = registerDomainsRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid registration data", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { domains, contact } = parsed.data;

  // 1. Re-check availability for every domain before anything is created.
  try {
    for (const item of domains) {
      const split = splitDomain(item.domain);
      if (!split) {
        return errorResponse(`${item.domain} is not one of the extensions LoxaMail sells.`, 400);
      }

      const availability = await resellerclub.checkAvailability(split.name, [split.tldInfo.tld.slice(1)]);
      const status = availability[split.tldInfo.tld.slice(1)] ?? "unknown";

      if (status !== "available") {
        return errorResponse(availabilityMessage(item.domain, status), 409);
      }
    }
  } catch (error) {
    return upstreamError(error, "Could not verify domain availability.");
  }

  const username = session.user.email;

  // 2. Create or reuse the ResellerClub customer for this account.
  let customerId: number;

  try {
    const existing = await resellerclub.findCustomerByUsername(username);

    if (existing) {
      customerId = existing.customerId;
    } else {
      await resellerclub.createCustomer(toCustomerInput(username, contact));

      const created = await resellerclub.findCustomerByUsername(username);
      if (!created) {
        return errorResponse(
          "ResellerClub accepted the signup but the customer could not be found. Please try again.",
          502,
        );
      }
      customerId = created.customerId;
    }
  } catch (error) {
    return upstreamError(error, "Could not set up the ResellerClub customer account.");
  }

  // 3. Create one contact per registry contact type used by the cart.
  const contactIds = new Map<string, number>();

  try {
    const neededTypes = new Set(
      domains.map((item) => contactTypeForTld(splitDomain(item.domain)?.tldInfo.tld ?? "")),
    );

    for (const type of neededTypes) {
      contactIds.set(type, await resellerclub.createContact(customerId, toContactInput(contact), type));
    }
  } catch (error) {
    return upstreamError(error, "Could not create the registrant contact.");
  }

  // 4. Nameservers: environment override first, then the ResellerClub default.
  let nameServers = envNameServers();

  if (nameServers.length === 0) {
    try {
      nameServers = await resellerclub.getDefaultNameServers(customerId);
    } catch (error) {
      return upstreamError(error, "Could not resolve the nameservers for registration.");
    }
  }

  if (nameServers.length < 2) {
    return errorResponse(
      "No nameservers are configured for registration. Set your nameservers in the ResellerClub panel (they are read from the customer's default nameservers) or define DOMAIN_NS1 and DOMAIN_NS2 in the environment.",
      502,
    );
  }

  // 5. Register each domain. Failures are reported per domain so a partial
  //    success can be retried without re-registering the names that worked.
  const results: DomainRegistrationResult[] = [];

  for (const item of domains) {
    const split = splitDomain(item.domain);
    const contactId = contactIds.get(
      contactTypeForTld(split?.tldInfo.tld ?? ""),
    );

    if (!split || contactId === undefined) {
      results.push({
        domain: item.domain,
        success: false,
        orderId: null,
        error: "Internal error: the domain or registrant contact could not be resolved.",
      });
      continue;
    }

    try {
      const { orderId } = await resellerclub.registerDomain({
        domain: item.domain,
        years: item.years,
        nameServers,
        customerId,
        contactId,
      });

      results.push({ domain: item.domain, success: true, orderId });
      await recordRegistrationAudit(session.user.id, item.domain, orderId);
    } catch (error) {
      const message =
        error instanceof resellerclub.ResellerClubError
          ? error.message
          : `Registration of ${item.domain} failed.`;

      if (!(error instanceof resellerclub.ResellerClubError)) {
        console.error(`Registering ${item.domain} failed:`, error);
      }

      results.push({ domain: item.domain, success: false, orderId: null, error: message });
    }
  }

  return NextResponse.json({ results });
}
