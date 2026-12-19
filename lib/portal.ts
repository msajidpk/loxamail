import { redirect } from "next/navigation";
import { auth } from "../auth";

/**
 * Requires an authenticated user with at least one active customer membership.
 * All portal data must be filtered by the returned account IDs.
 */
export async function requirePortalContext() {
  const session = await auth();

  if (!session?.user?.id || session.user.status !== "ACTIVE") {
    redirect("/login");
  }

  const memberships = session.user.memberships ?? [];

  if (memberships.length === 0) {
    redirect("/no-access");
  }

  return {
    session,
    memberships,
    accountIds: memberships.map((membership) => membership.customerAccountId),
  };
}
